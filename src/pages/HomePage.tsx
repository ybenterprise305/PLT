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
  { slug: 'automotive-locksmith', en: 'Car Remotes & Ignition', es: 'Controles y encendido', enDesc: 'Check options for a fob the car won’t recognize or a key that won’t turn.', esDesc: 'Consulte qué hacer si el auto no detecta el control o la llave no gira.', img: getServiceImage('automotive-locksmith').src, srcSet: getServiceImage('automotive-locksmith').srcSet, imageAlt: getServiceImage('automotive-locksmith').enAlt, imageAltEs: getServiceImage('automotive-locksmith').esAlt, icon: Car },
  { slug: 'residential-locksmith', en: 'Home Locksmith', es: 'Cerrajería residencial', enDesc: 'Plan access for family members after a move.', esDesc: 'Organice el acceso de su familia después de una mudanza.', img: getServiceImage('residential-locksmith').src, srcSet: getServiceImage('residential-locksmith').srcSet, imageAlt: getServiceImage('residential-locksmith').enAlt, imageAltEs: getServiceImage('residential-locksmith').esAlt, icon: Home },
  { slug: 'commercial-locksmith', en: 'Business Locksmith', es: 'Cerrajería comercial', enDesc: 'Sort out staff keys or a storefront latch that catches.', esDesc: 'Revise las llaves del personal o un pestillo que se traba al cerrar el local.', img: getServiceImage('commercial-locksmith').src, srcSet: getServiceImage('commercial-locksmith').srcSet, imageAlt: getServiceImage('commercial-locksmith').enAlt, imageAltEs: getServiceImage('commercial-locksmith').esAlt, icon: Building2 },
];

const rekeyBenchPhoto = realServicePhoto('lock-rekeying-pin-kit', 'Lock rekeying pin kit open on a locksmith workbench', 'Juego de pernos para cambiar la combinación de cerraduras sobre el banco de trabajo');
const mobileWorkbenchPhoto = realServicePhoto('mobile-locksmith-van-workbench', 'Key-cutting machine and tools inside the Pro Locksmith Tech service van', 'Máquina de corte de llaves y herramientas dentro de la camioneta de Pro Locksmith Tech');

