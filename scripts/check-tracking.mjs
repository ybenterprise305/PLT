import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { parse } from 'parse5';
import { CITY_IDS } from '../src/config/localPaidGeoIds.mjs';

const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:4173').origin;
assert.match(base, /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/, 'Use a local build');
const fixtureDirectory = process.env.GTM_FIXTURES;
const files = { container: 'gtm.js', tag: 'gtag.js', loader: 'wcm.js', runtime: 'call.js' };
const fixtures = fixtureDirectory && Object.fromEntries(await Promise.all(
  Object.entries(files).map(async ([key, filename]) => [key, await readFile(join(fixtureDirectory, filename), 'utf8')]),
));

const { pages } = JSON.parse(await readFile('src/generated/build-seo-inventory.json', 'utf8'));
const paid = pages.filter(page => page.type === 'paid');
assert.equal(paid.length, 72);
assert.equal(paid.filter(page => page.path.startsWith('/lp/')).length, 42);
const ordinary = pages.filter(page => page.type !== 'paid' && page.status === 200);
const representative = [...new Map(ordinary.map(page => [page.page + ':' + page.language, page])).values()];
const viewports = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];
const fallback = 'tel:+17542616528';
const assigned = 'tel:+12025550173';
const scope = '#root a[href^="tel:"]';
const target = '#website-call-forwarding-target';
const action = '/pagead/conversion/18475105079/wcm';
const label = 'qiWsCNj2jsAdELf2zulE';
const localCities = new Set(['coral-springs', 'parkland', 'coconut-creek', 'margate', 'local']);
const websiteAction = 'AW-18475105079/' + label;
const attribution = {
  gclid: 'isolated-local-gclid', gbraid: 'isolated-local-gbraid', wbraid: 'isolated-local-wbraid',
  utm_campaign: 'tracking-local-test', utm_source: 'local-test',
  utm_medium: 'cpc', utm_term: 'local keys', utm_content: 'variant+1',
};
const businessMatch = /\(?7[^0-9]{0,3}5[^0-9]{0,3}4[^0-9]{0,3}2[^0-9]{0,3}6[^0-9]{0,3}1[^0-9]{0,3}6[^0-9]{0,3}5[^0-9]{0,3}2[^0-9]{0,3}8/g;

function pathname(record) {
  return record.path === '/' ? '/' : record.path + '/';
}

// CI uses a local stand-in for the vendor tag. Local acceptance can replay the
// downloaded published container and runtime with a mocked forwarding endpoint.
const stubTag = `
  fetch('https://www.googleadservices.com${action}?cl=${label}&dn=7542616528')
    .then(r => r.json())
    .then(({ phoneNumber, formattedPhoneNumber }) => {
      if (!phoneNumber || !formattedPhoneNumber) return;
      const match = ${businessMatch};
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement.closest('script, style') || node.data.search(match) < 0) continue;
        node.data = node.data.replace(match, formattedPhoneNumber);
        const link = node.parentElement.closest('a[href^="tel:"]');
        if (link) link.href = 'tel:' + phoneNumber;
      }
    });`;

// Catch a new unsplit number even on routes outside the default browser sample.
for (const record of pages) {
  const file = record.status === 404 ? '404.html' : join(record.path.slice(1), 'index.html');
  const document = parse(await readFile(join('dist', file), 'utf8'));
  const body = document.childNodes.find(node => node.nodeName === 'html').childNodes.find(node => node.nodeName === 'body');
  const matches = [];
  function scan(node) {
    if (node.tagName === 'script') return;
    if (node.nodeName === '#text' && node.value.search(businessMatch) >= 0) matches.push(node.parentNode);
    for (const child of node.childNodes ?? []) scan(child);
  }
  scan(body);
  assert.equal(matches.length, 1, record.path + ' must expose exactly one GTM-matching text node');
  assert.equal(matches[0].tagName, 'a');
  const attrs = Object.fromEntries(matches[0].attrs.map(({ name, value }) => [name, value]));
  assert.equal(attrs.id, target.slice(1));
  assert.equal(attrs.href, fallback);
  assert('hidden' in attrs && 'inert' in attrs);
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE,
  args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost'],
});

