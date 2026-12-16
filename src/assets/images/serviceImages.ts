// Preserve existing service illustrations when a matching job photo is unavailable.
// Real photo placements below are service examples, not city-specific job evidence.

export interface ServiceImage {
  src: string;
  srcSet: string;
  enAlt: string;
  esAlt: string;
}

const ORIGINAL_SERVICE_IMAGES: Record<string, Omit<ServiceImage, 'srcSet'>> = {
  'emergency-lockout-service': {
    src: '/service-images/emergency-lockout-service-960.webp',
    enAlt: 'Mobile locksmith assisting at a residential door during a lockout',
    esAlt: 'Cerrajero móvil ayudando junto a una puerta durante una apertura de emergencia',
  },
  'residential-locksmith': {
    src: '/service-images/residential-locksmith-960.webp',
    enAlt: 'Locksmith technician working on a residential door lock',
    esAlt: 'Técnica de cerrajería trabajando en una cerradura residencial',
  },
  'commercial-locksmith': {
    src: '/brand/glass-door-service-960.webp',
    enAlt: 'Illustration of a locksmith servicing a glass commercial door',
    esAlt: 'Ilustración de un cerrajero trabajando en una puerta comercial de vidrio',
  },
  'automotive-locksmith': {
    src: '/service-images/automotive-locksmith-960.webp',
    enAlt: 'Automotive locksmith preparing vehicle key programming equipment',
    esAlt: 'Cerrajero automotriz preparando equipo de programación de llaves',
  },
  'lock-repair': {
    src: '/service-images/lock-repair-960.webp',
    enAlt: 'Technician examining door locks and repair hardware',
    esAlt: 'Técnica revisando cerraduras y piezas para su reparación',
  },
  'lock-replacement': {
    src: '/service-images/lock-replacement-960.webp',
    enAlt: 'Technician working with a residential deadbolt lock',
    esAlt: 'Cerrajero trabajando con un cerrojo residencial',
  },
  'lock-rekeying': {
    src: '/service-images/lock-rekeying-960.webp',
    enAlt: 'Locksmith showing lock components and rekeying tools at a home',
    esAlt: 'Técnica mostrando componentes de cerradura y herramientas para cambiar su combinación',
  },
  'key-duplication': {
    src: '/service-images/key-duplication-960.webp',
    enAlt: 'Technician operating key cutting equipment inside a mobile locksmith workshop',
    esAlt: 'Técnica trabajando con una máquina de corte de llaves en una unidad móvil',
  },
  'key-replacement': {
    src: '/service-images/key-replacement-960.webp',
    enAlt: 'Mobile automotive locksmith presenting replacement car keys beside a vehicle',
    esAlt: 'Cerrajero móvil entregando llaves de reemplazo junto a un vehículo',
  },
  'lock-installation': {
    src: '/service-images/lock-installation-960.webp',
    enAlt: 'Technician presenting door lock installation hardware',
    esAlt: 'Técnica mostrando herrajes para instalar cerraduras',
  },
  'security-hardware': {
    src: '/service-images/security-hardware-960.webp',
    enAlt: 'Commercial locksmith preparing door cylinder and security hardware',
    esAlt: 'Cerrajero comercial preparando un cilindro y herrajes de seguridad',
  },
  'emergency-locksmith-service': {
    src: '/service-images/emergency-locksmith-service-960.webp',
    enAlt: 'Branded mobile locksmith service van in a South Florida neighborhood',
    esAlt: 'Camioneta de servicio móvil de cerrajería en el sur de Florida',
  },
};
const widths = [360, 480, 720, 960];

function withResponsiveSizes(image: Omit<ServiceImage, 'srcSet'>): ServiceImage {
  const srcSet = widths.map(width => image.src.replace('-960.webp', '-' + width + '.webp') + ' ' + width + 'w').join(', ');
  return { ...image, srcSet };
}

export function realServicePhoto(stem: string, enAlt: string, esAlt: string): ServiceImage {
  return withResponsiveSizes({ src: '/real-service-media/' + stem + '-960.webp', enAlt, esAlt });
}

// The local page keeps its original, explicitly labeled illustration.
export function getServiceIllustration(slug: string): ServiceImage {
  return withResponsiveSizes(ORIGINAL_SERVICE_IMAGES[slug] ?? ORIGINAL_SERVICE_IMAGES['emergency-locksmith-service']);
}

const realPhotos: Partial<Record<string, ServiceImage>> = {
  'residential-locksmith': realServicePhoto('residential-entry-handle-and-deadbolt', 'Decorative front-door handle and deadbolt on a residential entry door', 'Manija decorativa y cerrojo en una puerta exterior de vivienda'),
  'commercial-locksmith': realServicePhoto('commercial-door-lock-hardware', 'Locksmith working on a commercial door lever and latch', 'Cerrajero trabajando en la manija y el pestillo de una puerta comercial'),
  'automotive-locksmith': realServicePhoto('mobile-locksmith-at-vehicle', 'Mobile locksmith working beside the open driver door of a car', 'Cerrajero móvil trabajando junto a la puerta abierta de un auto'),
  'lock-repair': realServicePhoto('entry-door-lock-hardware', 'Close-up of an entry door handle and latch during service', 'Primer plano de la manija y el pestillo de una puerta durante el servicio'),
  'lock-replacement': realServicePhoto('satin-deadbolt-and-door-hardware', 'Satin-finish deadbolt on a dark door', 'Cerrojo de acabado satinado en una puerta oscura'),
  'lock-rekeying': realServicePhoto('lock-rekeying-at-workbench', 'Locksmith handling a lock cylinder at the mobile rekeying bench', 'Cerrajero trabajando con un cilindro en su banco móvil de cerrajería'),
  'key-replacement': realServicePhoto('car-key-fob-closeup', 'Car key fob held in front of a vehicle dashboard', 'Control de llave de auto frente al tablero del vehículo'),
  'lock-installation': realServicePhoto('keypad-deadbolt-on-door', 'Electronic keypad deadbolt fitted to a white door', 'Cerrojo electrónico con teclado colocado en una puerta blanca'),
  'security-hardware': realServicePhoto('electronic-door-lever', 'SALTO electronic door lever installed on a door', 'Manija electrónica SALTO colocada en una puerta'),
};

export function getServiceImage(slug: string): ServiceImage {
  return realPhotos[slug] ?? getServiceIllustration(slug);
}
