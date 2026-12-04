import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
const inventory = JSON.parse(await readFile('src/generated/build-seo-inventory.json', 'utf8'));
const routes = inventory.pages.filter(page => page.type === 'paid');
assert.equal(routes.length, 52);
assert.equal(routes.filter(({ path }) => path.startsWith('/lp/')).length, 22);
const viewports = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];
const attribution = {
  gclid: 'synthetic-click', gbraid: 'synthetic-gbraid', wbraid: 'synthetic-wbraid',
  utm_campaign: 'phase-i-test', utm_source: 'local-test',
};
try {
  for (const [{ path }, viewport] of routes.flatMap(route => viewports.map(viewport => [route, viewport]))) {
    const slug = path.startsWith('/lp/coral-springs') ? (path.split('/').filter(Boolean).at(-1) === 'coral-springs' ? 'general-locksmith' : path.split('/').filter(Boolean).at(-1)) : path.split('/').filter(Boolean).at(-1);
    const context = await browser.newContext({ viewport });
    await context.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    await context.addInitScript(() => {
      // Capture gtag commands even when the production HTML defines gtag()
      // over the test's initial window.gtag mock. Both call dataLayer.push.
      window.pltTestTag = [];
      window.dataLayer = [];
      window.dataLayer.push = function (...entries) {
        for (const entry of entries) {
          if (entry && typeof entry[0] === 'string') window.pltTestTag.push(Array.from(entry));
        }
        return Array.prototype.push.apply(this, entries);
      };
      window.gtag = (...args) => window.dataLayer.push(args);
      document.addEventListener('click', event => {
        if (event.target.closest('a[href^="tel:"]')) event.preventDefault();
      });
    });
    const page = await context.newPage();
    const url = new URL(path.replace(/\/$/, '') + '/', base);
    url.search = new URLSearchParams(attribution).toString();
    assert.equal((await page.goto(url.href)).status(), 200);
    assert.match((await page.locator('meta[name="robots"]').getAttribute('content')), /noindex/);
    await page.waitForFunction(() => window.pltTestTag.some(args => args[2]?.phone_conversion_callback), null, { timeout: 4000 })
      .catch(() => assert.fail(`Website call forwarding was not registered for ${slug} at ${viewport.width}px`));
    const fallback = page.locator('a[href="tel:+17542616528"]');
    assert.equal(await fallback.count(), 4);
    assert.equal(await fallback.filter({ visible: true }).count(), viewport.width < 1024 ? 4 : 3);
    const settings = await page.evaluate(() => window.pltTestTag
      .filter(args => args[2]?.phone_conversion_callback)
      .map(([command, target, config]) => [command, target, config.phone_conversion_number]));
    assert.deepEqual(settings, [['config', 'AW-18475105079/qiWsCNj2jsAdELf2zulE', '(754) 261-6528']]);
    await page.evaluate(() => {
      const config = window.pltTestTag.find(args => args[2]?.phone_conversion_callback)[2];
      config.phone_conversion_callback('Invalid', 'not-a-phone-number');
    });
    assert.equal(await fallback.count(), 4);
    await page.evaluate(() => {
      const config = window.pltTestTag.find(args => args[2]?.phone_conversion_callback)[2];
      config.phone_conversion_callback('(305) 555-0107', '+13055550107');
    });
    const forwarded = page.locator('a[href="tel:+13055550107"]');
    await forwarded.first().waitFor();
    assert.equal(await forwarded.count(), await page.locator('a[href^="tel:"]').count());
    assert.equal(await page.locator('a[href="tel:+17542616528"]').count(), 0);
    assert.equal(await forwarded.filter({hasText: '(305) 555-0107'}).count(), await forwarded.count());
    await forwarded.first().click();
    const clicks = await page.evaluate(() => window.pltTestTag.filter(args => args[0] === 'event' && args[1] === 'phone_click'));
    assert.equal(clicks.length, 1, slug);
    for (const [key, value] of Object.entries(attribution)) assert.equal(clicks[0][2][key], value);
    assert.equal(clicks[0][2].campaign_slug, slug);
    if (path.startsWith('/lp/coral-springs')) {
      assert.equal(clicks[0][2].city_slug, 'coral-springs');
      assert.equal(clicks[0][2].page_path, path);
    }
    assert.equal(new URL(page.url()).search, url.search);
    await context.close();
  }

  const zaraz = await browser.newContext({ viewport: viewports[0] });
  await zaraz.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
  await zaraz.addInitScript(() => {
    window.pltTestTag = [];
    window.pltTestZaraz = [];
    window.dataLayer = [];
    window.dataLayer.push = function (...entries) {
      for (const entry of entries) {
        if (entry && typeof entry[0] === 'string') window.pltTestTag.push(Array.from(entry));
      }
      return Array.prototype.push.apply(this, entries);
    };
    window.gtag = (...args) => window.dataLayer.push(args);
    window.zaraz = { track: async (...args) => window.pltTestZaraz.push(args) };
    document.addEventListener('click', event => {
      if (event.target.closest('a[href^="tel:"]')) event.preventDefault();
    });
  });
  const zarazPage = await zaraz.newPage();
  await zarazPage.goto(base + '/lp/deadbolt-installation/?gclid=synthetic-click');
  await zarazPage.waitForFunction(() => window.pltTestTag.some(args => args[2]?.phone_conversion_callback));
  await zarazPage.locator('a[href^="tel:"]').last().click();
  const delivered = await zarazPage.evaluate(() => ({
    zaraz: window.pltTestZaraz,
    gtag: window.pltTestTag.filter(args => args[0] === 'event'),
    clickId: JSON.parse(sessionStorage.getItem('plt_attribution')).gclid,
  }));
  assert.equal(delivered.zaraz.length, 1);
  assert.equal(delivered.zaraz[0][0], 'phone_click');
  assert.equal(delivered.zaraz[0][1].campaign_slug, 'deadbolt-installation');
  assert.equal(delivered.zaraz[0][1].gclid, undefined);
  assert.equal(delivered.clickId, 'synthetic-click');
  assert.deepEqual(delivered.gtag, []);

  // Confirm the localized general page reports a distinct city + service,
  // preserves all source click IDs in session, and emits exactly one Zaraz
  // phone-click event without generating an Ads conversion.
  const localUrl = new URL('/lp/coral-springs/', base);
  localUrl.search = new URLSearchParams(attribution).toString();
  await zarazPage.goto(localUrl.href);
  await zarazPage.waitForFunction(() => window.pltTestTag.some(args => args[2]?.phone_conversion_callback));
  await zarazPage.locator('a[href^="tel:"]').last().click();
  const localDelivered = await zarazPage.evaluate(() => ({
    zaraz: window.pltTestZaraz,
    events: window.pltTestTag.filter(args => args[0] === 'event'),
    stored: JSON.parse(sessionStorage.getItem('plt_attribution')),
  }));
  assert.equal(localDelivered.zaraz.length, 2, 'Expected one additional localized Zaraz phone_click');
  assert.equal(localDelivered.zaraz[1][0], 'phone_click');
  assert.equal(localDelivered.zaraz[1][1].city_slug, 'coral-springs');
  assert.equal(localDelivered.zaraz[1][1].campaign_slug, 'general-locksmith');
  assert.equal(localDelivered.zaraz[1][1].service_category, 'general_mobile_locksmith');
  assert.equal(localDelivered.zaraz[1][1].page_path, '/lp/coral-springs');
  for (const [key, value] of Object.entries(attribution)) {
    assert.equal(localDelivered.stored[key], value, 'Lost click attribution: ' + key);
  }
  assert.deepEqual(localDelivered.events, [], 'Unexpected Ads event from phone tap');
  await zaraz.close();

  const noScript = await browser.newContext({javaScriptEnabled: false});
  const page = await noScript.newPage();
  for (const route of ['/', '/services/automotive-locksmith/', '/es/services/automotive-locksmith/', '/lp/car-lockout/']) {
    assert.equal((await page.goto(base + route)).status(), 200);
    assert(await page.locator('h1').isVisible());
    assert(await page.locator('a[href="tel:+17542616528"]').count());
  }
  assert.equal((await page.goto(base + '/missing-phase-i-route/')).status(), 404);
  assert.equal(await page.locator('h1').textContent(), 'Page Not Found');
  await noScript.close();
  console.log('Verified all 52 forwarding-enabled regional and city-localized routes on mobile and desktop, mocked forwarding and single Zaraz phone-click delivery, preserved attribution, JavaScript-free fallback, and a true 404.');
} finally {
  await browser.close();
}
