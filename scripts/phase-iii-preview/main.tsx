import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { VehicleFinder } from '../../src/components/VehicleFinder';
import './preview.css';

function Preview() {
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  const es = language === 'es';

  function changeLanguage(value: 'en' | 'es') {
    document.documentElement.lang = value;
    setLanguage(value);
  }

  return (
    <div className="min-h-screen bg-stone-100 text-slate-950">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <a href="../" className="inline-flex min-h-11 items-center text-sm font-bold underline-offset-4 hover:underline">Pro Locksmith Tech</a>
          <div role="group" aria-label={es ? 'Idioma' : 'Language'} className="flex flex-wrap gap-1">
            <button type="button" lang="en" aria-pressed={!es} onClick={() => changeLanguage('en')}
              className="min-h-11 rounded px-3 text-sm font-bold aria-pressed:bg-amber-400 aria-pressed:text-slate-950">English</button>
            <button type="button" lang="es" aria-pressed={es} onClick={() => changeLanguage('es')}
              className="min-h-11 rounded px-3 text-sm font-bold aria-pressed:bg-amber-400 aria-pressed:text-slate-950">Español</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-7 sm:py-12">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{es ? 'Servicio de llaves de auto' : 'Find car key service'}</h1>
        <p className="mb-6 text-base text-slate-700">{es ? 'Vista previa interactiva. Las selecciones no se guardan.' : 'Interactive preview. Selections are never saved.'}</p>
        <VehicleFinder language={language} />
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Preview />);
