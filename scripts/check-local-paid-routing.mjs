import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CITY_IDS } from '../src/config/localPaidGeoIds.mjs';
import { resolveLocalDestination } from '../src/utils/localPaidRouting.mjs';
import worker from '../worker.mjs';

const { assets } = JSON.parse(await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
assert.equal(assets.binding, 'ASSETS');
assert.equal(assets.not_found_handling, '404-page');
assert.deepEqual(assets.run_worker_first, ['/lp/local', '/lp/local/*']);
const expectedCities = {
  '9051746': 'coconut-creek',
  '9051769': 'coral-springs',
  '9052391': 'margate',
  '9052641': 'parkland',
};
assert.deepEqual(CITY_IDS, expectedCities);

const origin = 'https://prolocksmith-tech.com';
const services = ['', '/car-key-replacement', '/lost-car-keys', '/car-lockout', '/house-lockout', '/lock-rekeying'];
const tags = 'gclid=local%2Bclick&gbraid=A%2Fb&wbraid=B%20c' +
  '&utm_source=google&utm_medium=cpc&utm_campaign=local&utm_term=locksmith+near+me' +
  '&utm_content=variant%2520&custom=&custom=kept&lang=es';
const fallback = new Response('neutral or pre-existing asset');
const visited = [];
const env = { ASSETS: { fetch: request => { visited.push(request); return fallback; } } };
let routes = 0;
for (const [id, city] of Object.entries(expectedCities)) {
  for (const service of services) {
    for (const trailingSlash of ['', '/']) {
      for (const method of ['GET', 'HEAD']) {
        const input = new URL(origin + '/lp/local' + service + trailingSlash + '?loc_physical_ms=' + id + '&' + tags);
        const target = resolveLocalDestination(input);
        assert.equal(target.pathname, '/lp/' + city + service + '/');
        assert.equal(target.search, input.search, 'Raw tracking query must survive routing');
        assert.equal(target.origin, origin);
        assert.equal(resolveLocalDestination(target), null, 'Direct destinations must never redirect again');
        const response = await worker.fetch(new Request(input, { method }), env);
        assert.equal(response.status, 302);
        assert.equal(response.headers.get('location'), target.href);
        assert.equal(response.headers.get('cache-control'), 'private, no-store');
        routes++;
      }
    }
  }
}
assert.equal(visited.length, 0);

const disallowedQueries = [
  '', '?loc_physical_ms=', '?loc_physical_ms=999', '?loc_physical_ms=9052640',
  '?loc_physical_ms=9052641&loc_physical_ms=9051769',
  '?loc_physical_ms=9052641&loc_physical_ms=9052641',
  '?loc_physical_ms=%7Bloc_physical_ms%7D', '?loc_physical_ms=9052641+',
  '?loc_physical_ms=9052641%0A', '?loc_physical_ms=-9052641', '?loc_physical_ms=9052641.0',
  '?loc_physical_ms=%ZZ', '?loc_physical_ms=09052641', '?loc_interest_ms=9052641',
  '?city=parkland', '?loc_physical_ms=9052641%2F..%2Fmargate', '?loc_physical_ms=__proto__',
];
let passedThrough = 0;
async function assertPassthrough(path, method = 'GET') {
  const request = new Request(origin + path, { method });
  if (method === 'GET') assert.equal(resolveLocalDestination(new URL(request.url)), null);
  assert.equal(await worker.fetch(request, env), fallback);
  assert.equal(visited.at(-1), request, 'Pass the original request to the assets binding');
  passedThrough++;
}
for (const service of services) {
  for (const query of disallowedQueries) await assertPassthrough('/lp/local' + service + '/' + query);
}
for (const path of ['/', '/contact/', '/lp/car-lockout/', '/landing/car-lockout/',
  '/lp/coral-springs/', '/lp/parkland/car-lockout/', '/lp/parkland/lost-car-keys/', '/lp/lost-car-keys/', '/lp/local/unknown/', '/lp/Local/', '/lp/locality/']) {
  await assertPassthrough(path + '?loc_physical_ms=9052641&' + tags);
}
for (const method of ['POST', 'OPTIONS']) await assertPassthrough('/lp/local/?loc_physical_ms=9052641', method);
console.log(`Worker routing passed: ${routes} redirects and ${passedThrough} unchanged asset requests.`);

const integration = process.env.PPC_WORKER_URL;
if (integration) {
  const local = new URL(integration);
  assert(['127.0.0.1', 'localhost'].includes(local.hostname), 'Worker integration tests are local-only');
  let cases = 0;
  async function fetchPath(path) {
    cases++;
    return fetch(new URL(path, local), { redirect: 'manual' });
  }
  for (const service of services) {
    for (const [id, city] of Object.entries(expectedCities)) {
      const query = '?loc_physical_ms=' + id + '&' + tags;
      const entry = await fetchPath('/lp/local' + service + '/' + query);
      assert.equal(entry.status, 302);
      assert.equal(entry.headers.get('cache-control'), 'private, no-store');
      const dest = new URL(entry.headers.get('location'), local);
      assert.equal(dest.origin, local.origin);
      assert.equal(dest.pathname, '/lp/' + city + service + '/');
      assert.equal(dest.search, query);
      const page = await fetchPath(dest.pathname + dest.search);
      assert.equal(page.status, 200);
      assert.match(await page.text(), new RegExp('data-paid-city="' + city + '"'));
    }
    for (const query of disallowedQueries) {
      const response = await fetchPath('/lp/local' + service + '/' + query);
      assert.equal(response.status, 200);
      assert.match(await response.text(), /data-paid-city="local"/);
    }
  }
  for (const path of ['/', '/es/', '/services/residential-locksmith/', '/contact/']) {
    const response = await fetchPath(path + '?loc_physical_ms=9052641');
    assert.equal(response.status, 200);
    assert.doesNotMatch(await response.text(), /data-paid-city=/);
  }
  console.log(`Local Wrangler integration passed: ${cases} HTTP requests.`);
}
