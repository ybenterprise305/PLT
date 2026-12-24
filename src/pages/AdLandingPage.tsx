import { useEffect, useState } from 'react';
import { TEL, PHONE } from '../config/business';
import { PhoneText } from '../components/WebsitePhone';
import { SEOHead } from '../components/SEOHead';
import { NotFoundPage } from './NotFoundPage';
import { LocalizedA } from '../components/LocalizedA';
import { useLanguage } from '../context/LanguageContext';
import { getAdCampaignBySlug } from '../data/adLandingPagesData';
import { paidPages } from '../data/paidPageContent';
import { getLocalPaidPage } from '../data/localPaidPages';
import { GOOGLE_MAPS_REVIEWS_URL, reviewByAuthor, reviewCategory } from '../data/customerReviews';
import type { CustomerReview } from '../data/customerReviews';
import { trackPhoneClick } from '../utils/analytics';
import './paidLanding.css';

interface AdLandingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

function ReviewCard({ review, isSpanish }: { review: CustomerReview; isSpanish: boolean }) {
  return (
    <figure className="paid-review" data-paid-review={review.author}>
      <span className="paid-stars" role="img" aria-label={isSpanish ? '5 de 5 estrellas' : '5 out of 5 stars'}>★★★★★</span>
      <blockquote lang="en">“{review.quote}”</blockquote>
      <figcaption>
        <strong>{review.author}</strong>
        <span>
          {reviewCategory(review, isSpanish)}
          {' · '}{isSpanish ? 'Reseña de Google' : 'Google review'}
          {review.excerpt && (isSpanish ? ' · Extracto' : ' · Excerpt')}
        </span>
      </figcaption>
    </figure>
  );
}

