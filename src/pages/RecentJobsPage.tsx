import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

const pagePath = '/recent-jobs';
type Text = readonly [en: string, es: string];

interface Photo {
  stem: string;
  label: Text;
  alt: Text;
}
interface Group {
  title: Text;
  path: string;
  photos: Photo[];
}

const groups: Group[] = [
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

const videos: { stem: string; label: Text; caption: Text }[] = [
  { stem: 'key-fob-function-check', label: ['Checking a car key fob', 'Prueba de un control de auto'], caption: ['The vehicle’s light flashes when the technician presses the remote.', 'La luz del auto parpadea cuando el técnico presiona el control.'] },
  { stem: 'entry-door-hardware-inspection', label: ['Checking an entry-door latch', 'Revisión del pestillo de una puerta'], caption: ['A technician checks the handle and latch on an open entry door.', 'Un técnico revisa la manija y el pestillo de una puerta de entrada abierta.'] },
  { stem: 'mobile-locksmith-workshop', label: ['Inside our mobile locksmith van', 'Dentro de nuestra camioneta de cerrajería'], caption: ['A short tour of the key-cutting bench, tool drawers and storage inside the van.', 'Un recorrido breve por el banco de corte, los cajones de herramientas y el espacio de la camioneta.'] },
];

export function RecentJobsPage() {
  const { isSpanish } = useLanguage();
  const lang = isSpanish ? 1 : 0;
  const title = isSpanish ? 'Trabajos recientes' : 'Recent Jobs';
  const description = isSpanish
    ? 'Fotos y videos reales de Pro Locksmith Tech: llaves de auto, cerraduras residenciales, herrajes comerciales y nuestro taller móvil.'
    : 'See real photos and short videos of Pro Locksmith Tech’s car key jobs, home locks, commercial door hardware and mobile workshop.';

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:space-y-14 sm:py-14">
      <SEOHead title={title + ' | Pro Locksmith Tech'} description={description} canonicalPath={pagePath} />
      <Breadcrumbs trail={[[title, pagePath]]} />
      <header className="space-y-3">
        <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-200">{description}</p>
        <nav aria-label={isSpanish ? 'Secciones de trabajos recientes' : 'Recent jobs sections'} className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#job-photos" className="plt-text-link inline-flex min-h-11 items-center">{isSpanish ? 'Ver fotos' : 'Browse photos'}</a>
          <a href="#job-videos" className="plt-text-link inline-flex min-h-11 items-center">{isSpanish ? 'Ver videos' : 'Watch videos'}</a>
        </nav>
      </header>

      <section id="job-photos" aria-labelledby="job-photo-heading" className="scroll-mt-28 space-y-8">
        <h2 id="job-photo-heading" className="font-heading text-3xl font-bold text-white">{isSpanish ? 'Fotos de trabajos' : 'Job photos'}</h2>
        {groups.map(group => (
          <div key={group.path} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">{group.title[lang]}</h3>
              <LocalizedA href={group.path} className="plt-text-link inline-flex min-h-11 items-center">{isSpanish ? 'Ver servicio' : 'View service'}</LocalizedA>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.photos.map(photo => {
                const stem = '/real-service-media/' + photo.stem;
                return (
                  <li key={photo.stem} className="plt-paper overflow-hidden rounded-xl border">
                    <figure>
                      <img src={stem + '-720.webp'} srcSet={[360, 480, 720].map(w => stem + '-' + w + '.webp ' + w + 'w').join(', ')}
                        sizes="(min-width: 1152px) 360px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 42px)"
                        width={720} height={480} alt={photo.alt[lang]} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                      <figcaption className="px-4 py-3 font-semibold">{photo.label[lang]}</figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section id="job-videos" aria-labelledby="job-video-heading" className="scroll-mt-28 space-y-4">
        <h2 id="job-video-heading" className="font-heading text-3xl font-bold text-white">{isSpanish ? 'Videos cortos' : 'Short videos'}</h2>
        <p className="text-slate-300">{isSpanish ? 'Los videos no tienen audio. Cada uno tiene una descripción.' : 'These clips are silent, with a description below each video.'}</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map(video => {
            const file = '/recent-jobs-media/' + video.stem;
            return (
              <li key={video.stem} className="plt-paper overflow-hidden rounded-xl border">
                <figure>
                  <video aria-label={video.label[lang]} aria-describedby={video.stem + '-description'}
                    controls playsInline muted preload="none" poster={file + '.webp'}
                    width={480} height={854} className="h-auto w-full bg-slate-950">
                    <source src={file + '.mp4'} type="video/mp4" />
                    <a href={file + '.mp4'}>{isSpanish ? 'Abrir video' : 'Open video'}</a>
                  </video>
                  <figcaption className="space-y-2 p-4">
                    <h3 className="font-heading text-lg font-bold">{video.label[lang]}</h3>
                    <p id={video.stem + '-description'} className="text-sm leading-6 text-slate-300">{video.caption[lang]}</p>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
