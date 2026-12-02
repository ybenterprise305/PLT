import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const baseline = JSON.parse(fs.readFileSync(new URL('./paid-premium-baseline.json', import.meta.url), 'utf8'));
const digest = html => createHash('sha256')
  .update(html.replace(/(\/assets\/[A-Za-z0-9_-]+)-[A-Za-z0-9_-]{8}(\.(?:js|css))(?=")/g, '$1-<build-hash>$2'))
  .digest('hex');

assert.equal(Object.keys(baseline).length, 47);
assert.equal(Object.keys(baseline).filter(file => file.startsWith('lp/')).length, 17);
for (const [file, hash] of Object.entries(baseline)) {
  assert.equal(digest(fs.readFileSync('dist/' + file, 'utf8')), hash, 'Premium paid HTML changed: ' + file);
}
for (const slug of ['truck-lockout', 'lock-repair']) {
  const html = fs.readFileSync('dist/lp/' + slug + '/index.html', 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, follow"/);
  assert(html.includes('https://prolocksmith-tech.com/lp/' + slug + '/'));
  assert(html.includes('tel:+17542616528'));
  assert(!fs.existsSync('dist/ad/' + slug + '/index.html'));
  assert(!fs.existsSync('dist/landing/' + slug + '/index.html'));
  assert(!fs.readFileSync('dist/sitemap.xml', 'utf8').includes('/lp/' + slug + '/'));
}
console.log('47 premium paid HTML fingerprints match, excluding build asset hashes. Canonical-only pages have no aliases and remain outside the sitemap.');
