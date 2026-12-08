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
const cities = [
  ['coral-springs', 'Coral Springs'], ['parkland', 'Parkland'], ['coconut-creek', 'Coconut Creek'],
  ['margate', 'Margate'], ['local', 'North Broward'],
];
const services = ['', 'car-key-replacement/', 'lost-car-keys/', 'car-lockout/', 'house-lockout/', 'lock-rekeying/'];
const localPaths = cities.flatMap(([slug, city]) => services.map(service => ({
  pagePath: '/lp/' + slug + '/' + service, city, slug,
})));
assert.equal(localPaths.length, 30);
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
for (const { pagePath, city, slug } of localPaths) {
  const file = 'dist' + pagePath + 'index.html';
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes('data-paid-city="' + slug + '"'), 'City tracking marker missing: ' + pagePath);
  assert(html.includes('Mobile locksmith · ' + city), 'Localized copy missing: ' + pagePath);
  assert.match(html, /<meta name="robots" content="noindex, follow"/, 'Local PPC page must be noindex: ' + pagePath);
  assert(html.includes('https://prolocksmith-tech.com' + pagePath), 'Missing self-referencing canonical: ' + pagePath);
  assert(html.includes('tel:+17542616528'), 'Unmodified business telephone required: ' + pagePath);
  if (pagePath.endsWith('/lost-car-keys/')) {
    assert(html.includes('All Keys Lost? Get a Replacement Today!'), 'Urgent lost-key headline missing: ' + pagePath);
    assert(html.includes('No original key? No tow needed.'), 'No-original and no-tow message missing: ' + pagePath);
    assert.match(html, /class="paid-hero-proof paid-hero-inline-proof"[^>]*><figure[^>]*data-paid-review="Shai Mengelgrein"/, 'Verified lost-key review must be beside the hero CTA: ' + pagePath);
  } else {
    assert(html.indexOf('class="paid-hero"') < html.indexOf('class="paid-wrap paid-hero-proof"'), 'Review must follow hero: ' + pagePath);
  }
  assert(!sitemap.includes('https://prolocksmith-tech.com' + pagePath), 'Paid page leaked into organic sitemap: ' + pagePath);
}
const requiredLocalCopy = [
  ['/lp/coral-springs/', 'Your Local Coral Springs Locksmith', 'Call Your Local Locksmith', 'Which locksmith services do you offer in Coral Springs?'],
  ['/lp/coral-springs/car-key-replacement/', 'Get a New Car Key Made at Your Location in Coral Springs', 'Call for a New Car Key', 'Can you make a car key without the original?'],
  ['/lp/coral-springs/car-lockout/', 'Locked Out of Your Car in Coral Springs?', 'Call for Car Lockout Help', 'Can you unlock an SUV or pickup?'],
  ['/lp/coral-springs/house-lockout/', 'Locked Out of Your Home in Coral Springs?', 'Call for House Lockout Help', 'Do you help with apartment and condo lockouts?'],
  ['/lp/coral-springs/lock-rekeying/', 'Rekey Your Locks in Coral Springs', 'Call for Lock Rekeying', 'What does rekeying do?'],
];
for (const [pagePath, headline, cta, faq] of requiredLocalCopy) {
  const html = fs.readFileSync('dist' + pagePath + 'index.html', 'utf8');
  assert(html.includes(headline), 'Incorrect city-specific headline on ' + pagePath);
  assert(html.includes(cta), 'Incorrect city-specific CTA on ' + pagePath);
  assert(html.includes(faq), 'Incorrect local FAQ on ' + pagePath);
  if (pagePath === '/lp/coral-springs/') {
    assert(html.includes('data-paid-intent="planned"'), 'General page must not inherit emergency-only intent');
    assert(html.includes('Need a locksmith in Coral Springs?'), 'General final CTA must not be residential-only');
    assert(html.includes('Based in Coral Springs'), 'Coral Springs base messaging missing');
    assert(!html.includes('Mobile locksmith service in Coral Springs since 2000.'), 'Avoid implying local service history not independently verified');
    assert(!html.includes('Call Now for Emergency Locksmith Service'), 'General page inherited emergency CTA');
  }
}
console.log('All original 47 paid URL contracts remain protected; 30 localized and neutral routes pass static SEO, review, phone and localized content checks.');
