/**
 * Explicit, development-stage geography variants for premium paid pages.
 * These are PPC-only routes. Do not publish organic city pages from this file.
 * A service slug stays independent of the geographic slug for attribution.
 */
export type LocalPaidPage = {
  path: string;
  citySlug: 'coral-springs' | 'parkland' | 'coconut-creek' | 'margate' | 'local';
  cityName: 'Coral Springs' | 'Parkland' | 'Coconut Creek' | 'Margate' | 'North Broward';
  serviceSlug: string;
  serviceCategory?: string;
  // Only the city variant changes these; regional copy remains untouched.
  intent?: 'automotive' | 'urgent' | 'planned';
  trackingSlug?: string;
  en: { headline: string; lead: string; call: string; benefits: string[]; faqs: [string, string][] };
  es: { headline: string; lead: string; call: string; benefits: string[]; faqs: [string, string][] };
};

const area = 'coral-springs';
const CORAL_SPRINGS_PAGES: LocalPaidPage[] = [
  {
    path: '/lp/coral-springs',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'emergency-locksmith', serviceCategory: 'general_mobile_locksmith',
    intent: 'planned', trackingSlug: 'general-locksmith',
    en: {
      headline: 'Your Local Coral Springs Locksmith',
      lead: 'Need a locksmith in Coral Springs? We come to you for car keys, lockouts, rekeying and lock repairs. Same-day mobile service is available.',
      call: 'Call Your Local Locksmith',
      benefits: ['Car key replacement, cutting and programming at your location', 'Car and home lockout assistance', 'Lock rekeying, repairs and installation'],
      faqs: [
        ['Which locksmith services do you offer in Coral Springs?', 'We help with car keys, key fobs, vehicle and home lockouts, rekeying and lock repairs. Call to tell us what you need.'],
        ['Do you come to my address?', 'Yes. We bring mobile locksmith service to your location in Coral Springs.'],
        ['Can I request service today?', 'Same-day appointments are available. Call to coordinate a visit.'],
      ],
    },
    es: {
      headline: 'Su cerrajero local en Coral Springs',
      lead: '¿Necesita un cerrajero en Coral Springs? Vamos a su ubicación para llaves de auto, aperturas, cambios de combinación y reparaciones de cerraduras. Servicio móvil el mismo día.',
      call: 'Llame a su cerrajero local',
      benefits: ['Corte y programación de llaves de auto en su ubicación', 'Apertura de autos y viviendas', 'Cambio de combinación, reparación e instalación de cerraduras'],
      faqs: [
        ['¿Qué servicios ofrecen en Coral Springs?', 'Ayudamos con llaves y controles de auto, aperturas, cambios de combinación y reparación de cerraduras. Llámenos para explicar lo que necesita.'],
        ['¿Van a mi dirección?', 'Sí. Llevamos el servicio de cerrajería móvil a su ubicación en Coral Springs.'],
        ['¿Puedo solicitar servicio hoy?', 'Ofrecemos citas el mismo día. Llame para coordinar la visita.'],
      ],
    },
  },
  {
    path: '/lp/coral-springs/car-key-replacement',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-key-replacement',
    en: {
      headline: 'Get a New Car Key Made at Your Location in Coral Springs',
      lead: 'Lost your car key or need a spare? We come to your location in Coral Springs to cut and program replacement car keys and fobs. Same-day service is available.',
      call: 'Call for a New Car Key',
      benefits: ['Lost and replacement car keys', 'Transponder, remote-head and smart keys for most vehicles', 'Mobile key cutting and programming'],
      faqs: [
        ['Can you make a car key without the original?', 'For most supported vehicles, yes. We can cut and program a replacement at your location.'],
        ['Do I have to tow my car to a dealership?', 'For most supported vehicles, no. We come to your location with key cutting and programming equipment.'],
        ['Can you program a key fob in Coral Springs?', 'Yes, for many makes and models. Call with your vehicle details to discuss available service.'],
      ],
    },
    es: {
      headline: 'Hacemos una llave de auto nueva en Coral Springs',
      lead: '¿Perdió la llave del auto o necesita una copia? Vamos a su ubicación en Coral Springs para cortar y programar llaves y controles. Servicio el mismo día.',
      call: 'Llame para una llave de auto nueva',
      benefits: ['Llaves de auto perdidas y de reemplazo', 'Llaves con chip y controles inteligentes para la mayoría de los vehículos', 'Corte y programación de llaves en su ubicación'],
      faqs: [
        ['¿Pueden hacer una llave sin la original?', 'Sí, para la mayoría de los vehículos compatibles. Podemos cortar y programar una llave nueva en su ubicación.'],
        ['¿Necesito remolcar el auto al concesionario?', 'Para la mayoría de los vehículos compatibles, no. Vamos a su ubicación con equipo de corte y programación.'],
        ['¿Programan controles en Coral Springs?', 'Sí, para muchas marcas y modelos. Llámenos para consultar sobre su vehículo.'],
      ],
    },
  },
  {
    path: '/lp/coral-springs/lost-car-keys',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'lost-car-keys',
    en: {
      headline: 'All Keys Lost? Get a Replacement Today!',
      lead: 'No original key? No tow needed. We come to your vehicle in Coral Springs to cut and program a replacement for most makes and models. Call to check same-day availability.',
      call: 'Call Now for Lost Car Keys',
      benefits: ['Replacement keys without an original or spare for most vehicles', 'On-site cutting and programming', 'Transponder, remote and push-to-start key options'],
      faqs: [
        ['Can you make a key without the original?', 'Yes, for most compatible vehicles. We can cut and program a replacement where your car is parked.'],
        ['Do I need a tow?', 'Usually not. For most compatible vehicles, we can replace your key at your location in Coral Springs.'],
        ['Can I get a replacement today?', 'Same-day mobile service is available. Call to confirm vehicle compatibility and availability.'],
      ],
    },
    es: {
      headline: '¿Perdió todas las llaves? ¡Consiga una nueva hoy!',
      lead: '¿No tiene la llave original? No necesita grúa. Vamos hasta su vehículo en Coral Springs para cortar y programar una llave nueva para la mayoría de las marcas y modelos. Llame para consultar disponibilidad el mismo día.',
      call: 'Llame por una llave de auto nueva',
      benefits: ['Reemplazo sin la llave original ni una copia para la mayoría de los vehículos', 'Corte y programación en el lugar', 'Opciones con chip, control remoto y botón de encendido'],
      faqs: [
        ['¿Pueden hacer una llave sin la original?', 'Sí, para la mayoría de los vehículos compatibles. Podemos cortar y programar una llave nueva donde esté estacionado su auto.'],
        ['¿Necesito una grúa?', 'Por lo general, no. Para la mayoría de los vehículos compatibles, podemos reemplazar su llave en su ubicación en Coral Springs.'],
        ['¿Puedo obtener una llave nueva hoy?', 'Ofrecemos servicio móvil el mismo día. Llame para confirmar compatibilidad y disponibilidad.'],
      ],
    },
  },
  {
    path: '/lp/coral-springs/car-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-lockout',
    en: {
      headline: 'Locked Out of Your Car in Coral Springs?',
      lead: 'Keys locked in your car, SUV, van or pickup? Call Pro Locksmith Tech for mobile car lockout service at your location in Coral Springs.',
      call: 'Call for Car Lockout Help',
      benefits: ['Car, SUV, van and pickup lockouts', 'Mobile help at your driveway, parking lot or other location', 'Same-day lockout assistance when available'],
      faqs: [
        ['Can you unlock an SUV or pickup?', 'Yes. We help with car, SUV, van and pickup lockouts.'],
        ['Can you come to a parking lot in Coral Springs?', 'Yes. We provide mobile lockout assistance at the vehicle location.'],
        ['What if my keys are lost rather than locked inside?', 'We also provide car key replacement and programming services for most supported vehicles.'],
      ],
    },
    es: {
      headline: '¿Se quedó fuera de su auto en Coral Springs?',
      lead: '¿Dejó las llaves dentro del auto, SUV, camioneta o pickup? Llame a Pro Locksmith Tech para servicio móvil de apertura en Coral Springs.',
      call: 'Llame para abrir su auto',
      benefits: ['Apertura de autos, SUV, vans y pickups', 'Asistencia móvil en estacionamientos y otras ubicaciones', 'Servicio de apertura el mismo día según disponibilidad'],
      faqs: [
        ['¿Pueden abrir un SUV o una pickup?', 'Sí. Ayudamos con aperturas de autos, SUV, vans y pickups.'],
        ['¿Pueden ir a un estacionamiento en Coral Springs?', 'Sí. Ofrecemos asistencia móvil donde está el vehículo.'],
        ['¿Qué hago si perdí las llaves?', 'También ofrecemos reemplazo y programación de llaves para la mayoría de los vehículos compatibles.'],
      ],
    },
  },
  {
    path: '/lp/coral-springs/house-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'house-lockout',
    en: {
      headline: 'Locked Out of Your Home in Coral Springs?',
      lead: 'Locked out of your house, apartment or condo? Our mobile locksmiths come to your location in Coral Springs to help you get back inside.',
      call: 'Call for House Lockout Help',
      benefits: ['House, apartment and condominium lockouts', 'Mobile locksmith service at your door', 'Help with damaged or malfunctioning door locks'],
      faqs: [
        ['Do you help with apartment and condo lockouts?', 'Yes. We help with houses, apartments and condos.'],
        ['Can you come to my home in Coral Springs?', 'Yes. We bring mobile locksmith equipment to your location.'],
        ['Can you repair the lock if it is damaged?', 'We can inspect the lock and explain repair or replacement options.'],
      ],
    },
    es: {
      headline: '¿Se quedó fuera de casa en Coral Springs?',
      lead: '¿No puede entrar a su casa, apartamento o condominio? Nuestros cerrajeros móviles van a su ubicación en Coral Springs para ayudarle.',
      call: 'Llame para abrir su vivienda',
      benefits: ['Apertura de casas, apartamentos y condominios', 'Servicio móvil en la puerta de su vivienda', 'Ayuda con cerraduras dañadas o que no funcionan'],
      faqs: [
        ['¿Atienden apartamentos y condominios?', 'Sí. Ayudamos con aperturas de casas, apartamentos y condominios.'],
        ['¿Pueden venir a mi casa en Coral Springs?', 'Sí. Llevamos las herramientas de cerrajería móvil a su ubicación.'],
        ['¿Pueden reparar la cerradura si está dañada?', 'Podemos revisar la cerradura y explicarle las opciones de reparación o reemplazo.'],
      ],
    },
  },
  {
    path: '/lp/coral-springs/lock-rekeying',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'lock-rekeying',
    en: {
      headline: 'Rekey Your Locks in Coral Springs',
      lead: 'Moving in, missing keys or changing who has access? We come to your Coral Springs location to rekey your existing locks.',
      call: 'Call for Lock Rekeying',
      benefits: ['Rekey existing locks without changing all the hardware', 'Update access after moving or losing keys', 'On-site rekeying for homes and many businesses'],
      faqs: [
        ['What does rekeying do?', 'Rekeying changes which key operates an existing lock without replacing the entire lock.'],
        ['Should I rekey after moving?', 'It is a practical way to change which keys work at your new home.'],
        ['Can you rekey more than one door?', 'Yes, we can assess multiple compatible locks at your location.'],
      ],
    },
    es: {
      headline: 'Cambie la combinación de sus cerraduras en Coral Springs',
      lead: '¿Se mudó, perdió llaves o necesita cambiar quién tiene acceso? Vamos a su ubicación en Coral Springs para cambiar la combinación de sus cerraduras.',
      call: 'Llame para cambiar la combinación',
      benefits: ['Cambio de combinación sin reemplazar todas las cerraduras', 'Actualización de acceso después de mudanzas o pérdida de llaves', 'Servicio en el lugar para viviendas y muchos negocios'],
      faqs: [
        ['¿Qué hace el cambio de combinación?', 'Permite que una cerradura existente funcione con otra llave sin reemplazar toda la cerradura.'],
        ['¿Conviene hacerlo después de mudarse?', 'Es una forma práctica de cambiar cuáles llaves abren su nueva vivienda.'],
        ['¿Pueden trabajar en varias puertas?', 'Sí, podemos revisar varias cerraduras compatibles en su ubicación.'],
      ],
    },
  },
];