const truckLockout = paid.find(page => page.path === '/lp/truck-lockout');
assert(truckLockout, 'The Truck Lockout ad destination must be in the paid registry');
const viewportJobs = process.env.TRACKING_QUICK === '1'
  ? [...viewports.flatMap(viewport => [truckLockout, paid.at(-1), ordinary[0], ordinary.find(page => page.path === '/services/residential-locksmith')]
    .flatMap(record => ['early', 'late', 'invalid', 'missing'].map(scenario => ({ record, viewport, scenario }))))]
  : viewports.flatMap(viewport => [
      ...[...paid, ...representative].flatMap(record => ['early', 'late', 'invalid', 'missing'].map(scenario => ({ record, viewport, scenario }))),
      ...(process.env.TRACKING_ALL_PAGES ? ordinary.filter(record => !representative.includes(record))
        .map(record => ({ record, viewport, scenario: 'late' })) : []),
    ]);

async function openVisit(viewport, scenario, zaraz = false) {
  const context = await browser.newContext({ viewport, isMobile: viewport.width === 390, hasTouch: viewport.width === 390, serviceWorkers: 'block' });
  const page = await context.newPage();
  const requests = [];
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /hydrat|React error #4(18|23|25)/i.test(message.text())) runtimeErrors.push(message.text());
  });
  await context.addInitScript(({ zaraz }) => {
    window.localTracking = { commands: [], zaraz: [] };
    const queue = [];
    queue.push = function (...entries) {
      for (const entry of entries) {
        if (typeof entry?.[0] === 'string') window.localTracking.commands.push(Array.from(entry));
      }
      return Array.prototype.push.apply(this, entries);
    };
    window.dataLayer = queue;
    if (zaraz) window.zaraz = { track: async (...args) => window.localTracking.zaraz.push(args) };
    document.addEventListener('click', event => {
      if (event.target.closest?.('a[href^="tel:"]')) event.preventDefault();
    }, true);
  }, { zaraz });

  async function intercept(route) {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === base) {
      if (scenario === 'early' && /^\/assets\/index-[^/]+\.js$/.test(url.pathname)) {
        await page.waitForFunction(({ target, assigned }) =>
          document.querySelector(target)?.getAttribute('href') === assigned, { target, assigned }, { timeout: 9000 });
      }
      return ['image', 'font', 'media'].includes(request.resourceType()) ? route.abort() : route.continue();
    }
    if (url.hostname === 'www.googleadservices.com' && url.pathname === action) {
      requests.push({ method: request.method(), label: url.searchParams.get('cl'), number: url.searchParams.get('dn') });
      if (scenario !== 'early' && scenario !== 'static') {
        await page.waitForFunction(selector => {
          const link = document.querySelector(selector);
          return link && Object.keys(link).some(key => key.startsWith('__reactFiber$'));
        }, scope, { timeout: 9000 });
      }
      const json = scenario === 'missing' ? { errorCode: 2 } :
        { phoneNumber: scenario === 'invalid' ? 'bad' : '+12025550173', formattedPhoneNumber: '(202) 555-0173', refreshDuration: 10800000 };
      return route.fulfill({ json, headers: { 'access-control-allow-origin': base, 'access-control-allow-credentials': 'true' } });
    }
    const isGtm = url.hostname === 'www.googletagmanager.com' && url.pathname === '/gtm.js' && url.searchParams.get('id') === 'GTM-PC7T9D3D';
    const fixture = isGtm ? (fixtures?.container ?? stubTag) :
      !fixtures ? undefined :
      url.hostname === 'www.googletagmanager.com' && url.pathname === '/gtag/js' && url.searchParams.get('id') === 'AW-18475105079' ? fixtures.tag :
      url.hostname === 'www.gstatic.com' && url.pathname === '/wcm/loader.js' ? fixtures.loader :
      url.hostname === 'www.gstatic.com' && url.pathname === '/call-tracking/call-tracking_9.js' ? fixtures.runtime :
      undefined;
    if (fixture) return route.fulfill({ body: fixture, contentType: 'application/javascript' });
    return route.abort();
  }
  await context.route('**/*', async route => {
    try {
      await intercept(route);
    } catch (error) {
      runtimeErrors.push(`${scenario} on ${page.url()} while serving ${route.request().url()}: ${error.message}`);
      await route.abort().catch(() => {});
    }
  });
  return { page, context, requests, runtimeErrors };
}

