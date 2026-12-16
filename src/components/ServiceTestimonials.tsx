import { Star } from 'lucide-react';
import { GOOGLE_MAPS_REVIEWS_URL, reviewCategory, reviewsForPage } from '../data/customerReviews';
import { useLanguage } from '../context/LanguageContext';
import { LocalizedA } from './LocalizedA';

export function ServiceTestimonials({ slug = '', path = '', className = '' }: { slug?: string; path?: string; className?: string }) {
  const { isSpanish } = useLanguage();
  const { reviews, matched } = reviewsForPage(path || (slug ? '/services/' + slug : '/'), slug);
  return (
    <section id="page-reviews" aria-labelledby="service-testimonials"
      className={'plt-review-panel scroll-mt-28 space-y-4 p-5 sm:p-7 ' + className}>
      <div className="space-y-2">
        <p className="plt-review-label"><Star size={15} aria-hidden="true" />{isSpanish ? 'En sus propias palabras' : 'In their own words'}</p>
        <h2 id="service-testimonials" className="font-heading text-2xl font-bold text-white">
          {isSpanish ? 'Reseñas de clientes en Google' : 'Customer Reviews from Google'}
        </h2>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{matched
          ? (isSpanish ? 'Los clientes describen el trabajo de cerrajería en sus propias palabras.' : 'Customers describe the locksmith work in their own words.')
          : (isSpanish ? 'Ejemplos de trabajos que nuestros clientes describen en Google.' : 'Examples of work our customers describe in their Google reviews.')}</p>
      </div>
      <div className={'grid gap-4 ' + (reviews.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : reviews.length === 2 ? 'md:grid-cols-2' : '')}>
        {reviews.map(review => (
          <figure key={review.author} data-site-review={review.author} className="plt-review-card flex flex-col gap-3 p-4">
            <p className="text-sm font-semibold text-amber-300">{reviewCategory(review, isSpanish)}</p>
            <blockquote lang="en" className="flex-1 text-base leading-7 text-slate-100">“{review.quote}”</blockquote>
            <figcaption className="text-sm text-slate-300">
              <strong className="text-white">{review.author}</strong>
              {isSpanish ? ' · Reseña de Google' : ' · Google review'}
              {review.excerpt && (isSpanish ? ' · Extracto' : ' · Excerpt')}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-6">
        <LocalizedA href="/reviews" className="plt-text-link inline-flex min-h-11 items-center">
          {isSpanish ? 'Leer más reseñas en nuestro sitio' : 'Read more customer reviews'}
        </LocalizedA>
        <a href={GOOGLE_MAPS_REVIEWS_URL} className="plt-text-link inline-flex min-h-11 items-center">
          {isSpanish ? 'Ver en Google Maps' : 'See reviews on Google Maps'}
        </a>
      </div>
    </section>
  );
}
