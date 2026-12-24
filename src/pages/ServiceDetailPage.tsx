import { decisions } from '../data/serviceDecisions';
import { CoralSpringsLink } from '../components/CoralSpringsLink';
import { PhoneText } from '../components/WebsitePhone';
import { ServiceCallPanel } from '../components/ServiceCallPanel';
import { ServiceTestimonials } from '../components/ServiceTestimonials';
import { PAYMENT_METHODS } from '../config/business';
import { CompletedWorkLink } from '../components/CompletedWorkLink';
import { ResourceLinks } from '../components/ResourceLinks';
import { serviceResources } from '../data/editorialLinks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import React from 'react';
import { 
  KeyRound, 
  Phone, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  AlertTriangle, 
  ArrowRight, 
  
  Sparkles,
  MapPin,
  HelpCircle
} from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { getServiceFaqs } from '../data/serviceFaqs';
import { SEOHead } from '../components/SEOHead';
import { getServiceImage } from '../assets/images/serviceImages';
import { useLanguage } from '../context/LanguageContext';
import { SPANISH_SERVICES } from '../data/spanishTranslations';
import { trackPhoneClick } from '../utils/analytics';

import { LocalizedA } from '../components/LocalizedA';
interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const SERVICE_SEARCH_METADATA: Record<string, { title?: string; description: string }> = {
  'automotive-locksmith': {
    description: 'Sunday–Friday mobile automotive locksmith in South Florida. Car lockouts, replacement keys, key fob programming and ignition service at your vehicle.',
  },
  'key-replacement': {
    title: 'Car Key Replacement in South Florida | Pro Locksmith Tech',
    description: 'Lost your car keys? Get mobile key cutting and fob programming at your vehicle in South Florida. We also replace lost home and business keys.',
  },
  'emergency-lockout-service': {
    title: 'Car, Home & Business Lockouts | Pro Locksmith Tech',
    description: 'Locked out of your car, home or business? Call Pro Locksmith Tech for on-site lockout help across South Florida.',
  },
};

