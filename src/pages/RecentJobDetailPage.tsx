import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { getJobDetail } from '../data/recentJobDetails';
import { photoSource, photoSources, recentJobPath, recentJobsPath } from '../data/recentJobsMedia';
import type { RouteProps } from '../routes';
import { NotFoundPage } from './NotFoundPage';

export function RecentJobDetailPage({ slug, onNavigate }: RouteProps) {
  const { isSpanish } = useLanguage();
  const lang = isSpanish ? 1 : 0;
  const job = getJobDetail(slug);
  if (!job) return <NotFoundPage onNavigate={onNavigate} />;
  const { photo, article, links, related } = job;
  const details = article[isSpanish ? 'es' : 'en'];
  const detailPath = recentJobPath(slug);
  const title = details.title;
  const preview = details.paragraphs[0].split(/(?<=\.)\s+/)[0];
  const description = preview + (isSpanish ? ' Vea fotos relacionadas y respuestas a preguntas comunes.' : ' See related photos and answers to common questions.');

  return (
    <article className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:py-14">
      <SEOHead title={title + ' | Pro Locksmith Tech'} description={description} canonicalPath={detailPath} />
      <Breadcrumbs trail={[[isSpanish ? 'Trabajos recientes' : 'Recent Jobs', recentJobsPath], [title, detailPath]]} />
      <header className="max-w-4xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">{isSpanish ? 'Una foto de nuestro trabajo' : 'A photo from our work'}</p>
        <h1 className="font-heading text-3xl font-bold text-white sm:text-5xl">{title}</h1>
      </header>
      <section aria-labelledby="job-overview" className="grid items-start gap-6 lg:grid-cols-2">
        <figure className="plt-paper overflow-hidden rounded-xl border">
          <img src={photoSource(photo.stem)} srcSet={photoSources(photo.stem)}
            sizes="(min-width: 1152px) 540px, (min-width: 1024px) 47vw, calc(100vw - 42px)"
            width={720} height={480} alt={photo.alt[lang]} fetchPriority="high" decoding="async" className="aspect-[3/2] w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm text-slate-300">{photo.label[lang]}</figcaption>
        </figure>
        <div className="space-y-4">
          <h2 id="job-overview" className="font-heading text-2xl font-bold">
            {isSpanish ? 'Qué muestra la foto y cómo se realiza este trabajo' : 'What the photo shows and how this work is done'}
          </h2>
          {details.paragraphs.map(paragraph => <p key={paragraph} className="text-base leading-7 text-slate-200">{paragraph}</p>)}
          <LocalizedA href={photo.servicePath} className="plt-text-link inline-flex min-h-11 items-center">
            {isSpanish ? 'Ver el servicio relacionado' : 'Explore the related service'}
          </LocalizedA>
        </div>
      </section>
      <section aria-labelledby="job-faq" className="space-y-3">
        <h2 id="job-faq" className="font-heading text-2xl font-bold">{isSpanish ? 'Preguntas frecuentes' : 'Common questions'}</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {details.faq.map(([question, answer]) => (
            <div key={question} className="plt-paper rounded-xl border p-5">
              <dt className="mb-2 font-semibold text-white">{question}</dt>
              <dd className="leading-7 text-slate-300">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="job-related-photos" className="space-y-4">
        <h2 id="job-related-photos" className="font-heading text-2xl font-bold">{isSpanish ? 'Más fotos de trabajos similares' : 'More photos of similar work'}</h2>
        <p className="text-slate-300">{isSpanish ? 'Estas fotos muestran otros ejemplos del mismo tipo de servicio.' : 'These photos show other examples of similar work.'}</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map(item => {
            const image = <img src={photoSource(item.stem)} srcSet={photoSources(item.stem)}
              sizes="(min-width: 1152px) 360px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, calc(100vw - 42px)"
              width={720} height={480} alt={item.alt[lang]} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />;
            return <li key={item.stem} className="plt-paper overflow-hidden rounded-xl border">
              <figure>
                {item.hasPage
                  ? <LocalizedA href={recentJobPath(item.stem)} className="block hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-300 focus-visible:outline-offset-[-3px]">
                    {image}
                    <span className="block px-4 py-3 font-semibold">{item.label[lang]} <span aria-hidden="true">›</span></span>
                  </LocalizedA>
                  : <>{image}<figcaption className="px-4 py-3 font-semibold">{item.label[lang]}</figcaption></>}
              </figure>
            </li>;
          })}
        </ul>
      </section>
      <section aria-labelledby="job-reading" className="plt-paper space-y-2 rounded-xl border p-5">
        <h2 id="job-reading" className="font-heading text-xl font-bold">{isSpanish ? 'Siga leyendo' : 'More to read'}</h2>
        <ul>
          <li><LocalizedA href={links.guide[0]} className="plt-text-link inline-flex min-h-11 items-center">{links.guide[isSpanish ? 2 : 1]}</LocalizedA></li>
          {!isSpanish && links.englishBlog && <li><LocalizedA href={links.englishBlog[0]} className="plt-text-link inline-flex min-h-11 items-center">{links.englishBlog[1]}</LocalizedA></li>}
        </ul>
        <LocalizedA href={recentJobsPath} className="plt-text-link inline-flex min-h-11 items-center">{isSpanish ? 'Volver a Trabajos recientes' : 'Back to Recent Jobs'}</LocalizedA>
      </section>
    </article>
  );
}
