type Decision = { topic: string; intro: string; question?: string; answer?: string };
export const cityDecisions: Record<string, { en: Decision; es: Decision }> = {
  'parkland': {
    en: {topic:'matching entry locks',intro:'Moving into a Parkland home? If the front door and the garage entry use compatible cylinders, we can often rekey both for one new key.'},
    es: {topic:'una llave para dos puertas',intro:'¿Se muda a Parkland? Si los cilindros son compatibles, podemos cambiar la combinación de la puerta principal y la del garaje para usar una sola llave.'},
  },
  'north-lauderdale': {
    en: {topic:'shop door locks',intro:'Closing up a shop in North Lauderdale? A key that turns freely with the door open but binds when closed can point to alignment trouble. We can check the fit before replacing the lock.'},
    es: {topic:'cerraduras comerciales',intro:'¿Le cuesta cerrar su local en North Lauderdale? Si la llave gira con la puerta abierta pero se traba al cerrarla, revisamos la alineación antes de cambiar la cerradura.'},
  },
  "coral-springs": {
    "en": {
      "topic": "car keys that unlock but won’t start the engine",
      "intro": "If your key opens the car but the engine won’t start, try a spare by itself. If it works, we can check the first key where you’re parked in Coral Springs."
    },
    "es": {
      "topic": "llaves que abren el auto pero no arrancan el motor",
      "intro": "Si la llave abre el auto pero el motor no arranca, pruebe la copia sin tener la otra llave cerca. Si la copia funciona, podemos revisar la primera donde esté su auto en Coral Springs."
    }
  },
  "margate": {
    "en": {
      "topic": "rekeying garage and entry doors after a move",
      "intro": "Moving into Paradise Gardens or Coral Gate? Count the locks you want changed, including the door from the garage into the house. One door may have two separate cylinders."
    },
    "es": {
      "topic": "cambio de combinación de cerraduras tras una mudanza",
      "intro": "¿Se muda a Paradise Gardens o Coral Gate? Cuente las cerraduras, no solo las puertas. La entrada del garaje a la casa puede tener un cerrojo y una manija con llaves distintas."
    }
  },
  "coconut-creek": {
    "en": {
      "topic": "a sticking handle or jammed cylinder",
      "intro": "Does the handle stick even when the door is open? That detail helps us decide whether to check the hardware or the fit of the door during a visit in Coconut Creek."
    },
    "es": {
      "topic": "manijas atascadas y cilindros que no giran",
      "intro": "Si le cuesta bajar la manija, pruébela con la puerta abierta. Si así funciona bien, podemos revisar el ajuste de la puerta al llegar a su casa en Coconut Creek."
    }
  },
  "boca-raton": {
    "en": {
      "topic": "smart keys the car no longer detects",
      "intro": "If your car is parked in downtown Boca Raton, note the garage entrance and level. A dashboard message like “Key not detected” helps narrow down a fob problem before you buy a new one."
    },
    "es": {
      "topic": "llaves inteligentes que el auto no detecta",
      "intro": "En un garaje del centro de Boca Raton, indique por dónde se entra y en qué nivel está el auto. Si aparece «Llave no detectada», mencione el aviso antes de comprar otro control."
    }
  },
  "fort-lauderdale": {
    "en": {
      "topic": "office keys and shared building access",
      "intro": "Taking over a shop in Flagler Village? Separate the keys to your suite from those for shared entrances. Your lease may put the building doors under management’s control."
    },
    "es": {
      "topic": "llaves de oficinas y accesos compartidos",
      "intro": "¿Recibe un local en Flagler Village? Separe las llaves del local de las de los accesos comunes y confirme con la administración qué cilindros puede cambiar."
    }
  },
  "hollywood": {
    "en": {
      "topic": "beach parking lockouts and home entry",
      "intro": "A beach parking receipt can help identify the lot when your keys are locked inside. For a home in Hollywood Hills, the useful detail is which entrance you normally use."
    },
    "es": {
      "topic": "apertura de autos cerca de la playa y de viviendas",
      "intro": "Si dejó las llaves en el auto cerca de la playa, el recibo del estacionamiento puede identificar el lote. En Hollywood Hills, indique por cuál puerta suele entrar a su vivienda."
    }
  },
  "pembroke-pines": {
    "en": {
      "topic": "separate keys for side entrances",
      "intro": "For a Chapel Trail move, decide who needs access to which doors. A side entrance used by a caregiver can stay on a separate key even if you want one key for the rest."
    },
    "es": {
      "topic": "llaves independientes para entradas laterales",
      "intro": "Al mudarse a Chapel Trail, piense quién necesita abrir cada puerta. Tal vez prefiera que la persona que cuida a un familiar tenga una llave exclusiva para la entrada lateral."
    }
  },
  "pompano-beach": {
    "en": {
      "topic": "storefront bolts that catch on the frame",
      "intro": "When a shop door in Pompano Beach won’t lock at closing time, check whether the key still turns with the door open. Tell us if the bolt catches only as the door meets the frame."
    },
    "es": {
      "topic": "cerrojos que rozan el marco del local",
      "intro": "Si no logra cerrar su negocio en Pompano Beach al final del día, compruebe si la llave gira con la puerta abierta. ¿El pasador roza únicamente al llegar al marco?"
    }
  },
  "miramar": {
    "en": {
      "topic": "home lock repairs in gated communities",
      "intro": "Expecting a technician in Silver Shores or Sunset Lakes? Arrange visitor access with the gate first. A neighborhood entry credential and your front door key serve different purposes."
    },
    "es": {
      "topic": "reparación de cerraduras en comunidades privadas",
      "intro": "Para una visita en Silver Shores o Sunset Lakes, coordine la entrada con la garita. El permiso de acceso a la comunidad es independiente de la llave de su vivienda."
    }
  },
  "davie": {
    "en": {
      "topic": "car lockouts in campus parking lots",
      "intro": "On a Davie campus, the name of the building you left may be several lots away from the car. Look for a parking zone or row marker and confirm which driveway reaches it."
    },
    "es": {
      "topic": "apertura de autos en estacionamientos universitarios",
      "intro": "En un campus de Davie, el edificio del que salió puede quedar lejos del auto. Busque el letrero de la zona o fila y ubique la entrada que conduce a ese estacionamiento."
    }
  },
  "plantation": {
    "en": {
      "topic": "office lock changes and master key compatibility",
      "intro": "Returning the keys to an office near Jacaranda? Check whether the landlord needs a master key to keep working before requesting a change to the suite lock."
    },
    "es": {
      "topic": "cambios de cerradura compatibles con una llave maestra",
      "intro": "Al entregar una oficina cerca de Jacaranda, averigüe si la llave maestra del propietario debe seguir funcionando antes de modificar la cerradura del local."
    }
  },
  "sunrise": {
    "en": {
      "topic": "lost keys in event parking lots",
      "intro": "After an event in Sunrise, a pickup point and a parked car may be on opposite sides of the property. If the key is missing, use the lot sign nearest the vehicle to arrange help."
    },
    "es": {
      "topic": "llaves perdidas en estacionamientos de eventos",
      "intro": "Al salir de un evento en Sunrise, la zona de recogida puede quedar al otro lado del recinto. Si perdió la llave, ubique el letrero del estacionamiento más cercano a su auto."
    }
  },
  "deerfield-beach": {
    "en": {
      "topic": "wet remotes and damaged car keys",
      "intro": "Did your remote get wet at the beach? Mention whether the car still starts and which buttons stopped responding. A damaged remote and a lost key require different parts."
    },
    "es": {
      "topic": "controles mojados y llaves de auto dañadas",
      "intro": "¿Se mojó el control en la playa de Deerfield Beach? Cuéntenos si el auto aún arranca y qué botones dejaron de funcionar. El daño por agua puede afectar solo una función."
    }
  },
  "tamarac": {
    "en": {
      "topic": "condo door locks and unit access",
      "intro": "In a Kings Point building, first identify the door you can’t open. The association may handle the lobby, while a locksmith can assess the lock on your own unit."
    },
    "es": {
      "topic": "cerraduras y acceso al apartamento",
      "intro": "En Kings Point, ¿se quedó fuera del edificio o de su apartamento? La asociación puede encargarse del vestíbulo mientras un cerrajero revisa la cerradura de su unidad."
    }
  },
  "miami": {
    "en": {
      "topic": "valet access and missing keys in Brickell",
      "intro": "If a Brickell valet has the car, confirm where staff can release it for service. A key left with the valet calls for a different solution than a key lost away from the property."
    },
    "es": {
      "topic": "llaves extraviadas en estacionamientos de Brickell",
      "intro": "Si dejó el auto con el servicio de estacionamiento en Brickell, confirme dónde pueden entregarlo. Antes de encargar otra llave, pregunte si la original sigue bajo su custodia."
    }
  },
  "hialeah": {
    "en": {
      "topic": "loose commercial door handles",
      "intro": "For a business along Palm Springs Mile, describe what happens on each side of the entrance. If the outside key works but the inside handle slips, a new key alone won’t solve it."
    },
    "es": {
      "topic": "manijas flojas en puertas comerciales",
      "intro": "En un comercio de Palm Springs Mile, fíjese en ambos lados de la entrada. Si la llave exterior funciona pero la manija interior gira en vacío, hacer otra copia no resolverá la falla."
    }
  },
  "doral": {
    "en": {
      "topic": "mobile key cutting in private garages",
      "intro": "A vehicle in a Downtown Doral garage may be behind a resident gate. Confirm clearance and guest access before booking key cutting where the car is parked."
    },
    "es": {
      "topic": "corte de llaves en garajes privados",
      "intro": "Si su auto está en un garaje privado de Downtown Doral, confirme la altura máxima y el acceso para visitantes antes de coordinar el corte de una llave junto al vehículo."
    }
  },
  "west-palm-beach": {
    "en": {
      "topic": "misaligned double doors at shops",
      "intro": "When a Northwood Village shop has a pair of entry doors, identify the leaf that usually opens. Movement in the other panel can keep a working lock from lining up."
    },
    "es": {
      "topic": "puertas dobles desalineadas en comercios",
      "intro": "Si su local en Northwood Village tiene una puerta doble, indique qué hoja abre normalmente. Si la otra se mueve, el pasador puede quedar desalineado aunque la cerradura funcione."
    }
  },
  "delray-beach": {
    "en": {
      "topic": "lock repairs during business hours",
      "intro": "For a Pineapple Grove business, plan which entrance customers can use while the main lock is being serviced. Mention deliveries that need to reach a separate door."
    },
    "es": {
      "topic": "reparaciones durante el horario comercial",
      "intro": "En un negocio de Pineapple Grove, elija por dónde entrarán los clientes mientras se trabaja en la puerta principal. Avise si hay entregas previstas por otra entrada."
    }
  },
  "boynton-beach": {
    "en": {
      "topic": "old keys that still open storage or patio doors",
      "intro": "At a Boynton Beach property handover, check whether the old keys also open storage or patio doors. Those cylinders need separate attention if you want to retire every old copy."
    },
    "es": {
      "topic": "llaves antiguas de depósitos y patios",
      "intro": "Al recibir una propiedad en Boynton Beach, revise si las llaves anteriores abren también el depósito o el patio. Para anular todas las copias habrá que incluir esos cilindros."
    }
  },
  "jupiter": {
    "en": {
      "topic": "keypad locks with stiff bolts",
      "intro": "At a home in Abacoa or The Bluffs, a keypad that lights up without moving the bolt may have a mechanical problem. Note whether the inside thumb turn also feels stiff."
    },
    "es": {
      "topic": "cerraduras electrónicas con pasadores duros",
      "intro": "En Abacoa o The Bluffs, si el teclado se ilumina pero el pasador no se mueve, pruebe el giro interior. Si también está duro, conviene revisar el mecanismo."
    }
  },
  "weston": {
    "en": {
      "topic": "matching patio and entry keys",
      "intro": "For a home in Bonaventure or Savanna, replacing a lost front door key may leave an old copy usable. Ask about rekeying if you’re unsure who has one.",
      "question": "Can the patio and front door share a key?",
      "answer": "A sliding door may use a different cylinder from a deadbolt. We can compare both before you spend money replacing hardware that still works."
    },
    "es": {
      "topic": "una sola llave para la entrada y el patio",
      "intro": "En Bonaventure o Savanna, hacer otra llave no anula las copias perdidas. Si no sabe quién conserva una, consulte cómo cambiar la combinación del cilindro.",
      "question": "¿Una sola llave para el patio y la entrada?",
      "answer": "La puerta corrediza puede usar un cilindro distinto al del cerrojo. Podemos comparar los dos antes de decidir si vale la pena cambiar alguna pieza."
    }
  },
  "miami-beach": {
    "en": {
      "topic": "keys locked in a trunk near the beach",
      "intro": "Lost your keys between the beach and your hotel? Locate the car first. A South Beach hotel address alone may lead to the lobby instead of the parking entrance.",
      "question": "Is the key in a beach bag inside the trunk?",
      "answer": "Tell us if the cabin is accessible and whether the trunk has a separate lock. Access options vary by vehicle, even when you can already open a passenger door."
    },
    "es": {
      "topic": "llaves dentro del maletero cerca de la playa",
      "intro": "Si perdió las llaves entre la playa y el hotel, ubique primero el auto. En South Beach, la dirección del hotel puede llevar al vestíbulo en vez del garaje.",
      "question": "¿Dejó la llave en una bolsa en el maletero?",
      "answer": "Indique si puede entrar a la cabina y si el maletero tiene cerradura independiente. Abrir la puerta del pasajero no siempre da acceso al equipaje."
    }
  },
  "coral-gables": {
    "en": {
      "topic": "repairing shop locks while keeping the trim",
      "intro": "A loose handle on a Miracle Mile shop door can make a good key feel unreliable. Notice whether the whole handle shifts when you turn it.",
      "question": "Keeping the existing finish",
      "answer": "When the trim matches other doors, ask whether the cylinder or mounting hardware can be serviced separately. A photo of the inside and outside helps identify the set."
    },
    "es": {
      "topic": "reparación de cerraduras sin perder el acabado",
      "intro": "Una manija floja en un local de Miracle Mile puede dar la impresión de que falla la llave. Observe si se mueve toda la pieza al girarla.",
      "question": "Cómo conservar el acabado original",
      "answer": "Si los herrajes hacen juego con otras puertas, quizá se pueda reparar solo el cilindro o la sujeción. Una foto de cada lado ayuda a identificar el modelo."
    }
  },
  "aventura": {
    "en": {
      "topic": "lost condo keys and building credentials",
      "intro": "In a Williams Island condo, a missing key ring may mean losing both a building credential and a metal door key. The two are usually handled separately.",
      "question": "Who can cancel the missing credential?",
      "answer": "Ask management about disabling the electronic pass and authorizing work on the unit. Rekeying the apartment cylinder changes which physical keys work there."
    },
    "es": {
      "topic": "pérdida de llaves y pases del edificio",
      "intro": "Si perdió el llavero en Williams Island, quizá le falten tanto el dispositivo de acceso al edificio como la llave metálica del apartamento. Se gestionan por separado.",
      "question": "¿Quién desactiva el dispositivo perdido?",
      "answer": "Consulte con la administración cómo desactivar el pase y autorizar el trabajo en la unidad. Al modificar el cilindro del apartamento, las llaves físicas anteriores dejan de abrirlo."
    }
  },
  "kendall": {
    "en": {
      "topic": "a spare that opens the car but won’t start it",
      "intro": "Around Dadeland, a garage may have more than one entrance on the same street. Use the name on the garage sign and the level where you parked.",
      "question": "A spare key is on its way",
      "answer": "Ask whether that spare has started the car before. A plain cut blade may open the door without authorizing the engine to start, which changes the help you need."
    },
    "es": {
      "topic": "copias que abren el auto sin permitir el arranque",
      "intro": "En Dadeland puede haber varias entradas de estacionamiento en la misma calle. Indique el nombre del garaje y el nivel donde estacionó.",
      "question": "Si alguien le trae una copia",
      "answer": "Pregunte si la copia ha servido para arrancar el auto. Una llave metálica sin el chip adecuado puede abrir la puerta sin permitir el arranque."
    }
  },
  "north-miami": {
    "en": {
      "topic": "worn key blades and stubborn exterior locks",
      "intro": "At a Keystone Point home, a key that sticks in just one exterior lock is worth comparing with a spare before changing every cylinder.",
      "question": "Does the spare turn smoothly?",
      "answer": "If only one key catches, a worn blade may explain it. When both keys bind in the same lock, we can inspect that cylinder and the door alignment together."
    },
    "es": {
      "topic": "llaves desgastadas y cerraduras exteriores",
      "intro": "En una casa de Keystone Point, si la llave se atasca en una sola puerta exterior, pruebe una copia antes de cambiar todos los cilindros.",
      "question": "¿La copia gira sin esfuerzo?",
      "answer": "Si solo una llave se traba, puede estar desgastada. Si las dos fallan en la misma cerradura, revisamos el cilindro y la alineación con el marco."
    }
  },
  "sunny-isles-beach": {
    "en": {
      "topic": "apartment lockouts in residential towers",
      "intro": "Along Collins Avenue, two towers may share a driveway. For an apartment lockout, confirm the tower name and which desk admits service visitors.",
      "question": "When your ID is behind the locked door",
      "answer": "Explain that situation before arranging a visit. Ask the building office what proof of occupancy it can provide and confirm what the technician can accept."
    },
    "es": {
      "topic": "apertura de apartamentos en torres residenciales",
      "intro": "En Collins Avenue, dos torres pueden compartir la entrada. Si quedó fuera de su apartamento, confirme el nombre de la torre y la recepción que autoriza las visitas.",
      "question": "Si su identificación quedó dentro",
      "answer": "Explique la situación antes de coordinar la visita. Pregunte en la oficina qué constancia de residencia pueden facilitarle y confirme si el técnico la puede aceptar."
    }
  },
  "south-miami": {
    "en": {
      "topic": "key recognition problems before replacing a fob",
      "intro": "Near Sunset Drive, a car that unlocks normally but won’t start needs a different assessment from a car with the keys locked inside.",
      "question": "Is the car recognizing the key?",
      "answer": "Note any key warning on the dashboard. If a second programmed key produces the same result, ask whether a vehicle diagnostic is more appropriate before ordering a fob."
    },
    "es": {
      "topic": "fallas de reconocimiento del control",
      "intro": "Cerca de Sunset Drive, si el control abre el auto pero el motor no arranca, una apertura de puerta no resolverá el problema.",
      "question": "¿El auto reconoce la llave?",
      "answer": "Revise si aparece un aviso de llave en el tablero. Si otra llave programada da el mismo resultado, consulte si conviene un diagnóstico del vehículo antes de comprar un control."
    }
  },
  "pinecrest": {
    "en": {
      "topic": "separate gate keys for garden access",
      "intro": "A side gate and a house entrance in Suniland may look alike but use different locks. Decide whether a visitor needs access to the yard alone.",
      "question": "Separate access for outdoor work",
      "answer": "Keeping the gate on its own key can limit access for a landscaper. If that key goes missing later, only the gate may need to be rekeyed."
    },
    "es": {
      "topic": "llaves independientes para la reja del jardín",
      "intro": "Aunque las cerraduras se parezcan, la reja y la entrada de una casa en Suniland pueden usar llaves distintas. Piense si sus visitas necesitan entrar solo al patio.",
      "question": "Acceso independiente para el jardín",
      "answer": "Una llave exclusiva para la reja permite entrar al jardín sin abrir la vivienda. Si se pierde, tal vez baste con cambiar la combinación de esa cerradura."
    }
  },
  "miami-gardens": {
    "en": {
      "topic": "stadium parking and lost vehicle keys",
      "intro": "At a stadium event in Miami Gardens, temporary traffic rules can separate a parking lot from its usual entrance. Check which gate is open to service vehicles.",
      "question": "A missing key after an event",
      "answer": "A photo of the parking marker can be more useful than the stadium address. Check lost and found while we confirm whether your model supports on-site replacement."
    },
    "es": {
      "topic": "llaves de auto perdidas cerca del estadio",
      "intro": "Durante un evento en la zona del estadio de Miami Gardens, el acceso habitual al lote puede cambiar. Confirme qué entrada admite vehículos de servicio.",
      "question": "Si perdió la llave durante el evento",
      "answer": "Una foto del número de fila ayuda más que la dirección del estadio. Consulte objetos perdidos mientras verificamos si podemos hacer otra llave para su modelo en el lugar."
    }
  },
  "wellington": {
    "en": {
      "topic": "identifying a missing truck or trailer key",
      "intro": "On an equestrian property in Wellington, the stable entrance may be far from the house. Identify the gate nearest the vehicle and whether there’s room to work beside it.",
      "question": "Truck key or trailer key?",
      "answer": "A pickup ignition, a trailer coupler and a tack compartment use different hardware. Specify which one is locked so we can confirm whether we handle that particular job."
    },
    "es": {
      "topic": "identificación de llaves de camionetas y remolques",
      "intro": "En una propiedad ecuestre de Wellington, la entrada a las caballerizas puede quedar lejos de la casa. Indique la reja más cercana al vehículo y si hay espacio para trabajar.",
      "question": "¿Llave de la camioneta o del remolque?",
      "answer": "El encendido de la camioneta, el enganche del remolque y el compartimiento de monturas usan mecanismos distintos. Identifique cuál está cerrado para confirmar si atendemos ese trabajo."
    }
  },
  "palm-beach-gardens": {
    "en": {
      "topic": "lost emergency blades and smart remotes",
      "intro": "Leaving a car at a PGA National property with a valet? Find out whether staff still have a working key or just the detachable metal insert.",
      "question": "What went missing from the fob?",
      "answer": "The emergency blade and the electronic transmitter do different jobs. If the car starts normally, ask about the missing blade before pricing an entire smart key."
    },
    "es": {
      "topic": "pérdida de la hoja de emergencia del control",
      "intro": "Si dejó su auto con el personal de estacionamiento en PGA National, averigüe si conservan el control completo o solo la llave metálica extraíble.",
      "question": "¿Qué parte del control se perdió?",
      "answer": "La hoja de emergencia y el transmisor cumplen funciones distintas. Si el auto arranca bien, consulte por la hoja perdida antes de cotizar una llave inteligente completa."
    }
  },
  "lake-worth": {
    "en": {
      "topic": "broken keys and cylinder inspection",
      "intro": "In College Park or Sunset Ridge, a key broken in a door can leave the lock unusable even when you have a spare. Avoid pushing another key into the opening.",
      "question": "Can the cylinder stay in place?",
      "answer": "After the fragment is removed, the remaining key can help test the cylinder. Mention if the lock was already difficult to turn before the key snapped."
    },
    "es": {
      "topic": "extracción de llaves partidas y revisión del cilindro",
      "intro": "En College Park o Sunset Ridge, un trozo de llave dentro de la cerradura puede impedir que entre la copia. Evite introducir otra llave mientras siga ahí.",
      "question": "¿Se puede conservar el cilindro?",
      "answer": "Después de retirar el fragmento, se puede probar el cilindro con la copia. Avise si ya costaba girar la llave antes de que se partiera."
    }
  },
  "royal-palm-beach": {
    "en": {
      "topic": "rekeying the door from the garage to the house",
      "intro": "For a move into La Mancha, consider the garage remote separately from the keyed door between the garage and the house.",
      "question": "Will rekeying reset the garage opener?",
      "answer": "Changing the door cylinder won’t erase a remote or keypad code. Ask the opener provider about those controls and include the interior entry lock in your locksmith request."
    },
    "es": {
      "topic": "cambio de llave de la puerta interior del garaje",
      "intro": "Al mudarse a La Mancha, distinga entre el control del portón del garaje y la llave de la puerta que comunica con la vivienda.",
      "question": "¿Cambiar la llave desactiva el control del garaje?",
      "answer": "Modificar el cilindro no borra los controles ni el código del portón. Consulte esos dispositivos con el proveedor del motor e incluya la puerta interior en su solicitud de cerrajería."
    }
  },
  "greenacres": {
    "en": {
      "topic": "keypads that accept a code but stay locked",
      "intro": "If the keypad at your River Bridge home still accepts a code but the door stays locked, listen for the motor and note whether the bolt moves.",
      "question": "When a battery change doesn’t help",
      "answer": "With access from inside, compare the manual thumb turn with the keypad. A bolt that drags by hand may need alignment work even when the electronics respond."
    },
    "es": {
      "topic": "teclados que aceptan el código sin abrir la puerta",
      "intro": "Si el teclado de su casa en River Bridge acepta el código pero la puerta sigue cerrada, fíjese si se oye el motor y si se mueve el pasador.",
      "question": "Si cambiar las pilas no basta",
      "answer": "Si está dentro, compare el giro manual con el teclado. Cuando el pasador roza incluso al moverlo a mano, puede ser necesario ajustar la puerta aunque responda el sistema electrónico."
    }
  },
  "riviera-beach": {
    "en": {
      "topic": "replacement fobs near marina parking",
      "intro": "If you return from the water to find your vehicle key missing, specify whether you parked on Singer Island or near the mainland marina.",
      "question": "Meeting at a marina parking lot",
      "answer": "Use the vehicle entrance rather than the dock number. If you still have a water-damaged fob, keep it available so its markings can help identify a compatible replacement."
    },
    "es": {
      "topic": "reemplazo de controles cerca de la marina",
      "intro": "Si al volver del agua no encuentra la llave del auto, precise si estacionó en Singer Island o junto a la marina en tierra firme.",
      "question": "Cómo ubicar el auto en la marina",
      "answer": "Indique el acceso al estacionamiento en vez del número del muelle. Si conserva el control mojado, sus marcas pueden ayudar a identificar un reemplazo compatible."
    }
  },
  "naples": {
    "en": {
      "topic": "coordinating new house keys after closing",
      "intro": "Buying a Naples home while you’re still out of town? Confirm who can meet the technician after closing and who should receive the new keys."
    },
    "es": {
      "topic": "entrega de llaves después de la compra de una casa",
      "intro": "¿Compraste una casa en Naples y aún estás fuera de la ciudad? Confirma quién puede recibir al técnico después del cierre y a quién se le entregarán las llaves."
    }
  },
  "fort-myers": {
    "en": {
      "topic": "car entry versus making a new key",
      "intro": "Back at your Fort Myers parking spot without the keys? Check with the person who last drove the car before choosing between an opening and a replacement."
    },
    "es": {
      "topic": "apertura del auto o reemplazo de llave",
      "intro": "¿Volviste al estacionamiento en Fort Myers sin las llaves? Pregunta a quien condujo por última vez si las dejó dentro antes de solicitar una apertura o una llave nueva."
    }
  },
  "melbourne": {
    "en": {
      "topic": "transponder cutting and programming",
      "intro": "A replacement for a car parked in Melbourne may require a chip as well as a cut blade. The model year matters even when two keys look identical."
    },
    "es": {
      "topic": "corte y programación de llaves con chip",
      "intro": "Para un auto estacionado en Melbourne, además del corte puede hacer falta un chip. El año del vehículo importa aunque dos llaves se vean idénticas."
    }
  },
  "port-st-lucie": {
    "en": {
      "topic": "door alignment and deadbolt repairs",
      "intro": "If you have to lift the handle to lock your Port St. Lucie front door, describe that movement when asking about a repair. It helps distinguish a sagging door from a worn cylinder."
    },
    "es": {
      "topic": "ajuste de puertas y reparación de cerrojos",
      "intro": "¿Tienes que levantar la manija para cerrar tu casa en Port St. Lucie? Menciona ese detalle al pedir una reparación. Ayuda a distinguir una puerta caída de un cilindro desgastado."
    }
  },
  "orlando": {
    "en": {
      "topic": "vehicle access in multi-level garages",
      "intro": "A shuttle stop near an Orlando attraction may serve several garages. Look at the ticket or your parking photo for the garage name before arranging a car opening."
    },
    "es": {
      "topic": "apertura de autos en garajes de varios niveles",
      "intro": "Una parada de transporte cerca de una atracción de Orlando puede servir a varios garajes. Revisa el boleto o la foto de donde estacionaste antes de coordinar la apertura."
    }
  },
  "kissimmee": {
    "en": {
      "topic": "vacation rental access and check-in codes",
      "intro": "If the door code for your Kissimmee vacation rental fails on arrival, check the start time on the reservation. Some codes only activate at check-in."
    },
    "es": {
      "topic": "acceso a alojamientos vacacionales",
      "intro": "Si el código de tu alojamiento en Kissimmee falla al llegar, revisa la hora de entrada de la reserva. Algunos códigos solo se activan a partir de esa hora."
    }
  },
  "jacksonville": {
    "en": {
      "topic": "work van lockouts at restricted sites",
      "intro": "Locked out of a company van in Jacksonville? A fleet number can help your supervisor identify the right spare when several vans look alike."
    },
    "es": {
      "topic": "apertura de camionetas en zonas de acceso restringido",
      "intro": "¿No puedes entrar a la camioneta de la empresa en Jacksonville? El número de flota ayuda a tu supervisor a identificar la copia correcta cuando hay varios vehículos iguales."
    }
  },
  "tallahassee": {
    "en": {
      "topic": "shared apartment and bedroom lockouts",
      "intro": "In a shared Tallahassee apartment, a bedroom lock and the main entrance may have different keyholders. Identify which door is blocking access before contacting the leasing office."
    },
    "es": {
      "topic": "apertura de habitaciones en apartamentos compartidos",
      "intro": "Si compartes apartamento en Tallahassee, la habitación y la entrada principal pueden tener responsables distintos. Identifica qué puerta necesitas abrir antes de consultar a la oficina de alquiler."
    }
  },
  "panama-city-beach": {
    "en": {
      "topic": "replacing your last car key on vacation",
      "intro": "Lost the only key to your own car on a Panama City Beach trip? If checkout is approaching, find out how long the vehicle can stay in the lot while you compare options."
    },
    "es": {
      "topic": "pérdida de la única llave del auto durante las vacaciones",
      "intro": "¿Perdiste la única llave de tu auto durante un viaje a Panama City Beach? Si ya vas a dejar el hotel, averigua cuánto tiempo puedes mantener el auto estacionado mientras buscas una solución."
    }
  },
  "destin": {
    "en": {
      "topic": "rental company authorization for a missing key",
      "intro": "If you lose a rental car key in Destin, keep the agreement number and the license plate handy. The nearest rental counter may be different from the branch that issued the car."
    },
    "es": {
      "topic": "autorización para reemplazar llaves de autos alquilados",
      "intro": "Si pierdes la llave de un auto alquilado en Destin, anota la matrícula y el número de contrato. La oficina más cercana puede ser distinta de la que te entregó el auto."
    }
  },
  "pensacola": {
    "en": {
      "topic": "remote buttons that work intermittently",
      "intro": "Does the trunk button still work while the door buttons fail? For a Pensacola fob inquiry, that distinction can help narrow down whether the remote is transmitting."
    },
    "es": {
      "topic": "botones del control que fallan de forma intermitente",
      "intro": "¿El botón del maletero funciona pero los de las puertas no? Al consultar por un control en Pensacola, ese detalle ayuda a determinar si todavía transmite señal."
    }
  }
};
