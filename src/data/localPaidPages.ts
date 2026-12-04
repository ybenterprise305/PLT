/**
 * Explicit, development-stage geography variants for premium paid pages.
 * These are PPC-only routes. Do not publish organic city pages from this file.
 * A service slug stays independent of the geographic slug for attribution.
 */
export type LocalPaidPage = {
  path: string;
  citySlug: 'coral-springs';
  cityName: 'Coral Springs';
  serviceSlug: string;
  serviceCategory?: string;
  en: { headline: string; lead: string };
  es: { headline: string; lead: string };
};

const area = 'coral-springs';
export const LOCAL_PAID_PAGES: LocalPaidPage[] = [
  {
    path: '/lp/coral-springs',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'emergency-locksmith', serviceCategory: 'general_mobile_locksmith',
    en: {
      headline: 'Your Local Coral Springs Locksmith',
      lead: 'Need a locksmith in Coral Springs? We come to you for car keys, lockouts, rekeying and lock repairs. Same-day mobile service is available.',
    },
    es: {
      headline: 'Su cerrajero local en Coral Springs',
      lead: '¿Necesita un cerrajero en Coral Springs? Vamos a su ubicación para llaves de auto, aperturas, cambios de combinación y reparaciones de cerraduras. Servicio móvil el mismo día.',
    },
  },
  {
    path: '/lp/coral-springs/car-key-replacement',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-key-replacement',
    en: {
      headline: 'Get a New Car Key Made at Your Location in Coral Springs',
      lead: 'Lost your car key or need a spare? We come to your location in Coral Springs to cut and program replacement car keys and fobs. Same-day service is available.',
    },
    es: {
      headline: 'Hacemos una llave de auto nueva en Coral Springs',
      lead: '¿Perdió la llave del auto o necesita una copia? Vamos a su ubicación en Coral Springs para cortar y programar llaves y controles. Servicio el mismo día.',
    },
  },
  {
    path: '/lp/coral-springs/car-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-lockout',
    en: {
      headline: 'Locked Out of Your Car in Coral Springs?',
      lead: 'Keys locked in your car, SUV, van or pickup? Call Pro Locksmith Tech for mobile car lockout service at your location in Coral Springs.',
    },
    es: {
      headline: '¿Se quedó fuera de su auto en Coral Springs?',
      lead: '¿Dejó las llaves dentro del auto, SUV, camioneta o pickup? Llame a Pro Locksmith Tech para servicio móvil de apertura en Coral Springs.',
    },
  },
  {
    path: '/lp/coral-springs/house-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'house-lockout',
    en: {
      headline: 'Locked Out of Your Home in Coral Springs?',
      lead: 'Locked out of your house, apartment or condo? Our mobile locksmiths come to your location in Coral Springs to help you get back inside.',
    },
    es: {
      headline: '¿Se quedó fuera de casa en Coral Springs?',
      lead: '¿No puede entrar a su casa, apartamento o condominio? Nuestros cerrajeros móviles van a su ubicación en Coral Springs para ayudarle.',
    },
  },
  {
    path: '/lp/coral-springs/lock-rekeying',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'lock-rekeying',
    en: {
      headline: 'Rekey Your Locks in Coral Springs',
      lead: 'Moving in, missing keys or changing who has access? We come to your Coral Springs location to rekey your existing locks.',
    },
    es: {
      headline: 'Cambie la combinación de sus cerraduras en Coral Springs',
      lead: '¿Se mudó, perdió llaves o necesita cambiar quién tiene acceso? Vamos a su ubicación en Coral Springs para cambiar la combinación de sus cerraduras.',
    },
  },
];

export function getLocalPaidPage(pathOrKey: string): LocalPaidPage | undefined {
  const path = pathOrKey.startsWith('/') ? pathOrKey.replace(/\/+$/, '') : '/lp/' + pathOrKey.replace(/\/+$/, '');
  return LOCAL_PAID_PAGES.find(page => page.path === path);
}
