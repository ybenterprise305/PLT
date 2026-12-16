import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Star } from 'lucide-react';
import { FEATURED_REVIEWS, GOOGLE_MAPS_REVIEWS_URL, reviewCategory } from '../data/customerReviews';
import { useLanguage } from '../context/LanguageContext';
import { LocalizedA } from './LocalizedA';

export function ReviewCarousel() {
  const { isSpanish } = useLanguage();
  const [index, setIndex] = useState(0);
  const [rotationChoice, setRotationChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = FEATURED_REVIEWS.length;
  const review = FEATURED_REVIEWS[index];
  const rotationEnabled = rotationChoice ?? !reducedMotion;
  const rotating = rotationEnabled && !hovered && !focused && !touching;

  function move(offset: number) {
    setRotationChoice(false);
    setIndex(i => (i + offset + count) % count);
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 8500);
    return () => window.clearInterval(timer);
  }, [rotating, count]);

  return (
    <section id="page-reviews" aria-labelledby="carousel-reviews-heading" aria-roledescription={isSpanish ? 'carrusel' : 'carousel'}
      data-featured-review-count={count} className="plt-review-panel scroll-mt-28 p-5 sm:p-8"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false); }}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="plt-review-label">
            <Star size={15} aria-hidden="true" />
            {isSpanish ? 'Reseñas de Google' : 'Google customer reviews'}
          </p>
          <h2 id="carousel-reviews-heading" className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
            {isSpanish ? 'Lo que dicen nuestros clientes' : 'What Customers Are Saying'}
          </h2>
        </div>
        <a href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
          className="plt-text-link inline-flex min-h-11 items-center gap-2">
          {isSpanish ? 'Ver opiniones en Google' : 'See reviews on Google'} <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="plt-review-card relative overflow-hidden p-4 sm:p-6"
        onTouchStart={e => {
          const t = e.touches[0];
          touchStart.current = t ? { x: t.clientX, y: t.clientY } : null;
          setTouching(Boolean(t));
        }}
        onTouchCancel={() => { touchStart.current = null; setTouching(false); }}
        onTouchEnd={e => {
          const start = touchStart.current;
          const end = e.changedTouches[0];
          if (start && end) {
            const dx = end.clientX - start.x;
            const dy = end.clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }
          touchStart.current = null;
          setTouching(false);
        }}>
        <div id="carousel-review-slide" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true"
          className="grid min-h-[280px] items-center min-[370px]:min-h-[236px] sm:min-h-[190px]">
          <figure key={review.author} data-site-review={review.author} className="space-y-3 motion-safe:animate-[reviewFade_350ms_ease-in-out]">
            <div className="flex gap-1 text-amber-400" role="img" aria-label={isSpanish ? '5 de 5 estrellas' : '5 out of 5 stars'}>
              {Array.from({ length: review.stars }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />)}
            </div>
            <p className="text-sm font-semibold text-amber-300">{reviewCategory(review, isSpanish)}</p>
            <blockquote lang="en" className="break-words text-base leading-7 text-white sm:text-lg">“{review.quote}”</blockquote>
            <figcaption className="text-sm text-slate-300">
              <span className="font-bold text-white">{review.author}</span>
              {' · '}{review.date && `${review.date} · `}{isSpanish ? 'Reseña de Google' : 'Google review'}
              {review.excerpt && (isSpanish ? ' · Extracto' : ' · Excerpt')}
            </figcaption>
          </figure>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-4">
          <p className="tabular-nums text-sm text-slate-300">{isSpanish ? 'Opinión' : 'Review'} {index + 1} / {count}</p>
          <div className="flex items-center gap-2">
            <button type="button" className="plt-review-control" aria-controls="carousel-review-slide"
              aria-label={rotationEnabled ? (isSpanish ? 'Pausar opiniones' : 'Pause reviews') : (isSpanish ? 'Iniciar rotación de opiniones' : 'Start rotating reviews')}
              onClick={() => setRotationChoice(!rotationEnabled)}>
              {rotationEnabled ? <Pause size={19} aria-hidden="true" /> : <Play size={19} aria-hidden="true" />}
            </button>
            <button type="button" className="plt-review-control" aria-controls="carousel-review-slide" onClick={() => move(-1)}
              aria-label={isSpanish ? 'Opinión anterior' : 'Previous review'}><ChevronLeft size={19} aria-hidden="true" /></button>
            <button type="button" className="plt-review-control" aria-controls="carousel-review-slide" onClick={() => move(1)}
              aria-label={isSpanish ? 'Siguiente opinión' : 'Next review'}><ChevronRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <LocalizedA href="/reviews" className="plt-text-link mt-3 inline-flex min-h-11 items-center">
        {isSpanish ? 'Leer todas las reseñas seleccionadas' : 'Read all featured reviews'}
      </LocalizedA>
    </section>
  );
}
