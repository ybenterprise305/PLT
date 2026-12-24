import assert from 'node:assert/strict';
import fs from 'node:fs';

const { pages, redirects } = JSON.parse(fs.readFileSync('src/generated/build-seo-inventory.json', 'utf8'));
const legacy = redirects.flatMap(([from, to]) => [from, from + '/'].map(source => source + ' ' + to + ' 301'));
const seen = new Set(legacy.map(line => line.split(' ')[0]));
const rules = [];
for (const page of pages) {
  if (!page.indexable || page.path === '/') continue;
  const source = page.path;
  const target = new URL(page.canonical);
  assert(page.sitemap && /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(source), source);
  assert(!/^\/(?:es\/)?(?:lp|landing|ad)(?:\/|$)/.test(source), source);
  assert.equal(target.href, 'https://prolocksmith-tech.com' + source + '/');
  assert(!seen.has(source) && !seen.has(source + '/'), source);
  assert(fs.existsSync('dist' + source + '/index.html'), source);
  seen.add(source);
  rules.push(source + ' ' + source + '/ 301');
}
assert(rules.length && seen.size <= 2000);
const file = 'dist/_redirects';
const original = legacy.join('\n') + '\n';
const result = original + rules.join('\n') + '\n';
const existing = fs.readFileSync(file, 'utf8');
assert(existing === original || existing === result, 'Unexpected redirect rules. Review before building.');
fs.writeFileSync(file, result);
console.log('Permanent organic redirects:', rules.length);
