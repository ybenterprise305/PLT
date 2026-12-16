import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

import { recentJobsPath as pagePath, recentJobGroups as groups, recentJobPath, photoSource, photoSources, type Text } from '../data/recentJobsMedia';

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
    ? 'Fotos y videos reales de Pro Locksmith Tech: llaves de auto, cerraduras residenciales, herrajes comerciales y nuestro taller móvil.'
    : 'See real photos and videos of Pro Locksmith Tech’s car key jobs, home locks, commercial door hardware and mobile workshop.';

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
