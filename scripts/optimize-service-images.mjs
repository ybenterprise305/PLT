/** Build-time service-image optimizer.
 * Source PNG originals remain in Git. Only responsive WebP derivatives ship to clients.
 * This reduces 12 ~2.5MB source images to small, correctly sized and cached assets.
 */
import sharp from 'sharp';
import { readdir, mkdir, stat, copyFile } from 'node:fs/promises';
import path from 'node:path';

const inputDir = path.resolve('src/assets/images/services');
const outputDir = path.resolve('public/service-images');
await mkdir(outputDir,{recursive:true});
const names=(await readdir(inputDir)).filter(n=>n.endsWith('.png'));
if(names.length !== 12) throw new Error('Expected 12 dedicated PNG service images, found '+names.length);
let before=0,after=0;
for(const name of names){
  const src=path.join(inputDir,name);
  const base=name.slice(0,-4);
  const sourceBytes=(await stat(src)).size;
  before+=sourceBytes;
  for(const [width,tag,quality] of [[360,'360',65],[480,'480',66],[720,'720',68],[960,'960',70]]){
    const dest=path.join(outputDir,`${base}-${tag}.webp`);
    await sharp(src,{limitInputPixels:30000000})
      .rotate()
      .resize({width,withoutEnlargement:true})
      .webp({quality,effort:5})
      .toFile(dest);
    after+=(await stat(dest)).size;
  }
}
console.log('Optimized '+names.length+' service photos: '+(before/1048576).toFixed(1)+' MB originals -> '+(after/1048576).toFixed(1)+' MB total across WebP sizes');

// Paid hero masters are generated service illustrations. Only their responsive
// WebP derivatives are copied into the production build.
const ppcSlugs = [
  'car-lockout', 'car-key-replacement', 'house-lockout', 'lock-rekeying', 'commercial-locksmith',
  'emergency-locksmith', 'smart-lock-installation', 'ignition-repair', 'broken-key-extraction',
  'deadbolt-installation', 'lock-change', 'safe-lockout', 'storage-unit-lockout',
  'car-key-fob-programming', 'lost-car-keys', 'truck-lockout', 'lock-repair',
];
const masterDir = path.resolve('src/assets/images/ppc-hero-masters');
const masterNames = (await readdir(masterDir)).filter(name => name.endsWith('.webp')).sort();
const expectedNames = ppcSlugs.map(slug => slug + '.webp').sort();
if (masterNames.join('|') !== expectedNames.join('|')) {
  throw new Error('Every paid service needs its own master. Expected: ' + expectedNames.join(', '));
}
const ppcDir = path.resolve('public/ppc-images');
await mkdir(ppcDir, { recursive: true });
let ppcTotal = 0;
for (const slug of ppcSlugs) {
  const source = path.join(masterDir, slug + '.webp');
  const { width: nativeWidth, height: nativeHeight } = await sharp(source).metadata();
  if (nativeWidth < 1440 || nativeHeight < 990) {
    throw new Error('Paid hero requires at least 1440 × 990 source pixels: ' + slug);
  }
  for (const [width, quality] of [[480, 79], [960, 83]]) {
    const target = path.join(ppcDir, slug + '-v2-' + width + '.webp');
    await sharp(source)
      .resize({ width, height: Math.round(width * 11 / 16), fit: 'cover', kernel: 'lanczos3' })
      .webp({ quality, effort: 5 })
      .toFile(target);
    ppcTotal += (await stat(target)).size;
    // Keep the older asset URL working for cached pages and incoming links.
    if (slug !== 'truck-lockout' && slug !== 'lock-repair') {
      await copyFile(target, path.join(ppcDir, slug + '-' + width + '.webp'));
    }
  }
}
console.log('Generated ' + ppcSlugs.length + ' paid hero pairs from distinct masters, '
  + (ppcTotal / 1048576).toFixed(2) + ' MB across both sizes');

// Separate, smaller hero images are critical for mobile largest-contentful-paint.
const hero=path.resolve('src/assets/images/locksmith_van_clean_1790360598992.webp');
const heroDir=path.resolve('public/home-images');
await mkdir(heroDir,{recursive:true});
for (const [width,quality] of [[360,54],[480,55],[600,57],[720,58],[960,62]]) {
 const file=path.join(heroDir,'mobile-van-'+width+'.webp');
 await sharp(hero).rotate().resize({width,withoutEnlargement:true}).webp({quality,effort:6}).toFile(file);
 const avifFile=path.join(heroDir,'mobile-van-'+width+'.avif');
 await sharp(hero).rotate().resize({width,withoutEnlargement:true}).avif({quality:Math.max(36,quality-9),effort:5}).toFile(avifFile);
 console.log('Hero '+width+'px: WebP '+((await stat(file)).size/1024).toFixed(1)+' KiB, AVIF '+((await stat(avifFile)).size/1024).toFixed(1)+' KiB');
}

// Keep the original paid asset and derive a narrow variant from the same photograph.
await sharp(path.join(ppcDir, 'car-lockout-lishi.webp'))
  .resize({ width: 420, withoutEnlargement: true })
  .webp({ quality: 72, effort: 5 })
  .toFile(path.join(ppcDir, 'car-lockout-lishi-420.webp'));