export function ServiceDetailPage({ slug, onNavigate }: ServiceDetailPageProps) {
  const { t, isSpanish } = useLanguage();
  const service = SERVICES_DATA.find(s => s.slug === slug);
  const serviceFaqs = getServiceFaqs(slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-6">
        <div className="text-center max-w-md bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-4">
          <KeyRound className="w-12 h-12 text-amber-400 mx-auto" />
          <h2 className="font-heading font-bold text-2xl text-white">
            {isSpanish ? 'Servicio No Encontrado' : 'Service Not Found'}
          </h2>
          <LocalizedA href="/services"
            className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs cursor-pointer inline-block text-center"
          >
            {isSpanish ? 'Volver a Todos los Servicios' : 'Back to All Locksmith Services'}
          </LocalizedA>
        </div>
      </div>
    );
  }

  const pick = decisions[service.slug]?.[isSpanish ? "es" : "en"];
  const esData = SPANISH_SERVICES[service.slug];
  const serviceName = pick?.name ?? (service.slug === 'key-replacement'
    ? (isSpanish ? 'Reemplazo de llaves de auto' : 'Car Key Replacement')
    : (isSpanish && esData ? esData.name : service.name));
  const serviceBadge = service.slug === 'key-replacement'
    ? (isSpanish ? 'Servicio móvil' : 'Mobile service')
    : (isSpanish && esData ? esData.badge : (service.badge || service.category));
  const serviceShortDesc = pick?.shortDescription ?? (service.slug === 'key-replacement'
    ? (isSpanish ? 'Para confirmar el servicio, díganos dónde está el auto, el año, la marca y el modelo, y si le queda una llave que arranca el motor.' : 'Tell us where the car is parked, its year, make and model, and whether you still have a key that starts it.')
    : (isSpanish && esData ? esData.shortDescription : service.shortDescription));
  const serviceFullDesc = pick?.fullDescription ?? (service.slug === 'key-replacement'
    ? (isSpanish
      ? 'Antes de pedir una grúa, llámenos para confirmar si podemos hacer la llave donde está el auto. El precio depende del tipo de llave, de si hay que cortarla o programarla y de si todavía tiene una que funciona. Si la llave quedó dentro del auto, avísenos. Tal vez solo necesite que abramos la puerta. También reemplazamos llaves de cerraduras compatibles para casas y negocios.'
      : 'Before arranging a tow, call to check whether we can make a key where the car is parked. The cost depends on the key type, whether it needs cutting or programming, and whether you have a working key. If the key is locked inside, tell us. You may only need the door opened. We also replace keys for compatible home and business locks.')
    : (isSpanish && esData ? esData.fullDescription : service.fullDescription));
  const serviceFeatures = isSpanish && esData ? esData.features : service.features;

  const serviceImage = getServiceImage(service.slug);
  const fobPhoto = service.slug === 'automotive-locksmith' ? getServiceImage('key-replacement') : null;
  const searchMetadata = pick ? { title: pick.name + ' | Pro Locksmith Tech', description: pick.shortDescription } : SERVICE_SEARCH_METADATA[service.slug];

  const trail: [string, string][] = [[t('nav.services'), '/services'], [serviceName, '/services/' + service.slug]];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10">
      <SEOHead
        title={isSpanish 
          ? `${serviceName} en el Sur de la Florida | Cerrajería móvil de domingo a viernes`
          : searchMetadata?.title || `${service.name} South Florida | Pro Locksmith Tech`
        }
        description={isSpanish
          ? `${serviceName} en el Sur de la Florida. Despacho de cerrajería móvil de domingo a viernes en Broward, Miami-Dade y Palm Beach. Llame al +1 754-261-6528.`
          : searchMetadata?.description || `${service.name} in South Florida. Sunday–Friday mobile locksmith dispatch across Broward, Miami-Dade & Palm Beach counties. Call +1 754-261-6528.`
        }
        keywords={`${service.name}, ${serviceName}, cerrajero sur de la florida, mobile locksmith South Florida, emergency locksmith`}
        canonicalPath={`/services/${service.slug}`}
      />


      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-12">
        
        <Breadcrumbs trail={trail} />

        {/* Hero Section for Service */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl plt-hero-frame p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-md uppercase tracking-wider">
                  {serviceBadge}
                </span>
                <span className="text-sm text-slate-400 leading-6">
                  {isSpanish ? 'Despacho Móvil en el Sur de la Florida' : 'Mobile Dispatch Across South Florida'}
                </span>
              </div>

              <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                {serviceName}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-7">
                {serviceShortDesc}
              </p>

              {service.slug === 'emergency-lockout-service' && <p className="text-base leading-7 text-amber-200">{isSpanish ? 'Cuando corresponde, nuestros técnicos pueden utilizar métodos de apertura no destructivos para ayudar a evitar daños innecesarios en la puerta o la cerradura.' : 'When appropriate, our technicians can use non-destructive entry methods to help unlock doors without unnecessary damage to the lock or surrounding hardware.'}</p>}

              {/* Direct Actions: Call Now & Text */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <LocalizedA
                  href="tel:+17542616528"
                  onClick={() => trackPhoneClick({ ctaLocation: 'service_detail_hero', pagePath: `/services/${service.slug}` })}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-2 sm:px-6 min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span><PhoneText>{isSpanish ? 'Llamar (754) 261-6528' : 'Call (754) 261-6528'}</PhoneText></span>
                </LocalizedA>

                
              </div>
            </div>

            {/* Service Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl relative group">
                <img
                  src={serviceImage.src}
                  srcSet={serviceImage.srcSet}
                  sizes={'(min-width: 1600px) 560px, (min-width: 1024px) 36vw, calc(100vw - 5rem)'}
                  width={960}
                  height={640}
                  alt={isSpanish ? serviceImage.esAlt : serviceImage.enAlt}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-center bg-slate-950/90 py-1.5 px-3 rounded-lg border border-slate-800 text-[11px] text-amber-400 font-semibold">
                  {isSpanish ? 'Cerrajería móvil de domingo a viernes · Broward, Miami-Dade y Palm Beach' : 'Mobile Service Sun–Fri · Broward, Miami-Dade & Palm Beach'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ServiceCallPanel slug={service.slug} />
        <ServiceTestimonials slug={service.slug} />

        <section className="plt-paper max-w-4xl mx-auto rounded-xl border p-6 sm:p-8">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3">{pick?.heading ?? (isSpanish ? '¿Perdió la última llave?' : 'What if you lost the last key?')}</h2>
          <p className="text-base leading-8 text-slate-300">{serviceFullDesc}</p>
          {pick && <p className="mt-4 text-base leading-8 text-slate-300">{pick.tip}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold text-amber-300">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{isSpanish ? 'Servicio de domingo a viernes' : 'Service Sun–Fri'}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{isSpanish ? 'Servicio en el sur de Florida' : 'South Florida service area'}</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" />{isSpanish ? 'Vamos a su ubicación' : 'We come to your location'}</span>
            <LocalizedA href="/reviews" className="underline underline-offset-4">{isSpanish ? 'Opiniones reales en Google' : 'Real Google customer reviews'}</LocalizedA>
            <CoralSpringsLink topic={service.slug} />
          </div>
        </section>

        {/* Detailed Sections: Features & Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Key Capabilities / Features */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-heading font-bold text-xl text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>{isSpanish ? 'Servicios Incluidos en su Ubicación' : 'On-Site Service Capabilities'}</span>
            </h3>
            <p className="text-xs text-slate-400">
              {isSpanish 
                ? 'Nuestros técnicos móviles realizan los siguientes trabajos directamente en su vehículo, domicilio o empresa:'
                : `Services may include the following options, depending on your equipment and needs:`
              }
            </p>
            <ul className="space-y-3 text-base text-slate-300">
              {serviceFeatures.map((feat, i) => (
                <li key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Techniques */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-heading font-bold text-xl text-white flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-400" />
              <span>{isSpanish ? 'Equipos y Métodos Profesionales' : 'Techniques & Equipment Used'}</span>
            </h3>
            <p className="text-xs text-slate-400">
              {isSpanish
                ? 'Nuestras unidades móviles cuentan con instrumental de alta tecnología para garantizar aperturas e instalaciones limpias:'
                : 'Our mobile locksmiths use appropriate equipment for each service. Methods depend on the lock, key or vehicle:'
              }
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              {service.techniquesAndTools.map((tool, i) => (
                <li key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {serviceResources[service.slug] && (
          <div className="my-8 rounded-xl border border-slate-700 bg-slate-950 p-5">
            <ResourceLinks title={isSpanish ? 'Guías para clientes' : 'Customer guides'} links={serviceResources[service.slug]} />
          </div>
        )}

        {/* Explain the services technicians can perform on site. */}
        {['automotive-locksmith', 'key-replacement', 'key-duplication', 'emergency-lockout-service', 'residential-locksmith', 'lock-rekeying'].includes(service.slug) && (
          <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8" aria-labelledby="mobile-service-options">
            <h2 id="mobile-service-options" className="font-heading text-2xl font-bold text-white">
              {pick?.name ?? 'Testing your replacement key'}
            </h2>
            {!pick && <p className="mt-3 text-base leading-7 text-slate-300">Before the visit ends, check that the new key opens the door and starts the engine. For a remote, test the lock and unlock buttons too.</p>}
            {fobPhoto && (
              <img src={fobPhoto.src} srcSet={fobPhoto.srcSet} sizes="(min-width: 640px) 480px, calc(100vw - 96px)"
                width={480} height={320} className="mt-5 h-auto w-full max-w-[480px] rounded-xl"
                alt={isSpanish ? fobPhoto.esAlt : fobPhoto.enAlt} loading="lazy" decoding="async" />
            )}
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {isSpanish
                ? 'Pro Locksmith Tech ofrece servicio móvil de domingo a viernes durante el horario de atención. Llámenos para solicitar un técnico en su ubicación.'
                : 'Our mobile locksmith team takes service requests Sunday–Thursday, 6:45 a.m.–11:30 p.m.; Friday, 6:45 a.m.–4 p.m.; Saturday closed (local time; same schedule on holidays). Call to arrange service at your location.'}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {isSpanish ? `Aceptamos ${PAYMENT_METHODS.es}.` : `We accept ${PAYMENT_METHODS.en}.`}
            </p>
            {!isSpanish && ['automotive-locksmith', 'key-replacement', 'key-duplication'].includes(service.slug) && (
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                <LocalizedA href="/blog/can-locksmith-make-car-key-without-original" className="rounded-lg border border-slate-700 px-4 py-3 text-amber-300 underline underline-offset-4 hover:border-amber-400">Can a locksmith make a car key without the original?</LocalizedA>
                <LocalizedA href="/blog/can-locksmith-program-push-to-start-key" className="rounded-lg border border-slate-700 px-4 py-3 text-amber-300 underline underline-offset-4 hover:border-amber-400">Can a locksmith program a push-to-start key?</LocalizedA>
              </div>
            )}
            <LocalizedA href="tel:+17542616528"
              onClick={() => trackPhoneClick({ ctaLocation: 'service_preparation_call', pagePath: `/services/${service.slug}` })}
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300 sm:w-auto">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <PhoneText>{isSpanish ? 'Llamar al (754) 261-6528' : 'Call (754) 261-6528'}</PhoneText>
            </LocalizedA>
          </section>
        )}

        {service.slug === 'lock-rekeying' && (
          <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">
              {isSpanish ? '¿Cambiar la combinación o instalar cerraduras nuevas?' : 'Should You Rekey or Replace Your Locks?'}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {isSpanish
                ? 'Conozca las diferencias entre cambiar la combinación de una cerradura y reemplazar sus componentes.'
                : 'Learn the difference between changing which key operates a lock and replacing the lock hardware entirely.'}
            </p>
            <LocalizedA href="/blog/rekeying-vs-changing-locks-difference"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200">
              {isSpanish ? 'Leer la guía sobre cerraduras' : 'Read our rekeying vs. lock replacement guide'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LocalizedA>
          </section>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <CompletedWorkLink topic={service.slug} />
          <LocalizedA href="/service-areas" className="inline-flex min-h-11 items-center font-semibold text-amber-300 underline underline-offset-4">
            {isSpanish ? 'Consulte nuestras áreas de servicio' : 'Find mobile locksmith coverage near you'}
          </LocalizedA>
        </div>

        {/* Relevant question-and-answer content; exactly matches FAQ structured data. */}
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-white mb-2">{isSpanish ? `Preguntas frecuentes sobre ${serviceName}` : `Frequently Asked Questions About ${service.name}`}</h2>
          <p className="mb-6 text-base leading-7 text-slate-300">{isSpanish ? 'Respuestas sobre el servicio móvil de cerrajería que ofrecemos en el sur de Florida.' : `Clear answers to common questions about ${service.name.toLowerCase()} in South Florida.`}</p>
          <div className="space-y-4">
            {serviceFaqs.map((item, i) => <article className="rounded-xl border border-slate-800 bg-slate-900 p-5" key={i}>
              <h3 className="mb-2 text-lg font-bold text-white">{item.question}</h3>
              <p className="text-base leading-7 text-slate-300"><PhoneText>{item.answer}</PhoneText></p>
            </article>)}
          </div>
        </section>

        {/* Immediate Call Banner */}
        <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            {isSpanish ? '¿Listo Para el Servicio?' : 'Ready For Service?'}
          </div>
          <h3 className="font-heading font-black text-2xl text-white">
            {isSpanish 
              ? `Solicite ${serviceName} con Nuestro Cerrajero Móvil` 
              : `Get ${service.name} at Your Location`
            }
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {isSpanish
              ? 'Llame a nuestra línea directa de despacho para enviar una camioneta taller a su ubicación en el Sur de la Florida.'
              : 'Call our direct dispatch line to request a mobile locksmith van to your location in South Florida.'
            }
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <LocalizedA
              href="tel:+17542616528"
              onClick={() => trackPhoneClick({ ctaLocation: 'service_detail_bottom', pagePath: `/services/${service.slug}` })}
              className="w-full sm:w-auto px-8 py-3.5 min-h-[48px] justify-center bg-amber-500 hover:bg-amber-400 active:bg-amber-400 text-slate-950 font-black text-base rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span><PhoneText>{isSpanish ? 'Llamar +1 754-261-6528' : 'Call +1 754-261-6528'}</PhoneText></span>
            </LocalizedA>
            
          </div>
        </div>

        {/* Other Services Navigation */}
        <div className="pt-6 border-t border-slate-800">
          <h3 className="font-heading font-bold text-lg text-white mb-4">
            {isSpanish ? 'Explorar Otros Servicios de Cerrajería' : 'Explore Other Locksmith Services'}
          </h3>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {SERVICES_DATA.filter(s => s.id !== service.id).sort((a,b) => Number(b.category === service.category) - Number(a.category === service.category)).slice(0, 3).map(other => {
              const otherDisplayName = isSpanish 
                ? (SPANISH_SERVICES[other.slug]?.name || other.name)
                : other.name;

              return (
                <LocalizedA href={`/services/${other.slug}`}
                  key={other.id}
                  className="p-3 min-h-[46px] bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/30 rounded-xl text-left text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span className="truncate mr-2">{otherDisplayName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </LocalizedA>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