async function assertNumbers(page, expected) {
  const match = expected === assigned ? /202\D{0,3}555\D{0,3}0173/ : /754\D{0,3}261\D{0,3}6528/;
  const obsolete = expected === assigned ? /754\D{0,3}261\D{0,3}6528/ : /202\D{0,3}555\D{0,3}0173/;
  await page.waitForFunction(({ scope, expected }) => {
    const links = [...document.querySelectorAll(scope)];
    return links.length > 0 && links.every(link => link.getAttribute('href') === expected);
  }, { scope, expected }, { timeout: 6000 });
  const rendered = await page.locator('#root').evaluate(root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.parentElement.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    let text = '';
    for (let node = walker.nextNode(); node; node = walker.nextNode()) text += node.data;
    return { text, labels: [...root.querySelectorAll('a[href^="tel:"]')].map(link =>
      (link.getAttribute('aria-label') || link.getAttribute('title') || link.textContent).trim()) };
  });
  assert.match(rendered.text, match);
  assert.doesNotMatch(rendered.text, obsolete);
  assert(rendered.labels.every(value => value && !obsolete.test(value)), JSON.stringify(rendered.labels));
}

function assertNoAdsTap(commands) {
  assert(!commands.some(([event, name, options]) =>
    (event === 'config' && (name === websiteAction || options?.phone_conversion_callback)) ||
    (event === 'event' && name === 'conversion')), 'Unexpected direct or duplicate Ads conversion');
}

async function check({ record, viewport, scenario }) {
  const { page, context, requests, runtimeErrors } = await openVisit(viewport, scenario);
  const url = new URL(pathname(record), base);
  url.search = new URLSearchParams(attribution);
  const isTruckLockout = record === truckLockout;
  const spanish = record.type === 'paid' && scenario === 'late'
    && (isTruckLockout || localCities.has(record.path.split('/')[2]));
  if (spanish) url.searchParams.set('lang', 'es');
  try {
    const response = await page.goto(url.href, { timeout: 20000 });
    assert.equal(response.status(), record.status);
    assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), record.robots);
    assert.equal(await page.locator('link[rel=canonical]').count(), record.canonical ? 1 : 0);
    if (record.canonical) assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), record.canonical);
    assert.equal(await page.locator('h1').count(), 1);
    await page.waitForFunction(selector => {
      const link = document.querySelector(selector);
      return link && Object.keys(link).some(key => key.startsWith('__reactFiber$'));
    }, scope);
    const expected = ['early', 'late'].includes(scenario) ? assigned : fallback;
    if (scenario === 'invalid') await page.waitForFunction(selector => document.querySelector(selector).getAttribute('href') === 'tel:bad', target);
    if (fixtures && scenario === 'missing') await page.waitForFunction(() => window.google_wcc_status === 'no ad click');
    await assertNumbers(page, expected);
    assert.equal(await page.locator(target).isVisible(), false);
    assert.deepEqual(requests, [{ method: 'GET', label, number: '7542616528' }]);
    if (spanish) {
      const city = record.path.split('/')[2];
      const names = { 'coral-springs': 'Coral Springs', parkland: 'Parkland', 'coconut-creek': 'Coconut Creek', margate: 'Margate', local: 'el norte de Broward' };
      await page.locator('.paid-page[lang=es]').waitFor();
      const heading = await page.locator('h1').innerText();
      assert.match(heading, /cerrajero|llave de auto|quedó fuera|combinación/i);
      assert(heading.includes(isTruckLockout ? 'cabina de su camión' : names[city]));
      assert.match(await page.locator('#paid-faq').innerText(), /preguntas/i);
      assert.match(await page.locator('[data-paid-cta=ppc_hero_call]').innerText(), /llam/i);
      if (isTruckLockout && viewport.width === 390) {
        await page.locator('.paid-sticky').filter({ visible: true }).waitFor();
        assert.match(await page.locator('.paid-sticky').innerText(), /llam/i);
      }
    } else if (isTruckLockout) {
      assert.equal(await page.locator('h1').innerText(), 'Locked out of your truck cab?');
    }
    if (record.type === 'paid') {
      assert.equal(await page.locator(scope).count(), 4);
      assert.equal(await page.locator(scope).filter({ visible: true }).count(), viewport.width === 390 ? 4 : 3);
      if (scenario === 'late') {
        await page.locator('[data-paid-cta=ppc_hero_call]').click();
        const { commands } = await page.evaluate(() => window.localTracking);
        const clicks = commands.filter(args => args[0] === 'event' && args[1] === 'phone_click');
        assert.equal(clicks.length, 1);
        for (const [key, value] of Object.entries(attribution)) assert.equal(clicks[0][2][key], value);
        const [, , service, localService] = record.path.split('/');
        assert.equal(clicks[0][2].campaign_slug, localCities.has(service) ? (localService || 'general-locksmith') : service);
        assert.equal(clicks[0][2].city_slug, localCities.has(service) && service !== 'local' ? service : undefined);
        assertNoAdsTap(commands);
      }
    }
    assertNoAdsTap(await page.evaluate(() => window.localTracking.commands));
    assert.deepEqual(runtimeErrors, []);
  } catch (error) {
    throw new Error(`${record.path} at ${viewport.width}px, ${scenario}: ${error.message} ${runtimeErrors.join(' | ')}`, { cause: error });
  } finally {
    await context.close();
  }
}

