import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, webkit } from 'playwright';

const output = await mkdtemp(join(tmpdir(), 'plt-vehicle-preview-'));
const types = { html: 'text/html', css: 'text/css', js: 'application/javascript' };
let browser;
let server;
const useWebKit = process.env.VEHICLE_BROWSER === 'webkit';
const widths = [320, 390, 768, 1440];
const optionalAxe = process.env.VEHICLE_AXE_PATH;

try {
  execFileSync(process.execPath, ['scripts/build-phase-iii-preview.mjs', output], { stdio: 'inherit' });
  server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    const file = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!/^(index\.html|assets\/[\w.-]+\.(js|css))$/.test(file)) {
      response.writeHead(404).end();
      return;
    }
    try {
      const bytes = await readFile(join(output, file));
      response.writeHead(200, { 'content-type': types[file.split('.').at(-1)] }).end(bytes);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await (useWebKit ? webkit : chromium).launch({
    executablePath: useWebKit ? undefined : process.env.CHROMIUM_EXECUTABLE,
  });

  for (const width of widths) {
    const touch = width < 1024;
    const context = await browser.newContext({
      viewport: { width, height: touch ? 844 : 900 },
      isMobile: touch,
      hasTouch: touch,
      deviceScaleFactor: touch ? 2 : 1,
    });
    const extraRequests = [];
    const submissions = [];
    const errors = [];
    const failedResponses = [];
    await context.route('**/*', route => {
      const request = route.request();
      if (request.method() !== 'GET') submissions.push(request.method());
      if (request.url().startsWith(origin + '/')) return route.continue();
      extraRequests.push(request.url());
      return route.abort();
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) failedResponses.push(response.url()); });
    await page.goto(origin);

    const inputs = page.getByRole('combobox');
    const year = inputs.nth(0);
    const make = inputs.nth(1);
    const model = inputs.nth(2);
    const check = page.getByRole('button', { name: /Check my vehicle|Consultar servicio/ });
    const result = page.getByRole('status');
    const activate = target => touch ? target.tap() : target.click();
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    async function choose(input, option, query = option) {
      await activate(input);
      await input.fill(query);
      const target = page.getByRole('option', { name: option, exact: true });
      await target.waitFor();
      const box = await target.boundingBox();
      assert(box && box.width <= width && box.height >= 40);
      await activate(target);
      assert.equal(await input.inputValue(), option);
      assert.equal(await input.getAttribute('aria-expanded'), 'false');
      assert(await fits());
    }

    await inputs.first().waitFor();
    assert.equal(await inputs.count(), 3);
    assert.equal(await model.isEnabled(), false);
    assert.equal(await check.isEnabled(), false);
    assert.equal(await page.locator('form, input[type=email], input[type=tel]').count(), 0);
    await activate(year);
    assert.equal(await page.getByRole('option').count(), 30);
    await year.press('Escape');
    assert.equal(await year.getAttribute('aria-expanded'), 'false');
    await choose(year, '2022', '022');
    await choose(make, 'Toyota', 'toy');
    await activate(model);
    assert.equal(await page.getByRole('option', { name: 'Civic', exact: true }).count(), 0);
    await choose(model, 'Camry', 'cam');
    await activate(check);
    await result.getByText('Yes — we can help make a key for your 2022 Toyota Camry.', { exact: true }).waitFor();
    assert.equal(await result.getByText('✓', { exact: true }).count(), 1);
    assert.equal(await result.getByRole('link', { name: /Call now/ }).getAttribute('href'), 'tel:+17542616528');
    if (optionalAxe) {
      await page.addScriptTag({ path: optionalAxe });
      const scan = () => page.evaluate(async () => (await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })));
      assert.deepEqual(await scan(), []);
      await activate(make);
      assert.deepEqual(await scan(), []);
      await make.press('Escape');
    }

    await choose(make, 'Ford', 'for');
    assert.equal(await model.inputValue(), '');
    assert.equal(await check.isEnabled(), false);
    assert.equal((await result.textContent()).trim(), '');
    await choose(model, 'F-150 Lightning', 'light');
    await activate(check);
    assert.match(await result.innerText(), /Call now for more information/);

    await choose(make, 'Other (type)', 'other');
    await page.getByLabel('Type make').fill('BYD');
    await choose(model, 'Other (type)', 'other');
    await page.getByLabel('Type model').fill('Atto 3');
    await activate(check);
    assert.match(await result.innerText(), /BYD · Atto 3/);
    assert.match(await result.innerText(), /Call now for more information/);

    await choose(make, 'Honda', 'hon');
    assert.equal(await page.getByLabel('Type make').count(), 0);
    await choose(model, 'Civic', 'civ');
    await choose(year, 'I’m not sure', 'not sure');
    await activate(check);
    assert.match(await result.innerText(), /Call now for more information/);
    await choose(year, '1999 or older', '1999');
    await choose(make, 'I’m not sure', 'not sure');
    await choose(model, 'I’m not sure', 'not sure');
    await activate(check);
    assert.match(await result.innerText(), /Call now for more information/);

    await activate(page.getByRole('button', { name: 'Español' }));
    assert.equal(await page.locator('html').getAttribute('lang'), 'es');
    assert.equal(await page.getByRole('combobox', { name: 'Año' }).inputValue(), '1999 o anterior');
    assert.match(await result.innerText(), /Llame ahora para obtener más información/);
    await activate(make);
    await make.fill('toy');
    await make.press('ArrowDown');
    assert(await make.getAttribute('aria-activedescendant'));
    await make.press('Enter');
    assert.equal(await make.inputValue(), 'Toyota');
    await choose(model, 'No estoy seguro', 'seguro');
    await activate(check);
    assert.match(await result.innerText(), /No estoy seguro/);
    assert(await fits());

    assert.deepEqual(submissions, []);
    assert.deepEqual(extraRequests, []);
    assert.deepEqual(failedResponses, []);
    assert.deepEqual(errors, []);
    console.log(`${useWebKit ? 'WebKit' : 'Chromium'} ${width}px: lookup, touch/keyboard, language, layout and network checks passed`);
    await context.close();
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server ? server.close(resolve) : resolve());
  await rm(output, { recursive: true, force: true });
}
