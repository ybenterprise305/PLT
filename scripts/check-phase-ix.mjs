import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const headers = fs.readFileSync(path.join(root, '_headers'), 'utf8');
const rules = headers.split(/\r?\n(?=\S)/).filter(block => !block.startsWith('#'));
const globalBlock = rules.find(block => block.startsWith('/*\n'));
assert(globalBlock, 'Missing global Cloudflare static asset headers');

const values = new Map([...globalBlock.matchAll(/^\s+([\w-]+):\s*(.+)$/gm)].map(([, name, value]) => [name.toLowerCase(), value.trim()]));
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
  if (!fs.statSync(file).isFile()) continue;
  const normalized = String(item).replaceAll('\\', '/');
  assert(!/(^|\/)(?:\.env(?:\..*)?|\.git|\.npmrc|wrangler\.(?:jsonc?|toml)|package-lock\.json|package\.json|id_rsa|.*\.(?:pem|key|p12))$/i.test(normalized),
    `Sensitive build/config file exposed: ${normalized}`);
}
const paidHtml = fs.readFileSync(path.join(root, 'lp/car-lockout/index.html'), 'utf8');
assert.match(paidHtml, /noindex/i, 'Paid landing page indexing policy changed');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert(!/<meta[^>]+name="robots"[^>]+content="noindex/i.test(home), 'Homepage unexpectedly noindex');
console.log('Phase IX static security policy and build exposure checks passed.');
