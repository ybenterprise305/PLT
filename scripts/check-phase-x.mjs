import './check-real-media.mjs';
import './check-recent-job-experience.mjs';
// Phase X release summary: report the result of the existing authoritative quality checks.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const buildRoot = path.resolve('dist');
const inventory = JSON.parse(fs.readFileSync('src/generated/build-seo-inventory.json','utf8'));
const seo = JSON.parse(fs.readFileSync('src/generated/technical-seo-report.json','utf8'));
const pages = inventory.pages;
const paid = pages.filter(page => page.type === 'paid');
const organic = pages.filter(page => page.indexable);
const geographic = pages.filter(page => page.indexable && /^\/(?:es\/)?service-areas(?:\/|$)/.test(page.path));
const requiredPaid = ['car-lockout','house-lockout','car-key-replacement','lost-car-keys','car-key-fob-programming','emergency-locksmith'];
const toHtml = page => path.join(buildRoot,page.path,'index.html');
assert.equal(paid.length,77,'Expected 47 regional + 30 local paid routes');
assert.equal(organic.length,283,'Unexpected organic-page inventory: review and explicitly update expected baseline when approved');
assert.deepEqual(organic.filter(page => page.page === 'RecentJobsPage').map(page => page.path).sort(), ['/es/recent-jobs', '/recent-jobs'], 'Only the two authorized Recent Jobs pages are expected in the added page family');
assert.equal(geographic.length,184,'Unexpected geographic-page inventory');
for (const slug of requiredPaid) {
  const p = paid.find(page => page.path === '/lp/' + slug);
  assert(p, 'Missing active advertising destination: ' + slug);
  const html = fs.readFileSync(toHtml(p),'utf8');
  assert(/<meta\b[^>]*name="robots"[^>]*content="[^"]*\bnoindex\b/i.test(html),'Paid noindex missing: '+slug);
  assert(html.includes('tel:+17542616528'),'Original call destination missing: '+slug);
}
assert.equal(seo.summary.errors,0,'Existing technical SEO check has failures');
assert.equal(seo.summary.internalLinks.broken,0,'Internal link break detected');
assert.equal(seo.summary.internalLinks.redirected,0,'Internal link unexpectedly redirects');
assert.equal(seo.summary.orphaned,0,'Orphaned organic pages found');

const summaries = paid.map(page=>{
  const body = fs.readFileSync(toHtml(page),'utf8');
  return {path:page.path,sha256:crypto.createHash('sha256').update(body).digest('hex')};
});
const report = {
  generatedAt: new Date().toISOString(),
  gitSha: process.env.GITHUB_SHA || 'local',
  metrics: {
    organicPages:organic.length,
    paidPages:paid.length,
    geographicPages:geographic.length,
    internalLinks:seo.summary.internalLinks.links,
    brokenLinks:seo.summary.internalLinks.broken,
    redirectedLinks:seo.summary.internalLinks.redirected,
    orphanedPages:seo.summary.orphaned,
    seoWarnings:seo.summary.advisories,
    trackedPaidDestinations:requiredPaid.length
  },
  paidHtmlHashes:summaries,
  note:'Hashes are per-release evidence, not a comparison with prior production. Functional browser and mocked tracking checks run separately in CI.'
};
fs.mkdirSync('reports',{recursive:true});
fs.writeFileSync('reports/phase-x-quality.json',JSON.stringify(report,null,2)+'\n');
const lines = [
  '### Phase X build quality report','',
  '| Check | Result |','| --- | ---: |',
  '| Indexable organic pages | '+organic.length+' |',
  '| Paid landing pages (noindex) | '+paid.length+' |',
  '| Geographic routes | '+geographic.length+' |',
  '| Internal links | '+seo.summary.internalLinks.links+' |',
  '| Broken / redirected links | '+seo.summary.internalLinks.broken+' / '+seo.summary.internalLinks.redirected+' |',
  '| Orphaned indexable pages | '+seo.summary.orphaned+' |',
  '| Registered ad destinations | '+requiredPaid.length+' |',
  '',
  'All listed inventory and link assertions passed. Browser and tracking results are reported by separate CI steps.',
].join('\n');
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,lines+'\n');
console.log(lines);
