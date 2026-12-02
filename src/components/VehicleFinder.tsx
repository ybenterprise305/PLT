import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ALL_MAKES, LEGACY_YEAR, OTHER, UNCERTAIN, YEAR_OPTIONS, evaluateVehicle, modelsFor } from '../data/vehicleLookup';
import type { LookupResult, VehicleSelection } from '../data/vehicleLookup';

type Language = 'en' | 'es';
type VehicleFinderProps = {
  language?: Language;
  onLookupComplete?: (selection: VehicleSelection, result: LookupResult) => void;
};

const labels = {
  en: {
    year: 'Year', make: 'Make', model: 'Model', yearSearch: 'Search year',
    makeSearch: 'Search make', modelSearch: 'Search model', other: 'Other (type)',
    uncertain: 'I’m not sure', older: '1999 or older', noMatches: 'No matching options',
    typeMake: 'Type make', typeModel: 'Type model', chooseMake: 'Choose a make first',
    title: 'Can we make a key for your vehicle?',
    intro: 'We make keys for most vehicle years, makes and models.',
    check: 'Check my vehicle', call: 'Call now', privacy: 'No contact information needed.',
    supported: 'Yes — we can help make a key for your ',
    confirm: 'Call now for more information about key service for your vehicle.',
    supportedDetail: 'We cut and program compatible keys at your location. Call now for more information and to get a technician on the way.',
    confirmDetail: 'Our team can confirm the best key solution for your vehicle.',
  },
  es: {
    year: 'Año', make: 'Marca', model: 'Modelo', yearSearch: 'Busque el año',
    makeSearch: 'Busque la marca', modelSearch: 'Busque el modelo', other: 'Otra opción (escribir)',
    uncertain: 'No estoy seguro', older: '1999 o anterior', noMatches: 'No hay resultados',
    typeMake: 'Escriba la marca', typeModel: 'Escriba el modelo', chooseMake: 'Elija primero una marca',
    title: '¿Hacemos una llave para su vehículo?',
    intro: 'Hacemos llaves para la mayoría de los años, marcas y modelos.',
    check: 'Consultar servicio', call: 'Llamar ahora', privacy: 'No se requieren datos de contacto.',
    supported: 'Sí. Podemos hacer una llave para su ',
    confirm: 'Llame ahora para obtener más información sobre el servicio de llaves para su vehículo.',
    supportedDetail: 'Cortamos y programamos llaves compatibles en su ubicación. Llame ahora para obtener más información y enviar a un técnico.',
    confirmDetail: 'Nuestro equipo puede confirmar la mejor solución para la llave de su vehículo.',
  },
};

const fieldClass = 'mt-1 block min-h-12 w-full min-w-0 rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-700';
const optionSearch = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

