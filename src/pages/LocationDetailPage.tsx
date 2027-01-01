import { localReading } from '../data/localReading';
import { jobPhotos, recentJobPath, photoSource, photoSources } from '../data/recentJobsMedia';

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

type CityCopy = {title:string; lead:string; question:string; answer:string; label:string};
const localPages: Record<string,{photo:string; article:string; en:CityCopy; es:CityCopy}> = {
  "coral-springs": {
    "photo": "automotive-locksmith",
    "article": "what-to-do-when-locked-out-of-car",
    "en": {
      "title": "Car lockouts and mobile key service in Coral Springs",
      "lead": "Keys on the seat at Coral Square? We can open the car. If the keys are gone, we can cut and program a replacement where you parked.",
      "question": "Can a car lock with the fob inside?",
      "answer": "Yes. A weak battery or interference can keep the car from detecting a remote inside a bag. A second driver can also lock the doors with another fob.",
      "label": "Locked out of your car"
    },
    "es": {
      "title": "Apertura de autos y llaves a domicilio en Coral Springs",
      "lead": "¿Ve las llaves en el asiento en Coral Square? Abrimos el auto. Si las perdió, podemos hacer y programar otra llave donde estacionó.",
      "question": "¿Se puede cerrar el auto con el control adentro?",
      "answer": "Sí. Una pila débil o una interferencia puede impedir que el auto detecte el control dentro de un bolso. Otra persona también puede cerrar con el segundo control.",
      "label": "Apertura de autos"
    }
  },
  "margate": {
    "photo": "key-duplication",
    "article": "how-much-does-car-key-programming-cost",
    "en": {
      "title": "Car keys and lockouts in Margate, FL",
      "lead": "Locked out along Atlantic Boulevard? We open cars and make replacement keys and spare fobs anywhere in Margate.",
      "question": "Why does my spare open the door but not start the engine?",
      "answer": "The blade fits the lock, but the car may not recognize the chip. We can test the key right at the car.",
      "label": "Car key programming costs"
    },
    "es": {
      "title": "Llaves y apertura de autos en Margate, FL",
      "lead": "¿Se quedó fuera del auto en Atlantic Boulevard? Abrimos autos y hacemos llaves y controles de repuesto en Margate.",
      "question": "¿Por qué la copia abre la puerta pero no arranca el auto?",
      "answer": "La llave encaja en la cerradura, pero el auto quizá no reconoce el chip. Podemos probarla allí mismo.",
      "label": "Costo de programación"
    }
  },
  "north-lauderdale": {
    "photo": "emergency-locksmith-service",
    "article": "can-locksmith-make-car-key-without-original",
    "en": {
      "title": "North Lauderdale car lockouts and lost keys",
      "lead": "Keys in the trunk on McNab Road? We come to your car in North Lauderdale to recover the keys or make a replacement if they’re lost.",
      "question": "Will opening the door release the trunk?",
      "answer": "Some cars disable the trunk button when locked. A folding back seat may also have its release inside the trunk.",
      "label": "Making a key without the original"
    },
    "es": {
      "title": "Apertura de autos y llaves perdidas en North Lauderdale",
      "lead": "¿Se quedaron las llaves en el maletero en McNab Road? Vamos hasta su auto en North Lauderdale para recuperarlas o hacer otra llave si se perdieron.",
      "question": "¿Se abre el maletero al quitar los seguros?",
      "answer": "Algunos autos desactivan el botón del maletero al cerrar. Incluso la palanca para bajar el asiento puede quedar dentro del maletero.",
      "label": "Llave sin la original"
    }
  },
  "coconut-creek": {
    "photo": "key-replacement",
    "article": "why-is-my-key-fob-not-working",
    "en": {
      "title": "Coconut Creek car lockouts and key fob help",
      "lead": "Back at the Promenade and the remote won’t open your car? We handle lockouts, check remotes and make replacement keys in Coconut Creek.",
      "question": "Does a silent remote need replacing?",
      "answer": "If your spare opens the car, the problem may be a weak battery or a worn button in the other remote. We check both before replacing it.",
      "label": "Why a fob stops working"
    },
    "es": {
      "title": "Apertura de autos y controles en Coconut Creek",
      "lead": "¿Volvió al Promenade y el control no abre el auto? En Coconut Creek abrimos autos, revisamos controles y hacemos llaves de repuesto.",
      "question": "¿Hay que cambiar el control si no responde?",
      "answer": "Si la copia abre el auto, puede que el otro control tenga la pila baja o un botón gastado. Revisamos ambos antes de cambiarlo.",
      "label": "Fallas del control"
    }
  },
  "tamarac": {
    "photo": "residential-locksmith",
    "article": "condo-lock-change-south-florida-checklist",
    "en": {
      "title": "Tamarac locksmith for car lockouts and keys",
      "lead": "Locked out at Kings Point? We open cars and condo doors in Tamarac and make replacement car keys on site.",
      "question": "My car is running. Why are the doors locked?",
      "answer": "Remote start can run the air conditioning while the doors stay locked. If the fob is on the seat, we can open the car so you can retrieve it.",
      "label": "Condo lock changes"
    },
    "es": {
      "title": "Cerrajero en Tamarac para aperturas y llaves de auto",
      "lead": "¿Se quedó fuera en Kings Point? Abrimos autos y apartamentos en Tamarac y hacemos llaves de auto donde esté estacionado.",
      "question": "¿Por qué sigue cerrado el auto si el motor está encendido?",
      "answer": "El arranque remoto puede encender el aire sin quitar los seguros. Si ve el control en el asiento, podemos abrir el auto para recuperarlo.",
      "label": "Cerraduras de condominios"
    }
  },
  "parkland": {
    "photo": "lock-rekeying",
    "article": "should-you-rekey-locks-after-moving",
    "en": {
      "title": "Parkland car lockouts, keys and home locks",
      "lead": "Lost a key at Pine Trails Park? We open locked cars, make replacement keys and program new fobs throughout Parkland.",
      "question": "Can someone still use a lost car key?",
      "answer": "We can disable the lost fob so it won’t start the car and rekey the door so the old key won’t open it.",
      "label": "Rekeying after a move"
    },
    "es": {
      "title": "Aperturas y llaves de auto en Parkland",
      "lead": "¿Perdió la llave en Pine Trails Park? Abrimos autos, hacemos llaves y programamos controles en todo Parkland.",
      "question": "¿Pueden usar la llave que perdí?",
      "answer": "Podemos borrar el control perdido para que no arranque el auto y cambiar la combinación de la puerta para que la llave anterior no la abra.",
      "label": "Cambio de combinación tras una mudanza"
    }
  }
};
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
  const local = localPages[slug];
  const copy = local?.[language];
  const gallery: Record<string, [string, string, string]> = {
    'coral-springs': ['mobile-locksmith-van-workbench', 'What we bring to a parking lot call', 'El taller que llevamos al estacionamiento'],
    margate: ['car-key-fob-closeup', 'A closer look at a replacement fob', 'Un control de reemplazo en detalle'],
    'coconut-creek': ['two-car-key-fobs', 'How a spare remote can help narrow down the problem', 'Cómo usar el segundo control para detectar la falla'],
    tamarac: ['keypad-deadbolt-on-door', 'A keypad for the front door beyond the community gate', 'Acceso con código a la casa después de pasar la garita'],
    parkland: ['lock-rekeying-pin-kit', 'What changes inside the lock when you move in', 'Qué cambia dentro de la cerradura al mudarse'],
    'north-lauderdale': ['mobile-locksmith-at-vehicle', 'What happens at the car when the keys are missing', 'Qué se revisa en el auto cuando se pierden las llaves'],
  };
  const example = gallery[slug];
  const job = example && jobPhotos.find(item => item.stem === example[0]);
  const image = local && getServiceImage(local.photo);
  const leadText = copy?.lead;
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
      <ul className="mt-4 flex flex-wrap gap-3">
        <li><LocalizedA className={linkStyle} href={'/services/' + help.service}>{localServiceLabels[help.service][language]}</LocalizedA></li>
        <li><LocalizedA className={linkStyle} href={guide[1]}>{guide[0]}</LocalizedA></li>
      </ul>
  </>);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10 sm:py-14">
      <SEOHead title={(copy?.title ?? title) + ' | Pro Locksmith Tech'} description={leadText ?? description} canonicalPath={path} />
      <Breadcrumbs trail={trail} />
      <section className={panel} aria-labelledby="local-coverage-heading">
        <h1 id="local-coverage-heading" className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{leadText ?? intro}</p>
        {copy && <p className="mt-3 font-semibold text-amber-300">{es
          ? 'Llegada estimada en unos 15 minutos si hay un técnico cerca. El tráfico y la disponibilidad pueden alargar el tiempo.'
          : 'Estimated arrival is about 15 minutes with a nearby technician. Traffic and availability may mean a longer wait.'}</p>}
        {decision ? (
          <div className="mt-3 text-sm leading-6 text-slate-300">
            <p>{es ? 'Domingo a jueves' : 'Sun–Thu'} <span className="whitespace-nowrap">6:45 AM–11:30 PM</span></p>
            <p>{es ? 'Viernes' : 'Fri'} <span className="whitespace-nowrap">6:45 AM–4 PM</span> · <span className="whitespace-nowrap">{es ? 'Sábado cerrado' : 'Sat closed'}</span></p>
            <p>{es ? 'Mismo horario en días festivos.' : 'Regular hours apply on holidays.'}</p>
          </div>
        ) : null}
        <LocalizedA href={TEL} onClick={() => trackPhoneClick({ ctaLocation: lead, pagePath: es ? '/es' + path : path })}
          className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300">
          {es ? 'Llame al ' : 'Call '}<PhoneText />
        </LocalizedA>
      </section>
      {copy && <section className={panel}>
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div>
            <h2 className="text-xl font-bold">{es ? 'Apertura de autos, llaves y controles' : 'Car lockouts, replacement keys and fobs'}</h2>
            <div className="my-4 flex flex-wrap gap-2">
              <LocalizedA className={linkStyle} href="/services/emergency-lockout-service/">{es ? 'Abrir mi auto' : 'Unlock my car'}</LocalizedA>
              <LocalizedA className={linkStyle} href="/services/key-replacement/">{es ? 'Reemplazar mi llave' : 'Replace my key'}</LocalizedA>
              <LocalizedA className={linkStyle} href="/services/automotive-locksmith/">{es ? 'Programar un control' : 'Program a fob'}</LocalizedA>
              <LocalizedA className={linkStyle} href="/services/key-duplication/">{es ? 'Pedir una copia' : 'Get a spare'}</LocalizedA>
            </div>
            <h3 className="text-lg font-bold">{copy.question}</h3>
            <p className="my-3 leading-7">{copy.answer}</p>
            <nav id="car-reading" aria-label={es ? 'Guías para conductores' : 'Driver guides'} className="mt-4 grid gap-3">
              {localReading.filter(entry => entry.city === slug && entry.auto).map(entry =>
                <LocalizedA key={entry.slug} className="text-amber-300 underline" href={'/blog/' + entry.slug + '/'}>{es ? entry.es : entry.en}</LocalizedA>)}
            </nav>
          </div>
          <figure>
            <img src={image.src} srcSet={image.srcSet} sizes="(min-width:1024px) 340px, 85vw" width={960} height={640}
              alt={es ? image.esAlt : image.enAlt} loading="lazy" decoding="async" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-sm text-slate-300">{es ? image.esAlt : image.enAlt}</figcaption>
          </figure>
        </div>
        <h2 className="mt-6 text-xl font-bold">{es ? 'Casas y negocios' : 'Homes and businesses'}</h2>
        <p className="my-3">{coralSprings ? (es ? 'Si perdió la llave de su casa o de su oficina, podemos abrir la puerta y revisar si conviene cambiar la combinación.' : 'Lost a house or office key? We can help you get in and check whether rekeying will keep the missing key from working.') : intro}</p>
        <div className="flex flex-wrap gap-2">
          <LocalizedA className={linkStyle} href="/services/emergency-lockout-service/">{es ? 'Abrir una casa o un local' : 'Home and business lockouts'}</LocalizedA>
          <LocalizedA className={linkStyle} href="/services/lock-rekeying/">{es ? 'Cambio de combinación' : 'Rekeying'}</LocalizedA>
          <LocalizedA className={linkStyle} href="/services/lock-replacement/">{es ? 'Cambio de cerraduras' : 'Lock changes'}</LocalizedA>
          <LocalizedA className={linkStyle} href="/services/lock-repair/">{es ? 'Reparaciones' : 'Lock repairs'}</LocalizedA>
          <LocalizedA className={linkStyle} href="/services/">{es ? 'Todos los servicios' : 'All services'}</LocalizedA>
        </div>
        <nav className="mt-5 grid gap-3" aria-label={es ? 'Guías para casas y negocios' : 'Home and business guides'}>
          {localReading.filter(entry => entry.city === slug && !entry.auto).map(entry =>
            <LocalizedA key={entry.slug} className="text-amber-300 underline" href={'/blog/' + entry.slug + '/'}>{es ? entry.es : entry.en}</LocalizedA>)}
        </nav>
      </section>}

      {job && <section id="job-example" className={panel}>
        <h2 className="mb-3 text-xl font-bold">{es ? 'Fotos de nuestro trabajo' : 'From our job photos'}</h2>
        <LocalizedA href={recentJobPath(job.stem)} className="block max-w-lg text-amber-300 underline">
          <img src={photoSource(job.stem)} srcSet={photoSources(job.stem)} sizes="(min-width:600px) 512px, 90vw"
            alt={job.alt[es ? 1 : 0]} width={720} height={480} loading="lazy" decoding="async" className="mb-3 w-full rounded-xl" />
          {example[es ? 2 : 1]}
        </LocalizedA>
      </section>}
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
