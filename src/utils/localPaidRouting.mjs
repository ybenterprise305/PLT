const services = new Set(['', 'car-key-replacement', 'car-lockout', 'house-lockout', 'lock-rekeying']);
const cities = new Set(['coral-springs', 'parkland', 'coconut-creek', 'margate']);

// Only neutral local campaign entry URLs are routed. Direct city pages remain stable.
export function resolveLocalDestination(url, ids) {
  const match = /^\/lp\/local(?:\/([^/]+))?\/?$/.exec(url.pathname);
  if (!match || !services.has(match[1] || '')) return null;
  const values = url.searchParams.getAll('loc_physical_ms');
  if (values.length !== 1 || !/^\d+$/.test(values[0])) return null;
  const city = Object.hasOwn(ids, values[0]) ? ids[values[0]] : null;
  if (!cities.has(city)) return null;
  const target = new URL(url.href);
  target.pathname = '/lp/' + city + (match[1] ? '/' + match[1] : '') + '/';
  return target;
}
