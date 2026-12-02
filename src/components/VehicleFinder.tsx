import React, { useId, useMemo, useState } from 'react';
import { ALL_MAKES, OTHER, UNCERTAIN, YEAR_OPTIONS, evaluateVehicle, modelsFor } from '../data/vehicleLookup';
import type { LookupResult } from '../data/vehicleLookup';

type VehicleFinderProps = {
  language?: 'en' | 'es';
  onLookupComplete?: (selection: {year:string;make:string;model:string}, result:LookupResult) => void;
};
/**
 * Reusable Phase III vehicle lookup. Data is loaded with this component only.
 * The parent can lazy-import it after a disclosure is opened.
 * No network calls, cookies, persistent state, analytics or submissions are implemented here.
 */
export function VehicleFinder({language='en',onLookupComplete}:VehicleFinderProps) {
  const isEs=language==='es';
  const uid=useId().replace(/:/g,'');
  const [year,setYear]=useState('');
  const [makeChoice,setMakeChoice]=useState('');
  const [makeOther,setMakeOther]=useState('');
  const [modelChoice,setModelChoice]=useState('');
  const [modelOther,setModelOther]=useState('');
  const [result,setResult]=useState<LookupResult|null>(null);
  const make=makeChoice===OTHER?makeOther:makeChoice;
  const model=modelChoice===OTHER?modelOther:modelChoice;
  const models=useMemo(()=>[...modelsFor(makeChoice),OTHER,UNCERTAIN],[makeChoice]);
  const ready=!!year.trim()&&!!make.trim()&&!!model.trim();
  const reset=()=>setResult(null);
  const updateMake=(value:string)=>{
    setMakeChoice(value);setModelChoice('');setModelOther('');reset();
  };
  const choices=(name:string,values:readonly string[])=>(
    <datalist id={uid+'-'+name}>{values.map(v=><option key={v} value={v}/>)}</datalist>
  );
  const selected={year,make,model};
  const check=()=>{
    if(!ready)return;
    const answer=evaluateVehicle(selected);
    setResult(answer);
    onLookupComplete?.(selected,answer);
  };
  return (
    <div className="rounded-xl border border-slate-300 bg-white p-4 text-slate-950 sm:p-6">
      <h3 className="text-xl font-extrabold">{isEs?'¿Hacemos una llave para su vehículo?':'Can we make a key for your vehicle?'}</h3>
      <p className="mt-2 text-sm text-slate-700">{isEs?'Atendemos llaves para la mayoría de los años, marcas y modelos.':'We make keys for most vehicle years, makes and models.'}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="block text-sm font-bold" htmlFor={uid+'-year'}>{isEs?'Año':'Year'}
          <input id={uid+'-year'} type="search" list={uid+'-years'} value={year}
            onChange={e=>{setYear(e.target.value);reset();}} placeholder={isEs?'Busque el año':'Search year'} autoComplete="off"
            className="mt-1 block min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-950" />
          {choices('years',YEAR_OPTIONS)}
        </label>
        <label className="block text-sm font-bold" htmlFor={uid+'-make'}>{isEs?'Marca':'Make'}
          <input id={uid+'-make'} type="search" list={uid+'-makes'} value={makeChoice}
            onChange={e=>updateMake(e.target.value)} placeholder={isEs?'Busque la marca':'Search make'} autoComplete="off"
            className="mt-1 block min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-950" />
          {choices('makes',ALL_MAKES)}
        </label>
        <label className="block text-sm font-bold" htmlFor={uid+'-model'}>{isEs?'Modelo':'Model'}
          <input id={uid+'-model'} type="search" list={uid+'-models'} value={modelChoice} onChange={e=>{setModelChoice(e.target.value);reset();}}
            placeholder={isEs?'Busque el modelo':'Search model'} autoComplete="off"
            className="mt-1 block min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-950" />
          {choices('models',models)}
        </label>
      </div>
      {(makeChoice===OTHER||modelChoice===OTHER)&&<div className="mt-3 grid gap-3 sm:grid-cols-2">
        {makeChoice===OTHER&&<label className="block text-sm font-bold">{isEs?'Escriba la marca':'Type make'}
          <input value={makeOther} onChange={e=>{setMakeOther(e.target.value);reset();}} maxLength={100}
            className="mt-1 block min-h-12 w-full rounded-lg border border-slate-400 px-3 text-base" />
        </label>}
        {modelChoice===OTHER&&<label className="block text-sm font-bold">{isEs?'Escriba el modelo':'Type model'}
          <input value={modelOther} onChange={e=>{setModelOther(e.target.value);reset();}} maxLength={100}
            className="mt-1 block min-h-12 w-full rounded-lg border border-slate-400 px-3 text-base" />
        </label>}
      </div>}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" disabled={!ready} onClick={check} className="min-h-12 rounded-lg bg-amber-400 px-5 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50">
          {isEs?'Consultar servicio':'Check my vehicle'}
        </button>
        <span className="text-sm text-slate-600">{isEs?'No se requiere cita ni información de contacto.':'No appointment or contact form required.'}</span>
      </div>
      {result&&<div role="status" aria-live="polite" className="mt-4 rounded-lg border border-slate-300 bg-slate-50 p-4">
        <p className="font-bold">{isEs ? (result.status==='supported' ? 'Sí, podemos ayudarle con la llave de su vehículo.' : 'Llámenos para confirmar el servicio de llaves para su vehículo.') : result.headline}</p>
        <p className="mt-2 text-sm">{isEs ? 'Atendemos la mayoría de los vehículos con corte y programación de llaves. Llámenos para confirmar las opciones para su vehículo.' : result.detail}</p>
        <a href="tel:+17542616528" className="mt-3 inline-flex min-h-12 items-center rounded-lg bg-amber-400 px-5 font-bold text-slate-950">{isEs?'Llamar ahora:':'Call now:'} (754) 261-6528</a>
      </div>}
    </div>
  );
}
