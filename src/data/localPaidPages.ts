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
      headline: "Mobile locksmith in Coral Springs",
      lead: "We come to homes, businesses and parked cars in Coral Springs for lockouts, new keys and lock repairs.",
      call: "Call Your Local Locksmith",
      benefits: ["Car keys for compatible vehicles", "Home and car lockouts", "Lock repairs and rekeying"],
      faqs: [
        ["Can I schedule a visit after moving in?", "Yes. We can check which locks can share a new key and which need separate keys."],
        ["Do I need to bring my car anywhere?", "We come to the car for supported jobs. Call with the year, make and model to confirm."],
      ],
    },
    es: {
      headline: "Cerrajero a domicilio en Coral Springs",
      lead: "Atendemos viviendas, negocios y autos en Coral Springs. Abrimos puertas, hacemos llaves y reparamos cerraduras.",
      call: "Llamar al cerrajero",
      benefits: ["Llaves para autos compatibles", "Apertura de casas y autos", "Reparación y cambio de combinación"],
      faqs: [
        ["¿Puedo programar una visita después de mudarme?", "Sí. Revisamos qué cerraduras pueden usar la misma llave nueva y cuáles necesitan llaves distintas."],
        ["¿Tengo que llevar el auto a un taller?", "Si el servicio es compatible con su vehículo, vamos hasta donde esté. Llame con el año, la marca y el modelo para confirmar."],
      ],
    },
  },
  {
    path: '/lp/coral-springs/car-key-replacement',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-key-replacement',
    en: {
      headline: "Car key replacement in Coral Springs",
      lead: "We cut and program keys where you’re parked. Call with the year, make and model to check compatibility.",
      call: "Call for a New Car Key",
      benefits: ["Spare keys", "Replacement keys with a chip", "Smart keys for push-button starts"],
      faqs: [
        ["Can you copy my only working key?", "For compatible vehicles, yes. Keep the working key handy so we can test both keys together."],
        ["Why does my key open the door but not start the car?", "The blade can fit even if the car doesn’t recognize the chip. Programming may be needed."],
      ],
    },
    es: {
      headline: "Llaves de auto a domicilio en Coral Springs",
      lead: "Cortamos y programamos llaves donde esté su auto. Llame con el año, la marca y el modelo para confirmar la compatibilidad.",
      call: "Llamar para pedir una llave",
      benefits: ["Copias de llaves", "Llaves de repuesto con chip", "Llaves inteligentes para autos con botón de arranque"],
      faqs: [
        ["¿Pueden hacer una copia si solo tengo una llave?", "Sí, si el vehículo es compatible. Tenga a mano la original para probar las dos."],
        ["¿Por qué la llave abre la puerta pero no arranca el auto?", "Aunque la llave encaje, el auto puede no reconocer el chip. Quizás haya que programarlo."],
      ],
    },
  },
  {
    path: '/lp/coral-springs/lost-car-keys',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'lost-car-keys',
    en: {
      headline: "Lost your only car key in Coral Springs?",
      lead: "Even without the original, we can make a new key for compatible vehicles where they’re parked.",
      call: "Call Now for Lost Car Keys",
      benefits: ["Cutting without a spare", "Chip programming", "Smart key replacement"],
      faqs: [
        ["Should I arrange a tow first?", "Call with the year, make and model first. We’ll check whether the work can be done on site."],
        ["Will the missing key still work?", "Some cars let us remove a key from the starting system. Its metal blade may still open the door."],
      ],
    },
    es: {
      headline: "¿Perdió la única llave de su auto en Coral Springs?",
      lead: "Aunque no tenga la original, podemos hacer una llave nueva donde esté estacionado el auto si el modelo es compatible.",
      call: "Llamar para pedir una llave nueva",
      benefits: ["Corte sin la llave original", "Programación de chips", "Reemplazo de llaves inteligentes"],
      faqs: [
        ["¿Pido una grúa primero?", "Antes de pedirla, llame con el año, la marca y el modelo para confirmar si podemos hacer el trabajo allí mismo."],
        ["¿Seguirá funcionando la llave perdida?", "En algunos autos podemos desactivarla para el arranque. La parte metálica aún podría abrir la puerta."],
      ],
    },
  },
  {
    path: '/lp/coral-springs/car-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'car-lockout',
    en: {
      headline: "Locked out of your car in Coral Springs?",
      lead: "We come to your parked car to help you get back in. If someone inside is in danger, call 911 first.",
      call: "Call for Car Lockout Help",
      benefits: ["Keys on the seat", "Doors locked with the engine running", "Keys in the trunk"],
      faqs: [
        ["Will opening the door unlock the trunk?", "Some cars disable the trunk release when locked. We’ll check the options for your model."],
        ["What if the remote stopped working?", "Some remotes have a built-in key. Check your owner’s manual for the emergency door lock."],
      ],
    },
    es: {
      headline: "¿Dejó las llaves dentro del auto en Coral Springs?",
      lead: "Vamos hasta su auto para abrirlo. Si alguien dentro está en peligro, llame primero al 911.",
      call: "Llamar para abrir el auto",
      benefits: ["Llaves en el asiento", "Auto cerrado con el motor encendido", "Llaves en el maletero"],
      faqs: [
        ["¿Al abrir la puerta podré abrir el maletero?", "Algunos autos bloquean el botón interior. Revisamos las opciones según el modelo."],
        ["¿Y si el control no responde?", "Algunos controles tienen una llave integrada. Consulte el manual para localizar la cerradura de emergencia."],
      ],
    },
  },
  {
    path: '/lp/coral-springs/house-lockout',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'house-lockout',
    en: {
      headline: "Locked out of your home in Coral Springs?",
      lead: "We help residents get back into houses and apartments when the key is missing or the lock won’t turn.",
      call: "Call for House Lockout Help",
      benefits: ["Doors that locked behind you", "Jammed front door locks", "Keys broken in the lock"],
      faqs: [
        ["Should I call my landlord first?", "If you rent, the manager may have a spare key or a procedure for after-hours access."],
        ["What if my ID is inside?", "Tell us before the visit so we can discuss how to confirm you live there."],
      ],
    },
    es: {
      headline: "¿Se quedó fuera de casa en Coral Springs?",
      lead: "Le ayudamos a entrar a su casa o apartamento si perdió la llave o la cerradura no gira.",
      call: "Llamar para abrir la puerta",
      benefits: ["Puertas que se cerraron solas", "Cerraduras atascadas", "Llaves rotas dentro de la cerradura"],
      faqs: [
        ["¿Debo llamar primero al propietario?", "Si alquila, la administración podría tener una copia o un procedimiento para entrar fuera de horario."],
        ["¿Y si mi identificación está adentro?", "Avísenos antes de la visita para ver cómo confirmar que vive allí."],
      ],
    },
  },
  {
    path: '/lp/coral-springs/lock-rekeying',
    citySlug: area, cityName: 'Coral Springs',
    serviceSlug: 'lock-rekeying',
    en: {
      headline: "Lock rekeying in Coral Springs",
      lead: "We can change the pins inside compatible locks so only the new keys work.",
      call: "Call for Lock Rekeying",
      benefits: ["Moving into a new home", "Lost or unreturned keys", "Several doors on one key"],
      faqs: [
        ["Can one key open every door?", "Often, if the cylinders accept the same type of key. A different keyway may require a new cylinder."],
        ["Will this change my keypad code?", "No. Delete old access codes separately using the lock’s instructions."],
      ],
    },
    es: {
      headline: "Cambio de combinación de cerraduras en Coral Springs",
      lead: "En cerraduras compatibles, cambiamos los pines del cilindro para que solo funcionen las llaves nuevas.",
      call: "Llamar para cambiar la combinación",
      benefits: ["Mudanza a otra vivienda", "Llaves perdidas o sin devolver", "Una sola llave para varias puertas"],
      faqs: [
        ["¿Puedo usar una llave para todas las puertas?", "Depende de si los cilindros admiten el mismo tipo de llave. A veces hay que cambiar un cilindro."],
        ["¿También cambia el código de acceso?", "No. Borre los códigos anteriores siguiendo las instrucciones de la cerradura."],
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
