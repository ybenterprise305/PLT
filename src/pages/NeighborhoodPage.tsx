import { PhoneText } from '../components/WebsitePhone';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getCityBySlug } from '../data/locationsData';
import { getLocalGuide } from '../data/localServiceContent';
import { NotFoundPage } from './NotFoundPage';
import type { RouteProps } from '../routes';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import type { Neighborhood } from '../data/neighborhoods';
import { getNeighborhoods, neighborhoodPath } from '../data/neighborhoods';
import { trackPhoneClick } from '../utils/analytics';

const serviceLabels = {
  'automotive-locksmith': 'Car keys and lockouts',
  'residential-locksmith': 'Home lockouts, repairs and rekeying',
  'commercial-locksmith': 'Business door locks and hardware',
};

interface Props {
  city: { name: string; slug: string };
  county: { name: string; slug: string };
  area: Neighborhood;
}

export function NeighborhoodPage({ slug, onNavigate }: RouteProps) {
  const [citySlug, areaSlug] = slug.split('/');
  const location = getCityBySlug(citySlug);
  const area = getNeighborhoods(citySlug).find(entry => entry.slug === areaSlug);
  return location && area ? <NeighborhoodContent city={location.city} county={location.county} area={area} /> : <NotFoundPage onNavigate={onNavigate} />;
}

function NeighborhoodContent({ city, county, area }: Props) {
  const path = neighborhoodPath(city.slug, area.slug);
  const guide = getLocalGuide(
    ['flagler-village', 'grand-palms', 'ramblewood', 'shenandoah', 'winston-park', 'brickell', 'south-beach', 'baptist-hospital-area', 'south-miami-hospital-area', 'river-bridge', 'sunset-ridge'].includes(area.slug)
      ? 'lockout-what-to-do'
      : ['jacaranda', 'north-beach', 'silver-shores', 'williams-island', 'kings-point'].includes(area.slug)
        ? 'rental-lock-changes'
        : area.service === 'automotive-locksmith' ? 'vehicle-key-compatibility'
          : area.service === 'commercial-locksmith' ? 'business-key-handover'
            : 'locksmith-pricing-factors', 'en');

  return (
    <article className="mx-auto max-w-4xl space-y-7 px-5 py-10 sm:py-14">
      <SEOHead
        title={`Mobile Locksmith in ${area.name} | ${city.name}`}
        description={`Mobile locksmith in ${area.name}, ${city.name}, FL. ${area.topic}${area.topic.endsWith("?") ? "" : "."} Call to check availability.`}
        canonicalPath={path}
      />
      <Breadcrumbs trail={[['Service areas', '/service-areas'], [county.name, `/service-areas/${county.slug}`], [city.name, `/service-areas/${city.slug}`], [area.name, path]]} />
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
        <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">Mobile locksmith service in {area.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">{area.situation}</p>
        <p className="mt-3 text-sm text-slate-300">Call to confirm availability in {area.name}.</p>
        <LocalizedA href="tel:+17542616528" onClick={() => trackPhoneClick({ ctaLocation: 'neighborhood_call', pagePath: path })}
          className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300">
          <PhoneText>Call (754) 261-6528</PhoneText>
        </LocalizedA>
      </div>
      <section className="plt-paper space-y-3 rounded-xl border p-5 sm:p-6">
        <h2 className="font-heading text-2xl font-bold text-white">{area.topic}</h2>
        <p className="leading-7 text-slate-300">{area.serviceDetail}</p>
        <p className="leading-7 text-slate-300"><LocalizedA href={`/services/${area.service}`} className="text-amber-300 underline">{serviceLabels[area.service]}</LocalizedA></p>
      </section>
      {guide && <p><LocalizedA href={guide[1]} className="text-amber-300 underline">{guide[0]}</LocalizedA></p>}
      <p className="text-sm leading-6 text-slate-300">{area.localContext}</p>
      <p><LocalizedA href={`/service-areas/${city.slug}`} className="text-amber-300 underline">See all {city.name} service information</LocalizedA></p>
    </article>
  );
}
