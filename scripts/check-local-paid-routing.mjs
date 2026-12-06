import assert from 'node:assert/strict';
import { resolveLocalDestination } from '../src/utils/localPaidRouting.mjs';
import { CITY_IDS } from '../src/config/localPaidGeoIds.mjs';
const fixture = { '1': 'parkland', '2': 'coconut-creek', '3': 'margate', ...CITY_IDS };
const origin = 'https://prolocksmith-tech.com';
for (const [id, city] of Object.entries(fixture)) {
  for (const service of ['', '/car-key-replacement', '/car-lockout', '/house-lockout', '/lock-rekeying']) {
    const input = new URL(origin + '/lp/local' + service + '/?loc_physical_ms=' + id + '&gclid=example&gbraid=test&utm_source=google');
    const target = resolveLocalDestination(input, fixture);
    assert.equal(target.pathname, '/lp/' + city + service + '/');
    assert.equal(target.search, input.search);
    assert.equal(target.origin, origin);
    assert.equal(resolveLocalDestination(target, fixture), null);
  }
}
for (const path of ['/lp/local/', '/lp/local/?loc_physical_ms=999', '/lp/local/?loc_physical_ms=1&loc_physical_ms=2', '/lp/local/?loc_physical_ms=%7Bloc_physical_ms%7D', '/lp/local/unknown/?loc_physical_ms=1', '/lp/coral-springs/?loc_physical_ms=1', '/?loc_physical_ms=1']) {
  assert.equal(resolveLocalDestination(new URL(origin + path), fixture), null);
}
console.log('Local routing tests passed (three synthetic IDs; not production mappings)');
