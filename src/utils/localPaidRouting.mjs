import { CITY_IDS } from '../config/localPaidGeoIds.mjs';

const services = new Set(['', 'car-key-replacement', 'lost-car-keys', 'car-lockout', 'house-lockout', 'lock-rekeying']);

// Only neutral local campaign entry URLs are routed. Direct city pages remain stable.
export function resolveLocalDestination(url) {
  const match = /^\/lp\/local(?:\/([^/]+))?\/?$/.exec(url.pathname);
  if (!match || !services.has(match[1] || '')) return null;
  const values = url.searchParams.getAll('loc_physical_ms');
  if (values.length !== 1 || !/^\d+$/.test(values[0])) return null;
  const city = Object.hasOwn(CITY_IDS, values[0]) ? CITY_IDS[values[0]] : null;
  if (!city) return null;
  const target = new URL(url.href);
  target.pathname = '/lp/' + city + (match[1] ? '/' + match[1] : '') + '/';
  return target;
}
