import { LocalizedA } from './LocalizedA';
import { useLanguage } from '../context/LanguageContext';

const labels: Record<string, [string, string]> = {
  home: ['Mobile locksmith in Coral Springs', 'Cerrajero móvil en Coral Springs'],
  'automotive-locksmith': ['Auto locksmith service in Coral Springs', 'Cerrajería de autos en Coral Springs'],
  'key-replacement': ['Car key replacement in Coral Springs', 'Reemplazo de llaves de auto en Coral Springs'],
  'emergency-lockout-service': ['Lockout service in Coral Springs', 'Aperturas de emergencia en Coral Springs'],
  'residential-locksmith': ['Home locksmith service in Coral Springs', 'Cerrajería residencial en Coral Springs'],
  'lock-repair': ['Lock repair in Coral Springs', 'Reparación de cerraduras en Coral Springs'],
};

export function CoralSpringsLink({ topic }: { topic: string }) {
  const { language } = useLanguage();
  const label = labels[topic];
  if (!label) return null;

  return (
    <LocalizedA
      href="/service-areas/coral-springs/"
      className="inline-flex min-h-11 items-center font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {label[language === 'es' ? 1 : 0]}
    </LocalizedA>
  );
}
