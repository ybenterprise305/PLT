/** Build-time service-image optimizer.
 * Source PNG originals remain in Git. Only responsive WebP derivatives ship to clients.
 * This reduces 12 ~2.5MB source images to small, correctly sized and cached assets.
 */
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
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

/** Paid hero images: individual photorealistic masters for the approved services.
 * The prior lightweight atlas remains as a fallback ONLY for pages without a
 * reviewed standalone master. Do not upscale or sharpen its low-detail tiles.
 * Preserve the existing -480.webp and -960.webp URLs and paid JSX unchanged.
 * These are AI-generated illustrative scenes, not real customer job evidence.
 */
const ppcSlugs = [
 'car-lockout','car-key-replacement','house-lockout','lock-rekeying','commercial-locksmith',
 'emergency-locksmith','smart-lock-installation','ignition-repair','broken-key-extraction','deadbolt-installation',
 'lock-change','safe-lockout','storage-unit-lockout','car-key-fob-programming','lost-car-keys',
];
const masterDir = path.resolve('src/assets/images/ppc-hero-masters');
const masterNames = new Set((await readdir(masterDir)).filter(name => name.endsWith('.webp')));
const atlasFile = path.resolve('src/assets/images/ppc_photo_atlas.webp');
const atlasSize = await sharp(atlasFile).metadata();
if (!atlasSize.width || !atlasSize.height) throw new Error('PPC atlas dimensions are missing');
const tileWidth = Math.floor(atlasSize.width / 5);
const tileHeight = Math.floor(atlasSize.height / 3);
const ppcDir = path.resolve('public/ppc-images');
await mkdir(ppcDir, { recursive: true });
let ppcTotal = 0;
let curatedCount = 0;
for (const [i, slug] of ppcSlugs.entries()) {
  const masterName = slug + '.webp';
  const isCurated = masterNames.has(masterName);
  if (isCurated) curatedCount++;
  const col = i % 5;
  const row = Math.floor(i / 5);
  const extract = { left: col * tileWidth, top: row * tileHeight, width: tileWidth, height: tileHeight };
  const source = isCurated ? path.join(masterDir, masterName) : atlasFile;
  const masterMetadata = isCurated ? await sharp(source).metadata() : null;
  if (isCurated && (masterMetadata.width < 1200 || masterMetadata.height < 800)) {
    throw new Error('Standalone PPC hero must have at least 1200x800 source pixels: ' + slug);
  }
  for (const [width, quality] of [[480, isCurated ? 79 : 69], [960, isCurated ? 83 : 73]]) {
    const target = path.join(ppcDir, slug + '-' + width + '.webp');
    const output = isCurated ? sharp(source) : sharp(source).extract(extract);
    await output
      .resize({ width, height: Math.round(width * 11 / 16), fit: 'cover', kernel: 'lanczos3' })
      .webp({ quality, effort: 5 })
      .toFile(target);
    ppcTotal += (await stat(target)).size;
  }
}
for (const masterName of masterNames) {
  if (!ppcSlugs.includes(masterName.slice(0, -5))) throw new Error('Unrecognized standalone PPC master: ' + masterName);
}
console.log('Generated ' + ppcSlugs.length + ' unique PPC scenes (' + curatedCount + ' individual high-detail masters; '
  + (ppcSlugs.length - curatedCount) + ' existing atlas fallbacks), responsive WebP total '
  + (ppcTotal/1048576).toFixed(2) + ' MB');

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
