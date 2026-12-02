import { useEffect, useState } from 'react';
import { PHONE, TEL } from '../config/business';
import { SEOHead } from '../components/SEOHead';
import { NotFoundPage } from './NotFoundPage';
import { LocalizedA } from '../components/LocalizedA';
import { useLanguage } from '../context/LanguageContext';
import { getAdCampaignBySlug } from '../data/adLandingPagesData';
import { paidPages } from '../data/paidPageContent';
import { FEATURED_REVIEWS, GOOGLE_MAPS_REVIEWS_URL } from '../data/customerReviews';
import type { CustomerReview } from '../data/customerReviews';
import { trackPhoneClick, watchSearchWebsiteCallNumber } from '../utils/analytics';
import './paidLanding.css';

interface AdLandingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

// Include each destination used by the Search ads or their sitelinks.
const trackedSearchPages = new Set([
  'car-lockout', 'house-lockout', 'car-key-replacement',
  'lost-car-keys', 'car-key-fob-programming', 'emergency-locksmith',
  'truck-lockout', 'lock-repair', 'lock-rekeying', 'lock-change',
  'deadbolt-installation',
]);

const reviewByAuthor = new Map(FEATURED_REVIEWS.map(review => [review.author, review]));
const reviewLabelsEs: Record<string, string> = {
  'Vehicle lockout': 'Apertura de auto',
  'Home lockout': 'Apertura de vivienda',
  'Customer service': 'Atención al cliente',
  'Response time': 'Tiempo de respuesta',
  'Locksmith service': 'Servicio de cerrajería',
  'Replacement car key': 'Llave nueva para auto',
  'All keys lost': 'Pérdida de todas las llaves',
  'Car key replacement': 'Reemplazo de llave de auto',
  'Mobile locksmith service': 'Cerrajería móvil',
};

function ReviewCard({ review, isSpanish }: { review: CustomerReview; isSpanish: boolean }) {
  return (
    <figure className="paid-review" data-paid-review={review.author}>
      <span className="paid-stars" role="img" aria-label={isSpanish ? '5 de 5 estrellas' : '5 out of 5 stars'}>★★★★★</span>
      <blockquote lang="en">“{review.quote}”</blockquote>
      <figcaption>
        <strong>{review.author}</strong>
        <span>
          {isSpanish ? reviewLabelsEs[review.category] ?? review.category : review.category}
          {' · '}{isSpanish ? 'Reseña de Google' : 'Google review'}
          {review.excerpt && (isSpanish ? ' · Extracto' : ' · Excerpt')}
        </span>
      </figcaption>
    </figure>
  );
}

