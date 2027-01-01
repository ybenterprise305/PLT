// Real photo placements are illustrative of services/equipment, not city-specific job evidence.

export interface ServiceImage {
  src: string;
  srcSet: string;
  enAlt: string;
  esAlt: string;
}

const widths = [360, 480, 720, 960];

function withResponsiveSizes(image: Omit<ServiceImage, 'srcSet'>): ServiceImage {
  const srcSet = widths.map(width => image.src.replace('-960.webp', '-' + width + '.webp') + ' ' + width + 'w').join(', ');
  return { ...image, srcSet };
}

export function realServicePhoto(stem: string, enAlt: string, esAlt: string): ServiceImage {
  return withResponsiveSizes({ src: '/real-service-media/' + stem + '-960.webp', enAlt, esAlt });
}

const realPhotos: Record<string, ServiceImage> = {
  'emergency-lockout-service': realServicePhoto('mobile-locksmith-at-vehicle', 'Mobile locksmith working beside the open driver door of a car', 'Cerrajero móvil trabajando junto a la puerta abierta de un auto'),
  'key-duplication': realServicePhoto('actual-key-cutting-machine', 'Automotive key cutting machine used by Pro Locksmith Tech', 'Máquina de corte de llaves automotrices de Pro Locksmith Tech'),
  'emergency-locksmith-service': realServicePhoto('mobile-locksmith-van-workbench', 'Key-cutting equipment and tools inside the mobile locksmith workshop', 'Equipo de corte de llaves y herramientas dentro del taller móvil de cerrajería'),
  'residential-locksmith': realServicePhoto('residential-entry-handle-and-deadbolt', 'Decorative front-door handle and deadbolt on a residential entry door', 'Manija decorativa y cerrojo en una puerta exterior de vivienda'),
  'commercial-locksmith': realServicePhoto('commercial-door-lock-hardware', 'Locksmith working on a commercial door lever and latch', 'Cerrajero trabajando en la manija y el pestillo de una puerta comercial'),
  'automotive-locksmith': realServicePhoto('mobile-locksmith-at-vehicle', 'Mobile locksmith working beside the open driver door of a car', 'Cerrajero móvil trabajando junto a la puerta abierta de un auto'),
  'lock-repair': realServicePhoto('entry-door-lock-hardware', 'Close-up of an entry door handle and latch during service', 'Primer plano de la manija y el pestillo de una puerta durante el servicio'),
  'lock-replacement': realServicePhoto('satin-deadbolt-and-door-hardware', 'Satin-finish deadbolt on a dark door', 'Cerrojo de acabado satinado en una puerta oscura'),
  'lock-rekeying': realServicePhoto('lock-rekeying-at-workbench', 'Locksmith handling a lock cylinder at the mobile rekeying bench', 'Cerrajero trabajando con un cilindro en su banco móvil de cerrajería'),
  'key-replacement': realServicePhoto('kia-car-key-fobs', 'Two Kia flip-key fobs held inside the vehicle', 'Dos controles con llave plegable de Kia dentro del vehículo'),
  'lock-installation': realServicePhoto('keypad-deadbolt-on-door', 'Electronic keypad deadbolt fitted to a white door', 'Cerrojo electrónico con teclado colocado en una puerta blanca'),
  'security-hardware': realServicePhoto('electronic-door-lever', 'SALTO electronic door lever installed on a door', 'Manija electrónica SALTO colocada en una puerta'),
};

export function getServiceImage(slug: string): ServiceImage {
  return realPhotos[slug] ?? realPhotos['emergency-locksmith-service'];
}