async function checkStaticError(viewport) {
  const { page, context, requests, runtimeErrors } = await openVisit(viewport, 'static');
  try {
    assert.equal((await page.goto(base + '/missing-local-tracking-test/')).status(), 404);
    assert.equal(await page.locator('script[type=module]').count(), 0);
    await page.waitForFunction(({ target, assigned }) =>
      document.querySelector(target)?.getAttribute('href') === assigned, { target, assigned });
    await assertNumbers(page, fallback);
    assert.deepEqual(requests, [{ method: 'GET', label, number: '7542616528' }]);
    assert.deepEqual(runtimeErrors, []);
  } finally {
    await context.close();
  }
}

async function checkNavigation() {
  const { page, context, requests, runtimeErrors } = await openVisit(viewports[0], 'late', true);
  try {
    await page.goto(base + '/lp/coral-springs/car-key-replacement/');
    await assertNumbers(page, assigned);
    await page.locator('[data-paid-cta=ppc_sticky_mobile_call]').click();
    const { commands, zaraz } = await page.evaluate(() => window.localTracking);
    assert.equal(zaraz.length, 1);
    assert.equal(zaraz[0][0], 'phone_click');
    assert.equal(zaraz[0][1].city_slug, 'coral-springs');
    assertNoAdsTap(commands);
    await page.locator('.paid-footer a[href="/"]').evaluate(node => node.click());
    await page.waitForURL(base + '/');
    await page.locator('header .plt-menu-toggle').click();
    assert.equal(await page.locator('dialog[open] a[href="' + assigned + '"]').count(), 1);
    await page.keyboard.press('Escape');
    await assertNumbers(page, assigned);
    await page.locator('main a[href="/services/"]:visible').first().click();
    await page.waitForURL('**/services/');
    await page.locator('a[aria-label="Español (ES)"]:visible').first().click();
    await page.waitForURL('**/es/services/');
    await assertNumbers(page, assigned);
    await page.goBack();
    await page.waitForURL('**/services/');
    await assertNumbers(page, assigned);
    await page.locator(target).evaluate(node => {
      // A new response whose text and dial destination disagree must fall back.
      node.setAttribute('href', 'tel:+13055550107');
    });
    await assertNumbers(page, fallback);
    await page.locator(target).evaluate((node, number) => node.setAttribute('href', number), assigned);
    await assertNumbers(page, assigned);
    assert.equal(requests.length, 1, 'Client navigation retriggered forwarding');
    assert.deepEqual(runtimeErrors, []);
  } finally {
    await context.close();
  }
}