export function HomePage({ onNavigate: _onNavigate }: HomePageProps) {
  const { isSpanish } = useLanguage();
  const call = (where: string) => trackPhoneClick({ ctaLocation: where, pagePath: isSpanish ? '/es' : '/' });
  return (
    <div className="bg-slate-950 text-white">
      <SEOHead
        title={isSpanish ? 'Cerrajero móvil en el sur de Florida | Pro Locksmith Tech' : 'South Florida Mobile Locksmith | Pro Locksmith Tech'}
        description={isSpanish
          ? '¿Perdió la llave del auto o se quedó afuera? Desde Coral Springs vamos a su auto, casa o negocio. Llame para consultar el costo y la disponibilidad.'
          : 'Lost your car key or locked out? Pro Locksmith Tech comes to your car, home or business from Coral Springs. Call to check coverage, timing and cost.'}
        canonicalPath="/"
      />
      {!isSpanish && <StructuredData data={siteIdentity} />}
      <section className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm font-semibold text-amber-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {isSpanish ? 'Domingo a viernes · Servicio a domicilio' : 'Sunday–Friday · We come to you'}
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {isSpanish ? 'Cerrajero móvil' : 'Mobile Locksmith'}{' '}
              <span className="mt-2 block text-amber-400">{isSpanish ? 'en el sur de Florida' : 'in South Florida'}</span>
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              {isSpanish
                ? '¿Perdió la llave del auto o se quedó afuera? Díganos en qué ciudad está y qué pasó. Le explicamos qué podemos hacer allí y de qué depende el precio.'
                : 'Lost your car key or locked out? Tell us your city and what happened. We’ll explain what we can do on site, when we can get there and what affects the price.'}
            </p>
            <LocalizedA href={TEL} onClick={() => call('homepage_hero_call')}
              className="inline-flex min-h-[58px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-2 py-4 text-base sm:px-6 sm:text-lg font-extrabold text-slate-950 shadow-lg hover:bg-amber-300 sm:w-auto">
              <Phone className="h-6 w-6" aria-hidden="true" />
              {isSpanish ? 'LLAMAR' : 'CALL'} · <PhoneText />
            </LocalizedA>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-amber-400" />{isSpanish ? '25+ años de experiencia' : '25+ years of experience'}</span>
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
              enTitle: 'Where should we meet you?',
              esTitle: '¿Dónde nos encontramos?',
              enBody: 'At a shopping center, the nearest store entrance helps us find your car in a shared lot.',
              esBody: 'Si está en un centro comercial, díganos frente a qué tienda estacionó el auto.',
            },
            {
              enTitle: 'Does any key still start the car?',
              esTitle: '¿Le queda una llave que arranque el auto?',
              enBody: 'A key that opens the door may still lack a working chip. We check mobile options by year, make and model.',
              esBody: 'Una llave puede abrir la puerta aunque falle el chip. Revisamos las opciones según el año, la marca y el modelo.',
            },
            {
              enTitle: 'Can you get in but can’t lock up?',
              esTitle: '¿Puede entrar pero no cerrar con llave?',
              enBody: 'Mention whether the door swings shut or stops short of the frame. That helps narrow down the repair.',
              esBody: 'Cuéntenos si la puerta llega al marco o si algo la frena antes de cerrar. Así podemos orientar la reparación.',
            },
          ].map(item => (
            <div key={item.enTitle} className="border-l-2 border-amber-400/70 pl-4">
              <h2 className="text-base font-bold text-white">{isSpanish ? item.esTitle : item.enTitle}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-300">{isSpanish ? item.esBody : item.enBody}</p>
            </div>
          ))}
        </div>
      </section>
      {/* High-intent service discovery for visitors and search crawlers. */}
      <section className="border-y border-slate-800 bg-slate-950 py-12 sm:py-16" aria-labelledby="popular-locksmith-requests">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="popular-locksmith-requests" className="font-heading text-2xl font-bold sm:text-3xl">{isSpanish ? "¿Qué le pasó?" : "What happened?"}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">{isSpanish ? "Elija su situación para ver las opciones o llámenos si tiene dudas." : "Choose the closest match to see your options, or call if you’re unsure."}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/services/key-replacement', en: 'I lost my last car key', es: 'Perdí la última llave del auto' },
              { href: '/services/emergency-lockout-service', en: 'My keys are locked inside', es: 'Se me quedaron las llaves adentro' },
              { href: '/services/lock-rekeying', en: 'I want old keys to stop working', es: 'Quiero anular las llaves anteriores' },
              { href: '/services/emergency-locksmith-service', en: 'My door won’t lock', es: 'No puedo cerrar con llave' },
            ].map(item => (
              <LocalizedA key={item.href} href={item.href} className="flex min-h-[64px] items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-900 p-4 font-semibold text-white hover:border-amber-400">
                <span>{isSpanish ? item.es : item.en}</span><ArrowRight className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </LocalizedA>
            ))}
          </div>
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
              answer: isSpanish ? 'Díganos la ciudad y una intersección cercana para consultar la cobertura y el tiempo estimado. Si hay una entrada para visitantes, indíquenos por qué calle se llega.' : 'Give us your city and a nearby intersection so we can check coverage and estimate travel time. For a gated property, tell us which street leads to the visitor entrance.'
            },
            {
              question: isSpanish ? '¿Qué incluye el presupuesto?' : 'What should I ask about the estimate?',
              answer: isSpanish ? 'Pregunte por el desplazamiento, la mano de obra y las piezas. Para un auto, confirme si el presupuesto incluye el corte de la llave y la programación del control.' : 'Ask about the trip, labor and any parts separately. For a car key, check whether the estimate covers both cutting the blade and pairing the remote.'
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
              ? 'Servicio profesional de cerrajería desde el año 2000. En Pro Locksmith Tech salimos de Coral Springs. Consulte las zonas de servicio en Broward, Palm Beach y Miami-Dade o llame para confirmar si podemos llegar a su ubicación.'
              : 'Professional locksmith service since 2000. Pro Locksmith Tech is based in Coral Springs. Check your community in Broward, Palm Beach or Miami-Dade and call to confirm coverage for your address.'}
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
                  ? 'Dentro de la camioneta llevamos equipo para cortar llaves. Si perdió la última llave del auto, consulte si podemos hacer una donde está estacionado antes de pedir una grúa.'
                  : 'Our van carries key-cutting equipment. Before arranging a tow, ask whether we can make a working key for your vehicle right where it’s parked.'}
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
