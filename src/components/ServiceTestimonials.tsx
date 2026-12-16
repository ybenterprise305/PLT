import { GOOGLE_MAPS_REVIEWS_URL, reviewsForService } from '../data/customerReviews';
import { useLanguage } from '../context/LanguageContext';

export function ServiceTestimonials({ slug, className = '' }: { slug: string; className?: string }) {
  const { isSpanish } = useLanguage();
  const reviews = reviewsForService(slug);
  if (!reviews.length) return null;
  return (
    <section aria-labelledby="service-testimonials" className={'space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-5 sm:p-7 ' + className}>
      <h2 id="service-testimonials" className="font-heading text-2xl font-bold text-white">
        {isSpanish ? 'Qué dicen nuestros clientes' : 'What customers say'}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map(review => (
          <figure key={review.author} className="rounded-xl border border-slate-800 p-4">
            <blockquote lang="en" className="text-base leading-7 text-slate-100">“{review.quote}”</blockquote>
            <figcaption className="mt-3 text-sm text-slate-300">
              <strong className="text-white">{review.author}</strong>
              {isSpanish ? ' · Reseña de Google' : ' · Google review'}
              {review.excerpt && (isSpanish ? ' · Extracto' : ' · Excerpt')}
            </figcaption>
          </figure>
        ))}
      </div>
      <a href={GOOGLE_MAPS_REVIEWS_URL} className="plt-text-link inline-flex min-h-11 items-center">
        {isSpanish ? 'Ver más reseñas en Google' : 'See more Google reviews'}
      </a>
    </section>
  );
}