// Exercise the actual Wrangler redirect with both GA4 transports represented
// elsewhere in this suite. No dialer or outbound measurement is allowed.
async function checkRoutedAttribution() {
  const cities = [...Object.entries(CITY_IDS), ['unknown', 'local']];
  const services = ['', '/car-key-replacement', '/car-lockout', '/house-lockout', '/lock-rekeying'];
  let cases = 0;
  for (const viewport of viewports) {
    for (const [id, city] of cities) {
      for (const service of services) {
        const { page, context, requests, runtimeErrors } = await openVisit(viewport, 'late');
        try {
          const query = '?' + new URLSearchParams({ loc_physical_ms: id, ...attribution, lang: 'es' });
          const response = await page.goto(base + '/lp/local' + service + '/' + query);
          assert.equal(response.status(), 200);
          assert.equal(new URL(page.url()).pathname, '/lp/' + city + service + '/');
          assert.equal(new URL(page.url()).search, query);
          await page.locator('.paid-page[lang=es]').waitFor();
          await assertNumbers(page, assigned);
          await page.locator('[data-paid-cta=ppc_hero_call]').click();
          const commands = await page.evaluate(() => window.localTracking.commands);
          assertNoAdsTap(commands);
          const clicks = commands.filter(args => args[0] === 'event' && args[1] === 'phone_click');
          assert.equal(clicks.length, 1);
          for (const [key, value] of Object.entries(attribution)) assert.equal(clicks[0][2][key], value);
          assert.equal(clicks[0][2].campaign_slug, service.slice(1) || 'general-locksmith');
          assert.equal(clicks[0][2].city_slug, city === 'local' ? undefined : city);
          assert.deepEqual(requests, [{ method: 'GET', label, number: '7542616528' }]);
          assert.deepEqual(runtimeErrors, []);
          cases++;
        } finally {
          await context.close();
        }
      }
    }
  }
  console.log(`Wrangler route-to-GA4 attribution passed: ${cases} isolated desktop/mobile cases.`);
}

try {
  if (process.env.TRACKING_WRANGLER === '1') {
    await checkRoutedAttribution();
  } else {
    const failures = [];
    let next = 0;
    let completed = 0;
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (;;) {
        const job = viewportJobs[next++];
        if (!job) return;
        try {
          await check(job);
        } catch (error) {
          failures.push(error.message);
          console.error(error.message);
        }
        if (++completed % 100 === 0) console.log(`Checked ${completed}/${viewportJobs.length} scenarios`);
      }
    }));
    assert.equal(failures.length, 0, failures.join('\n'));
    await checkNavigation();
    await Promise.all(viewports.map(checkStaticError));
    const noScript = await browser.newContext({ javaScriptEnabled: false, serviceWorkers: 'block' });
    await noScript.route('**/*', route =>
      new URL(route.request().url()).origin === base ? route.continue() : route.abort());
    for (const path of ['/', '/es/services/automotive-locksmith/', '/lp/car-lockout/', '/missing-local-tracking-test/']) {
      const page = await noScript.newPage();
      assert.equal((await page.goto(base + path)).status(), path.includes('missing') ? 404 : 200);
      assert(await page.locator(scope + ':visible').count() > 0);
      assert.equal(await page.locator(scope + ':not([href="' + fallback + '"])').count(), 0);
      await page.close();
    }
    await noScript.close();
    console.log(`Passed ${viewportJobs.length} browser scenarios on ${new Set(viewportJobs.map(job => job.record.path)).size} routes using ${fixtures ? 'published GTM assets' : 'a local GTM stand-in'}, plus SPA navigation, one GA4 tap, static 404, and no-JS fallback.`);
  }
} finally {
  await browser.close();
}
