import { useLanguage } from '../context/LanguageContext';
import { localReading } from '../data/localReading';
import { LocalizedA } from './LocalizedA';

export function LocalGuides({service}: {service:string}) {
  const {isSpanish: es} = useLanguage();
  const intros: Record<string, [string,string]> = {
    'emergency-lockout-service': ['A key on the seat and one in a locked trunk can require different approaches. Find your city or read about the situation you’re in.', 'No es lo mismo dejar la llave en el asiento que en el maletero. Elija su ciudad o vea qué hacer en su caso.'],
    'key-replacement': ['A spare that won’t start the engine and a lost remote need different solutions. Here’s what we look for at the car.', 'Una copia que no arranca el auto y un control perdido se resuelven de forma distinta. Vea qué revisamos en el vehículo.'],
    'residential-locksmith': ['What happened just before the door closed? A loose handle or a slow keypad can point to the cause.', '¿Qué pasó justo antes de cerrarse la puerta? Una manija floja o un teclado lento pueden dar la primera pista.'],
    'commercial-locksmith': ['Find help for the door that’s holding up your day, from a glass storefront to a locked stockroom.', 'Encuentre ayuda para la puerta que le impide trabajar, desde la entrada de vidrio del local hasta el almacén.'],
    'lock-rekeying': ['Decide which keys should still work after a move, a renovation or a change of staff.', 'Decida qué llaves deben seguir funcionando después de una mudanza, una obra o un cambio de personal.'],
    'lock-replacement': ['The replacement has to fit the door, the frame and the way you use the entrance every day.', 'La cerradura nueva debe ajustarse a la puerta, al marco y a la forma en que usa la entrada a diario.'],
    'automotive-locksmith': ['These checks can help narrow down a problem with a remote or a spare key.', 'Estas pruebas ayudan a identificar una falla en el control o en la llave de repuesto.'],
  };
  const guides = localReading.filter(item => item.service === service ||
    (service === 'automotive-locksmith' && item.auto && /wet-key|spare-key|remote-dead/.test(item.slug)));
  if (!guides.length) return null;
  return <section className="my-6 space-y-4 border-t border-slate-700 pt-5">
    <h2 className="text-xl font-bold">{es ? 'Servicio móvil en Broward' : 'Mobile service in Broward'}</h2>
    <p>{intros[service]?.[es ? 1 : 0]}</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {guides.map(item => <div key={item.slug} className="space-y-1">
        <LocalizedA className="font-bold underline text-amber-300" href={'/service-areas/'+item.city+'/'}>{item.name}</LocalizedA>
        <LocalizedA className="block underline text-slate-100" href={'/blog/'+item.slug+'/'}>{es ? item.es : item.en}</LocalizedA>
      </div>)}
    </div>
  </section>;
}
