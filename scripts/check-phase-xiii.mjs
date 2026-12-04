// Phase XIII independent build attestation (no network, no customer data, no live actions).
// Re-checks release-critical facts without altering generated site files.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root=path.resolve('dist');
const records=JSON.parse(fs.readFileSync('src/generated/build-seo-inventory.json','utf8'));
const seo=JSON.parse(fs.readFileSync('src/generated/technical-seo-report.json','utf8'));
const expectedPaid=['car-lockout','house-lockout','car-key-replacement','lost-car-keys','car-key-fob-programming','emergency-locksmith'];
const pages=records.pages;
const indexed=pages.filter(p=>p.indexable);
const paid=pages.filter(p=>p.type==='paid');
const geographical=indexed.filter(p=>/^\/(?:es\/)?service-areas(?:\/|$)/.test(p.path));
assert.equal(indexed.length,235,'Organic URL inventory differs from approved baseline');
assert.equal(paid.length,52,'Paid landing-page inventory differs from approved 47 regional + 5 Coral Springs variants');
assert.equal(geographical.length,162,'Local URL inventory differs from approved baseline');
assert.equal(seo.summary.errors,0,'Technical SEO checks reported errors');
assert.equal(seo.summary.internalLinks.broken,0,'Broken internal links');
assert.equal(seo.summary.internalLinks.redirected,0,'Internal redirects');
assert.equal(seo.summary.orphaned,0,'Orphaned organic pages');

const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const listed=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
assert.equal(listed.size,indexed.length,'Sitemap entry count differs from indexable content');
const sourceIdentity='https://prolocksmith-tech.com';
for(const page of indexed){
  assert(listed.has(page.canonical),'Indexable route missing in sitemap: '+page.path);
  assert.equal(page.canonical,sourceIdentity+(page.path.endsWith('/') ? page.path : page.path+'/'),'Unexpected canonical: '+page.path);
}
const outputPaidHashes={};
for(const page of paid){
  const file=path.join(root,page.path,'index.html');
  const html=fs.readFileSync(file,'utf8');
  assert.match(html,/<meta\b[^>]*name="robots"[^>]*content="[^"]*\bnoindex\b/i,'Paid robots directive missing: '+page.path);
  assert(!listed.has(sourceIdentity+(page.path.endsWith('/') ? page.path : page.path+'/')),'Paid URL accidentally in sitemap: '+page.path);
  assert(html.includes('tel:+17542616528'),'Base phone missing from paid route: '+page.path);
  outputPaidHashes[page.path]=crypto.createHash('sha256').update(html).digest('hex');
}
for(const slug of expectedPaid) assert(Object.hasOwn(outputPaidHashes,'/lp/'+slug),'Active ad destination missing: '+slug);
const headers=fs.readFileSync(path.join(root,'_headers'),'utf8');
assert.match(headers,/X-Robots-Tag:\s*noindex/i,'Preview index protection missing');
assert.match(headers,/X-Content-Type-Options:\s*nosniff/i,'Static security header missing');
assert.match(headers,/Content-Security-Policy:/i,'Static CSP not configured');
const routes=fs.readFileSync(path.join(root,'_redirects'),'utf8');
assert(records.redirects?.length>=1,'Generated legacy redirects missing');
for(const [from,to] of records.redirects){
  assert(routes.includes(from+' '+to+' 301'),'Legacy redirect missing: '+from);
}
assert(fs.existsSync(path.join(root,'404.html')),'Real 404 document missing');

const allFiles=[];
function scan(directory=''){
  for(const item of fs.readdirSync(path.join(root,directory),{withFileTypes:true})){
    const rel=path.posix.join(directory,item.name);
    if(item.isDirectory())scan(rel);
    else if(item.isFile())allFiles.push(rel);
  }
}
scan();
allFiles.sort();
const releaseHash=crypto.createHash('sha256');
for(const rel of allFiles){
  releaseHash.update(rel);releaseHash.update('\0');
  releaseHash.update(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,rel))).digest('hex'));
  releaseHash.update('\n');
}
const report={
  schema:'phase-xiii-independent-build-audit-v1',
  git_sha:process.env.GITHUB_SHA||'local',
  scope:'local compiled assets only; not live Cloudflare, index status, revenue, or real customer calls',
  evidence:{
    indexable_pages:indexed.length,
    geographic_pages:geographical.length,
    paid_noindex_pages:paid.length,
    active_paid_destinations:expectedPaid.length,
    sitemap_entries:listed.size,
    redirects:records.redirects.length,
    broken_internal_links:seo.summary.internalLinks.broken,
    redirected_internal_links:seo.summary.internalLinks.redirected,
    orphaned_indexable_pages:seo.summary.orphaned,
    seo_warnings:seo.summary.advisories,
    build_file_count:allFiles.length,
    compiled_asset_digest_sha256:releaseHash.digest('hex'),
    paid_html_digest_sha256:outputPaidHashes
  },
  limitations:[
    'Local build checks cannot establish deployed Cloudflare version or live response headers.',
    'Mock forwarding checks are not live connected-call or conversion evidence.',
    'Indexable/canonical checks do not establish actual Google indexing or ranking.',
    'PageSpeed, manual keyboard/screen-reader audit, account settings, off-site directory statuses and source-to-revenue joins require separate evidence.'
  ]
};
fs.mkdirSync('reports',{recursive:true});
fs.writeFileSync('reports/phase-xiii-acceptance.json',JSON.stringify(report,null,2)+'\n');
console.log('Phase XIII independent compiled-asset acceptance:',JSON.stringify({
  indexable:indexed.length,geographic:geographical.length,paid:paid.length,files:allFiles.length,
  artifact_digest:report.evidence.compiled_asset_digest_sha256,errors:0
}));
