import { Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { PhoneText } from '../components/WebsitePhone';
import { TEL } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { expansionCities } from '../data/floridaExpansion';
import type { RouteProps } from '../routes';
import { trackPhoneClick } from '../utils/analytics';

export function ExpansionCityPage({ slug, path }: RouteProps) {
  const es = useLanguage().language === 'es';
  const city = expansionCities.find(entry => entry[0] === slug);
  if (!city) return null;
  const [, name, , enTitle, esTitle, enTip, esTip, service] = city;

  return (
    <div className="mx-auto max-w-5xl space-y-7 px-5 py-10 sm:py-14">
      <SEOHead title={es ? `Cerrajería móvil en ${name} | Pro Locksmith Tech` : `Mobile Locksmith in ${name} | Pro Locksmith Tech`}
        description={es ? `Consulta la disponibilidad de cerrajería móvil en ${name}, Florida, y qué información ayuda al técnico a evaluar tu solicitud.`
          : `Check mobile locksmith availability in ${name}, Florida, and see what details can help a technician assess your request.`}
        canonicalPath={path} noIndex />
      <Breadcrumbs structured={false} trail={[[es ? 'Áreas de servicio' : 'Service areas', '/service-areas'], [name, path]]} />
      <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
        <p className="font-semibold text-amber-300">{es ? 'Zona de expansión' : 'Expansion area'}</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {es ? `Cerrajería móvil en ${name}, Florida` : `Mobile locksmith in ${name}, Florida`}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{es
          ? `Con base en Coral Springs, estamos ampliando nuestra red móvil hacia ${name}. Llama para consultar si hay un técnico disponible para tu ubicación y tipo de trabajo antes de contar con una visita.`
          : `Based in Coral Springs, we’re expanding our mobile network to ${name}. Call to check whether a technician is available for your location and type of job before counting on a visit.`}</p>
        <LocalizedA href={TEL} onClick={() => trackPhoneClick({ ctaLocation: 'expansion_city_check_availability', pagePath: es ? '/es' + path : path })}
          className="mt-6 inline-flex min-h-12 flex-wrap items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300">
          <Phone className="h-4 w-4" aria-hidden="true" />{es ? 'Consultar disponibilidad' : 'Check availability'} · <PhoneText />
        </LocalizedA>
      </section>
      <section className="plt-paper rounded-xl border p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-white">{es ? esTitle : enTitle}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">{es ? esTip : enTip}</p>
        <LocalizedA href={'/services/' + service} className="mt-3 inline-flex min-h-11 items-center font-semibold text-amber-300 underline">
          {es ? 'Más sobre este servicio' : 'Learn about this service'}
        </LocalizedA>
      </section>
      <section className="plt-paper rounded-xl border p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-white">{es ? 'Qué pasa al llamar' : 'What happens when you call'}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">{es
          ? 'Comparte tu ubicación y el tipo de ayuda que necesitas. Si hay disponibilidad, el técnico confirma los detalles, qué trabajo puede realizar, el precio estimado y cuándo podría llegar.'
          : 'Tell us where you are and what you need. If someone is available, the technician confirms the details, what can be done, the estimate and when they could arrive.'}</p>
      </section>
      <LocalizedA href="/service-areas" className="inline-flex min-h-11 items-center font-semibold text-amber-300 underline">
        {es ? 'Ver todas las áreas de servicio' : 'See all Florida service areas'}
      </LocalizedA>
    </div>
  );
}
