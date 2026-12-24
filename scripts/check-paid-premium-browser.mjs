import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const origin = process.env.BASE_URL || 'http://127.0.0.1:4173';
const captures = process.env.PAID_CAPTURE_DIR;
const axe = process.env.PAID_AXE_PATH;
const inventory = JSON.parse(await readFile('src/generated/build-seo-inventory.json', 'utf8'));
const routes = inventory.pages.filter(page => page.type === 'paid');
assert.equal(routes.length, 77);
assert.equal(routes.filter(page => page.path.startsWith('/lp/')).length, 47);
if (captures) await mkdir(captures, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
try {
  const widths = [[320, 568], [390, 844], [768, 1024], [1440, 900]];
  await Promise.all(widths.map(async ([width, height]) => {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width === 390 ? 2 : 1 });
    await context.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const page = await context.newPage();
    for (const record of routes) {
      const url = record.path + (record.path.endsWith('/') ? '' : '/');
      const note = url + ' at ' + width + 'px';
      const response = await page.goto(origin + url);
      assert.match(await response.text(), /rel="stylesheet"[^>]*href="\/assets\/AdLandingPage-[\w-]+\.css"/, note + ' missing first-paint stylesheet');
      assert.equal(response.status(), 200, note);
      assert.equal(new URL(page.url()).pathname, url, note);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), record.canonical, note);
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /\bnoindex\b/, note);
      assert.equal(await page.locator('h1').count(), 1, note);
      assert.equal(await page.locator('#root a[href="tel:+17542616528"]').count(), 4, note);
      assert.equal(await page.locator('main input, main select, main form').count(), 0, note);
      const hero = await page.locator('[data-paid-cta=ppc_hero_call]').boundingBox();
      assert(hero && hero.y + hero.height <= height - (width < 1024 ? 70 : 0), note + ' hero call below fold');
      const trust = page.locator('.paid-call-trust');
      assert.equal(await trust.count(), 1, note + ' missing or repeated call trust copy');
      assert(await trust.evaluate(node => node.previousElementSibling?.getAttribute('data-paid-cta') === 'ppc_hero_call'), note + ' trust copy must follow the hero call button');
      assert.equal(await trust.locator('a').getAttribute('href'), 'https://maps.google.com/maps?cid=16992150185739281311', note + ' wrong Google review destination');
      assert.match(await trust.textContent(), /Read our Google reviews.*Call for pricing and an estimated arrival time\./, note + ' missing qualified trust copy');
      if (width === 390) {
        const rating = await trust.locator('a').boundingBox();
        assert(rating && rating.y + rating.height <= height - 70, note + ' rating is behind sticky call bar');
      }
      const sticky = page.locator('.paid-sticky');
      assert.equal(await sticky.isVisible(), width < 1024, note);
      if (width < 1024) assert.equal(await sticky.evaluate(node => getComputedStyle(node).position), 'fixed', note);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), note + ' horizontal overflow');

      const segments = url.split('/').filter(Boolean);
      const localCities = new Map([
        ['coral-springs', 'Coral Springs'], ['parkland', 'Parkland'], ['coconut-creek', 'Coconut Creek'],
        ['margate', 'Margate'], ['local', 'North Broward'],
      ]);
      const cityName = localCities.get(segments[1]);
      const slug = cityName ? (segments[2] || 'emergency-locksmith') : segments[1];
      const captureId = cityName ? segments[1] + '-' + slug : slug;
      const localLostKeys = Boolean(cityName) && slug === 'lost-car-keys';
      if (slug === 'lost-car-keys') assert.equal(await page.locator('h1').innerText(), 'Lost your only car key' + (cityName ? ' in ' + cityName : '') + '?', note);
      if (cityName) {
        assert.equal(await page.locator('.paid-page').getAttribute('data-paid-city'), segments[1], note);
        if (!localLostKeys) assert((await page.locator('h1').innerText()).includes(cityName), note);
        assert((await page.locator('.paid-eyebrow').innerText()).includes(cityName), note);
      }
      assert.equal(await page.locator('.paid-hero-image figcaption').count(), 0, note);
      const photo = page.locator('.paid-hero-image img');
      const picture = await photo.evaluate(async node => {
        await node.decode();
        return {
          source: new URL(node.currentSrc).pathname,
          width: node.naturalWidth, height: node.naturalHeight,
          box: node.getBoundingClientRect().toJSON(),
        };
      });
      assert(picture.width > 0 && picture.box.height > 0, note + ' missing hero image');
      assert(Math.abs(picture.box.width / picture.box.height - picture.width / picture.height) < 0.015, note + ' hero crop or distortion');
      const full = '/ppc-images/' + slug + '-v3-960.webp';
      assert.equal(await photo.getAttribute('src'), full, note);
      assert((await photo.getAttribute('alt'))?.trim(), note + ' missing descriptive alt');
      assert.equal(picture.source, width === 320 ? full.replace('-960.webp', '-480.webp') : full, note + ' incorrect responsive source');
      if (width < 1024) {
        assert(await photo.evaluate(node => {
          node.scrollIntoView({ block: 'center', behavior: 'instant' });
          const box = node.getBoundingClientRect();
          return [box.top + 4, box.bottom - 4].every(y =>
            document.elementFromPoint(box.left + box.width / 2, y) === node
          );
        }), note + ' hero image cannot be viewed clear of the sticky call bar');
      }
      const heroProof = localLostKeys
        ? page.locator('.paid-hero .paid-hero-inline-proof')
        : page.locator('main > .paid-hero-proof');
      assert.equal(await heroProof.count(), 1, note + ' featured review missing');
      assert.equal(await page.locator('main > section').first().getAttribute('class'), 'paid-hero', note);
      if (localLostKeys) {
        assert.equal(await heroProof.locator('[data-paid-review]').getAttribute('data-paid-review'), 'Shai Mengelgrein', note);
        assert(await heroProof.evaluate(node => node.previousElementSibling?.classList.contains('paid-call-trust')), note + ' lost-key proof must immediately follow the hero trust copy');
      } else {
        assert.equal(await page.locator('.paid-hero > .paid-wrap .paid-review').count(), 0, note + ' featured review appears above hero image');
        assert(await heroProof.evaluate(node => node.previousElementSibling?.classList.contains('paid-hero')), note + ' featured review must immediately follow hero');
      }
      const reviews = await page.locator('[data-paid-review]').evaluateAll(cards => cards.map(card => card.getAttribute('data-paid-review')));
      assert(reviews.length >= 2 && reviews.length <= 3 && new Set(reviews).size === reviews.length, note);
      const faq = page.locator('.paid-faq details');
      assert((await faq.count()) >= 2 && (await faq.count()) <= 4, note);
      await faq.first().locator('summary').press('Enter');
      assert.equal(await faq.first().getAttribute('open'), '', note);
      await faq.first().locator('summary').press('Space');
      assert.equal(await faq.first().getAttribute('open'), null, note);
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      assert(await page.locator('.paid-footer nav a').last().evaluate(link => {
        const box = link.getBoundingClientRect();
        return link.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      }), note + ' sticky obscures footer');

      if (slug === 'car-key-replacement') {
        assert.equal(await page.locator('.paid-hero-proof [data-paid-review]').getAttribute('data-paid-review'), 'Ben A', note);
        assert.deepEqual(reviews, ['Ben A', 'ROBERTO YOUNG', 'Roger Celler'], note);
        assert.match(await page.locator('#paid-tow').textContent(), /Before you arrange a tow/, note);
        assert(await page.locator('#paid-key-types').isVisible(), note);
        assert.equal(await page.getByText('If the vehicle needs to be present', { exact: false }).count(), 0, note);
      }
      if (slug === 'lost-car-keys') assert.deepEqual(reviews, ['Shai Mengelgrein', 'Denis Gundogan', 'Tyrique Lombar'], note);
      if (slug === 'car-lockout') assert.equal(reviews[0], 'michelet silien', note);
      if (slug === 'car-key-fob-programming') assert.equal(reviews[0], 'Jennifer Julien', note);
      if (slug === 'house-lockout') assert.equal(reviews[0], 'max katz', note);
      if (slug === 'truck-lockout') assert.equal(reviews[0], 'Jacob Maman', note);
      if (slug === 'lock-repair') assert.equal(reviews[0], 'Leilani Winterdaal', note);
      if (axe && url.startsWith('/lp/')) {
        await page.addScriptTag({ path: axe });
        const violations = await page.evaluate(async () => (await window.axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        })).violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]));
        assert.deepEqual(violations, [], note);
      }
      if (captures && url.startsWith('/lp/')) {
        await page.evaluate(() => document.activeElement.blur());
        await photo.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await photo.screenshot({ path: join(captures, captureId + '-' + width + '.jpg'), type: 'jpeg', quality: 88 });
        if (slug === 'car-key-replacement') {
          await page.evaluate(() => scrollTo(0, 0));
          // Show the sticky bar once at the bottom of the full-page still.
          await page.screenshot({
            path: join(captures, 'full-' + width + '.jpg'),
            type: 'jpeg', quality: 85, fullPage: true,
            style: '.paid-page { position: relative; } .paid-sticky { position: absolute; }',
          });
        }
      }
    }
    for (const route of routes.filter(r => r.path.split('/').filter(Boolean)[0] === 'lp' && ['local', 'parkland', 'coconut-creek', 'coral-springs', 'margate'].includes(r.path.split('/')[2]))) {
      await page.goto(origin + route.path.replace(/\/?$/, '/') + '?lang=es');
      const trust = page.locator('.paid-call-trust');
      await trust.getByText('Ver reseñas en Google', { exact: true }).waitFor();
      assert.match(await trust.textContent(), /Llame para consultar el precio y la hora estimada de llegada/);
      assert.doesNotMatch(await trust.textContent(), /Pregunte si podemos mejorarlo|5 de 5/);
      assert.equal(await page.locator('[data-paid-cta=ppc_hero_call]').getAttribute('href'), 'tel:+17542616528');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route.path);
      assert.match(await page.locator('h1').innerText(), /¿|Llaves|Cerrajero|Cambio/);
    }
    console.log(`All ${routes.length} premium paid URLs passed at ${width} × ${height}`);
    await context.close();
  }));
} finally {
  await browser.close();
}
