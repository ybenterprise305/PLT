import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

import { recentJobsPath as pagePath, recentJobGroups as groups, recentJobPath, photoSource, photoSources, type Text } from '../data/recentJobsMedia';

const fieldNotes: Record<string, Text> = {
  '/services/automotive-locksmith': [
    'Compare the two fobs in the first photo, then watch the remote test below. A flash from the car can confirm a button press. To check a spare, keep the original out of range and try starting the car with the spare alone.',
    'En la primera foto hay dos controles. En el video se ve la prueba junto al auto. Aunque las luces respondan al botón, falta comprobar el arranque. Aleje el control original y pruebe encender el auto solo con la copia.',
  ],
  '/services/residential-locksmith': [
    'Look at the keypad above the handle in the middle photo. If yours beeps but the bolt stops halfway, keep the door open and turn the inside knob on the deadbolt by hand. If it moves freely, check the opening in the frame for fresh scrape marks before buying another keypad.',
    'Fíjese en el cerrojo con teclado de la foto central. Si el teclado suena y el pasador se queda a medio camino, abra la puerta y gire la perilla interior del cerrojo. Si gira sin esfuerzo, busque marcas de roce en el marco antes de comprar otro teclado.',
  ],
  '/services/commercial-locksmith': [
    'The first photo shows the latch at the edge of the door. The next shows a lever with an electronic reader. When reporting a problem, tell the building manager what happens after the reader accepts a badge. Does the lever move? Does the latch pull back? Those details help separate a badge issue from a mechanical one.',
    'La primera imagen muestra el pestillo en el canto de la puerta y la siguiente, una manija con lector electrónico. Si el lector acepta la tarjeta, dígale al administrador qué pasa al bajar la manija. ¿Se mueve la manija? ¿Se retrae el pestillo? Así podrá orientar la revisión del mecanismo.',
  ],
  '/services/lock-rekeying': [
    'The small pins in the kit fit inside a lock cylinder. Changing their sizes lets a different key turn the same cylinder. After a rekey, keep each door open and check both keys. The new one should turn smoothly and the old one should no longer turn.',
    'Los pines del estuche van dentro del cilindro. Al cambiar la combinación de tamaños, se conserva el cilindro y se usa otra llave. Antes de cerrar cada puerta, pruebe las dos llaves con la puerta abierta. La nueva debe girar con facilidad y la anterior debe dejar de funcionar.',
  ],
};

const videos: { stem: string; label: Text; caption: Text; seconds: Text }[] = [
  { stem: 'vehicle-key-fob-check', label: ['Checking a vehicle key fob', 'Prueba de un control de auto'], caption: ['A remote is tested beside a vehicle. The clip plays in full with the original sound.', 'Se prueba un control junto a un vehículo. El video está completo y conserva el audio original.'], seconds: ['0:10', '0:10'] },
  { stem: 'key-cutting-machine', label: ['A key-cutting machine at work', 'Una máquina cortadora de llaves en acción'], caption: ['A close-up of the machine cutting a car key. The sound comes from the original recording.', 'Un primer plano de la máquina mientras corta una llave de auto. Se conserva el audio original.'], seconds: ['0:11', '0:11'] },
  { stem: 'full-mobile-locksmith-van-tour', label: ['Full tour of our mobile locksmith van', 'Recorrido completo por nuestra camioneta de cerrajería'], caption: ['See the workbench, tool drawers, and storage in our mobile workshop, with the original sound.', 'Vea el banco de trabajo, los cajones de herramientas y el espacio de almacenamiento del taller móvil, con el audio original.'], seconds: ['1:19', '1:19'] },
];

export function RecentJobsPage() {
  const { isSpanish } = useLanguage();
  const lang = isSpanish ? 1 : 0;
  const title = isSpanish ? 'Trabajos recientes' : 'Recent Jobs';
  const description = isSpanish
    ? 'Vea 12 fotos de trabajos de cerrajería y tres videos del taller móvil. Aprenda qué comprobar al recibir una llave o al probar una cerradura.'
    : 'Explore 12 locksmith job photos and three videos, from a car remote test to a tour of the van. Learn what to check when you get a new key.';

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:space-y-14 sm:py-14">
      <SEOHead title={(isSpanish ? 'Fotos y videos de trabajos de cerrajería' : 'Recent Locksmith Jobs in Photos and Videos') + ' | Pro Locksmith Tech'} description={description} canonicalPath={pagePath} />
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
            <p className="max-w-3xl leading-7 text-slate-200">{fieldNotes[group.path][lang]}</p>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.photos.map(photo => {
                return (
                  <li key={photo.stem} className="plt-paper overflow-hidden rounded-xl border">
                    <figure>
                      <LocalizedA href={recentJobPath(photo.stem)} className="block hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-300 focus-visible:outline-offset-[-3px]">
                      <img src={photoSource(photo.stem)} srcSet={photoSources(photo.stem)}
                        sizes="(min-width: 1152px) 360px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 42px)"
                        width={720} height={480} alt={photo.alt[lang]} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                      <span className="block px-4 py-3 font-semibold">{photo.label[lang]} <span aria-hidden="true">›</span></span>
                      </LocalizedA>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section id="job-videos" aria-labelledby="job-video-heading" className="scroll-mt-28 space-y-4">
        <h2 id="job-video-heading" className="font-heading text-3xl font-bold text-white">{isSpanish ? 'Videos completos' : 'Full videos'}</h2>
        <p className="text-slate-300">{isSpanish ? 'Los videos conservan el audio original. Presione reproducir para verlos.' : 'Each video has its original sound. Press play to watch.'}</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map(video => {
            const file = '/recent-jobs-media/' + video.stem;
            return (
              <li key={video.stem} className="plt-paper overflow-hidden rounded-xl border">
                <figure>
                  <video aria-label={video.label[lang]} aria-describedby={video.stem + '-description'}
                    controls playsInline preload="none" poster={file + '.webp'}
                    width={540} height={960} className="h-auto w-full bg-slate-950">
                    <source src={file + '.mp4'} type="video/mp4" />
                    <a href={file + '.mp4'}>{isSpanish ? 'Abrir video' : 'Open video'}</a>
                  </video>
                  <figcaption className="space-y-2 p-4">
                    <h3 className="font-heading text-lg font-bold">{video.label[lang]} <span className="ml-1 text-xs font-normal text-slate-300">({video.seconds[lang]})</span></h3>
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
