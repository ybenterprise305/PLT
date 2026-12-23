import { CoralSpringsLink } from '../components/CoralSpringsLink';
import { PhoneText } from '../components/WebsitePhone';
import { CompletedWorkLink } from '../components/CompletedWorkLink';
import { StructuredData } from '../components/StructuredData';
import { siteIdentity } from '../utils/structuredData';
import { homeVan } from '../assets/images/vanImages';
import { PAYMENT_METHODS, TEL } from '../config/business';
import React from 'react';
import { Phone, Car, Home, Building2, KeyRound, ArrowRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { LocalizedA } from '../components/LocalizedA';
import { useLanguage } from '../context/LanguageContext';
import { getServiceImage, realServicePhoto } from '../assets/images/serviceImages';
import { trackPhoneClick } from '../utils/analytics';
import { ReviewCarousel } from '../components/ReviewCarousel';

interface HomePageProps { onNavigate: (path: string) => void; }

const services = [
  { slug: 'automotive-locksmith', en: 'Car Lockouts & Keys', es: 'Apertura y llaves de autos', enDesc: 'Locked out or lost your keys? We come to your vehicle.', esDesc: '¿Quedó fuera de su auto o perdió sus llaves? Vamos hasta usted.', img: getServiceImage('automotive-locksmith').src, srcSet: getServiceImage('automotive-locksmith').srcSet, imageAlt: getServiceImage('automotive-locksmith').enAlt, imageAltEs: getServiceImage('automotive-locksmith').esAlt, icon: Car },
  { slug: 'residential-locksmith', en: 'Home Locksmith', es: 'Cerrajería residencial', enDesc: 'House lockouts, rekeying and new door locks.', esDesc: 'Aperturas de viviendas, cambios de combinación e instalación de cerraduras.', img: getServiceImage('residential-locksmith').src, srcSet: getServiceImage('residential-locksmith').srcSet, imageAlt: getServiceImage('residential-locksmith').enAlt, imageAltEs: getServiceImage('residential-locksmith').esAlt, icon: Home },
  { slug: 'commercial-locksmith', en: 'Business Locksmith', es: 'Cerrajería comercial', enDesc: 'Lock service for offices, shops and businesses.', esDesc: 'Servicios de cerraduras para oficinas, tiendas y negocios.', img: getServiceImage('commercial-locksmith').src, srcSet: getServiceImage('commercial-locksmith').srcSet, imageAlt: getServiceImage('commercial-locksmith').enAlt, imageAltEs: getServiceImage('commercial-locksmith').esAlt, icon: Building2 },
];

const rekeyBenchPhoto = realServicePhoto('lock-rekeying-pin-kit', 'Lock rekeying pin kit open on a locksmith workbench', 'Juego de pernos para cambiar la combinación de cerraduras sobre el banco de trabajo');
const mobileWorkbenchPhoto = realServicePhoto('mobile-locksmith-van-workbench', 'Key-cutting machine and tools inside the Pro Locksmith Tech service van', 'Máquina de corte de llaves y herramientas dentro de la camioneta de Pro Locksmith Tech');

export function HomePage({ onNavigate: _onNavigate }: HomePageProps) {
  const { isSpanish } = useLanguage();
  const call = (where: string) => trackPhoneClick({ ctaLocation: where, pagePath: isSpanish ? '/es' : '/' });
  return (
    <div className="bg-slate-950 text-white">
      <SEOHead
        title={isSpanish ? 'Cerrajería móvil en Florida | Pro Locksmith Tech' : 'Mobile Locksmith in Florida | Pro Locksmith Tech'}
        description={isSpanish
          ? 'Cerrajería móvil con base en Coral Springs para autos, viviendas y negocios. Consulta las áreas de servicio en Florida y la disponibilidad.'
          : 'Mobile locksmith based in Coral Springs for cars, homes and businesses. See our Florida service areas and check local availability.'}
        canonicalPath="/"
      />
      {!isSpanish && <StructuredData data={siteIdentity} />}
      <section className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm font-semibold text-amber-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {isSpanish ? 'Cerrajería móvil · Vamos hasta usted' : 'Mobile Locksmith · We Come to You'}
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {isSpanish ? '¿Necesita un cerrajero en Florida?' : 'Need a Locksmith in Florida?'}
              <span className="mt-2 block text-amber-400">{isSpanish ? 'Llámenos ahora.' : 'We’re One Call Away.'}</span>
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              {isSpanish
                ? 'Aperturas de autos y casas, llaves de auto y cambios de cerraduras. Con base en Coral Springs, atendemos el sur de Florida y otras ciudades del estado.'
                : 'Car keys, car and home lockouts, and lock changes. Based in Coral Springs, we serve South Florida and select cities across the state.'}
            </p>
            <LocalizedA href={TEL} onClick={() => call('homepage_hero_call')}
              className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-amber-400 px-6 py-4 text-lg font-extrabold text-slate-950 shadow-lg hover:bg-amber-300 sm:w-auto">
              <Phone className="h-6 w-6" aria-hidden="true" />
              {isSpanish ? 'LLAME AHORA' : 'CALL NOW'} · <PhoneText />
            </LocalizedA>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-amber-400" />{isSpanish ? 'Servicio móvil' : 'Mobile service'}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-amber-400" />{isSpanish ? 'Con base en Coral Springs, FL' : 'Based in Coral Springs, FL'}</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-amber-400" />{isSpanish ? 'Consulta de disponibilidad' : 'Check Availability'}</span>
            </div>
            <p className="text-sm text-slate-300">
              {isSpanish ? '¿Está cerca de nuestra zona base?' : 'Near our home base?'}{' '}
              <CoralSpringsLink topic="home" />
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 plt-hero-frame">
            <picture>
              <source type="image/avif" srcSet={homeVan.srcSet('avif')} sizes={homeVan.sizes} />
              <img src={homeVan.src} srcSet={homeVan.srcSet('webp')} sizes={homeVan.sizes} width={960} height={720} alt={isSpanish ? 'Banco de trabajo y herramientas dentro de la camioneta de Pro Locksmith Tech' : 'Workbench and tool drawers inside the Pro Locksmith Tech service van'} className="aspect-[4/3] w-full object-cover" fetchPriority="high" loading="eager" decoding="sync" />
            </picture>
          </div>
        </div>
      </section>

      <section className="border-y border-amber-400/20 bg-slate-900 py-7 sm:py-9" aria-label={isSpanish ? 'Ventajas de nuestro servicio' : 'Why customers call us'}>
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3 sm:gap-8">
          {[
            {
              enTitle: 'Same-day mobile locksmith',
              esTitle: 'Cerrajería móvil el mismo día',
              enBody: 'We come to your car, home or business across South Florida.',
              esBody: 'Vamos hasta su auto, hogar o negocio en el sur de Florida.',
            },
            {
              enTitle: 'Car keys cut and programmed on site',
              esTitle: 'Llaves de auto hechas en el lugar',
              enBody: 'Lost-key replacements, compatible smart keys and key fobs.',
              esBody: 'Reemplazos de llaves perdidas, controles y llaves inteligentes compatibles.',
            },
            {
              enTitle: 'Call to check availability',
              esTitle: 'Llame para consultar disponibilidad',
              enBody: 'Emergency lockouts, rekeying, lock repair and business lock service.',
              esBody: 'Aperturas urgentes, cambios de combinación, reparación y cerraduras comerciales.',
            },
          ].map(item => (
            <div key={item.enTitle} className="border-l-2 border-amber-400/70 pl-4">
              <h2 className="text-base font-bold text-white">{isSpanish ? item.esTitle : item.enTitle}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-300">{isSpanish ? item.esBody : item.enBody}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="below-fold-section plt-paper border-t py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-7 max-w-2xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-400">{isSpanish ? 'Nuestros servicios' : 'Our services'}</p>
            <h2 className="font-heading text-2xl font-bold sm:text-4xl">{isSpanish ? '¿En qué podemos ayudarle?' : 'How Can We Help?'}</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <LocalizedA href={'/services/' + service.slug} key={service.slug}
                className="group plt-paper-card overflow-hidden rounded-xl border transition-colors hover:border-amber-400">
                <img src={service.img} srcSet={service.srcSet} sizes="(max-width: 767px) calc(100vw - 42px), (max-width: 1279px) 31vw, 410px" width={960} height={540} alt={isSpanish ? service.imageAltEs : service.imageAlt} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                <div className="space-y-2 p-5">
                  <h3 className="text-xl font-bold">{isSpanish ? service.es : service.en}</h3>
                  <p className="min-h-[56px] text-base leading-6 text-slate-300">{isSpanish ? service.esDesc : service.enDesc}</p>
                  <span className="inline-flex items-center gap-2 font-semibold text-amber-300">
                    {isSpanish ? 'Ver servicio' : 'View service'} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </LocalizedA>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-slate-300">
            <span className="font-semibold">{isSpanish ? 'Opiniones reales publicadas en Google' : 'Real Google customer reviews'}</span>
            <a href="#page-reviews" className="plt-review-jump">
              {isSpanish ? 'Ver opiniones' : 'Read reviews'} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 text-center">
            <LocalizedA href="/services" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-600 px-5 py-3 text-base font-semibold text-white hover:border-amber-400">
              {isSpanish ? 'Ver todos los servicios' : 'Explore all services'} <ArrowRight className="h-4 w-4" />
            </LocalizedA>
          </div>
        </div>
      </section>

      {/* High-intent service discovery for visitors and search crawlers. */}
      <section className="border-y border-slate-800 bg-slate-950 py-12 sm:py-16" aria-labelledby="popular-locksmith-requests">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="popular-locksmith-requests" className="font-heading text-2xl font-bold sm:text-3xl">{isSpanish ? 'Servicios de cerrajería más solicitados' : 'Popular Locksmith Requests'}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">{isSpanish ? '¿Necesita un cerrajero hoy? Llámenos para solicitar servicio móvil el mismo día, atención de emergencia y un presupuesto para su trabajo.' : 'Need a locksmith today? Call to check local availability for same-day service or emergency help.'}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/services/automotive-locksmith', en: 'Car Lockouts & Replacement Keys', es: 'Apertura y llaves de auto' },
              { href: '/services/key-replacement', en: 'Car Key Replacement', es: 'Reemplazo de llaves' },
              { href: '/services/residential-locksmith', en: 'House Lockouts', es: 'Apertura de viviendas' },
              { href: '/services/lock-rekeying', en: 'Rekeying & Lock Changes', es: 'Cambio de combinación y cerraduras' },
            ].map(item => (
              <LocalizedA key={item.href} href={item.href} className="flex min-h-[64px] items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-900 p-4 font-semibold text-white hover:border-amber-400">
                <span>{isSpanish ? item.es : item.en}</span><ArrowRight className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </LocalizedA>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 py-10">
        <ReviewCarousel />
      </div>

      {/* Answers to common questions before calling. */}
      <section className="plt-paper py-12 sm:py-16" aria-labelledby="locksmith-quick-answers">
        <div className="mx-auto max-w-5xl px-5">
        <h2 id="locksmith-quick-answers" className="font-heading text-2xl font-bold sm:text-3xl">{isSpanish ? 'Preguntas frecuentes de cerrajería' : 'Common Locksmith Questions'}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            {
              question: isSpanish ? '¿Cuál es su horario?' : 'What are your hours?',
              answer: isSpanish ? 'Atendemos de domingo a jueves, de 6:45 a. m. a 11:30 p. m.; viernes, de 6:45 a. m. a 4 p. m.; sábado cerrado (hora local; mismo horario en días festivos). Llame para confirmar disponibilidad en su ubicación.' : 'We’re open Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays). Call to confirm technician availability.'
            },
            {
              question: isSpanish ? '¿Pueden acudir a mi ubicación?' : 'Can a locksmith come to my location?',
              answer: isSpanish ? 'Sí. Nuestros cerrajeros acuden a su vehículo, hogar o negocio con servicio el mismo día y de emergencia.' : 'Yes. Our equipped locksmiths come directly to your location throughout South Florida, with same-day and emergency service available.'
            },
            {
              question: isSpanish ? '¿Pueden reemplazar una llave de auto perdida?' : 'Can you replace a lost car key?',
              answer: isSpanish ? 'Sí. Pro Locksmith Tech corta llaves de reemplazo y programa controles compatibles en la ubicación de su auto. Llame para confirmar el servicio para su vehículo.' : 'Yes. Pro Locksmith Tech cuts replacement car keys and programs compatible key fobs at your vehicle. Call to confirm service for your vehicle.'
            },
            {
              question: isSpanish ? '¿Cómo puedo pagar?' : 'How can I pay?',
              answer: isSpanish ? `Aceptamos ${PAYMENT_METHODS.es}.` : `We accept ${PAYMENT_METHODS.en}.`,
            },
            {
              question: isSpanish ? '¿Pueden abrir autos y cerraduras sin causar daños?' : 'Can you unlock cars and doors without causing damage?',
              answer: isSpanish ? 'Sí. Nuestros técnicos cuentan con herramientas profesionales y capacitación en técnicas de apertura no destructivas para ayudar a abrir vehículos y cerraduras sin causar daños innecesarios siempre que sea posible. El método adecuado depende del tipo y estado de la cerradura.' : 'Yes. Our trained locksmith technicians use professional tools and non-destructive entry techniques to help unlock cars and doors without unnecessary damage whenever possible. The appropriate method depends on the lock type and its condition.'
            }
          ].map(item => (
            <article key={item.question} className="plt-paper-card rounded-xl border p-5">
              <h3 className="text-lg font-bold text-white">{item.question}</h3>
              <p className="mt-2 text-base leading-7 text-slate-300"><PhoneText>{item.answer}</PhoneText></p>
            </article>
          ))}
        </div>
        <div className="mt-7 text-center">
          <LocalizedA href={TEL} onClick={() => call('homepage_faq_call')} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-extrabold text-slate-950 hover:bg-amber-300">
            <Phone className="h-5 w-5" aria-hidden="true" />{isSpanish ? 'Llamar ahora' : 'Call for Locksmith Help'} · <PhoneText />
          </LocalizedA>
        </div>
        </div>
      </section>

      {/* All main South Florida cities served, organized by county and linking to full location pages. */}
      <section className="border-t border-slate-800 bg-slate-900 py-12 sm:py-16" aria-labelledby="south-florida-locksmith-areas">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="south-florida-locksmith-areas" className="font-heading text-2xl font-bold sm:text-3xl">
            {isSpanish ? 'Áreas de cerrajería móvil en Florida' : 'Florida Mobile Locksmith Service Areas'}
          </h2>
          <p className="mt-3 max-w-4xl text-base leading-7 text-slate-300">
            {isSpanish
              ? 'Atendemos el sur de Florida desde 2000. Nuestras áreas de servicio incluyen comunidades de Broward, Miami-Dade y Palm Beach. Consulta qué otras ciudades atendemos en Florida.'
              : 'We’ve served South Florida since 2000. Our established service areas include communities in Broward, Miami-Dade and Palm Beach. See the other Florida cities we serve and check availability for your location.'}
          </p>
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {[
              {
                en: 'Broward County', es: 'Condado de Broward',
                cities: [
                  ['fort-lauderdale','Fort Lauderdale'], ['hollywood','Hollywood'], ['pembroke-pines','Pembroke Pines'],
                  ['coral-springs','Coral Springs'], ['pompano-beach','Pompano Beach'], ['miramar','Miramar'],
                  ['davie','Davie'], ['plantation','Plantation'], ['sunrise','Sunrise'],
                  ['deerfield-beach','Deerfield Beach'], ['tamarac','Tamarac'], ['coconut-creek','Coconut Creek'],
                  ['margate','Margate'], ['weston','Weston']
                ]
              },
              {
                en: 'Miami-Dade County', es: 'Condado de Miami-Dade',
                cities: [
                  ['miami','Miami'], ['miami-beach','Miami Beach'], ['hialeah','Hialeah'],
                  ['coral-gables','Coral Gables'], ['doral','Doral'], ['aventura','Aventura'],
                  ['kendall','Kendall'], ['north-miami','North Miami'], ['sunny-isles-beach','Sunny Isles Beach'],
                  ['south-miami','South Miami'], ['pinecrest','Pinecrest'], ['miami-gardens','Miami Gardens']
                ]
              },
              {
                en: 'Palm Beach County', es: 'Condado de Palm Beach',
                cities: [
                  ['west-palm-beach','West Palm Beach'], ['boca-raton','Boca Raton'], ['boynton-beach','Boynton Beach'],
                  ['delray-beach','Delray Beach'], ['jupiter','Jupiter'], ['wellington','Wellington'],
                  ['palm-beach-gardens','Palm Beach Gardens'], ['lake-worth','Lake Worth'],
                  ['royal-palm-beach','Royal Palm Beach'], ['greenacres','Greenacres'], ['riviera-beach','Riviera Beach']
                ]
              },
            ].map(county => (
              <div key={county.en} className="plt-dark-panel rounded-xl border p-5">
                <h3 className="mb-4 text-lg font-bold text-white">{isSpanish ? county.es : county.en}</h3>
                <ul className="flex flex-wrap gap-2">
                  {county.cities.map(([slug, name]) => (
                    <li key={slug}>
                      <LocalizedA href={'/service-areas/' + slug}
                        className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-amber-200 hover:border-amber-400 hover:text-white">
                        {name}
                      </LocalizedA>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-col items-start gap-4 rounded-2xl border border-amber-400/30 bg-slate-950 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="text-lg font-bold text-white">{isSpanish ? 'Cerrajería móvil cerca de usted' : 'Mobile locksmiths near you'}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-300">
                {isSpanish ? 'Explore nuestras áreas de servicio o llámenos para solicitar un cerrajero en su ubicación.' : 'Explore our Florida service areas or call to check availability at your location.'}
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
              <LocalizedA href="/service-areas"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-amber-400 px-5 py-3 text-center font-semibold text-amber-300 hover:bg-slate-800">
                {isSpanish ? 'Ver todas las áreas de servicio' : 'See All Cities & Service Areas'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LocalizedA>
              <LocalizedA href={TEL} onClick={() => call('homepage_south_florida_coverage_call')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-center font-extrabold text-slate-950 hover:bg-amber-300">
                <Phone className="h-4 w-4" aria-hidden="true" />{isSpanish ? 'Llamar para servicio el mismo día' : 'Call for Same-Day Service'} · <PhoneText />
              </LocalizedA>
            </div>
          </div>
        </div>
      </section>


      <div className="mx-auto max-w-7xl px-5 pt-6">
        <CompletedWorkLink />
      </div>

      <section className="below-fold-section mx-auto max-w-7xl px-5 py-12 sm:py-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <img src={rekeyBenchPhoto.src} srcSet={rekeyBenchPhoto.srcSet} sizes="(min-width: 1280px) 604px, (max-width: 767px) calc(100vw - 40px), 47vw" width={960} height={640} alt={isSpanish ? rekeyBenchPhoto.esAlt : rekeyBenchPhoto.enAlt} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-2xl object-cover" />
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold sm:text-4xl">{isSpanish ? 'Llámenos. Nosotros vamos.' : 'Call Us. We Come to You.'}</h2>
            <p className="text-base leading-7 text-slate-300">
              {isSpanish
                ? 'Díganos qué servicio necesita. Nuestro equipo le ayudará a coordinar un cerrajero móvil para su ubicación.'
                : 'Tell us what locksmith service you need. Our team will help arrange mobile service at your location.'}
            </p>
            <p className="text-base font-semibold text-amber-300">{isSpanish ? 'Consulte la disponibilidad' : 'Check local availability'}</p>
            <LocalizedA href={TEL} onClick={() => call('homepage_mid_call')}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-bold text-slate-950 hover:bg-amber-300 sm:w-auto">
              <Phone className="h-5 w-5" /> {isSpanish ? 'Llamar' : 'Call'} <PhoneText />
            </LocalizedA>
          </div>
        </div>
      </section>

      <section className="below-fold-section plt-paper border-y py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold sm:text-4xl">{isSpanish ? 'Servicio móvil con base en Coral Springs' : 'Mobile Locksmiths Based in Coral Springs'}</h2>
              <p className="text-base leading-7 text-slate-300">
                {isSpanish
                  ? 'Atendemos comunidades de Broward, Miami-Dade y Palm Beach. Explore nuestras ciudades de servicio y llámenos para recibir atención móvil en su ubicación.'
                  : 'We serve communities across Broward, Miami-Dade and Palm Beach counties. Explore our city directory and call for mobile locksmith service at your location.'}
              </p>
              <LocalizedA href="/service-areas" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-amber-400/60 px-5 py-3 font-semibold text-amber-300 hover:bg-slate-800">
                {isSpanish ? 'Ver ciudades atendidas' : 'View service areas'} <ArrowRight className="h-4 w-4" />
              </LocalizedA>
            </div>
            <img src={mobileWorkbenchPhoto.src} srcSet={mobileWorkbenchPhoto.srcSet} sizes="(min-width: 1280px) 604px, (max-width: 767px) calc(100vw - 40px), 47vw" width={960} height={640} alt={isSpanish ? mobileWorkbenchPhoto.esAlt : mobileWorkbenchPhoto.enAlt} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12 text-center sm:py-16">
        <KeyRound className="mx-auto mb-4 h-9 w-9 text-amber-400" aria-hidden="true" />
        <h2 className="mb-3 font-heading text-2xl font-bold sm:text-4xl">{isSpanish ? '¿Necesita ayuda con una cerradura o una llave?' : 'Need Help With a Lock or Key?'}</h2>
        <p className="mb-6 text-base leading-7 text-slate-300">{isSpanish ? 'Llámenos para consultar la disponibilidad.' : 'Give us a call to check availability near you.'}</p>
        <LocalizedA href={TEL} onClick={() => call('homepage_final_call')} className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-4 text-lg font-extrabold text-slate-950 hover:bg-amber-300 sm:w-auto">
          <Phone className="h-6 w-6" /> <PhoneText />
        </LocalizedA>
      </section>
    </div>
  );
}