function SearchChoice({ label, placeholder, options, value, onChange, display, noMatches, disabled = false }: {
  label: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  display: (value: string) => string;
  noMatches: string;
  disabled?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const searched = optionSearch(query ?? '');
  const matches = options.filter(option =>
    optionSearch(display(option)).includes(searched) || optionSearch(option).includes(searched),
  );
  const hasActive = open && active >= 0 && active < matches.length;

  function close() {
    setOpen(false);
    setQuery(null);
    setActive(-1);
  }

  function select(option: string) {
    onChange(option);
    close();
  }

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      if (!matches.length) return;
      const next = event.key === 'ArrowDown'
        ? Math.min(active + 1, matches.length - 1)
        : active < 0 ? matches.length - 1 : Math.max(active - 1, 0);
      setActive(next);
      requestAnimationFrame(() => optionRefs.current[next]?.scrollIntoView({ block: 'nearest' }));
    } else if (event.key === 'Enter' && open && matches.length) {
      event.preventDefault();
      if (hasActive || matches.length === 1) select(matches[hasActive ? active : 0]);
    }
  }

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-bold">{label}</label>
      <input id={id} type="text" role="combobox" aria-autocomplete="list" aria-expanded={open}
        aria-controls={id + '-list'} aria-activedescendant={hasActive ? id + '-option-' + active : undefined}
        autoComplete="off" disabled={disabled} className={fieldClass}
        value={query ?? display(value)} placeholder={placeholder}
        onFocus={event => { setOpen(true); event.currentTarget.select(); }}
        onClick={() => setOpen(true)}
        onBlur={close} onKeyDown={keyDown}
        onChange={event => { setQuery(event.target.value); setOpen(true); setActive(-1); if (value) onChange(''); }} />
      <ul id={id + '-list'} role="listbox" aria-label={label} hidden={!open}
        className="mt-1 max-h-56 overflow-y-auto rounded-lg border border-slate-500 bg-white p-1">
        {matches.length === 0 && <li role="option" aria-disabled="true" className="px-3 py-2 text-slate-700">{noMatches}</li>}
        {matches.map((option, index) => (
          <li key={option} id={id + '-option-' + index} role="option" aria-selected={option === value}
            ref={node => { optionRefs.current[index] = node; }}
            className={'flex min-h-11 cursor-pointer items-center rounded px-3 py-2 wrap-anywhere ' + (index === active || option === value ? 'bg-blue-100 text-slate-950' : 'hover:bg-slate-100')}
            onMouseDown={event => event.preventDefault()} onClick={() => select(option)}>
            {display(option)}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Lookup state stays in memory. The optional callback stays disconnected in the Phase III preview. */
export function VehicleFinder({ language = 'en', onLookupComplete }: VehicleFinderProps) {
  const text = labels[language];
  const [year, setYear] = useState('');
  const [makeChoice, setMakeChoice] = useState('');
  const [makeOther, setMakeOther] = useState('');
  const [modelChoice, setModelChoice] = useState('');
  const [modelOther, setModelOther] = useState('');
  const [result, setResult] = useState<LookupResult | null>(null);
  const make = makeChoice === OTHER ? makeOther : makeChoice;
  const model = modelChoice === OTHER ? modelOther : modelChoice;
  const models = [...modelsFor(makeChoice), OTHER, UNCERTAIN];
  const ready = Boolean(year && make.trim() && model.trim());
  const display = (value: string) => value === OTHER ? text.other
    : value === UNCERTAIN ? text.uncertain : value === LEGACY_YEAR ? text.older : value;
  const reset = () => setResult(null);

  function updateMake(value: string) {
    setMakeChoice(value);
    setMakeOther('');
    setModelChoice('');
    setModelOther('');
    reset();
  }

  function check() {
    if (!ready) return;
    const selection = { year, make, model };
    const answer = evaluateVehicle(selection, {
      manual: makeChoice === OTHER || modelChoice === OTHER,
    });
    setResult(answer);
    onLookupComplete?.(selection, answer);
  }

  return (
    <section aria-label={text.title} className="rounded-xl border border-slate-300 bg-white p-4 text-slate-950 sm:p-6">
      <h2 className="text-xl font-extrabold">{text.title}</h2>
      <p className="mt-2 text-base text-slate-700">{text.intro}</p>
      <div className="mt-4 grid items-start gap-3 sm:grid-cols-3">
        <SearchChoice label={text.year} placeholder={text.yearSearch} options={YEAR_OPTIONS}
          value={year} onChange={value => { setYear(value); reset(); }} display={display} noMatches={text.noMatches} />
        <SearchChoice label={text.make} placeholder={text.makeSearch} options={ALL_MAKES}
          value={makeChoice} onChange={updateMake} display={display} noMatches={text.noMatches} />
        <SearchChoice label={text.model} placeholder={makeChoice ? text.modelSearch : text.chooseMake} options={models}
          value={modelChoice} onChange={value => { setModelChoice(value); setModelOther(''); reset(); }}
          display={display} noMatches={text.noMatches} disabled={!makeChoice} />
      </div>
      {(makeChoice === OTHER || modelChoice === OTHER) && <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {makeChoice === OTHER && <label className="block min-w-0 text-sm font-bold">{text.typeMake}
          <input value={makeOther} onChange={event => { setMakeOther(event.target.value); reset(); }}
            autoComplete="off" maxLength={100} className={fieldClass} />
        </label>}
        {modelChoice === OTHER && <label className="block min-w-0 text-sm font-bold">{text.typeModel}
          <input value={modelOther} onChange={event => { setModelOther(event.target.value); reset(); }}
            autoComplete="off" maxLength={100} className={fieldClass} />
        </label>}
      </div>}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" disabled={!ready} onClick={check}
          className="min-h-12 rounded-lg bg-amber-400 px-4 font-bold text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-700">
          {text.check}
        </button>
        <span className="text-sm text-slate-700">{text.privacy}</span>
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        {result && <div className="mt-4 rounded-lg border border-slate-300 bg-slate-50 p-4 wrap-anywhere">
          {result.status === 'supported' ? (
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-green-100 text-3xl font-bold text-green-800">✓</span>
              <p className="text-lg font-bold">{text.supported}{result.vehicle}.</p>
            </div>
          ) : (
            <>
              <p className="font-bold">{text.confirm}</p>
              <p className="mt-1 text-sm">{result.parts.map(display).join(' · ')}</p>
            </>
          )}
          <p className="mt-2 text-base">{result.status === 'supported' ? text.supportedDetail : text.confirmDetail}</p>
          <a href="tel:+17542616528" className="mt-3 inline-flex min-h-12 flex-wrap items-center gap-2 rounded-lg bg-amber-400 px-4 font-bold text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-700">
            {text.call} <span>(754) 261-6528</span>
          </a>
        </div>}
      </div>
    </section>
  );
}
