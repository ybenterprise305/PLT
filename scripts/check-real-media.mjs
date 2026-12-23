
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {parse} from 'parse5';
import sharp from 'sharp';
const all=await readdir('dist',{recursive:true});
const htmls=all.filter(p=>p.endsWith('index.html')||p==='404.html');
const allowed=/^\/(?:brand\/pro-locksmith-tech-(?:128\.webp|(?:48|180|192|512)\.png)|real-service-media\/[a-z0-9-]+-\d+\.webp|home-images\/mobile-van-real-\d+\.(?:webp|avif)|ppc-images\/[a-z0-9-]+-v3-(?:480|960)\.webp|recent-jobs-media\/[a-z0-9-]+\.webp)$/;
const refs=new Set();
let count=0, paid=0,sp=0;
const walk=n=>[n,...(n.childNodes??[]).flatMap(walk)];
const attrs=n=>Object.fromEntries((n.attrs??[]).map(a=>[a.name,a.value]));
for(const file of htmls){
 const text=await readFile('dist/'+file,'utf8');
 const nodes=walk(parse(text));
 if(file.startsWith('es/'))sp++;
 for(const n of nodes) {
  const a=attrs(n);
  const vals=[];
  if(n.tagName==='img'){
   vals.push(a.src,...(a.srcset??'').split(',').map(p=>p.trim().split(/\s+/)[0]).filter(Boolean));
   if(a.src?.includes('/ppc-images/'))paid++;
   assert(a.src && (a.src.includes('/brand/pro-locksmith-tech-') || a.alt?.trim()), 'Missing actual photo alt: '+file+' '+a.src);
   count++;
  }
  if(n.tagName==='source'&&a.srcset)vals.push(...a.srcset.split(',').map(p=>p.trim().split(/\s+/)[0]));
  if(n.tagName==='link'&&a.as==='image'&&a.imagesrcset) vals.push(...[a.href,...a.imagesrcset.split(',').map(p=>p.trim().split(/\s+/)[0])].filter(Boolean));
  if(n.tagName==='video'&&a.poster) vals.push(a.poster);
  for(const ref of vals.filter(Boolean)){
   assert(allowed.test(ref),'Unapproved public photo reference: '+file+' '+ref);
   refs.add(ref);
  }
  if(n.tagName==='meta'&&['og:image','twitter:image'].includes(a.property??a.name))assert.equal(a.content,'https://prolocksmith-tech.com/brand/share-real.png');
  if(n.tagName==='script'&&a.type==='application/ld+json') {
    const json=JSON.parse(n.childNodes?.[0]?.value??'{}');
    if(json.image){const im=typeof json.image==='string'?json.image:null;if(im)assert(allowed.test(new URL(im).pathname),'Non-real article image: '+im)}
  }
 }
}
for(const ref of refs) {
 const p='dist'+ref;
 await stat(p);
 if(ref.includes('/brand/'))continue;
 const meta=await sharp(p).metadata();
 assert(!meta.exif&&!meta.iptc&&!meta.xmp,'Photo metadata found: '+ref);
}
assert.equal(paid,77,'Expected 77 paid hero documents');
console.log(JSON.stringify({documents:htmls.length,spanishDocuments:sp,paidHeroDocuments:paid,renderedImages:count,distinctApprovedMediaRefs:refs.size,photoMetadata:'none'}));
