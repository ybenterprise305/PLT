import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve('dist');
const headers = fs.readFileSync(path.join(root, '_headers'), 'utf8');
const rules = headers.split(/\r?\n(?=\S)/).filter(block => !block.startsWith('#'));
const globalBlock = rules.find(block => block.startsWith('/*\n'));
assert(globalBlock, 'Missing global Cloudflare static asset headers');

const values = new Map();
for (const [, name, value] of globalBlock.matchAll(/^\s+([\w-]+):\s*(.+)$/gm)) {
  const key = name.toLowerCase();
  assert(!values.has(key), `Duplicate global header: ${name}`);
  values.set(key, value.trim());
}
assert.equal(values.get('x-content-type-options'), 'nosniff');
assert.equal(values.get('x-frame-options'), 'SAMEORIGIN');
assert.equal(values.get('referrer-policy'), 'strict-origin-when-cross-origin');
assert.match(values.get('permissions-policy') ?? '', /camera=\(\), microphone=\(\)/);
const csp = values.get('content-security-policy') ?? '';
for (const directive of ["frame-ancestors 'self'", "object-src 'none'", "base-uri 'self'"]) {
  assert(csp.includes(directive), `Missing CSP protection: ${directive}`);
}
assert(!/default-src|script-src|connect-src|img-src|form-action/i.test(csp),
  'Phase IX must not unexpectedly restrict analytics, call forwarding, external resources or forms');

const previewBlock = rules.find(block => block.startsWith('https://:worker.prolocksmithtech.workers.dev/*\n'));
assert(previewBlock && /^\s+X-Robots-Tag:\s*noindex\s*$/m.test(previewBlock),
  'Cloudflare preview hostname must have a noindex response header');
assert(!/^\s+X-Robots-Tag:\s*noindex\s*$/m.test(globalBlock),
  'Production must not inherit a global noindex header');

for (const directory of ['assets', 'home-images', 'service-images', 'ppc-images']) {
  assert(fs.statSync(path.join(root, directory)).isDirectory(), `Missing ${directory}`);
}
for (const item of fs.readdirSync(root, { recursive: true })) {
  const file = path.join(root, item);
  const normalized = String(item).replaceAll('\\', '/');
  assert(!/(^|\/)(?:\.env(?:\..*)?|\.git|\.npmrc|wrangler\.(?:jsonc?|toml)|package-lock\.json|package\.json|(?:id_rsa|id_ed25519)|.*\.(?:pem|key|p12|pfx))$/i.test(normalized),
    `Sensitive build/config file exposed: ${normalized}`);
}
const { pages } = JSON.parse(fs.readFileSync('src/generated/build-seo-inventory.json', 'utf8'));
const paid = pages.filter(page => page.type === 'paid');
assert.equal(paid.length, 52);
for (const page of pages.filter(page => page.indexable || page.type === 'paid')) {
  const html = fs.readFileSync(path.join(root, page.path, 'index.html'), 'utf8');
  const tag = html.match(/<meta\b[^>]*\bname="robots"[^>]*>/i)?.[0];
  assert(tag, `Missing robots tag: ${page.path}`);
  assert.equal(/\bnoindex\b/i.test(tag), page.type === 'paid', `Unexpected robots policy: ${page.path}`);
}
console.log('Phase IX static security policy, 52 paid robots directives, and build exposure checks passed.');

// The Phase IX PR is the one-time deployed acceptance run. After release,
// use --live with an immutable Workers preview origin for a repeatable check.
const acceptancePreview = process.env.GITHUB_HEAD_REF === 'security/phase-ix-reliability'
  ? 'https://security-phase-ix-reliability-pro-locksmith-tech.prolocksmithtech.workers.dev'
  : undefined;
