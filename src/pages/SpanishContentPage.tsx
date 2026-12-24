import { decisions } from '../data/serviceDecisions';
import { CoralSpringsLink } from '../components/CoralSpringsLink';
import { PhoneText } from '../components/WebsitePhone';
import { ServiceCallPanel } from '../components/ServiceCallPanel';
import { ServiceTestimonials } from '../components/ServiceTestimonials';
import { CompletedWorkLink } from '../components/CompletedWorkLink';
import { ResourceLinks } from '../components/ResourceLinks';
import { spanishDecisionResources } from '../data/editorialLinks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PAYMENT_METHODS, PHONE, TEL } from '../config/business';
import React from 'react';
import { Phone, MapPin, ArrowRight, Clock, Car, Home, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { LocalizedA } from '../components/LocalizedA';
import { SERVICES_DATA } from '../data/servicesData';
import { getAllCities } from '../data/locationsData';
import { SPANISH_SERVICES, SPANISH_FAQS } from '../data/spanishTranslations';
import { homeVan } from '../assets/images/vanImages';
import { getServiceImage } from '../assets/images/serviceImages';
import { trackPhoneClick } from '../utils/analytics';

interface Props { path: string; }


const serviceFallbacks: Record<string, {name:string; desc:string; features:string[]}> = {
  'emergency-lockout-service': {name:'Aperturas de emergencia', desc:'Apertura de puertas de autos, viviendas y negocios cuando no puede entrar.',features:['Asistencia a domicilio','Aperturas de autos, viviendas y negocios']},
  'residential-locksmith': {name:'Cerrajería residencial',desc:'Instalación y reparación de cerraduras para viviendas.',features:['Cerraduras para viviendas','Cerrojos y cambio de combinación']},
  'commercial-locksmith': {name:'Cerrajería comercial',desc:'Servicio de cerraduras y herrajes para locales y oficinas.',features:['Cerraduras de comercios','Herrajes y mantenimiento']},
  'automotive-locksmith': {name:'Cerrajería de autos',desc:'Apertura de vehículos, corte de llaves y programación de controles compatibles.',features:['Apertura de autos','Llaves y controles para vehículos']},
  'lock-repair': {name:'Reparación de cerraduras',desc:'Asistencia con cerraduras que se atascan o funcionan mal.',features:['Diagnóstico de fallas','Reparación de cerraduras']},
  'lock-replacement': {name:'Reemplazo de cerraduras',desc:'Cambio de cerraduras dañadas o antiguas en viviendas y negocios.',features:['Cambio de cerraduras','Instalación de herrajes']},
  'lock-rekeying': {name:'Cambio de combinación de cerraduras',desc:'Modificamos cerraduras compatibles para que funcionen con nuevas llaves.',features:['Cambio de combinación','Control de acceso con llaves nuevas']},
  'key-duplication': {name:'Duplicado de llaves',desc:'Copias de llaves compatibles para autos y cerraduras.',features:['Copias de llaves','Corte de llaves compatibles']},
  'key-replacement': {name:'Reemplazo de llaves',desc:'Ayuda cuando pierde o rompe una llave y necesita un reemplazo.',features:['Llaves de reemplazo','Llaves para autos y cerraduras compatibles']},
  'lock-installation': {name:'Instalación de cerraduras',desc:'Instalación de cerraduras y cerrojos en puertas residenciales y comerciales.',features:['Cerraduras nuevas','Cerrojos y herrajes']},
  'security-hardware': {name:'Herrajes de seguridad',desc:'Instalación y mantenimiento de herrajes de seguridad para puertas.',features:['Herrajes para puertas','Soluciones de control de acceso']},
  'emergency-locksmith-service': {name:'Cerrajero de emergencia',desc:'Servicio móvil de cerrajería disponible durante el horario de atención.',features:['Asistencia móvil de domingo a viernes durante el horario de atención','Aperturas y problemas de cerraduras']}
};

export function SpanishContentPage({ path }: Props) {
  const service = path.startsWith('/services/') ? SERVICES_DATA.find(s => s.slug === path.replace('/services/', '')) : undefined;
  const pick = service && decisions[service.slug]?.es;
  const details = service && pick ? {...SPANISH_SERVICES[service.slug], ...pick} : service?.slug === 'key-replacement' ? {
    ...SPANISH_SERVICES[service.slug],
    name: 'Reemplazo de llaves de auto',
    shortDescription: 'Díganos dónde está el auto, el año, la marca y el modelo, y si todavía tiene una llave que arranca el motor.',
    fullDescription: 'Antes de pedir una grúa, llámenos para confirmar si podemos hacer la llave donde está el auto. El precio depende del tipo de llave, de si hay que cortarla o programarla y de si aún tiene una que funciona. Si dejó la llave dentro del auto, tal vez solo necesite que abramos la puerta. También reemplazamos llaves de cerraduras compatibles para casas y negocios.',
  } : service ? SPANISH_SERVICES[service.slug] : undefined;
  const fallback = service ? serviceFallbacks[service.slug] : undefined;
  const call = (location: string) => trackPhoneClick({ ctaLocation: location, pagePath: '/es' + path });
  const cta = (location: string) => (
    <LocalizedA href={TEL} onClick={() => call(location)} className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-2 sm:px-5 py-3 text-sm sm:text-base font-extrabold text-slate-950 hover:bg-amber-300 sm:w-auto">
      <Phone className="h-5 w-5" /> LLAMAR · <PhoneText />
    </LocalizedA>
  );
  const sections: Record<string, {title:string; desc:string}> = {
    '/services': {title:'Servicios de cerrajería móvil',desc:'Si la llave quedó adentro, elija apertura. Para invalidar copias antiguas, consulte el cambio de combinación. Si el mecanismo se traba, empiece por reparación.'},
    '/about': {title:'Acerca de Pro Locksmith Tech',desc:'Contamos con más de 25 años de experiencia en cerrajería. Desde Coral Springs atendemos a domicilio a conductores, familias y negocios del sur de Florida.'},
    '/contact': {title:'Contacte a Pro Locksmith Tech',desc:'¿Necesita un cerrajero móvil? Llámenos de domingo a viernes durante el horario de atención. Vamos hasta su ubicación.'},
    '/faq': {title:'Preguntas frecuentes sobre cerrajería',desc:'Respuestas claras a las preguntas más comunes sobre nuestros servicios móviles.'}
  };
  const info = sections[path];
  const title = service ? (details?.name || fallback?.name || 'Servicio de cerrajería') : info?.title || 'Cerrajería móvil';
  const desc = service ? (details?.shortDescription || fallback?.desc || 'Servicio de cerrajería móvil de domingo a viernes durante el horario de atención en el sur de Florida.') : info?.desc || '';
  const serviceTrail: [string, string][] = service
    ? [['Servicios', '/services'], [title, path]]
    : [[title, '/services']];
  const showServiceTrail = path === '/services' || Boolean(service);
  const serviceImage = service ? getServiceImage(service.slug) : undefined;
  const fobPhoto = service?.slug === 'automotive-locksmith' ? getServiceImage('key-replacement') : null;

  return (
    <div className="min-h-screen bg-slate-950 pb-12 text-white">
      <SEOHead title={title + ' | Pro Locksmith Tech'} description={desc + ' Llame al ' + PHONE + '.'} canonicalPath={path} />
      <section className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        {showServiceTrail && <div className="mb-5"><Breadcrumbs trail={serviceTrail} /></div>}
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300"><Clock className="h-4 w-4"/>Cerrajería móvil · De domingo a viernes</p>
            <h1 className="font-heading text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
            <p className="text-lg leading-8 text-slate-200">{desc}</p>
            {cta('spanish_page_hero_call')}
          </div>
          <div className="contents">
            <img src={serviceImage?.src ?? homeVan.src} srcSet={serviceImage?.srcSet ?? homeVan.srcSet('webp')}
              sizes={service ? '(min-width: 1152px) 532px, (min-width: 1024px) 46vw, calc(100vw - 2.5rem)' : '(max-width: 1024px) 100vw, 50vw'}
              width={960} height={640} alt={serviceImage?.esAlt ?? 'Banco de trabajo y herramientas dentro de la camioneta de Pro Locksmith Tech'}
              className="aspect-[4/3] w-full rounded-2xl object-cover" loading="eager" fetchPriority="high" />
          </div>
        </div>
      </section>

      {path === '/services' && (
        <section className="mx-auto max-w-6xl px-5 py-5">
          <h2 className="mb-5 font-heading text-2xl font-bold">¿Qué servicio necesita?</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map(s => (
              <LocalizedA key={s.slug} href={'/services/' + s.slug} className="rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-amber-400">
                <h3 className="mb-2 text-lg font-bold">{decisions[s.slug]?.es.name || SPANISH_SERVICES[s.slug]?.name || serviceFallbacks[s.slug]?.name || 'Servicio de cerrajería'}</h3>
                <p className="text-base leading-7 text-slate-300">{decisions[s.slug]?.es.card || SPANISH_SERVICES[s.slug]?.shortDescription || serviceFallbacks[s.slug]?.desc || 'Servicio móvil a domicilio.'}</p>
                <span className="mt-3 inline-flex items-center gap-1 font-semibold text-amber-300">Ver detalles <ArrowRight className="h-4 w-4"/></span>
              </LocalizedA>
            ))}
          </div>
        </section>
      )}

      {service?.slug === 'emergency-lockout-service' && <p className="mx-auto max-w-6xl px-5 text-base leading-7 text-amber-200">Cuando corresponde, nuestros técnicos pueden utilizar métodos de apertura no destructivos para ayudar a evitar daños innecesarios.</p>}

      {service && (
        <div className="mx-auto max-w-6xl px-5">
          <ServiceCallPanel slug={service.slug} />
          <ServiceTestimonials slug={service.slug} className="mt-5" />
        </div>
      )}

      {service && (
        <section className="plt-paper mx-auto my-4 max-w-6xl rounded-xl border px-5 py-7 sm:px-8">
          <h2 className="mb-5 font-heading text-2xl font-bold">{pick?.heading ?? '¿Perdió la última llave del auto?'}</h2>
          <p className="mb-6 max-w-3xl text-base leading-8 text-slate-300">{details?.fullDescription || desc}</p>
          {pick && <p className="mb-6 text-base leading-8">{pick.tip}</p>}
          {fobPhoto && (
            <img src={fobPhoto.src} srcSet={fobPhoto.srcSet} sizes="(min-width: 640px) 480px, calc(100vw - 80px)"
              width={480} height={320} className="mb-6 h-auto w-full max-w-[480px] rounded-xl"
              alt={fobPhoto.esAlt} loading="lazy" decoding="async" />
          )}
          <div className="grid gap-4 md:grid-cols-2">
            {(details?.features || fallback?.features || []).map((feature, i) => (
              <div key={i} className="flex gap-3 plt-paper-card rounded-xl border p-4 text-base"><ShieldCheck className="h-5 w-5 shrink-0 text-amber-400"/>{feature}</div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <CompletedWorkLink topic={service.slug} />
            <CoralSpringsLink topic={service.slug} />
            <LocalizedA href="/service-areas" className="inline-flex min-h-11 items-center font-semibold text-amber-300 underline underline-offset-4">
              Consulte nuestras áreas de servicio
            </LocalizedA>
          </div>
          <div className="mt-8">{cta('spanish_service_call')}</div>
        </section>
      )}

      {path === '/faq' && (
        <section className="plt-paper mx-auto max-w-4xl space-y-4 rounded-xl border px-5 py-5">
          {SPANISH_FAQS.map((item,i) => (
            <article className="plt-paper-card rounded-xl border p-5" key={item.id || i}>
              <h2 className="mb-2 text-lg font-bold">{item.question}</h2><p className="text-base leading-7 text-slate-300"><PhoneText>{item.answer}</PhoneText></p>
            </article>
          ))}
        </section>
      )}

      {(service || path === '/contact') && (
        <div className="mx-auto max-w-4xl px-5 py-6">
          <ResourceLinks title="Guías para clientes" links={spanishDecisionResources} />
        </div>
      )}

      {path === '/contact' && (
        <section className="mx-auto max-w-4xl space-y-3 px-5 py-6" aria-labelledby="contact-payment">
          <h2 id="contact-payment" className="font-heading text-2xl font-bold">Formas de pago y precios</h2>
          <p className="text-slate-300">Aceptamos {PAYMENT_METHODS.es}.</p>
          <p className="text-slate-300">El precio depende del servicio, el vehículo o la cerradura, las piezas necesarias y la ubicación. Llame al <PhoneText /> para consultar el precio de su servicio.</p>
        </section>
      )}

      {(path === '/about' || path === '/contact') && (
        <section className="mx-auto max-w-4xl space-y-5 px-5 py-6">
          <h2 className="font-heading text-2xl font-bold">Cerrajería móvil para su tranquilidad</h2>
          <p className="text-base leading-8 text-slate-300">Ofrecemos servicios de cerrajería para vehículos, viviendas y comercios. Nuestro equipo se desplaza directamente a la ubicación del cliente. Estamos disponibles de domingo a jueves, de 6:45 a. m. a 11:30 p. m.; viernes, de 6:45 a. m. a 4 p. m.; sábado cerrado (hora local; mismo horario en días festivos).</p>
          <p className="text-base leading-8 text-slate-300">Vamos hasta su vehículo, casa o negocio. Llámenos para pedir servicio el mismo día o atención de emergencia.</p>
          {cta('spanish_company_call')}
        </section>
      )}
    </div>
  );
}
