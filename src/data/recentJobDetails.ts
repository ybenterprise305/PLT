import copy from './recentJobCopy.json';
import { jobPhotos, type Photo, type Text } from './recentJobsMedia';

interface JobArticle {
  title: string;
  paragraphs: string[];
  faq: [string, string][];
}
type JobCopy = Record<string, { en: JobArticle; es: JobArticle }>;
type RelatedOption = { photos: string[]; guide: [string, string, string]; englishBlog?: [string, string] };

const compatibility: RelatedOption['guide'] = ['/tips/vehicle-key-compatibility', 'Car key and fob compatibility', 'Compatibilidad de llaves y controles de auto'];
const deadbolts: RelatedOption['guide'] = ['/tips/high-security-vs-standard-deadbolts', 'Compare deadbolt types', 'Compare tipos de cerrojos'];
const doors: RelatedOption['guide'] = ['/tips/commercial-door-latch-alignment', 'Why a commercial door may not latch', 'Por qué una puerta comercial puede no quedar cerrada'];
const handover: RelatedOption['guide'] = ['/tips/business-key-handover', 'Plan a business key handover', 'Planifique la entrega de llaves en un negocio'];
const rekeyBlog: [string, string] = ['/blog/rekeying-vs-changing-locks-difference', 'Rekeying vs. replacing your locks'];
const spareBlog: [string, string] = ['/blog/spare-car-key-vs-all-keys-lost', 'A spare key vs. replacing all lost keys'];
const options: Record<string, RelatedOption> = {
  'two-car-key-fobs': { photos: ['car-key-fob-closeup', 'mobile-locksmith-at-vehicle', 'mobile-locksmith-van-workbench'], guide: compatibility, englishBlog: spareBlog },
  'mobile-locksmith-at-vehicle': { photos: ['two-car-key-fobs', 'car-key-fob-closeup', 'mobile-locksmith-van-workbench'], guide: ['/tips/lockout-what-to-do', 'What to do if you are locked out', 'Qué hacer si se queda sin acceso'], englishBlog: ['/blog/can-locksmith-make-car-key-without-original', 'Can a locksmith make a car key without the original?'] },
  'car-key-fob-closeup': { photos: ['two-car-key-fobs', 'mobile-locksmith-at-vehicle', 'mobile-locksmith-van-workbench'], guide: compatibility, englishBlog: ['/blog/can-locksmith-program-push-to-start-key', 'Push-to-start key programming'] },
  'residential-entry-handle-and-deadbolt': { photos: ['brass-entry-door-handle', 'satin-deadbolt-and-door-hardware', 'keypad-deadbolt-on-door'], guide: deadbolts, englishBlog: rekeyBlog },
  'keypad-deadbolt-on-door': { photos: ['satin-deadbolt-and-door-hardware', 'residential-entry-handle-and-deadbolt', 'electronic-door-lever'], guide: ['/tips/smart-lock-dead-battery-override', 'Planning for a smart-lock battery failure', 'Qué prever si se agota la batería de una cerradura inteligente'] },
  'satin-deadbolt-and-door-hardware': { photos: ['residential-entry-handle-and-deadbolt', 'keypad-deadbolt-on-door', 'brass-entry-door-handle'], guide: deadbolts, englishBlog: rekeyBlog },
  'commercial-door-lock-hardware': { photos: ['metal-door-lever-and-cylinder', 'electronic-door-lever', 'entry-door-lock-hardware'], guide: doors },
  'electronic-door-lever': { photos: ['commercial-door-lock-hardware', 'metal-door-lever-and-cylinder', 'keypad-deadbolt-on-door'], guide: handover },
  'metal-door-lever-and-cylinder': { photos: ['commercial-door-lock-hardware', 'electronic-door-lever', 'lock-rekeying-at-workbench'], guide: handover, englishBlog: rekeyBlog },
  'lock-rekeying-at-workbench': { photos: ['lock-rekeying-pin-kit', 'metal-door-lever-and-cylinder', 'mobile-locksmith-van-workbench'], guide: handover, englishBlog: rekeyBlog },
  'lock-rekeying-pin-kit': { photos: ['lock-rekeying-at-workbench', 'satin-deadbolt-and-door-hardware', 'mobile-locksmith-van-workbench'], guide: ['/tips/master-key-system-architecture', 'How shared-key systems differ from master keys', 'Diferencias entre usar una sola llave y una llave maestra'], englishBlog: rekeyBlog },
  'mobile-locksmith-van-workbench': { photos: ['lock-rekeying-at-workbench', 'mobile-locksmith-at-vehicle', 'lock-rekeying-pin-kit'], guide: compatibility, englishBlog: spareBlog },
};

const extras: Record<string, Photo> = {
  'brass-entry-door-handle': {
    stem: 'brass-entry-door-handle',
    label: ['Brass entry handle', 'Manija de entrada de latón'],
    alt: ['Brass lever handle on a residential entry door', 'Manija de latón en una puerta de entrada residencial'],
  },
  'entry-door-lock-hardware': {
    stem: 'entry-door-lock-hardware',
    label: ['Entry handle and latch', 'Manija y pestillo de entrada'],
    alt: ['Close-up of an entry door handle and latch during service', 'Primer plano de la manija y el pestillo durante el servicio'],
  },
};

export function getJobDetail(slug: string) {
  const photo = jobPhotos.find(p => p.stem === slug);
  const article = (copy as unknown as JobCopy)[slug];
  const links = options[slug];
  if (!photo || !article || !links) return undefined;
  const related = links.photos.flatMap(stem => {
    const detailPhoto = jobPhotos.find(p => p.stem === stem);
    const relatedPhoto = detailPhoto ?? extras[stem];
    return relatedPhoto ? [{ ...relatedPhoto, hasPage: Boolean(detailPhoto) }] : [];
  });
  return { photo, article, links, related };
}
