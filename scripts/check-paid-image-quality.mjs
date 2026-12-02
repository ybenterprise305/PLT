// Paid image QA: genuine responsive detail and an explicit, bounded file-size budget.
// Local-only: never dials, triggers ads, or changes tracking.
import assert from 'node:assert/strict';
import { stat, readdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';

const masterDir = path.resolve('src/assets/images/ppc-hero-masters');
const output = path.resolve('dist/ppc-images');
const enhanced = [
  'car-key-replacement','house-lockout','lock-rekeying','commercial-locksmith',
  'emergency-locksmith','smart-lock-installation','ignition-repair',
  'broken-key-extraction','deadbolt-installation','storage-unit-lockout',
  'car-key-fob-programming','lost-car-keys','car-lockout','lock-change','safe-lockout','truck-lockout','lock-repair'
];
const masters = (await readdir(masterDir)).filter(x => x.endsWith('.webp')).sort();
assert.deepEqual(masters,enhanced.map(x=>x+'.webp').sort(),'All upgraded services require a standalone original');
let responsiveBytes = 0;
const masterDigests = new Set();
for(const slug of enhanced){
  const master = await readFile(path.join(masterDir, slug + '.webp'));
  const source = await sharp(master).metadata();
  assert(source.format === 'webp' && source.width >= 1440 && source.height >= 990, slug + ': invalid format or insufficient native master resolution');
  masterDigests.add(createHash('sha256').update(master).digest('hex'));
  for(const width of [480,960]){
    const file = path.join(output,slug+'-v2-'+width+'.webp');
    const meta = await sharp(file).metadata();
    assert.equal(meta.format,'webp',file);
    assert.equal(meta.width,width,file);
    assert.equal(meta.height,Math.round(width*11/16),file);
    const { size } = await stat(file);
    assert(size>5000 && size<(width===480?110000:175*1024),slug+': responsive asset outside quality/speed guard');
    responsiveBytes+=size;
  }
}
assert.equal(masterDigests.size, enhanced.length, 'Each service requires a distinct master');
assert((await stat(path.join(output,'car-lockout-lishi.webp'))).size>0,'Protected car-lockout photo missing');
console.log(JSON.stringify({enhanced:enhanced.length,legacy:0,responsiveAssets:enhanced.length*2,totalResponsiveKilobytes:Math.round(responsiveBytes/1024),protectedCarLockout:true}));