export function AdLandingPage({ slug, onNavigate }: AdLandingPageProps) {
  const { isSpanish: spanishPath } = useLanguage();
  const [spanishQuery, setSpanishQuery] = useState(false);
  const local = getLocalPaidPage(slug);
  // The static HTML and first hydration render stay identical. A Spanish ad
  // can opt into translated paid copy without adding indexable URLs.
  useEffect(() => {
    const languages = new URLSearchParams(window.location.search).getAll('lang');
    setSpanishQuery(Boolean(local) && languages.length === 1 && languages[0] === 'es');
  }, [local]);
  const isSpanish = spanishPath || spanishQuery;
  const cityName = isSpanish && local?.citySlug === 'local' ? 'el norte de Broward' : local?.cityName;
  const serviceSlug = local?.serviceSlug ?? slug;
  const campaign = getAdCampaignBySlug(serviceSlug);
  const item = paidPages[serviceSlug];
  if (!campaign || !item) return <NotFoundPage onNavigate={onNavigate} />;

  const defaultCopy = isSpanish ? item.es : item.en;
  const copy = local ? { ...defaultCopy, ...(isSpanish ? local.es : local.en) } : defaultCopy;
  const pagePath = local?.path ?? '/lp/' + slug;
  const keyReplacement = serviceSlug === 'car-key-replacement';
  const localLostKeys = Boolean(local) && serviceSlug === 'lost-car-keys';
  const effectiveIntent = local?.intent ?? item.intent;
  const urgent = effectiveIntent === 'urgent';
  const vehicleKeys = effectiveIntent === 'automotive' && serviceSlug !== 'ignition-repair';
  const reviews = item.reviews.map(author => reviewByAuthor.get(author)).filter(review => review !== undefined);
  const heroReview = reviews[0];
  const lowerReviews = heroReview ? reviews.slice(1) : reviews;
  const heroImage = "/ppc-images/" + serviceSlug + "-v3";
  const cityLine = isSpanish
    ? 'Con sede en Coral Springs · Servicio profesional desde 2000'
    : 'Based in Coral Springs · Professional service since 2000';

  const trackCall = (ctaLocation: string) => trackPhoneClick({
    ctaLocation,
    pagePath,
    campaignSlug: local?.trackingSlug ?? serviceSlug,
    citySlug: local?.citySlug === 'local' ? undefined : local?.citySlug,
    serviceCategory: local?.serviceCategory ?? campaign.serviceId,
  });
  const callButton = (location: string) => (
    <LocalizedA href={TEL} onClick={() => trackCall(location)} data-paid-cta={location} className="paid-call">
      <span>{copy.call}</span><span className="paid-number"><PhoneText /></span>
    </LocalizedA>
  );
  const keyTypes = isSpanish
    ? ['Llaves con chip', 'Llaves con control integrado', 'Llaves inteligentes', 'Llaves de proximidad', 'Controles remotos']
    : ['Transponder keys', 'Remote-head keys', 'Smart keys', 'Proximity keys', 'Key fobs'];

  return (
    <div className="paid-page" lang={spanishQuery ? "es" : undefined} data-paid-intent={effectiveIntent} data-paid-city={local?.citySlug ?? ''}>
      <SEOHead title={copy.headline + ' | Pro Locksmith Tech'} description={copy.lead} canonicalPath={pagePath} noIndex={true} />
      <a href="#paid-main" className="paid-skip">{isSpanish ? 'Ir al contenido' : 'Skip to content'}</a>
      <header className="paid-header">
        <div className="paid-wrap paid-header-row">
          <div className="paid-brand">
            <img src="/brand/pro-locksmith-tech-128.webp" width={34} height={34} alt="" />
            <span>Pro Locksmith Tech</span>
          </div>
          <LocalizedA href={TEL} onClick={() => trackCall('ppc_header_call')}
             data-paid-cta="ppc_header_call" aria-label={copy.call + ' ' + PHONE}><PhoneText /></LocalizedA>
        </div>
      </header>

      <main id="paid-main">
        <section className="paid-hero">
          <div className="paid-wrap paid-hero-grid">
            <div>
              <p className="paid-eyebrow">{local ? (isSpanish ? 'Cerrajería móvil · ' + cityName : 'Mobile locksmith · ' + cityName) : (isSpanish ? 'Cerrajería móvil · Sur de Florida' : 'Mobile locksmith · South Florida')}</p>
              <h1>{copy.headline}</h1>
              <p className="paid-lead">{copy.lead}</p>
              {callButton('ppc_hero_call')}
              <div className="paid-call-trust">
                <a className="paid-google-rating" href={GOOGLE_MAPS_REVIEWS_URL}>
                  <span>{isSpanish ? 'Ver reseñas en Google' : 'Read our Google reviews'}</span>

                </a>
                <p>{isSpanish
                  ? 'Llame para consultar el precio y la hora estimada de llegada.'
                  : 'Call for pricing and an estimated arrival time.'}</p>

              </div>
              {localLostKeys && heroReview && (
                <div className="paid-hero-proof paid-hero-inline-proof">
                  <ReviewCard review={heroReview} isSpanish={isSpanish} />
                </div>
              )}
              <p className="paid-since">{cityLine}</p>
            </div>
            <figure className="paid-hero-image">
              <img src={heroImage + "-960.webp"} srcSet={heroImage + "-480.webp 480w, " + heroImage + "-960.webp 960w"}
                   sizes="(min-width: 1200px) 560px, (min-width: 900px) 46vw, calc(100vw - 40px)"
                   width={960} height={660} alt={item.alt[isSpanish ? 1 : 0]}
                   fetchPriority="high" decoding="async" />
            </figure>
          </div>
        </section>

        {!localLostKeys && heroReview && (
          <section className="paid-wrap paid-hero-proof" aria-label={isSpanish ? 'Reseña de un cliente' : 'Customer review'}>
            <ReviewCard review={heroReview} isSpanish={isSpanish} />
          </section>
        )}

        <section className="paid-wrap paid-section" aria-labelledby="paid-benefits">
          <h2 id="paid-benefits">{isSpanish ? 'Servicios' : 'How we can help'}</h2>
          <ul className="paid-tiles paid-benefit-list">{copy.benefits.map(benefit => <li className="paid-card" key={benefit}>{benefit}</li>)}</ul>

        </section>

        {vehicleKeys && (
          <section className="paid-band" aria-labelledby="paid-key-types">
            <div className="paid-wrap paid-section paid-split">
              <div>
                <h2 id="paid-key-types">{isSpanish ? 'Tipos de llaves y controles' : 'Key and remote options'}</h2>
                <p>{isSpanish ? 'El tipo de llave depende del modelo y del sistema de arranque.' : 'The right key depends on your model and ignition system.'}</p>

              </div>
              <ul className="paid-types">{keyTypes.map(type => <li key={type}>{type}</li>)}</ul>
            </div>
          </section>
        )}

        <section className="paid-wrap paid-section" aria-labelledby="paid-reviews">
          <h2 id="paid-reviews">{isSpanish ? 'Qué opinan nuestros clientes en Google' : 'Google reviews of our locksmith service'}</h2>

          <div className="paid-review-grid">
            {lowerReviews.map(review => <ReviewCard key={review.author} review={review} isSpanish={isSpanish} />)}
          </div>
          <a href={GOOGLE_MAPS_REVIEWS_URL} className="paid-more-reviews">{isSpanish ? 'Ver más reseñas en Google' : 'Read more Google reviews'}</a>
        </section>

        {keyReplacement && (
          <section className="paid-band" aria-labelledby="paid-tow">
            <div className="paid-wrap paid-section paid-split">
              <div>
                <h2 id="paid-tow">{isSpanish ? 'Antes de pedir una grúa' : 'Before you arrange a tow'}</h2>
                <p>{isSpanish ? 'Si perdió la última llave, aún podríamos hacer otra junto al auto.' : 'Even if you lost your last key, we may be able to make another at your car.'}</p>

              </div>
              <div>
                <h3>{isSpanish ? '¿El auto tiene botón de arranque?' : 'Does your car have a start button?'}</h3>
                <p>{isSpanish ? 'Un mismo modelo puede usar distintos controles. Saber cómo arranca el auto nos ayuda a identificar el correcto.' : 'The same model can take different remotes. Knowing how you start the car helps us identify the right one.'}</p>

              </div>
            </div>
          </section>
        )}

        <section className="paid-wrap paid-section paid-faq" aria-labelledby="paid-faq">
          <h2 id="paid-faq">{isSpanish ? 'Preguntas frecuentes' : 'Frequently asked questions'}</h2>
          {copy.faqs.map(([title, answer]) => (
            <details key={title}><summary>{title}</summary><p>{answer}</p></details>
          ))}
        </section>

        <section className="paid-final" aria-labelledby="paid-final">
          <div className="paid-wrap paid-final-row">
            <div>
              <h2 id="paid-final">{local?.trackingSlug === 'general-locksmith'
                ? (isSpanish ? '¿Necesita un cerrajero en ' + cityName + '?' : 'Need a locksmith in ' + cityName + '?')
                : vehicleKeys ? (isSpanish ? '¿Necesita una llave o un control?' : 'Need a key or remote?')
                : serviceSlug === 'ignition-repair' ? (isSpanish ? '¿Necesita ayuda con el encendido?' : 'Need help with the ignition?')
                : urgent ? (isSpanish ? '¿Necesita ayuda ahora?' : 'Need help now?')
                : (isSpanish ? 'Programe una visita' : 'Schedule a visit')}</h2>

            </div>
            {callButton('ppc_final_call')}
          </div>
        </section>
      </main>

      <footer className="paid-footer">
        <div className="paid-wrap paid-footer-row">
          <p>Pro Locksmith Tech · {isSpanish ? 'Domingo a jueves, de 6:45 a. m. a 11:30 p. m.; viernes, de 6:45 a. m. a 4 p. m.; sábado cerrado (hora local; mismo horario en días festivos)' : 'Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays)'}</p>
          <nav aria-label={isSpanish ? 'Información de la empresa' : 'Business information'}>
            <LocalizedA href="/privacy">{isSpanish ? 'Privacidad' : 'Privacy'}</LocalizedA>
            <LocalizedA href="/terms">{isSpanish ? 'Condiciones' : 'Terms'}</LocalizedA>
            <LocalizedA href="/">{isSpanish ? 'Sitio principal' : 'Main website'}</LocalizedA>
          </nav>
        </div>
      </footer>

      <div className="paid-sticky">{callButton('ppc_sticky_mobile_call')}</div>
    </div>
  );
}
