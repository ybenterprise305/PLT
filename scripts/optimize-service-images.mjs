/** Build-time real-image optimizer.
 * Historical generated originals remain in Git history; none are used for publication.
 */
import sharp from 'sharp';
import { readdir, mkdir, stat, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const sourceDir = path.resolve('public/real-service-media');
const outputDir = path.resolve('public/service-images');
await mkdir(outputDir, { recursive: true });
// Keep the twelve legacy URLs resolving, but source them only from vetted real photographs.
const serviceStems = {
  'emergency-lockout-service': 'residential-entry-handle-and-deadbolt',
  'residential-locksmith': 'residential-entry-handle-and-deadbolt',
  'commercial-locksmith': 'commercial-door-lock-hardware',
  'automotive-locksmith': 'mobile-locksmith-at-vehicle',
  'lock-repair': 'entry-door-lock-hardware',
  'lock-replacement': 'satin-deadbolt-and-door-hardware',
  'lock-rekeying': 'lock-rekeying-at-workbench',
  'key-duplication': 'actual-key-cutting-machine',
  'key-replacement': 'kia-car-key-fobs',
  'lock-installation': 'keypad-deadbolt-on-door',
  'security-hardware': 'electronic-door-lever',
  'emergency-locksmith-service': 'mobile-locksmith-van-workbench',
};
for (const [slug, stem] of Object.entries(serviceStems)) {
  for (const width of [360, 480, 720, 960]) {
    await copyFile(path.join(sourceDir, stem + '-' + width + '.webp'), path.join(outputDir, slug + '-' + width + '.webp'));
  }
}
console.log('Generated legacy service-image aliases from 12 verified-real image mappings.');

// Paid hero masters are real owner-captured photographs. Only their responsive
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
    const target = path.join(ppcDir, slug + '-v3-' + width + '.webp');
    const limit = width === 480 ? 109999 : 170 * 1024;
    let encoded;
    for (let q = quality; q >= 65; q -= 3) {
      encoded = await sharp(source)
        .resize({ width, height: Math.round(width * 11 / 16), fit: 'cover', kernel: 'lanczos3' })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (encoded.length <= limit) break;
    }
    if (!encoded || encoded.length > limit) throw new Error('Paid hero exceeds responsive image budget: ' + slug);
    await writeFile(target, encoded);
    ppcTotal += (await stat(target)).size;
    await copyFile(target, path.join(ppcDir, slug + '-v2-' + width + '.webp'));
    // Keep the older asset URL working for cached pages and incoming links.
    if (slug !== 'truck-lockout' && slug !== 'lock-repair') {
      await copyFile(target, path.join(ppcDir, slug + '-' + width + '.webp'));
    }
  }
}
console.log('Generated ' + ppcSlugs.length + ' paid hero pairs from distinct masters, '
  + (ppcTotal / 1048576).toFixed(2) + ' MB across both sizes');

// Separate, smaller hero images are critical for mobile largest-contentful-paint.
const hero=path.resolve('src/assets/images/actual-mobile-workshop.webp');
const heroDir=path.resolve('public/home-images');
await mkdir(heroDir,{recursive:true});
for (const [width,quality] of [[360,54],[480,55],[600,57],[720,58],[960,62]]) {
 const file=path.join(heroDir,'mobile-van-real-'+width+'.webp');
 await sharp(hero).rotate().resize({width,withoutEnlargement:true}).webp({quality,effort:6}).toFile(file);
 const avifFile=path.join(heroDir,'mobile-van-real-'+width+'.avif');
 await sharp(hero).rotate().resize({width,withoutEnlargement:true}).avif({quality:Math.max(36,quality-9),effort:5}).toFile(avifFile);
 await copyFile(file, path.join(heroDir,'mobile-van-'+width+'.webp'));
 await copyFile(avifFile, path.join(heroDir,'mobile-van-'+width+'.avif'));
 console.log('Hero '+width+'px: WebP '+((await stat(file)).size/1024).toFixed(1)+' KiB, AVIF '+((await stat(avifFile)).size/1024).toFixed(1)+' KiB');
}

// Keep the original paid asset and derive a narrow variant from the same photograph.
await sharp(path.join(ppcDir, 'car-lockout-lishi.webp'))
  .resize({ width: 420, withoutEnlargement: true })
  .webp({ quality: 72, effort: 5 })
  .toFile(path.join(ppcDir, 'car-lockout-lishi-420.webp'));
