import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const baseline = JSON.parse(fs.readFileSync(new URL('./paid-premium-baseline.json', import.meta.url), 'utf8'));
const digest = html => createHash('sha256')
  .update(html.replace(/(\/assets\/[A-Za-z0-9_-]+)-[A-Za-z0-9_-]{8}(\.(?:js|css))(?=")/g, '$1-<build-hash>$2'))
  .digest('hex');

assert.equal(Object.keys(baseline).length, 47);
assert.equal(Object.keys(baseline).filter(file => file.startsWith('lp/')).length, 17);
// Owner-approved PR #53: global review placement + two bilingual copy updates.
// No longer compare the 47 pages against a pre-release HTML fingerprint because
// every page deliberately gains its featured review immediately after the hero.
// Instead verify every route's canonical, noindex, call and review, including
// byte-identical canonical/alias output after normalizing chunk build hashes.
const groups = new Map();
for (const file of Object.keys(baseline)) {
  const match = file.match(/^(?:lp|landing|ad)\/([^/]+)\/index\.html$/);
  assert(match, 'Unrecognized paid URL: ' + file);
  const slug = match[1];
  const html = fs.readFileSync('dist/' + file, 'utf8');
  assert(html.includes('tel:+17542616528'), 'Business telephone missing: ' + file);
  assert.match(html, /<meta name="robots" content="noindex, follow"/, 'Paid noindex missing: ' + file);
  assert(html.includes('https://prolocksmith-tech.com/lp/' + slug + '/'), 'Canonical URL missing: ' + file);
  const hero = html.indexOf('class="paid-hero"');
  const proof = html.indexOf('class="paid-wrap paid-hero-proof"');
  const benefits = html.indexOf('id="paid-benefits"');
  assert(hero >= 0 && proof > hero && benefits > proof, 'Featured review must appear after hero, before benefits: ' + file);
  const bucket = groups.get(slug) || new Set();
  bucket.add(digest(html));
  groups.set(slug,bucket);
}
assert.equal(groups.size, 17, 'Unexpected number of paid page services');
for (const [slug, hashes] of groups) assert.equal(hashes.size, 1, 'Aliases differ for: ' + slug);
const keyHtml = fs.readFileSync('dist/lp/car-key-replacement/index.html', 'utf8');
assert(keyHtml.includes('Get a new car key made right at your location'), 'Requested headline missing');
assert(keyHtml.includes('No towing needed.'), 'Towing FAQ revision missing');
const fobHtml = fs.readFileSync('dist/lp/car-key-fob-programming/index.html', 'utf8');
assert(fobHtml.includes('Cut and program a key for your vehicle'), 'Requested fob service line missing');
for (const slug of ['truck-lockout', 'lock-repair']) {
  const html = fs.readFileSync('dist/lp/' + slug + '/index.html', 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, follow"/);
  assert(html.includes('https://prolocksmith-tech.com/lp/' + slug + '/'));
  assert(html.includes('tel:+17542616528'));
  assert(!fs.existsSync('dist/ad/' + slug + '/index.html'));
  assert(!fs.existsSync('dist/landing/' + slug + '/index.html'));
  assert(!fs.readFileSync('dist/sitemap.xml', 'utf8').includes('/lp/' + slug + '/'));
}
const localPaths = [
  '/lp/coral-springs/',
  '/lp/coral-springs/car-key-replacement/',
  '/lp/coral-springs/car-lockout/',
  '/lp/coral-springs/house-lockout/',
  '/lp/coral-springs/lock-rekeying/',
];
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
for (const pagePath of localPaths) {
  const file = 'dist' + pagePath + 'index.html';
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes('Coral Springs'), 'Localized copy missing: ' + pagePath);
  assert.match(html, /<meta name="robots" content="noindex, follow"/, 'Local PPC page must be noindex: ' + pagePath);
  assert(html.includes('https://prolocksmith-tech.com' + pagePath), 'Missing self-referencing canonical: ' + pagePath);
  assert(html.includes('tel:+17542616528'), 'Unmodified business telephone required: ' + pagePath);
  assert(html.indexOf('class="paid-hero"') < html.indexOf('class="paid-wrap paid-hero-proof"'), 'Review must follow hero: ' + pagePath);
  assert(!sitemap.includes('https://prolocksmith-tech.com' + pagePath), 'Paid page leaked into organic sitemap: ' + pagePath);
}
console.log('All original 47 paid URL contracts remain protected; 5 Coral Springs routes pass static SEO, review and phone checks.');
