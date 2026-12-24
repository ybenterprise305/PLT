import { cityDecisions } from '../data/cityDecisions';
import { getServiceImage } from '../assets/images/serviceImages';
import { PhoneText } from '../components/WebsitePhone';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CityLocalInformation } from '../components/CityLocalInformation';
import { LocalizedA } from '../components/LocalizedA';
import { SEOHead } from '../components/SEOHead';
import { TEL } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { countyServiceContent, getLocalGuide, getLocalHelp, localServiceLabels, nearbyServiceAreas } from '../data/localServiceContent';
import { availabilityLocalities } from '../data/coverageLookup';
import { getCityBySlug, getCountyBySlug } from '../data/locationsData';
import type { RouteProps } from '../routes';
import { trackPhoneClick } from '../utils/analytics';
import { NotFoundPage } from './NotFoundPage';

const cityServices = ['automotive-locksmith', 'residential-locksmith', 'commercial-locksmith', 'emergency-lockout-service'] as const;
const linkStyle = 'inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-4 py-2 text-amber-300 hover:border-amber-400';
const panel = 'rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8';

export function LocationDetailPage({ slug, onNavigate }: RouteProps) {
  const { language } = useLanguage();
  const es = language === 'es';
  const cityMatch = getCityBySlug(slug);
  const county = cityMatch?.county ?? getCountyBySlug(slug);
  if (!county) return <NotFoundPage onNavigate={onNavigate} />;

  const city = cityMatch?.city;
  const place = city?.name ?? county.name;
  const coralSprings = city?.slug === 'coral-springs';
  const keyPhoto = coralSprings ? getServiceImage('key-replacement') : undefined;
  const path = '/service-areas/' + slug;
  const title = es ? 'Cerrajero móvil en ' + place : 'Mobile locksmith in ' + place;
  const decision = city ? cityDecisions[city.slug][language] : undefined;
  const intro = decision?.intro ?? countyServiceContent[slug]?.[language];
  const description = decision ? (es
    ? `Cerrajero móvil en ${place}. Consulte sobre ${decision.topic}. Confirme disponibilidad por teléfono.`
    : `Mobile locksmith in ${place}, FL. Get help with ${decision.topic}. Call to check availability.`)
    : (es
      ? `Encuentre localidades de ${place} con cerrajería móvil para autos, viviendas y negocios. Conozca los servicios móviles de Pro Locksmith Tech.`
      : `Browse the communities served in ${place} and find mobile locksmith help for cars, homes and businesses from Pro Locksmith Tech.`);
  const trail: [string, string][] = [
    [es ? 'Áreas de servicio' : 'Service areas', '/service-areas'],
    [county.name, '/service-areas/' + county.slug],
  ];
  if (city) trail.push([city.name, path]);
  const help = city && getLocalHelp(city.slug);
  const guide = getLocalGuide(help ? help.guide : 'locksmith-pricing-factors', language);
  const lead = es ? 'spanish_city_call' : city ? 'city_hero_call' : 'county_hero_call';
  const nearby = (nearbyServiceAreas[slug] || []).flatMap(areaSlug => {
    const area = getCityBySlug(areaSlug)?.city;
    return area ? [area] : [];
  });

  const helpContent = help && (<>
      <h2 className="font-heading text-2xl font-bold text-white">{help.title[language]}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-300">{help.detail[language]}</p>
      {coralSprings && <p className="mt-3 max-w-3xl leading-7 text-slate-300">{es
        ? 'Si perdió la única llave, llame para consultar si podemos hacer otra en el lugar. La compatibilidad depende de la marca, el modelo y el año del vehículo.'
        : 'If your only key is missing, call to find out if we can make a new one where the car is parked. Compatibility depends on the vehicle’s make, model and year.'}</p>}
      <ul className="mt-4 flex flex-wrap gap-3">
        <li><LocalizedA className={linkStyle} href={'/services/' + help.service}>{localServiceLabels[help.service][language]}</LocalizedA></li>
        <li><LocalizedA className={linkStyle} href={guide[1]}>{guide[0]}</LocalizedA></li>
      </ul>
  </>);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10 sm:py-14">
      <SEOHead title={title + ' | Pro Locksmith Tech'} description={description} canonicalPath={path} />
      <Breadcrumbs trail={trail} />
      <section className={panel} aria-labelledby="local-coverage-heading">
        <h1 id="local-coverage-heading" className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{intro}</p>
        {decision ? (
          <div className="mt-3 text-sm leading-6 text-slate-300">
            <p>{es ? 'Domingo a jueves' : 'Sun–Thu'} <span className="whitespace-nowrap">6:45 AM–11:30 PM</span></p>
            <p>{es ? 'Viernes' : 'Fri'} <span className="whitespace-nowrap">6:45 AM–4 PM</span> · <span className="whitespace-nowrap">{es ? 'Sábado cerrado' : 'Sat closed'}</span></p>
            <p>{es ? 'Mismo horario en días festivos.' : 'Regular hours apply on holidays.'}</p>
          </div>
        ) : (
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
            {es ? 'Llámenos y nuestro equipo le ayudará a coordinar el servicio en su ubicación.' : 'Call and our team will help you schedule mobile service at your location.'}
          </p>
        )}
        <LocalizedA href={TEL} onClick={() => trackPhoneClick({ ctaLocation: lead, pagePath: es ? '/es' + path : path })}
          className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300">
          {es ? 'Llame al ' : 'Call '}<PhoneText />
        </LocalizedA>
      </section>

      {city?.placeType === 'census-designated place' && (
        <p className="max-w-3xl text-base leading-7 text-slate-300">
          {es ? 'Kendall es una comunidad no incorporada del condado de Miami-Dade.' : 'Kendall is an unincorporated community in Miami-Dade County.'}
        </p>
      )}

      {decision?.question && <section className={panel + ' plt-paper'}>
        <h2 className="font-heading text-2xl font-bold text-white">{decision.question}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">{decision.answer}</p>
      </section>}

      {help && <section className={panel + ' plt-paper' + (keyPhoto ? ' grid items-start gap-5 lg:grid-cols-[2fr_1fr]' : '')}>
        {keyPhoto ? <div>{helpContent}</div> : helpContent}
        {keyPhoto && <figure className="max-w-sm">
          <img src={keyPhoto.src} srcSet={keyPhoto.srcSet}
            sizes="(min-width: 1024px) 325px, (min-width: 460px) 384px, calc(100vw - 5.5rem)"
            width={960} height={640} loading="lazy" decoding="async"
            alt={es ? keyPhoto.esAlt : keyPhoto.enAlt}
            className="aspect-[3/2] w-full rounded-xl object-cover" />
          <figcaption className="mt-1 text-xs text-slate-300">{es ? 'Ejemplo de controles para llaves de autos' : 'Example of automotive key fobs'}</figcaption>
        </figure>}
      </section>}

      {coralSprings && <section className={panel} aria-labelledby="coral-springs-lock-help">
        <h2 id="coral-springs-lock-help" className="font-heading text-2xl font-bold text-white">
          {es ? 'Aperturas y reparación de cerraduras en Coral Springs' : 'Lockouts and lock repair in Coral Springs'}
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-white">{es ? '¿Quedó fuera de su auto o vivienda?' : 'Locked out of your car or home?'}</h3>
            <p className="mt-2 leading-7 text-slate-300">{es
              ? 'Ya sea en un estacionamiento o en la puerta de su casa, podemos ir a su ubicación. Llame para consultar la disponibilidad y el tiempo estimado de llegada.'
              : 'Whether you’re in a parking lot or at your front door, we can come to you. Call to check availability and get an estimated arrival time.'}</p>
            <LocalizedA className={linkStyle + ' mt-3'} href="/services/emergency-lockout-service">
              {es ? 'Servicio de apertura' : 'Car and home lockouts'}
            </LocalizedA>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{es ? '¿El cerrojo se atasca o no cierra?' : 'Deadbolt sticking or not latching?'}</h3>
            <p className="mt-2 leading-7 text-slate-300">{es
              ? 'Revisamos la cerradura y la alineación de la puerta. Si es posible repararla en vez de cambiarla, le explicamos la opción antes de empezar.'
              : 'We check the lock and door alignment. If repair is an option instead of replacement, we can explain what would be involved before starting.'}</p>
            <LocalizedA className={linkStyle + ' mt-3'} href="/services/lock-repair">
              {es ? 'Reparación de cerraduras' : 'Door lock repair'}
            </LocalizedA>
          </div>
        </div>
      </section>}

      <section className={panel}>
        <h2 className="font-heading text-2xl font-bold text-white">{es ? 'Encuentre el servicio que necesita' : 'Find the locksmith service you need'}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {cityServices.filter(service => service !== (help && help.service)).map(service => (
            <li key={service}><LocalizedA className={linkStyle} href={'/services/' + service}>{localServiceLabels[service][language]}</LocalizedA></li>
          ))}
          {!help && <li><LocalizedA className={linkStyle} href={guide[1]}>{guide[0]}</LocalizedA></li>}
        </ul>
      </section>

      {city && <CityLocalInformation city={city.name} slug={city.slug} spanish={es} />}

      {nearby.length > 0 && <section className={panel}>
        <h2 className="font-heading text-2xl font-bold text-white">{es ? 'Otras localidades cercanas' : 'Other nearby communities we serve'}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {nearby.map(area => <li key={area.slug}><LocalizedA className={linkStyle} href={'/service-areas/' + area.slug}>{area.name}</LocalizedA></li>)}
        </ul>
      </section>}

      {city ? (
        <p className="text-slate-300">
          <LocalizedA className="font-semibold text-amber-300 underline" href={'/service-areas/' + county.slug}>
            {es ? 'Ver otras localidades de ' : 'See more served communities in '}{county.name}
          </LocalizedA>
        </p>
      ) : (
        <section className={panel}>
          <h2 className="font-heading text-2xl font-bold text-white">{es ? 'Localidades con servicio móvil' : 'Communities with mobile service'}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...county.majorCities].sort((a, b) => a.priorityTier - b.priorityTier).map(area => (
              <li key={area.slug}><LocalizedA className={linkStyle + ' w-full'} href={'/service-areas/' + area.slug}>{area.name}</LocalizedA></li>
            ))}
          </ul>
          <p className="mt-5 text-slate-200">{es
            ? 'También atendemos estas comunidades del condado con cerrajería móvil para autos, hogares y negocios. Llámenos para solicitar servicio.'
            : 'We also serve these communities across the county with mobile locksmith service for vehicles, homes and businesses. Call us for service.'}</p>
          <details className="mt-4">
            <summary className="cursor-pointer py-2 font-semibold text-amber-300">{es ? 'Más comunidades que atendemos' : 'More communities we serve'}</summary>
            <ul className="mt-2 columns-2 gap-5 text-slate-200 sm:columns-3">
              {availabilityLocalities(county.slug).map(name => <li key={name} className="mb-2 break-inside-avoid">{name}</li>)}
            </ul>
            <LocalizedA href={TEL} className={linkStyle}>{es ? 'Solicitar servicio · ' : 'Call for locksmith service · '}<PhoneText /></LocalizedA>
          </details>
        </section>
      )}
    </div>
  );
}
