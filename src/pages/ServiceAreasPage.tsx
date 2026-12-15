import { PhoneText } from '../components/WebsitePhone';
import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { PAYMENT_METHODS, TEL } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { availabilityLocalities, coverageMatches } from '../data/coverageLookup';
import { expansionCities, expansionRegions } from '../data/floridaExpansion';
import { countyServiceContent } from '../data/localServiceContent';
import { COUNTIES_DATA } from '../data/locationsData';
import { getNeighborhoods, neighborhoodPath } from '../data/neighborhoods';
import { trackPhoneClick } from '../utils/analytics';

export function ServiceAreasPage() {
  const { language } = useLanguage();
  const es = language === 'es';
  const [filter, setFilter] = useState('');
  const [query, setQuery] = useState('');
  const term = query.trim();
  const groups = COUNTIES_DATA
    .filter(county => !filter || county.slug === filter)
    .map(county => ({
      county,
      areas: county.majorCities.filter(city => !term || coverageMatches(term, [city.name, county.name, ...city.zipCodes, ...getNeighborhoods(city.slug).map(area => area.name)])).sort((a, b) => a.priorityTier - b.priorityTier),
      neighborhoods: term ? county.majorCities.flatMap(city =>
        getNeighborhoods(city.slug)
          .filter(area => coverageMatches(term, [area.name]))
          .map(area => ({ name: area.name, city: city.name, path: neighborhoodPath(city.slug, area.slug) }))
      ) : [],
      candidates: term ? availabilityLocalities(county.slug).filter(name => coverageMatches(term, [name])) : [],
    }))
    .filter(group => group.areas.length || group.neighborhoods.length || group.candidates.length);
  const expansion = filter ? [] : expansionCities.filter(([slug, name, region]) => {
    const label = expansionRegions.find(([id]) => id === region);
    return !term || coverageMatches(term, [name, slug, label?.[1] ?? '', label?.[2] ?? '']);
  });
  const count = groups.reduce((total, group) => total + group.areas.length + group.neighborhoods.length + group.candidates.length, 0) + expansion.length;
  const title = es ? 'Áreas de cerrajería móvil en Florida' : 'Florida locksmith service areas';

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10 sm:py-14">
      <SEOHead title={title} canonicalPath="/service-areas"
        description={es
          ? 'Cerrajería móvil con base en Coral Springs. Encuentre ciudades atendidas en Florida y consulte la disponibilidad de un técnico.'
          : 'Find Florida cities we serve, from our Coral Springs base to destinations across the state. Call to confirm local locksmith availability.'} />
      <Breadcrumbs trail={[[es ? 'Áreas de servicio' : 'Service areas', '/service-areas']]} />
      <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{es
          ? 'Con base en Coral Springs, atendemos comunidades de Broward, Miami-Dade y Palm Beach. También coordinamos servicio móvil en otras ciudades de Florida. Consulte la disponibilidad según su ubicación y el servicio que necesite.'
          : 'Based in Coral Springs, we serve communities across Broward, Miami-Dade and Palm Beach. We also dispatch mobile technicians in select cities across Florida. Check availability for your location and the service you need.'}</p>
        <p className="mt-3 text-sm text-slate-300">{es ? `Aceptamos ${PAYMENT_METHODS.es}.` : `We accept ${PAYMENT_METHODS.en}.`}</p>
        <LocalizedA href={TEL} onClick={() => trackPhoneClick({ ctaLocation: 'service_areas_hero_call', pagePath: es ? '/es/service-areas' : '/service-areas' })}
          className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300">
          {es ? 'Llame al ' : 'Call '}<PhoneText />
        </LocalizedA>
      </section>

      <section aria-labelledby="coverage-search-heading">
        <h2 id="coverage-search-heading" className="font-heading text-2xl font-bold text-white">{es ? 'Busque una localidad' : 'Find your community'}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-slate-200">
            {es ? 'Localidad, vecindario o código postal' : 'Community, neighborhood or ZIP code'}
            <input type="search" value={query} onChange={event => setQuery(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-600 bg-slate-950 px-4 text-white" />
          </label>
          <label className="text-slate-200">
            {es ? 'Condado' : 'County'}
            <select value={filter} onChange={event => setFilter(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-600 bg-slate-950 px-4 text-white">
              <option value="">{es ? 'Todos los condados' : 'All counties'}</option>
              {COUNTIES_DATA.map(county => <option key={county.slug} value={county.slug}>{county.name}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300" aria-live="polite">
          {es ? `${count} localidades en nuestro directorio de servicio.` : `${count} communities in our service directory.`}
        </p>
      </section>

      {groups.map(({ county, areas, neighborhoods, candidates }) => (
        <section className="plt-paper rounded-xl border p-6 sm:p-8" key={county.slug}>
          <h2 className="font-heading text-2xl font-bold text-white">
            <LocalizedA href={'/service-areas/' + county.slug} className="text-amber-300 hover:underline">{county.name}</LocalizedA>
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">{countyServiceContent[county.slug][language]}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map(area => (
              <li key={area.slug}><LocalizedA href={'/service-areas/' + area.slug}
                className="flex min-h-12 items-center rounded-lg border border-slate-700 px-4 py-2 font-semibold text-amber-300 hover:border-amber-400">
                {area.name}
              </LocalizedA></li>
            ))}
            {neighborhoods.map(area => (
              <li key={area.path}><LocalizedA href={area.path}
                className="flex min-h-12 items-center rounded-lg border border-slate-700 px-4 py-2 font-semibold text-amber-300 hover:border-amber-400">
                {area.name}, {area.city}
              </LocalizedA></li>
            ))}
            {candidates.map(name => (
              <li key={name} className="rounded-lg border border-slate-700 px-4 py-2">
                <span className="block font-semibold">{name}</span>
                <LocalizedA href={TEL} onClick={() => trackPhoneClick({ ctaLocation: 'service_areas_availability_call', pagePath: es ? '/es/service-areas' : '/service-areas' })}
                  className="inline-flex min-h-11 items-center text-amber-300 underline">
                  {es ? 'Llámenos para recibir servicio' : 'Call for locksmith service'}
                </LocalizedA>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {expansion.length > 0 && (
        <section aria-labelledby="expansion-heading" className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
          <h2 id="expansion-heading" className="font-heading text-2xl font-bold text-white">{es ? 'Otras ciudades que atendemos en Florida' : 'More Florida cities we serve'}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">{es
            ? 'Consulte el servicio que necesita y la disponibilidad de un técnico para su dirección.'
            : 'Select a city for service details, or call to confirm technician availability at your address.'}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expansionRegions.map(([region, enLabel, esLabel]) => {
              const entries = expansion.filter(city => city[2] === region);
              return entries.length > 0 && <div key={region} className="rounded-xl border border-slate-700 p-4">
                <h3 className="font-semibold text-white">{es ? esLabel : enLabel}</h3>
                <ul className="mt-1">
                  {entries.map(([slug, name]) => <li key={slug}>
                    <LocalizedA href={'/service-areas/' + slug} className="inline-flex min-h-11 items-center text-amber-300 hover:underline">{name}</LocalizedA>
                  </li>)}
                </ul>
              </div>;
            })}
          </div>
        </section>
      )}
      {!count && <p className="text-slate-300">
        {es ? '¿No encuentra su localidad? Llámenos para consultar la disponibilidad. ' : 'Don’t see your community listed? Call to check local availability. '}
        <LocalizedA href={TEL} className="font-semibold text-amber-300 underline">
          {es ? 'Llame al ' : 'Call '}<PhoneText />
        </LocalizedA>
      </p> }
    </div>
  );
}