const preview = process.argv[2] === '--live' ? process.argv[3] : acceptancePreview;
if (process.argv[2] === '--live') assert(preview, 'Supply a Workers preview origin after --live');
if (preview) {
  const previewUrl = new URL(preview);
  assert.equal(previewUrl.origin, preview.replace(/\/$/, ''));
  assert.match(previewUrl.origin, /^https:\/\/[a-z0-9-]+-pro-locksmith-tech\.prolocksmithtech\.workers\.dev$/);
  const audit = spawnSync('npm', ['audit', '--json'], { encoding: 'utf8', timeout: 45000 });
  const auditResult = JSON.parse(audit.stdout || '{}');
  assert(auditResult.metadata?.vulnerabilities, 'npm registry advisory audit unavailable');
  console.log('npm advisory audit:', JSON.stringify({
    counts: auditResult.metadata.vulnerabilities,
    packages: Object.entries(auditResult.vulnerabilities ?? {}).map(([name, info]) => ({
      name, severity: info.severity, range: info.range, fixAvailable: info.fixAvailable,
      advisories: info.via.filter(entry => typeof entry === 'object').map(entry => entry.url),
    })),
  }));

  const production = 'https://prolocksmith-tech.com';
  const routes = ['/', '/es/', '/contact/', '/services/automotive-locksmith/', '/lp/car-lockout/'];
  const securityNames = ['content-security-policy', 'x-frame-options', 'x-content-type-options',
    'referrer-policy', 'permissions-policy', 'x-robots-tag', 'strict-transport-security'];
  const get = (origin, pathname) => fetch(new URL(pathname, origin), {
    redirect: 'manual', signal: AbortSignal.timeout(12000),
  });
  for (const origin of [production, previewUrl.origin]) {
    const isPreview = origin === previewUrl.origin;
    let assets;
    for (const pathname of [...routes, '/phase-ix-missing-page/']) {
      const response = await get(origin, pathname);
      assert.equal(response.status, pathname.includes('missing-page') ? 404 : 200, origin + pathname);
      const headers = Object.fromEntries(securityNames.map(name => [name, response.headers.get(name)]));
      console.log(JSON.stringify({ origin, pathname, status: response.status, headers }));
      if (pathname.includes('missing-page')) {
        await response.body?.cancel();
        continue;
      }
      for (const name of securityNames.slice(1, 5)) assert.equal(headers[name], values.get(name), origin + pathname + ' ' + name);
      assert.equal(headers['x-robots-tag'], isPreview ? 'noindex' : null, origin + pathname);
      if (isPreview) assert.equal(headers['content-security-policy'], csp, pathname);
      const html = await response.text();
      if (pathname === '/') {
        const js = html.match(/\bsrc="(\/assets\/[^"]+\.js)"/)?.[1];
        const image = '/brand/pro-locksmith-tech-128.webp';
        assert(js, 'Homepage JavaScript bundle link missing');
        assets = [[js, /javascript/], [image, /^image\//]];
      }
      if (pathname === '/lp/car-lockout/') {
        assert.match(html, /<meta\b[^>]*\bname="robots"[^>]*content="[^"]*noindex/i);
      }
    }
    for (const [pathname, type] of assets) {
      const response = await get(origin, pathname);
      const cache = response.headers.get('cache-control');
      const headers = Object.fromEntries(securityNames.map(name => [name, response.headers.get(name)]));
      console.log(JSON.stringify({ origin, pathname, status: response.status, mime: response.headers.get('content-type'), cache, headers }));
      assert.equal(response.status, 200, pathname);
      assert.match(response.headers.get('content-type') ?? '', type);
      assert.equal(headers['x-content-type-options'], 'nosniff');
      assert.equal(headers['x-robots-tag'], isPreview ? 'noindex' : null);
      if (isPreview) assert.equal(headers['content-security-policy'], csp);
      if (pathname.startsWith('/assets/')) assert.match(cache ?? '', /\bimmutable\b/);
      await response.body?.cancel();
    }
  }
  const upgrade = await get('http://prolocksmith-tech.com', '/');
  assert([301, 302, 307, 308].includes(upgrade.status), 'HTTP request did not redirect');
  assert.equal(upgrade.headers.get('location'), 'https://prolocksmith-tech.com/');
  await upgrade.body?.cancel();
  console.log('Phase IX deployed response, cache, MIME, redirect, and isolation checks passed.');
}
