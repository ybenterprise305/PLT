import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { parse } from 'parse5';
const inventory = JSON.parse(readFileSync('src/generated/build-seo-inventory.json', 'utf8'));
const flat = node => [node, ...(node.childNodes ?? []).flatMap(flat)];
const attrs = node => Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
const text = node => node.value ?? (node.childNodes ?? []).map(text).join('');
const documentFor = path => flat(parse(readFileSync('dist/' + path.replace(/^\/|\/$/g, '') + '/index.html', 'utf8')));
const stem = '/recent-jobs';
const titles = new Set();
const paths = inventory.pages.filter(p => p.page === 'RecentJobDetailPage');
assert.equal(paths.length, 24, 'Expected 12 stories in English and Spanish');
for (const prefix of ['', '/es']) {
  const list = documentFor(prefix + stem);
  const images = list.filter(n => n.tagName === 'img' && attrs(n).src?.startsWith('/real-service-media/'));
  const videos = list.filter(n => n.tagName === 'video');
  const sources = list.filter(n => n.tagName === 'source' && attrs(n).type === 'video/mp4').map(n => attrs(n).src);
  assert.equal(images.length, 12);
  assert.equal(videos.length, 3);
  assert.deepEqual(sources, [
    '/recent-jobs-media/vehicle-key-fob-check.mp4',
    '/recent-jobs-media/key-cutting-machine.mp4',
    '/recent-jobs-media/full-mobile-locksmith-van-tour.mp4',
  ]);
  for (const node of videos) {
    const a = attrs(node);
    assert.equal(a.preload, 'none');
    assert(Object.hasOwn(a, 'controls') && !Object.hasOwn(a, 'muted') && !Object.hasOwn(a, 'autoplay'));
    assert(statSync('dist' + a.poster).isFile());
  }
  for (const page of paths.filter(p => p.path.startsWith(prefix + stem + '/'))) {
    const canon = new URL(page.canonical).pathname;
    assert(list.some(n => n.tagName === 'a' && attrs(n).href === canon), 'Gallery does not link to ' + canon);
    const doc = documentFor(page.path);
    const h1 = doc.find(n => n.tagName === 'h1');
    assert(h1 && !titles.has(text(h1)), 'Missing or duplicate story title: ' + page.path);
    titles.add(text(h1));
    assert(doc.some(n => n.tagName === 'link' && attrs(n).rel === 'canonical' && attrs(n).href === page.canonical));
    assert(doc.some(n => n.tagName === 'link' && attrs(n).hreflang === (page.language === 'en' ? 'es' : 'en')));
    const photos = doc.filter(n => n.tagName === 'img' && attrs(n).src?.startsWith('/real-service-media/'));
    assert.equal(photos.length, 4, page.path + ': lead and three related images required');
    assert.equal(new Set(photos.map(n => attrs(n).src)).size, 4);
    assert(photos.every(n => attrs(n).alt?.trim() && attrs(n).srcset?.split(', ').length === 3));
    assert.equal(doc.filter(n => n.tagName === 'dt').length, 2, 'Expected two questions: ' + page.path);
    assert.equal(doc.filter(n => n.tagName === 'dd').length, 2, 'Expected two direct answers: ' + page.path);
  }
}
function atoms(bytes, start = 0, end = bytes.length) {
  const array = [];
  for (let cursor = start; cursor + 8 <= end;) {
    const size = bytes.readUInt32BE(cursor);
    assert(size >= 8 && cursor + size <= end, 'Invalid MP4 box boundary');
    const type = bytes.toString('ascii', cursor + 4, cursor + 8);
    array.push({ type, start: cursor + 8, end: cursor + size });
    cursor += size;
  }
  return array;
}
const files = [['vehicle-key-fob-check', 10.033], ['key-cutting-machine', 11.335], ['full-mobile-locksmith-van-tour', 78.9]];
for (const [slug, duration] of files) {
  const bytes = readFileSync('dist/recent-jobs-media/' + slug + '.mp4');
  assert(bytes.length < 8 * 1024 * 1024, 'Playback file over budget: ' + slug);
  const outer = atoms(bytes);
  const moov = outer.find(box => box.type === 'moov');
  const mdat = outer.find(box => box.type === 'mdat');
  assert(moov && mdat && moov.start < mdat.start, 'MP4 must optimize startup: ' + slug);
  const inner = atoms(bytes, moov.start, moov.end);
  const mvhd = inner.find(box => box.type === 'mvhd');
  assert(mvhd && bytes[mvhd.start] === 0);
  const seconds = bytes.readUInt32BE(mvhd.start + 16) / bytes.readUInt32BE(mvhd.start + 12);
  assert(Math.abs(seconds - duration) < .2, 'Full duration not preserved: ' + slug);
  const handlers = inner.filter(box => box.type === 'trak').flatMap(trak => atoms(bytes, trak.start, trak.end))
    .filter(box => box.type === 'mdia').flatMap(mdia => atoms(bytes, mdia.start, mdia.end)).filter(box => box.type === 'hdlr')
    .map(hdlr => bytes.toString('ascii', hdlr.start + 8, hdlr.start + 12));
  assert(handlers.includes('soun') && handlers.includes('vide'), 'Original sound track missing: ' + slug);
}
let publicPages = 0;
for (const route of inventory.pages.filter(p => p.indexable && p.type !== 'legal')) {
  const doc = documentFor(route.path);
  const sections = doc.filter(n => n.tagName === 'section' && attrs(n).id === 'page-reviews');
  assert.equal(sections.length, 1, 'One dedicated customer review section expected: ' + route.path);
  assert(flat(sections[0]).some(n => attrs(n)['data-site-review']), 'No visible review cards: ' + route.path);
  if (['/', '/es'].includes(route.path)) {
    const carousel = sections[0];
    const count = Number(attrs(carousel)['data-featured-review-count']);
    assert(count >= 10 && count <= 15, 'Expected 10–15 featured carousel reviews: ' + route.path);
    const controls = flat(carousel).filter(n => n.tagName === 'button' && attrs(n)['aria-controls'] === 'carousel-review-slide');
    assert.equal(controls.length, 3, 'Expected accessible carousel rotation and paging controls: ' + route.path);
    assert(doc.some(n => n.tagName === 'a' && attrs(n).href === '#page-reviews'), 'Missing visible review jump link: ' + route.path);
  }
  publicPages++;
}
console.log('Verified the full videos and 24 job-story routes; found one review section on ' + publicPages + ' public pages.');