export function AdLandingPage({ slug, onNavigate }: AdLandingPageProps) {
  const { isSpanish } = useLanguage();
  const [forwardingNumber, setForwardingNumber] = useState<{ display: string; tel: string }>();
  const trackWebsiteCalls = trackedSearchPages.has(slug);
  useEffect(() => {
    if (trackWebsiteCalls) return watchSearchWebsiteCallNumber(setForwardingNumber);
  }, [trackWebsiteCalls]);
  const displayNumber = trackWebsiteCalls && forwardingNumber ? forwardingNumber.display : PHONE;
  const phoneLink = trackWebsiteCalls && forwardingNumber ? forwardingNumber.tel : TEL;
  const campaign = getAdCampaignBySlug(slug);
  const item = paidPages[slug];
  if (!campaign || !item) return <NotFoundPage onNavigate={onNavigate} />;

  const copy = isSpanish ? item.es : item.en;
  const pagePath = '/lp/' + slug;
  const keyReplacement = slug === 'car-key-replacement';
  const urgent = item.intent === 'urgent';
  const vehicleKeys = item.intent === 'automotive' && slug !== 'ignition-repair';
  const reviews = item.reviews.map(author => reviewByAuthor.get(author)).filter(review => review !== undefined);
  const heroReview = keyReplacement || urgent ? reviews[0] : undefined;
  const lowerReviews = heroReview ? reviews.slice(1) : reviews;
  const brandImage = campaign.canonicalOnly === true;
  const smallWidth = brandImage ? 360 : 480;
  const largeWidth = brandImage ? 720 : 960;
  const cityLine = isSpanish
    ? 'Servicio móvil en Miami-Dade, Broward y Palm Beach desde 2000.'
    : 'Mobile service in Miami-Dade, Broward and Palm Beach since 2000.';
  const trackCall = (ctaLocation: string) => trackPhoneClick({
    ctaLocation,
    pagePath,
    campaignSlug: slug,
    serviceCategory: campaign.serviceId,
  });
  const callButton = (location: string) => (
    <a href={phoneLink} onClick={() => trackCall(location)} data-paid-cta={location} className="paid-call">
      <span>{copy.call}</span><span className="paid-number">{displayNumber}</span>
    </a>
  );
  const keyTypes = isSpanish
    ? ['Llaves con chip', 'Llaves con control integrado', 'Llaves inteligentes', 'Llaves de proximidad', 'Controles remotos']
    : ['Transponder keys', 'Remote-head keys', 'Smart keys', 'Proximity keys', 'Key fobs'];

  return (
    <div className="paid-page" data-paid-intent={item.intent}>
      <SEOHead title={copy.headline + ' | Pro Locksmith Tech'} description={copy.lead} canonicalPath={pagePath} noIndex={true} />
      <a href="#paid-main" className="paid-skip">{isSpanish ? 'Ir al contenido' : 'Skip to content'}</a>
      <header className="paid-header">
        <div className="paid-wrap paid-header-row">
          <div className="paid-brand">
            <img src="/brand/pro-locksmith-tech-128.webp" width={34} height={34} alt="" />
            <span>Pro Locksmith Tech</span>
          </div>
          <a href={phoneLink} onClick={() => trackCall('ppc_header_call')}
             data-paid-cta="ppc_header_call" aria-label={copy.call + ' ' + displayNumber}>{displayNumber}</a>
        </div>
      </header>

      <main id="paid-main">
        <section className="paid-hero">
          <div className="paid-wrap paid-hero-grid">
            <div>
              <p className="paid-eyebrow">{isSpanish ? 'Cerrajería móvil · Sur de Florida' : 'Mobile locksmith · South Florida'}</p>
              <h1>{copy.headline}</h1>
              <p className="paid-lead">{copy.lead}</p>
              {callButton('ppc_hero_call')}
              <p className="paid-since">{cityLine}</p>
              {heroReview && <div className="paid-hero-proof"><ReviewCard review={heroReview} isSpanish={isSpanish} /></div>}
            </div>
            <figure className="paid-hero-image">
              <img src={item.image} srcSet={item.image.replace('-' + largeWidth + '.webp', '-' + smallWidth + '.webp') + ' ' + smallWidth + 'w, ' + item.image + ' ' + largeWidth + 'w'}
                   sizes="(min-width: 1200px) 560px, (min-width: 900px) 46vw, calc(100vw - 40px)"
                   width={largeWidth} height={brandImage ? 480 : 660} alt={item.alt[isSpanish ? 1 : 0]}
                   fetchPriority="high" decoding="async" />
              <figcaption>{isSpanish ? 'Ilustración del servicio móvil' : 'Mobile service illustration'}</figcaption>
            </figure>
          </div>
        </section>

        <section className="paid-wrap paid-section" aria-labelledby="paid-benefits">
          <h2 id="paid-benefits">{keyReplacement
            ? (isSpanish ? 'Una llave que funciona, donde esté estacionado' : 'A working key, made where you’re parked')
            : urgent ? (isSpanish ? 'Ayuda en su ubicación' : 'Help where you need it')
            : (isSpanish ? 'Qué podemos hacer en el lugar' : 'What we can do on site')}</h2>
          {keyReplacement ? (
            <div className="paid-tiles">
              {(isSpanish ? [
                ['¿Perdió su única llave?', 'Cortamos y programamos una llave nueva para vehículos compatibles.'],
                ['¿Necesita una copia?', 'Hacemos una segunda llave o control donde esté su auto.'],
                ['¿Falló el control?', 'Podemos suministrar y programar un reemplazo compatible.'],
              ] : [
                ['Lost your only key?', 'We can cut and program a replacement from scratch for compatible vehicles.'],
                ['Need a spare?', 'Get a second working key or fob right at your vehicle.'],
                ['Fob stopped working?', 'We can supply and program a compatible replacement, including smart and proximity keys.'],
              ]).map(([title, description]) => <div className="paid-card" key={title}><h3>{title}</h3><p>{description}</p></div>)}
            </div>
          ) : <ul className="paid-tiles paid-benefit-list">{copy.benefits.map(benefit => <li className="paid-card" key={benefit}>{benefit}</li>)}</ul>}
        </section>

        {vehicleKeys && (
          <section className="paid-band" aria-labelledby="paid-key-types">
            <div className="paid-wrap paid-section paid-split">
              <div>
                <h2 id="paid-key-types">{isSpanish ? 'Llaves y controles para la mayoría de los autos' : 'Keys and fobs for most vehicles'}</h2>
                <p>{isSpanish ? 'Atendemos la mayoría de los años, marcas y modelos de vehículos.' : 'We serve most vehicle years, makes and models.'}</p>
              </div>
              <ul className="paid-types">{keyTypes.map(type => <li key={type}>{type}</li>)}</ul>
            </div>
          </section>
        )}

        <section className="paid-wrap paid-section" aria-labelledby="paid-reviews">
          <h2 id="paid-reviews">{isSpanish ? 'Reseñas de clientes del sur de Florida' : 'Reviews from South Florida customers'}</h2>
          <div className="paid-review-grid">
            {lowerReviews.map(review => <ReviewCard key={review.author} review={review} isSpanish={isSpanish} />)}
          </div>
          <a href={GOOGLE_MAPS_REVIEWS_URL} className="paid-more-reviews">{isSpanish ? 'Ver más reseñas en Google' : 'Read more Google reviews'}</a>
        </section>

        {keyReplacement && (
          <section className="paid-band" aria-labelledby="paid-tow">
            <div className="paid-wrap paid-section paid-split">
              <div>
                <h2 id="paid-tow">{isSpanish ? 'Evite la grúa y la espera en el concesionario' : 'Skip the tow and dealership wait'}</h2>
                <p>{isSpanish ? 'Vamos hasta su auto con llaves y equipos de corte y programación. Ofrecemos servicio el mismo día.' : 'We come to your vehicle with keys, cutting equipment and programming tools. Same-day service is available.'}</p>
              </div>
              <div>
                <h3>{isSpanish ? 'Su auto se queda donde está' : 'We come to you. You keep your car where it is.'}</h3>
                <p>{isSpanish ? 'En vehículos compatibles, cortamos y programamos su llave en el lugar. Llame para coordinar la visita.' : 'For compatible vehicles, we cut and program your replacement key on the spot. Call now to arrange service.'}</p>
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
              <h2 id="paid-final">{keyReplacement ? (isSpanish ? '¿Necesita una llave que funcione?' : 'Need a working car key?')
                : urgent ? (isSpanish ? 'Pida un cerrajero móvil ahora' : 'Get a mobile locksmith on the way')
                : (isSpanish ? 'Coordine una visita con un técnico' : 'Arrange a mobile service visit')}</h2>
              <p>{isSpanish ? 'Llame para hablar con nuestro equipo de servicio móvil.' : 'Call to speak with our mobile service team.'}</p>
            </div>
            {callButton('ppc_final_call')}
          </div>
        </section>
      </main>

      <footer className="paid-footer">
        <div className="paid-wrap paid-footer-row">
          <p>Pro Locksmith Tech · {isSpanish ? 'Cerrajería móvil en el sur de Florida' : 'South Florida mobile locksmith'}</p>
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
