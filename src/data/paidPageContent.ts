type PaidCopy = { headline: string; lead: string; call: string; benefits: string[]; faqs: [string, string][] };
type PaidPage = { intent: "automotive" | "urgent" | "planned"; en: PaidCopy; es: PaidCopy; reviews: string[]; alt: [string, string] };

export const paidPages: Record<string, PaidPage> = {
  "truck-lockout": {
    intent: "urgent",
    alt: ["Workbench, tool drawers and stool inside the mobile locksmith service van", "Banco de trabajo, cajones de herramientas y taburete dentro de la camioneta de cerrajería"],
    reviews: ["Jacob Maman", "michelet silien"],
    en: {
      headline: "Locked out of your truck cab?",
      lead: "We can meet you at a truck stop, yard or job site to open the cab.",
      call: "Call Now for Truck Lockout Help",
      benefits: ["Pickup trucks", "Commercial trucks", "Semi-truck cabs"],
      faqs: [
        ["Can you enter a gated yard?", "Check with dispatch or security first so the technician can reach your truck."],
        ["What if I lost the key?", "Opening the cab won’t start the truck. Call with the year, make and model so we can check key options."],
      ],
    },
    es: {
      headline: "¿Dejó las llaves dentro del camión?",
      lead: "Podemos ir a la parada de camiones, al patio o a la obra para abrir la cabina.",
      call: "Llamar para abrir la cabina",
      benefits: ["Camionetas pickup", "Camiones comerciales", "Cabinas de tractocamiones"],
      faqs: [
        ["¿Pueden entrar a un patio privado?", "Coordine el acceso con el encargado o el personal de seguridad."],
        ["¿Y si perdí la llave?", "Abrir la cabina no basta para arrancar el camión. Con el año, la marca y el modelo podemos consultar las opciones de reemplazo."],
      ],
    },
  },
  "lock-repair": {
    intent: "planned",
    alt: ["Entry-door handle and latch hardware during service", "Manija y herrajes del pestillo de una puerta de entrada durante el servicio"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Is your door hard to lock?",
      lead: "We check the lock and the way the door closes before recommending new parts.",
      call: "Call Now for Lock Repair",
      benefits: ["Sticking keys", "Latches that won’t catch", "Deadbolts that won’t turn"],
      faqs: [
        ["Why does it work with the door open?", "The bolt may be hitting the frame. If the door is already open, check for scrape marks around the strike plate."],
        ["Do I need a new lock?", "An adjustment may be enough. If internal parts are worn, we’ll explain what needs replacing."],
      ],
    },
    es: {
      headline: "¿Le cuesta cerrar la puerta con llave?",
      lead: "Revisamos la cerradura y el ajuste de la puerta antes de recomendar un cambio de piezas.",
      call: "Llamar para pedir una reparación",
      benefits: ["Llaves que se atascan", "Pestillos que no encajan", "Cerrojos que no giran"],
      faqs: [
        ["¿Por qué funciona con la puerta abierta?", "Es posible que el cerrojo roce el marco. Si la puerta está abierta, busque marcas alrededor de la placa metálica."],
        ["¿Necesito otra cerradura?", "A veces basta con un ajuste. Si hay piezas desgastadas, le explicamos cuáles conviene cambiar."],
      ],
    },
  },
  "car-lockout": {
    intent: "urgent",
    alt: ["Technician standing beside an open car door", "Cerrajero junto a la puerta abierta de un auto"],
    reviews: ["michelet silien", "Jacob Maman"],
    en: {
      headline: "Keys locked in your car?",
      lead: "We come to your parked car to help you get back in. If someone inside is in danger, call 911 first.",
      call: "Call Now for Car Lockout Help",
      benefits: ["Keys on the seat", "Doors locked with the engine running", "Keys in the trunk"],
      faqs: [
        ["Will opening the door unlock the trunk?", "Some cars disable the trunk release when locked. We’ll check the options for your model."],
        ["What if the remote stopped working?", "Some remotes have a built-in key. Check your owner’s manual for the emergency door lock."],
      ],
    },
    es: {
      headline: "¿Dejó las llaves dentro del auto?",
      lead: "Vamos hasta su auto para abrirlo. Si alguien dentro está en peligro, llame primero al 911.",
      call: "Llamar para abrir el auto",
      benefits: ["Llaves en el asiento", "Auto cerrado con el motor encendido", "Llaves en el maletero"],
      faqs: [
        ["¿Al abrir la puerta podré abrir el maletero?", "Algunos autos bloquean el botón interior. Revisamos las opciones según el modelo."],
        ["¿Y si el control no responde?", "Algunos controles tienen una llave integrada. Consulte el manual para localizar la cerradura de emergencia."],
      ],
    },
  },
  "car-key-replacement": {
    intent: "automotive",
    alt: ["Two Kia flip-key fobs held inside a vehicle", "Dos controles con llave plegable de Kia dentro de un auto"],
    reviews: ["Ben A", "ROBERTO YOUNG", "Roger Celler"],
    en: {
      headline: "Need a new car key?",
      lead: "We cut and program keys where you’re parked. Call with the year, make and model to check compatibility.",
      call: "Call Now",
      benefits: ["Spare keys", "Replacement keys with a chip", "Smart keys for push-button starts"],
      faqs: [
        ["Can you copy my only working key?", "For compatible vehicles, yes. Keep the working key handy so we can test both keys together."],
        ["Why does my key open the door but not start the car?", "The blade can fit even if the car doesn’t recognize the chip. Programming may be needed."],
      ],
    },
    es: {
      headline: "¿Necesita otra llave para su auto?",
      lead: "Cortamos y programamos llaves donde esté su auto. Llame con el año, la marca y el modelo para confirmar la compatibilidad.",
      call: "Llamar para pedir una llave",
      benefits: ["Copias de llaves", "Llaves de repuesto con chip", "Llaves inteligentes para autos con botón de arranque"],
      faqs: [
        ["¿Pueden hacer una copia si solo tengo una llave?", "Sí, si el vehículo es compatible. Tenga a mano la original para probar las dos."],
        ["¿Por qué la llave abre la puerta pero no arranca el auto?", "Aunque la llave encaje, el auto puede no reconocer el chip. Quizás haya que programarlo."],
      ],
    },
  },
  "house-lockout": {
    intent: "urgent",
    alt: ["Brass lever handle on a residential entry door", "Manija de latón en una puerta exterior de vivienda"],
    reviews: ["max katz", "Michael Fariello"],
    en: {
      headline: "Locked out of your home?",
      lead: "We help residents get back into houses and apartments when the key is missing or the lock won’t turn.",
      call: "Call Now for Home Lockout Help",
      benefits: ["Doors that locked behind you", "Jammed front door locks", "Keys broken in the lock"],
      faqs: [
        ["Should I call my landlord first?", "If you rent, the manager may have a spare key or a procedure for after-hours access."],
        ["What if my ID is inside?", "Tell us before the visit so we can discuss how to confirm you live there."],
      ],
    },
    es: {
      headline: "¿Se quedó fuera de casa?",
      lead: "Le ayudamos a entrar a su casa o apartamento si perdió la llave o la cerradura no gira.",
      call: "Llamar para abrir la puerta",
      benefits: ["Puertas que se cerraron solas", "Cerraduras atascadas", "Llaves rotas dentro de la cerradura"],
      faqs: [
        ["¿Debo llamar primero al propietario?", "Si alquila, la administración podría tener una copia o un procedimiento para entrar fuera de horario."],
        ["¿Y si mi identificación está adentro?", "Avísenos antes de la visita para ver cómo confirmar que vive allí."],
      ],
    },
  },
  "lock-rekeying": {
    intent: "planned",
    alt: ["Lock rekeying pin kit open on a locksmith workbench", "Juego de pernos para cambiar la combinación de cerraduras en un banco de trabajo"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Keep your locks and retire the old keys",
      lead: "We can change the pins inside compatible locks so only the new keys work.",
      call: "Call Now to Rekey Your Locks",
      benefits: ["Moving into a new home", "Lost or unreturned keys", "Several doors on one key"],
      faqs: [
        ["Can one key open every door?", "Often, if the cylinders accept the same type of key. A different keyway may require a new cylinder."],
        ["Will this change my keypad code?", "No. Delete old access codes separately using the lock’s instructions."],
      ],
    },
    es: {
      headline: "¿Quiere que las llaves anteriores dejen de funcionar?",
      lead: "En cerraduras compatibles, cambiamos los pines del cilindro para que solo funcionen las llaves nuevas.",
      call: "Llamar para cambiar la combinación",
      benefits: ["Mudanza a otra vivienda", "Llaves perdidas o sin devolver", "Una sola llave para varias puertas"],
      faqs: [
        ["¿Puedo usar una llave para todas las puertas?", "Depende de si los cilindros admiten el mismo tipo de llave. A veces hay que cambiar un cilindro."],
        ["¿También cambia el código de acceso?", "No. Borre los códigos anteriores siguiendo las instrucciones de la cerradura."],
      ],
    },
  },
  "commercial-locksmith": {
    intent: "planned",
    alt: ["Lock hardware along the edge of a framed glass door", "Herrajes de cerradura en el borde de una puerta de vidrio con marco"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Trouble locking up your business?",
      lead: "We check storefront and office locks when a key sticks, a latch misses or a door won’t secure at closing.",
      call: "Call Now for Commercial Locksmith Service",
      benefits: ["Storefront lock repair", "Office lockouts", "Rekeying after staff changes"],
      faqs: [
        ["Does the whole lock need replacing after a tenant leaves?", "If the hardware works, rekeying may be enough to keep old keys from opening the door."],
        ["What if the door drags?", "A dragging door can put pressure on the bolt. We’ll check whether the problem is in the lock or the door itself."],
      ],
    },
    es: {
      headline: "¿No puede cerrar su negocio con llave?",
      lead: "Revisamos las cerraduras de locales y oficinas si la llave se traba o el pestillo no encaja al cerrar.",
      call: "Llamar al cerrajero",
      benefits: ["Reparación de cerraduras comerciales", "Apertura de oficinas", "Cambio de combinación al cambiar de personal"],
      faqs: [
        ["¿Hay que cambiar la cerradura cuando se va un inquilino?", "Si funciona bien, puede bastar con adaptar el cilindro a una llave nueva."],
        ["¿Y si la puerta roza el piso?", "El desnivel puede forzar el cerrojo. Revisamos si la falla está en la cerradura o en la puerta."],
      ],
    },
  },
  "emergency-locksmith": {
    intent: "urgent",
    alt: ["Workbench and drawers inside the Pro Locksmith Tech service van", "Banco de trabajo y cajones dentro de la camioneta de Pro Locksmith Tech"],
    reviews: ["Jacob Maman", "max katz", "michelet silien"],
    en: {
      headline: "Need a locksmith now?",
      lead: "If you’re locked out or can’t secure a door, call to check who can reach you and when.",
      call: "Call Now for Emergency Locksmith Service",
      benefits: ["Car and home lockouts", "Broken keys", "Doors that won’t lock"],
      faqs: [
        ["What if someone is trapped inside?", "Call 911 first if anyone is in danger."],
        ["Can I keep using a key that’s starting to bend?", "Stop turning it. A bent key can snap inside the lock and make the repair more difficult."],
      ],
    },
    es: {
      headline: "¿Necesita un cerrajero ahora?",
      lead: "Si no puede entrar o cerrar con llave, llámenos para saber cuándo podemos llegar.",
      call: "Llamar ahora",
      benefits: ["Apertura de autos y viviendas", "Llaves rotas", "Puertas que no cierran con llave"],
      faqs: [
        ["¿Qué hago si alguien quedó atrapado adentro?", "Si alguien corre peligro, llame primero al 911."],
        ["¿Puedo seguir usando una llave que se está doblando?", "No la fuerce. Podría romperse dentro de la cerradura y complicar la reparación."],
      ],
    },
  },
  "smart-lock-installation": {
    intent: "planned",
    alt: ["Yale electronic keypad deadbolt on an entry door", "Cerrojo electrónico Yale con teclado en una puerta de entrada"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Will a smart lock fit your door?",
      lead: "We check the fit, install compatible smart locks and test the bolt with the door closed.",
      call: "Call Now for Smart Lock Installation",
      benefits: ["Existing deadbolt openings", "Keypad locks", "Bolt alignment"],
      faqs: [
        ["Can I supply my own lock?", "Yes. Check the model’s door thickness requirements before opening the package."],
        ["Why does the motor strain?", "If you have to push the door to lock it, the bolt may be rubbing against the frame."],
      ],
    },
    es: {
      headline: "¿Cabe una cerradura inteligente en su puerta?",
      lead: "Comprobamos las medidas, instalamos modelos compatibles y probamos el cerrojo con la puerta cerrada.",
      call: "Consultar la instalación",
      benefits: ["Aberturas de cerrojos existentes", "Cerraduras con teclado", "Alineación del cerrojo"],
      faqs: [
        ["¿Puedo comprar la cerradura por mi cuenta?", "Sí. Antes de abrir la caja, confirme que el modelo sea adecuado para el grosor de la puerta."],
        ["¿Por qué se esfuerza el motor?", "Si tiene que empujar la puerta para cerrar con llave, es posible que el cerrojo roce el marco."],
      ],
    },
  },
  "ignition-repair": {
    intent: "automotive",
    alt: ["Technician working in the steering column area of a vehicle", "Cerrajero trabajando en la zona de la columna de dirección de un auto"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Key stuck in the ignition?",
      lead: "We check the key and ignition cylinder on supported vehicles before recommending a repair.",
      call: "Call Now for Ignition Repair",
      benefits: ["Keys that won’t turn", "Keys stuck after parking", "Worn ignition cylinders"],
      faqs: [
        ["Is there anything I can check first?", "With the parking brake on, make sure an automatic is fully in Park. Don’t force the key."],
        ["What if the key turns but the engine won’t start?", "The battery or starter could be involved. An ignition lock repair may not solve it."],
      ],
    },
    es: {
      headline: "¿Se atascó la llave en el encendido?",
      lead: "En vehículos compatibles, revisamos la llave y el cilindro de encendido antes de recomendar una reparación.",
      call: "Consultar la reparación",
      benefits: ["Llaves que no giran", "Llaves atrapadas al estacionar", "Cilindros de encendido desgastados"],
      faqs: [
        ["¿Qué puedo revisar primero?", "Active el freno de estacionamiento. Si el auto es automático, confirme que esté en P. No fuerce la llave."],
        ["¿Y si la llave gira pero el motor no arranca?", "Podría ser la batería o el motor de arranque. Reparar el cilindro quizá no resuelva el problema."],
      ],
    },
  },
  "broken-key-extraction": {
    intent: "urgent",
    alt: ["Key cutting machine used by a mobile locksmith", "Máquina de corte de llaves utilizada por un cerrajero móvil"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Key snapped inside the lock?",
      lead: "Leave the fragment in place. We can remove it and check whether the lock still turns freely.",
      call: "Call Now for Broken Key Help",
      benefits: ["House keys", "Office door keys", "Keys stuck in deadbolts"],
      faqs: [
        ["Should I try a spare?", "Wait until the piece is out. A spare can push it deeper."],
        ["Should I save the broken end?", "Yes. Keep both pieces for the technician to examine."],
      ],
    },
    es: {
      headline: "¿Se rompió la llave dentro de la cerradura?",
      lead: "Deje el fragmento donde está. Podemos extraerlo y revisar si la cerradura gira bien.",
      call: "Pedir ayuda con la llave",
      benefits: ["Llaves de casa", "Llaves de oficina", "Llaves partidas en cerrojos"],
      faqs: [
        ["¿Pruebo con otra llave?", "Espere a que salga el fragmento para no empujarlo más adentro."],
        ["¿Guardo la parte que se rompió?", "Sí. Conserve las dos piezas para que el técnico las revise."],
      ],
    },
  },
  "deadbolt-installation": {
    intent: "planned",
    alt: ["Satin-finish deadbolt on a dark door", "Cerrojo de acabado satinado en una puerta oscura"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Need a deadbolt on your entry door?",
      lead: "We fit the bolt to the door and frame so it can extend fully without pushing or lifting the door.",
      call: "Call Now for Deadbolt Installation",
      benefits: ["New deadbolts", "Replacement hardware", "Strike plate adjustments"],
      faqs: [
        ["Can you use the existing holes?", "We check their size and distance from the door edge against the new lock."],
        ["How can I tell if the bolt extends fully?", "Compare how far the thumb turn moves with the door open and closed. It should travel the same distance."],
      ],
    },
    es: {
      headline: "¿Necesita un cerrojo en la puerta de entrada?",
      lead: "Ajustamos el cerrojo al marco para que cierre por completo sin empujar ni levantar la puerta.",
      call: "Consultar la instalación",
      benefits: ["Instalación de cerrojos", "Reemplazo de piezas", "Ajuste de la placa del marco"],
      faqs: [
        ["¿Sirven los orificios que ya tiene la puerta?", "Comparamos el tamaño y la distancia al borde con las medidas del nuevo cerrojo."],
        ["¿Cómo sé si el cerrojo sale por completo?", "Compare el giro de la perilla con la puerta abierta y cerrada. El recorrido debe ser el mismo."],
      ],
    },
  },
  "lock-change": {
    intent: "planned",
    alt: ["Deadbolt and lever on an entry door", "Cerrojo y manija en una puerta de entrada"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Time to replace a worn lock?",
      lead: "We check the door measurements and help you choose replacement hardware that fits.",
      call: "Call Now for Lock Replacement",
      benefits: ["Entry door knobs", "Lever handles", "Deadbolts"],
      faqs: [
        ["Can I keep my current key?", "Sometimes. The new cylinder needs to accept the same key type."],
        ["What if I just lost a key?", "If the lock works well, rekeying can disable the missing key without replacing the hardware."],
      ],
    },
    es: {
      headline: "¿Necesita cambiar una cerradura desgastada?",
      lead: "Medimos la puerta y le ayudamos a elegir una cerradura que encaje bien.",
      call: "Pedir un cambio de cerradura",
      benefits: ["Pomos de entrada", "Manijas de palanca", "Cerrojos"],
      faqs: [
        ["¿Puedo conservar mi llave?", "A veces es posible si el cilindro nuevo admite el mismo tipo de llave."],
        ["¿Y si solo perdí una llave?", "Si la cerradura funciona bien, podemos adaptar el cilindro a una llave nueva para que la anterior deje de servir."],
      ],
    },
  },
  "safe-lockout": {
    intent: "urgent",
    alt: ["Closed black safe on a floor", "Caja fuerte negra cerrada sobre el piso"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Safe won’t open?",
      lead: "Call with the brand and model so we can check service options before a visit.",
      call: "Call Now for Safe Lockout Help",
      benefits: ["Unresponsive keypads", "Lost safe keys", "Combination issues"],
      faqs: [
        ["What if the keypad went dark?", "Check the manual for an external battery compartment and the correct battery type."],
        ["Should I keep trying the code?", "Repeated attempts can trigger a temporary lockout. Follow the manufacturer’s waiting period."],
      ],
    },
    es: {
      headline: "¿No abre su caja fuerte?",
      lead: "Llámenos con la marca y el modelo para consultar las opciones antes de la visita.",
      call: "Consultar la apertura",
      benefits: ["Teclados que no responden", "Llaves extraviadas", "Problemas con la combinación"],
      faqs: [
        ["¿Qué hago si se apagó el teclado?", "Consulte el manual para saber si tiene un compartimento externo y qué pilas necesita."],
        ["¿Sigo probando la combinación?", "Varios intentos pueden bloquear el teclado temporalmente. Respete el tiempo de espera que indica el fabricante."],
      ],
    },
  },
  "storage-unit-lockout": {
    intent: "urgent",
    alt: ["Mobile locksmith tool case and equipment inside a vehicle", "Maletín y equipo de cerrajería móvil dentro de un vehículo"],
    reviews: ["Leilani Winterdaal", "Liad Mizrachi"],
    en: {
      headline: "Locked out of your storage unit?",
      lead: "Check with the facility office first. We can meet you there once management allows outside locksmiths.",
      call: "Call Now for Storage Lockout Help",
      benefits: ["Missing padlock keys", "Jammed locks", "Broken keys"],
      faqs: [
        ["What should I bring?", "Have photo ID and your rental agreement ready to confirm access."],
        ["Can I reuse the lock?", "That depends on its condition and how it opens. Check which replacement locks the facility accepts."],
      ],
    },
    es: {
      headline: "¿No puede abrir su unidad de almacenamiento?",
      lead: "Consulte primero con la administración. Podemos ir si permiten el acceso a cerrajeros externos.",
      call: "Consultar la apertura",
      benefits: ["Llaves de candado perdidas", "Candados atascados", "Llaves rotas"],
      faqs: [
        ["¿Qué debo llevar?", "Tenga a mano una identificación con foto y el contrato de alquiler para acreditar el acceso."],
        ["¿Podré volver a usar el candado?", "Depende de su estado y de cómo se abra. Consulte qué tipos de candado acepta el establecimiento."],
      ],
    },
  },
  "car-key-fob-programming": {
    intent: "automotive",
    alt: ["Automotive key transponder testing equipment inside a vehicle", "Equipo de prueba de transpondedores de llaves dentro de un auto"],
    reviews: ["Jennifer Julien", "Roger Celler", "Ben A"],
    en: {
      headline: "Need a key fob programmed?",
      lead: "We pair compatible remotes and smart keys with your vehicle. Check compatibility before buying a fob online.",
      call: "Call Now for Key Fob Programming",
      benefits: ["Remote buttons", "Push-button start", "Spare fobs"],
      faqs: [
        ["Why does my spare work but my usual fob doesn’t?", "Check the battery type and orientation in the owner’s manual before paying for programming."],
        ["Do identical remotes work on the same car?", "Not always. The part number and electronics can differ even when the buttons match."],
      ],
    },
    es: {
      headline: "¿Necesita programar el control del auto?",
      lead: "Programamos controles y llaves inteligentes compatibles con su vehículo. Confirme la compatibilidad antes de comprar un control por internet.",
      call: "Consultar la programación",
      benefits: ["Botones del control", "Arranque con botón", "Controles de repuesto"],
      faqs: [
        ["¿Por qué solo funciona el control de repuesto?", "Antes de pagar por la programación, consulte el manual para comprobar el tipo de pila y su posición."],
        ["¿Sirve cualquier control que se vea igual?", "No siempre. Aunque tenga los mismos botones, el número de pieza o los componentes pueden ser distintos."],
      ],
    },
  },
  "lost-car-keys": {
    intent: "automotive",
    alt: ["Two automotive key fobs held side by side", "Dos controles de llaves de autos sostenidos uno junto al otro"],
    reviews: ["Shai Mengelgrein", "Denis Gundogan", "Tyrique Lombar"],
    en: {
      headline: "Lost your only car key?",
      lead: "Even without the original, we can make a new key for compatible vehicles where they’re parked.",
      call: "Call Now for Lost Car Keys",
      benefits: ["Cutting without a spare", "Chip programming", "Smart key replacement"],
      faqs: [
        ["Should I arrange a tow first?", "Call with the year, make and model first. We’ll check whether the work can be done on site."],
        ["Will the missing key still work?", "Some cars let us remove a key from the starting system. Its metal blade may still open the door."],
      ],
    },
    es: {
      headline: "¿Perdió la única llave de su auto?",
      lead: "Aunque no tenga la original, podemos hacer una llave nueva donde esté estacionado el auto si el modelo es compatible.",
      call: "Llamar para pedir una llave nueva",
      benefits: ["Corte sin la llave original", "Programación de chips", "Reemplazo de llaves inteligentes"],
      faqs: [
        ["¿Pido una grúa primero?", "Antes de pedirla, llame con el año, la marca y el modelo para confirmar si podemos hacer el trabajo allí mismo."],
        ["¿Seguirá funcionando la llave perdida?", "En algunos autos podemos desactivarla para el arranque. La parte metálica aún podría abrir la puerta."],
      ],
    },
  },
};
