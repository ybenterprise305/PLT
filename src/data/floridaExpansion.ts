import { SITE } from '../config/business';
import { canonicalSitePath } from '../utils/paths';

export const expansionCities = [
  ['naples', 'Naples', 'southwest', 'Changing keys after a closing', 'Cambio de llaves después de una compraventa',
    'Ask whether the existing locks can be rekeyed. If exterior doors use different keys, tell the technician which doors you want on one key.',
    'Consulta si se pueden ajustar las cerraduras existentes para usar llaves nuevas. Si cada puerta exterior usa una llave distinta, indica cuáles quieres abrir con la misma llave.', 'lock-rekeying'],
  ['fort-myers', 'Fort Myers', 'southwest', 'Keys locked in the car or missing?', '¿Las llaves están dentro del auto o se perdieron?',
    'Tell us if the keys are inside the vehicle or if you need a replacement. Opening a car and making a new key are different jobs.',
    'Dinos si las llaves están dentro del vehículo o si necesitas un reemplazo. Abrir el auto y hacer una llave nueva son trabajos distintos.', 'emergency-lockout-service'],
  ['melbourne', 'Melbourne', 'east', 'Replacing a lost car key', 'Reemplazo de llaves de auto perdidas',
    'If you have no working key, ask whether cutting and programming are possible where the vehicle is parked. The technician can confirm compatibility for your vehicle.',
    'Si no tienes ninguna llave que funcione, pregunta si es posible cortar y programar una donde está el auto. El técnico puede confirmar la compatibilidad.', 'key-replacement'],
  ['port-st-lucie', 'Port St. Lucie', 'east', 'Diagnosing a sticking deadbolt', 'Cuando se traba un cerrojo',
    'Tell the technician if the deadbolt turns freely with the door open but sticks when you close it. That helps distinguish a door alignment issue from a lock problem.',
    'Coméntale al técnico si el cerrojo gira con la puerta abierta pero se traba al cerrarla. Eso ayuda a distinguir un problema de alineación de una falla de la cerradura.', 'residential-locksmith'],
  ['orlando', 'Orlando', 'central', 'Locked out in a parking garage', 'Auto cerrado en un estacionamiento',
    'Share the garage name, level and any clearance or access restrictions. If it is a rental, check whether the rental company has its own roadside assistance procedure.',
    'Indica el nombre del estacionamiento, el piso y cualquier restricción de altura o acceso. Si el auto es alquilado, consulta el procedimiento de asistencia de la compañía.', 'emergency-lockout-service'],
  ['kissimmee', 'Kissimmee', 'central', 'Access at a vacation rental', 'Acceso a un alojamiento vacacional',
    'Contact your host or property manager first if an entry code stops working. Ask who can authorize locksmith work before anyone comes out.',
    'Si deja de funcionar un código de acceso, comunícate primero con el anfitrión o administrador. Pregunta quién puede autorizar el trabajo antes de solicitar una visita.', 'residential-locksmith'],
  ['jacksonville', 'Jacksonville', 'north', 'Lockouts at a work site', 'Vehículos cerrados en un lugar de trabajo',
    'If a vehicle is behind a gate or in a restricted loading area, explain how a technician could reach it and who can authorize entry.',
    'Si el vehículo está detrás de un portón o en una zona de carga restringida, indica cómo puede entrar un técnico y quién puede autorizar el acceso.', 'emergency-lockout-service'],
  ['tallahassee', 'Tallahassee', 'north', 'Locked out of a student apartment', 'Acceso a un apartamento estudiantil',
    'Check whether your leasing office handles lockouts or requires approval before a locksmith works on the door, especially outside office hours.',
    'Verifica si la administración atiende las aperturas o si tiene que autorizar el trabajo en la puerta, sobre todo fuera de su horario.', 'residential-locksmith'],
  ['panama-city-beach', 'Panama City Beach', 'panhandle', 'Lost every car key while traveling', 'Pérdida de todas las llaves durante un viaje',
    'Before arranging a tow, ask whether a replacement can be made at the vehicle. Tell the technician if the vehicle is in restricted parking.',
    'Antes de pedir una grúa, consulta si se puede hacer una llave donde está el vehículo. Indica si está en un estacionamiento de acceso limitado.', 'key-replacement'],
  ['destin', 'Destin', 'panhandle', 'Lost a rental car key', 'Pérdida de la llave de un auto alquilado',
    'Ask the rental company how it handles replacement before ordering one yourself. It may require a specific approval or arrange help directly.',
    'Pregunta a la compañía de alquiler cómo gestiona el reemplazo antes de pedir uno por tu cuenta. Puede requerir autorización o coordinar la asistencia.', 'key-replacement'],
  ['pensacola', 'Pensacola', 'panhandle', 'Key fob buttons stopped working?', '¿No funcionan los botones del control?',
    'Tell the technician whether the car still starts. A remote that won’t lock the doors and a key that won’t start the vehicle can require different work.',
    'Indícale al técnico si el auto todavía arranca. Un control que no cierra las puertas y una llave que no arranca el vehículo pueden requerir trabajos distintos.', 'automotive-locksmith'],
] as const;

export const expansionRegions = [
  ['southwest', 'Southwest Florida', 'Suroeste de Florida'],
  ['east', 'Space & Treasure Coasts', 'Costa Espacial y Costa del Tesoro'],
  ['central', 'Central Florida', 'Centro de Florida'],
  ['north', 'North Florida', 'Norte de Florida'],
  ['panhandle', 'Florida Panhandle', 'Noroeste de Florida'],
] as const;

// Coverage for these 11 markets confirmed by the owner. Verify each job’s
// ZIP, service and technician availability at intake; do not imply local offices.
export function getExpansionRoutes() {
  return expansionCities.flatMap(([slug]) => {
    const home = '/service-areas';
    const alternates = {
      en: SITE + canonicalSitePath(home + '/' + slug),
      es: SITE + canonicalSitePath('/es' + home + '/' + slug),
      'x-default': SITE + canonicalSitePath(home + '/' + slug),
    };
    return (['en', 'es'] as const).map(language => {
      const parent = language === 'es' ? '/es' + home : home;
      const path = parent + '/' + slug;
      return { path, slug, language, parent, page: 'ExpansionCityPage', type: 'expansion', source: 'floridaExpansion',
        status: 200, indexable: true, sitemap: true, canonical: alternates[language], alternates };
    });
  });
}
