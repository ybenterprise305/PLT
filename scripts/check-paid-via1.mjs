import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const baseline = JSON.parse(fs.readFileSync(new URL('./paid-premium-baseline.json', import.meta.url), 'utf8'));
const digest = html => createHash('sha256')
  .update(html.replace(/(\/assets\/[A-Za-z0-9_-]+)-[A-Za-z0-9_-]{8}(\.(?:js|css))(?=")/g, '$1-<build-hash>$2'))
  .digest('hex');

assert.equal(Object.keys(baseline).length, 47);
assert.equal(Object.keys(baseline).filter(file => file.startsWith('lp/')).length, 17);
// Owner-approved PR #53: the car-key replacement copy changes in all 3
// identical route variants. Preserve the exact fingerprints for the other
// 44 pages and check essential content, SEO and call hooks for these 3.
const keyRoutes = ['lp/car-key-replacement/index.html', 'landing/car-key-replacement/index.html', 'ad/car-key-replacement/index.html'];
const refreshedKeyHtml = keyRoutes.map(file => fs.readFileSync('dist/' + file, 'utf8'));
for (const [file, hash] of Object.entries(baseline)) {
  if (keyRoutes.includes(file)) continue;
  assert.equal(digest(fs.readFileSync('dist/' + file, 'utf8')), hash, 'Unapproved premium paid HTML change: ' + file);
}
assert.equal(new Set(refreshedKeyHtml.map(digest)).size, 1, 'Car Key Replacement aliases differ from canonical');
for (const html of refreshedKeyHtml) {
  assert(html.includes('Get a new car key made right at your location'), 'Requested headline missing');
  assert(html.includes('No towing needed.'), 'Towing FAQ revision missing');
  assert(html.includes('tel:+17542616528'), 'Business call path missing');
  assert.match(html, /<meta name="robots" content="noindex, follow"/, 'Paid noindex missing');
  assert(html.includes('https://prolocksmith-tech.com/lp/car-key-replacement/'), 'Canonical URL missing');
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
console.log('44 premium paid fingerprints remain unchanged; three Car Key Replacement routes are identical and pass approved copy, call, noindex and canonical checks.');
