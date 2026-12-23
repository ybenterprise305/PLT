export const WORK_PATH = '/completed-work';

export const workExamples = [
  {
    id: 'automotive',
    service: 'automotive-locksmith',
    asset: 'kia-car-key-fobs',
    widths: [360, 480, 720],
    en: ['Car keys and fobs', 'On-site key cutting and programming for compatible vehicles.', 'Two Kia flip-key fobs held inside the vehicle'],
    es: ['Llaves y controles de autos', 'Corte de llaves y programación de controles para vehículos compatibles en su ubicación.', 'Dos controles con llave plegable de Kia dentro del vehículo'],
  },
  {
    id: 'residential',
    service: 'residential-locksmith',
    asset: 'brass-entry-door-handle',
    widths: [360, 480, 720],
    en: ['Home locks', 'Help with home lockouts, rekeying and lock installation.', 'Brass lever handle on a residential entry door'],
    es: ['Cerraduras de viviendas', 'Ayuda con aperturas, cambios de combinación e instalación de cerraduras.', 'Manija de latón en una puerta de entrada residencial'],
  },
  {
    id: 'commercial',
    service: 'commercial-locksmith',
    asset: 'metal-door-lever-and-cylinder',
    widths: [360, 480, 720],
    en: ['Business doors and locks', 'Lock and door hardware service for shops, offices and other businesses.', 'Metal door lever and lock cylinder on a commercial door'],
    es: ['Puertas y cerraduras comerciales', 'Servicio de cerraduras y herrajes para locales, oficinas y otros negocios.', 'Manija metálica y cilindro de cerradura en una puerta comercial'],
  },
  {
    id: 'mobile-service',
    service: 'emergency-locksmith-service',
    asset: 'mobile-locksmith-van-workbench',
    widths: [360, 480, 720],
    en: ['Mobile locksmith service', 'We come to your vehicle, home or business. Emergency assistance is available Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays).', 'Key-cutting machine and tools inside a mobile locksmith van'],
    es: ['Cerrajería móvil', 'Acudimos a su auto, vivienda o negocio. Hay asistencia de emergencia de domingo a viernes.', 'Máquina de corte y herramientas dentro de una camioneta de cerrajería'],
  },
] as const;

export const completedWorkLinks: Partial<Record<string, string>> = {
  'automotive-locksmith': 'automotive',
  'key-replacement': 'automotive',
  'commercial-locksmith': 'commercial',
  'lock-installation': 'commercial',
  'vehicle-key-compatibility': 'automotive',
};

export function workExampleImage(example: typeof workExamples[number]) {
  const stem = '/real-service-media/' + example.asset;
  return {
    src: stem + '-720.webp',
    srcSet: example.widths.map(width => stem + '-' + width + '.webp ' + width + 'w').join(', '),
    width: 720,
    height: 480,
  };
}
