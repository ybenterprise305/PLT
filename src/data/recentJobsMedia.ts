export const recentJobsPath = '/recent-jobs';
export type Text = readonly [en: string, es: string];

export interface Photo {
  stem: string;
  label: Text;
  alt: Text;
}
interface Group {
  title: Text;
  path: string;
  photos: Photo[];
}

export const recentJobGroups: Group[] = [
  {
    title: ['Car keys and mobile automotive jobs', 'Llaves de auto y trabajos de cerrajería automotriz'],
    path: '/services/automotive-locksmith',
    photos: [
      { stem: 'two-car-key-fobs', label: ['Car key fobs', 'Controles de automóvil'], alt: ['Two car key fobs held side by side inside a vehicle', 'Dos controles de auto sostenidos juntos dentro de un vehículo'] },
      { stem: 'mobile-locksmith-at-vehicle', label: ['On-site automotive service', 'Servicio automotriz en el lugar'], alt: ['Mobile locksmith working beside the open driver door of a car', 'Cerrajero móvil trabajando junto a la puerta abierta del conductor'] },
      { stem: 'car-key-fob-closeup', label: ['Replacement car key fob', 'Control de reemplazo para auto'], alt: ['Hand holding a car key fob in front of the dashboard', 'Mano sosteniendo un control de auto frente al tablero'] },
    ],
  },
  {
    title: ['Home locks and door hardware', 'Cerraduras y herrajes de viviendas'],
    path: '/services/residential-locksmith',
    photos: [
      { stem: 'residential-entry-handle-and-deadbolt', label: ['Decorative entry hardware', 'Herrajes decorativos de entrada'], alt: ['Decorative handle and deadbolt on a residential entry door', 'Manija decorativa y cerrojo de una puerta exterior de vivienda'] },
      { stem: 'keypad-deadbolt-on-door', label: ['Electronic keypad deadbolt', 'Cerrojo electrónico con teclado'], alt: ['Electronic keypad deadbolt fitted to a white door', 'Cerrojo electrónico con teclado colocado en una puerta blanca'] },
      { stem: 'satin-deadbolt-and-door-hardware', label: ['Satin-finish deadbolt', 'Cerrojo de acabado satinado'], alt: ['Close-up of a satin-finish deadbolt mounted on a dark door', 'Primer plano de un cerrojo satinado instalado en una puerta oscura'] },
    ],
  },
  {
    title: ['Commercial lock and door work', 'Trabajos en puertas y cerraduras comerciales'],
    path: '/services/commercial-locksmith',
    photos: [
      { stem: 'commercial-door-lock-hardware', label: ['Commercial lever and latch', 'Manija y pestillo comerciales'], alt: ['Locksmith working on a commercial door lever and latch', 'Cerrajero trabajando en la manija y el pestillo de una puerta comercial'] },
      { stem: 'electronic-door-lever', label: ['Electronic access hardware', 'Herrajes electrónicos de acceso'], alt: ['SALTO electronic lever mounted on a door', 'Manija electrónica SALTO instalada en una puerta'] },
      { stem: 'metal-door-lever-and-cylinder', label: ['Door lever and cylinder', 'Manija y cilindro de puerta'], alt: ['Metal door lever and lock cylinder on a commercial door', 'Manija metálica y cilindro de cerradura de una puerta comercial'] },
    ],
  },
  {
    title: ['Rekeying and the mobile workbench', 'Cambios de combinación y banco de trabajo móvil'],
    path: '/services/lock-rekeying',
    photos: [
      { stem: 'lock-rekeying-at-workbench', label: ['Rekeying at the workbench', 'Cambio de combinación en el banco'], alt: ['Locksmith handling a lock cylinder at a mobile workbench', 'Cerrajero trabajando con un cilindro en un banco de trabajo móvil'] },
      { stem: 'lock-rekeying-pin-kit', label: ['Rekeying tools and parts', 'Herramientas y piezas de cerrajería'], alt: ['Rekeying pin kit and lock components arranged on a workbench', 'Juego de pernos y piezas de cerradura sobre un banco de trabajo'] },
      { stem: 'mobile-locksmith-van-workbench', label: ['Inside the mobile workshop', 'Interior del taller móvil'], alt: ['Key-cutting machine and tools inside the mobile locksmith van', 'Máquina de corte de llaves y herramientas dentro de la camioneta'] },
    ],
  },
];


export const jobPhotos = recentJobGroups.flatMap(group => group.photos.map(photo => ({ ...photo, servicePath: group.path })));
export function recentJobPath(stem: string) { return recentJobsPath + '/' + stem; }

export function photoSource(stem: string, width: 360 | 480 | 720 = 720) {
  return '/real-service-media/' + stem + '-' + width + '.webp';
}
export function photoSources(stem: string) {
  return ([360, 480, 720] as const).map(w => photoSource(stem, w) + ' ' + w + 'w').join(', ');
}
