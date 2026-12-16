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
import { FEATURED_REVIEWS, GOOGLE_MAPS_REVIEWS_URL, PAID_PAGE_REVIEWS } from '../data/customerReviews';
import type { CustomerReview } from '../data/customerReviews';
import { trackPhoneClick } from '../utils/analytics';
import './paidLanding.css';

interface AdLandingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const reviewByAuthor = new Map([...FEATURED_REVIEWS, ...PAID_PAGE_REVIEWS].map(review => [review.author, review]));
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
  'Lock repair': 'Reparación de cerraduras',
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
  const heroImage = "/ppc-images/" + serviceSlug + "-v2";
  const cityLine = local
    ? (isSpanish ? 'Con sede en Coral Springs · Experiencia en cerrajería móvil desde 2000.' : 'Based in Coral Springs · Mobile locksmith experience since 2000.')
    : (isSpanish ? 'Servicio móvil en Miami-Dade, Broward y Palm Beach desde 2000.' : 'Mobile service in Miami-Dade, Broward and Palm Beach since 2000.');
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
                  <span className="paid-stars" aria-hidden="true">★★★★★</span>
                  <span>{isSpanish ? '5 de 5 en Google · Ver reseñas' : '5.0 on Google · Read customer reviews'}</span>
                </a>
                <p>{isSpanish
                  ? 'Servicio móvil rápido. Llame para saber cuándo podemos llegar. ¿Ya tiene un presupuesto? Pregunte si podemos mejorarlo.'
                  : 'Fast mobile service. Call for an ETA. Already have a quote? Ask if we can beat it.'}</p>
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
          <h2 id="paid-benefits">{keyReplacement
            ? (isSpanish ? 'Una llave que funciona, donde esté estacionado' : 'A working key, made where you’re parked')
            : urgent ? (isSpanish ? 'Ayuda en su ubicación' : 'Help where you need it')
            : (isSpanish ? 'Qué podemos hacer en el lugar' : 'What we can do on site')}</h2>
          {keyReplacement ? (
            <div className="paid-tiles">
              {(isSpanish ? [
                ['¿Perdió su única llave?', 'Cortamos y programamos una llave nueva en su ubicación, aunque haya perdido la única llave.'],
                ['¿Necesita una copia?', 'Hacemos una segunda llave o control en su ubicación.'],
                ['¿Falló el control?', 'Podemos suministrar y programar un reemplazo compatible.'],
              ] : [
                ['Lost your only key?', 'We cut and program a new car key at your location, even if you lost your only key.'],
                ['Need a spare?', 'Get a second working key or fob right at your location.'],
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
                <p>{isSpanish ? 'Cortamos y programamos su llave en el lugar. Llame ahora para enviar un técnico a su ubicación.' : 'We cut and program your replacement key on the spot. Call now to get a technician on the way.'}</p>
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
                : keyReplacement || localLostKeys ? (isSpanish ? '¿Necesita una llave que funcione?' : 'Need a working car key?')
                : urgent ? (isSpanish ? 'Pida un cerrajero móvil ahora' : 'Get a mobile locksmith on the way')
                : (isSpanish ? 'Pida un cerrajero a domicilio' : 'Bring a locksmith to your door')}</h2>
              <p>{isSpanish ? 'Ofrecemos servicio móvil el mismo día. Llame ahora para coordinar la visita.' : 'Same-day mobile service is available. Call now to arrange your visit.'}</p>
            </div>
            {callButton('ppc_final_call')}
          </div>
        </section>
      </main>

      <footer className="paid-footer">
        <div className="paid-wrap paid-footer-row">
          <p>Pro Locksmith Tech · {isSpanish ? 'Todos los días, de 6:45 a. m. a 11:30 p. m. (hora local)' : 'Daily, 6:45 a.m.–11:30 p.m. (local time)'}</p>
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