const LOCAL_CITIES = [
  ['parkland', 'Parkland'],
  ['coconut-creek', 'Coconut Creek'],
  ['margate', 'Margate'],
  ['local', 'North Broward'],
] as const;

function localizeCopy(copy: LocalPaidPage['en'], city: LocalPaidPage['cityName'] | 'el norte de Broward'): LocalPaidPage['en'] {
  const replace = (value: string) => value.replaceAll('Coral Springs', city);
  return {
    headline: replace(copy.headline), lead: replace(copy.lead), call: replace(copy.call),
    benefits: copy.benefits.map(replace),
    faqs: copy.faqs.map(([question, answer]): [string, string] => [replace(question), replace(answer)]),
  };
}

// Only these explicitly approved cities and existing service combinations are registered.
export const LOCAL_PAID_PAGES: LocalPaidPage[] = [
  ...CORAL_SPRINGS_PAGES,
  ...LOCAL_CITIES.flatMap(([citySlug, cityName]) => CORAL_SPRINGS_PAGES.map(page => ({
    ...page,
    path: page.path.replace('/lp/coral-springs', '/lp/' + citySlug),
    citySlug, cityName,
    en: localizeCopy(page.en, cityName),
    es: localizeCopy(page.es, citySlug === 'local' ? 'el norte de Broward' : cityName),
  }))),
];

export function getLocalPaidPage(pathOrKey: string): LocalPaidPage | undefined {
  const path = pathOrKey.startsWith('/') ? pathOrKey.replace(/\/+$/, '') : '/lp/' + pathOrKey.replace(/\/+$/, '');
  return LOCAL_PAID_PAGES.find(page => page.path === path);
}
