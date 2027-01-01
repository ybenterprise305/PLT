type Decision = { name: string, shortDescription: string, heading: string, fullDescription: string, tip: string, card: string };
export const decisions: Record<string, Record<'en' | 'es', Decision> | undefined> = {
  "emergency-lockout-service": {
    "en": {
      "name": "Car, Home and Business Lockouts",
      "shortDescription": "Keys on the seat and the door locked? We come to your vehicle. Our mobile technicians also open homes, offices and shops when you’re locked out.",
      "heading": "Is the key still inside?",
      "fullDescription": "If you can see the keys on the seat, the immediate job is opening the car. A missing key is a separate problem. Getting inside alone won’t give you a way to drive home.",
      "tip": "From a safe spot, check whether someone nearby has a spare. For a car, look for remote unlock in the manufacturer’s app if you already set it up. You can also call us for entry help.",
      "card": "Get back inside when your keys are out of reach."
    },
    "es": {
      "name": "Apertura de autos, casas y negocios",
      "shortDescription": "¿Ve las llaves dentro del auto y no puede abrir la puerta? Vamos hasta donde está. También atendemos aperturas de casas, oficinas y locales.",
      "heading": "¿Dónde quedó la llave?",
      "fullDescription": "Si ve la llave en el asiento, puede bastar con abrir el auto. Si la perdió fuera del vehículo, avísenos para revisar también cómo podría volver a arrancarlo.",
      "tip": "Si está en un lugar seguro, consulte si alguien puede acercarle una copia. Algunos autos permiten abrir las puertas desde la aplicación de la marca si ya la tenía configurada. También puede llamarnos.",
      "card": "Recupere el acceso si las llaves quedaron adentro."
    }
  },
  "emergency-locksmith-service": {
    "en": {
      "name": "Emergency Locksmith for a Door That Won’t Lock",
      "shortDescription": "A snapped key or a jammed deadbolt can leave a door unsecured. Call to check mobile service availability during business hours in South Florida.",
      "heading": "What happens when you try to secure the door?",
      "fullDescription": "A bolt that hits the frame needs a different fix from a key that snapped in the cylinder. Tell us whether you can close the door and whether part of the key is still inside.",
      "tip": "If a piece broke off, save the part you’re holding and leave the keyway clear. Inserting a spare can push the fragment deeper. Call for help if you can’t secure the entrance.",
      "card": "Get help securing an entrance after a lock fails."
    },
    "es": {
      "name": "Cerrajero de urgencia para puertas que no cierran",
      "shortDescription": "¿Se partió la llave o se trabó el cerrojo? Consulte la disponibilidad de servicio móvil en el sur de Florida dentro del horario de atención.",
      "heading": "¿Puede dejar la puerta asegurada?",
      "fullDescription": "A veces la puerta cierra pero el pasador choca contra el marco. Si la llave se partió dentro del cilindro, el técnico tendrá que evaluar la extracción antes de probar el mecanismo.",
      "tip": "Guarde el trozo de llave que tiene en la mano. Introducir otra llave puede empujar el fragmento más adentro. Si la entrada queda sin asegurar, llámenos para consultar las opciones.",
      "card": "Consulte qué hacer si no puede dejar la puerta bajo llave."
    }
  },
  "automotive-locksmith": {
    "en": {
      "name": "Automotive Locksmith for Fobs and Ignition Problems",
      "shortDescription": "Lost your car key or having trouble with the remote? Our mobile technicians cut replacement keys, program compatible fobs and check ignition problems where you’re parked.",
      "heading": "Does the car recognize your key?",
      "fullDescription": "Remote buttons and engine authorization serve different functions. If the dash says “Key not detected,” tell us whether a second fob works. For a metal key, mention if the blade won’t turn at all.",
      "tip": "Check the owner’s manual for the backup fob reading position. If the car recognizes the fob there, check the specified battery type and polarity before paying for programming. Call us if you need help checking compatibility.",
      "card": "Troubleshoot a remote, chip or ignition that won’t respond."
    },
    "es": {
      "name": "Cerrajero automotriz para controles y encendido",
      "shortDescription": "¿Perdió la llave o le falla el control? Nuestros técnicos cortan llaves, programan controles compatibles y revisan problemas de encendido donde está estacionado su auto.",
      "heading": "¿El auto detecta la llave?",
      "fullDescription": "Los botones del control y el sistema que autoriza el arranque cumplen funciones distintas. Díganos si aparece un aviso en el tablero o si la llave metálica ni siquiera gira.",
      "tip": "Busque en el manual dónde colocar el control cuando la pila está baja. Si el auto lo reconoce ahí, revise el tipo de pila y la posición de los polos. Puede llamarnos para consultar la compatibilidad.",
      "card": "Revise fallas del control, el chip o el encendido."
    }
  },
  "residential-locksmith": {
    "en": {
      "name": "Residential Locksmith Services",
      "shortDescription": "Locked out of your home or moving in? We open doors, rekey compatible locks and replace worn deadbolts at houses, apartments and condos.",
      "heading": "Which doors should share a key?",
      "fullDescription": "A side entrance used by a caregiver may need its own key. For doors the family uses together, a locksmith can check whether the cylinders will accept one common key.",
      "tip": "Label each key with a removable number and keep a separate list of the doors it opens. Test from inside with each door open. Call if you’d like to simplify the set.",
      "card": "Organize who can open each entrance at home."
    },
    "es": {
      "name": "Cerrajero para su hogar",
      "shortDescription": "¿Se quedó afuera o acaba de mudarse? Abrimos puertas, cambiamos la combinación de cerraduras compatibles y reemplazamos cerrojos en casas y apartamentos.",
      "heading": "¿Le conviene usar una sola llave?",
      "fullDescription": "Tal vez prefiera darle a quien cuida la casa acceso solo por una puerta. Para las demás, podemos revisar si los cilindros son compatibles con una misma llave.",
      "tip": "Numere las llaves con cinta y anote por separado qué puertas abre cada una. Haga la prueba con la puerta abierta desde adentro. Llámenos si quiere reducir la cantidad de llaves.",
      "card": "Decida quién podrá entrar por cada puerta de la casa."
    }
  },
  "commercial-locksmith": {
    "en": {
      "name": "Commercial Locksmith for Storefronts and Offices",
      "shortDescription": "Can’t open the shop or secure it at closing time? We handle business lockouts, repair commercial locks and change key access for offices and storefronts.",
      "heading": "Is the problem at one door or across the suite?",
      "fullDescription": "If every employee struggles with the same storefront latch, start with the door. If a former employee still has keys, map which entrances those keys open before deciding which cylinders to change.",
      "tip": "Compare the key sign-out log with the closing manager’s set. Mark shared building entrances separately so management can coordinate them. Call us about the doors your business controls.",
      "card": "Coordinate staff keys and storefront door service."
    },
    "es": {
      "name": "Cerrajero comercial para locales y oficinas",
      "shortDescription": "¿No puede abrir su negocio o cerrar bien la puerta al salir? Ofrecemos apertura de locales, reparación de cerraduras comerciales y cambio de combinación en oficinas y comercios.",
      "heading": "¿Falla una puerta o hay que cambiar los accesos?",
      "fullDescription": "Si a todo el equipo le cuesta cerrar la misma puerta de vidrio, conviene revisar el herraje. Si alguien se fue con una llave, primero identifique qué áreas podía abrir.",
      "tip": "Compare el registro de entrega de llaves con el juego del encargado de cierre. Separe las puertas comunes que administra el edificio. Puede llamarnos para revisar las entradas de su local.",
      "card": "Organice las llaves del personal y el mantenimiento de la entrada."
    }
  },
  "lock-repair": {
    "en": {
      "name": "Lock Repair for Sticking Keys and Latches",
      "shortDescription": "A stiff key, loose handle or latch that catches can have different causes. We check the door and lock before recommending parts.",
      "heading": "Does it stick with the door open too?",
      "fullDescription": "If the bolt moves freely in open air but rubs when closed, the opening in the frame may be out of line. Resistance in both positions points us back toward the key or lock itself.",
      "tip": "With the door open, gently operate the thumbturn once. Retract the bolt fully before closing. Stop if it binds and call if you’d like us to check the fit.",
      "card": "Check a dragging latch or a cylinder that binds."
    },
    "es": {
      "name": "Reparación de cerraduras y pestillos",
      "shortDescription": "Si cuesta girar la llave o la manija queda floja, revisamos la puerta y el mecanismo para identificar qué pieza necesita atención.",
      "heading": "¿También se traba con la puerta abierta?",
      "fullDescription": "Cuando el pasador corre bien hasta que cierra la puerta, puede estar rozando la placa del marco. Si se atasca incluso con la puerta abierta, conviene revisar el mecanismo.",
      "tip": "Con la puerta abierta, gire suavemente la perilla interior del cerrojo. Retraiga el pasador por completo antes de cerrar. Si se atasca, no lo fuerce. Podemos revisar el ajuste.",
      "card": "Identifique por qué roza el pestillo o se atasca el cilindro."
    }
  },
  "lock-replacement": {
    "en": {
      "name": "Door Lock Replacement",
      "shortDescription": "Replace a worn or damaged lock using the openings already in your door. Check the fit of a new handle or deadbolt before buying hardware.",
      "heading": "Will the new lock fit my door?",
      "fullDescription": "A smaller trim plate can leave old screw holes exposed. The distance from the door edge to the center of the lock also determines whether the new latch will reach.",
      "tip": "Photograph both sides and the door edge with a ruler in view. Compare the measurements with the new lock’s template or call us for help choosing a fit.",
      "card": "Fit new hardware in an existing opening."
    },
    "es": {
      "name": "Cambio de cerraduras",
      "shortDescription": "Para sustituir una cerradura desgastada o dañada, revisamos si el modelo nuevo se adapta a las perforaciones de la puerta.",
      "heading": "¿La placa nueva cubre las marcas anteriores?",
      "fullDescription": "Una base más pequeña puede dejar visibles los agujeros de los tornillos. También importa la distancia entre el canto de la puerta y el centro de la cerradura.",
      "tip": "Tome fotos de ambos lados y del canto con una regla a la vista. Compare las medidas con la plantilla del fabricante o llámenos para revisar qué modelo encaja.",
      "card": "Busque un modelo que aproveche los agujeros existentes."
    }
  },
  "lock-rekeying": {
    "en": {
      "name": "Rekeying Your Door Locks",
      "shortDescription": "Keep working locks and change which keys open them. Ask about rekeying after a move, a lost house key or a tenant change.",
      "heading": "Which copies should stop working?",
      "fullDescription": "Rekeying changes the combination inside a compatible cylinder. Every copy of the previous key loses access to that cylinder, but any untouched door may still accept it.",
      "tip": "List the doors that use the old key, including the garage entry. After service, check both the old and new keys with each door open. Call to plan which locks to include.",
      "card": "Make old copies unusable while keeping a working lock."
    },
    "es": {
      "name": "Cambio de combinación de cerraduras",
      "shortDescription": "Conserve las cerraduras que funcionan y deje sin acceso a las copias anteriores después de una mudanza, una pérdida de llaves o un cambio de inquilino.",
      "heading": "¿Dónde seguirá funcionando la llave anterior?",
      "fullDescription": "Al cambiar la combinación de un cilindro compatible, las copias anteriores dejan de abrirlo. Si una puerta lateral conserva la combinación original, esas copias aún podrían abrirla.",
      "tip": "Anote todas las entradas que comparten llave. Al terminar, pruebe la llave nueva y la anterior con cada puerta abierta. Podemos ayudarle a definir cuáles incluir.",
      "card": "Anule las copias anteriores sin quitar la cerradura."
    }
  },
  "key-duplication": {
    "en": {
      "name": "Key Duplication",
      "shortDescription": "Have a working key and need a spare? We check the original for wear and confirm whether a vehicle copy also needs a programmed chip.",
      "heading": "Which key should I bring for a copy?",
      "fullDescription": "A copy can reproduce worn edges. If one key slides in smoothly and the other needs a wiggle, bring the smoother one. A car key cut to match may still need electronic pairing.",
      "tip": "Test the spare while the original is nearby but outside the car’s detection range. Check door access and starting separately. Call us if the copy only opens the door.",
      "card": "Make an extra key while you still have one that works."
    },
    "es": {
      "name": "Duplicado de llaves",
      "shortDescription": "¿Tiene una llave que funciona y quiere otra? Revisamos el desgaste del original y si la copia para su auto también requiere programar un chip.",
      "heading": "¿Qué llave conviene copiar?",
      "fullDescription": "Una copia puede heredar las imperfecciones de una llave gastada. Entre dos ejemplares, elija el que gira sin tener que moverlo de lado a lado.",
      "tip": "Pruebe la copia del auto con el original fuera del alcance del lector. Compruebe por separado la apertura y el arranque. Si solo abre la puerta, consúltenos sobre el chip.",
      "card": "Saque una copia antes de perder la última llave."
    }
  },
  "lock-installation": {
    "en": {
      "name": "New Lock and Deadbolt Installation",
      "shortDescription": "Adding a deadbolt where there wasn’t one? We check the door material, frame depth and clearance before preparing a new lock position.",
      "heading": "Is there room for the inside hardware?",
      "fullDescription": "A tall handle or a glass insert can get in the way of a new deadbolt. On the frame side, the bolt needs space to extend fully without hitting an obstruction.",
      "tip": "Hold the manufacturer’s paper template against both faces of the door without drilling. Check whether the interior turn would clear the handle. Call to review the placement.",
      "card": "Plan a new locking point on a door."
    },
    "es": {
      "name": "Instalación de cerraduras y cerrojos nuevos",
      "shortDescription": "Para agregar un cerrojo donde antes no había uno, revisamos el material de la puerta, el espacio interior y la profundidad del marco.",
      "heading": "¿Cabe el mecanismo por dentro?",
      "fullDescription": "Una manija alta o un panel de vidrio puede limitar el lugar donde cabe el cerrojo. Del lado del marco, el pasador necesita espacio para extenderse por completo.",
      "tip": "Presente la plantilla de papel del fabricante a ambos lados sin perforar. Fíjese si la perilla podría girar sin tocar la manija. Llámenos si necesita ayuda para ubicarla.",
      "card": "Elija dónde añadir otro punto de cierre."
    }
  },
  "security-hardware": {
    "en": {
      "name": "Door Security Hardware and Strike Plates",
      "shortDescription": "Compare reinforced strike plates, protective trim and compatible door hardware for an existing entry. Start with the condition of the frame.",
      "heading": "What supports the latch when the door closes?",
      "fullDescription": "The strike is the metal plate on the frame that receives the latch or bolt. If the wood around it has split, a larger plate alone may leave the underlying damage unresolved.",
      "tip": "Look along the frame for cracks, loose trim or a plate sitting at an angle. Keep a photo of the area for a repair discussion. Call us to review hardware options.",
      "card": "Check the reinforcement around the latch and frame."
    },
    "es": {
      "name": "Herrajes de seguridad y refuerzo del marco",
      "shortDescription": "Compare placas de refuerzo y protectores para su entrada según el estado del marco y la cerradura que ya tiene.",
      "heading": "¿Dónde apoya el pestillo al cerrar?",
      "fullDescription": "El cerradero es la placa metálica del marco que recibe el pestillo. Cuando la madera está partida, una placa más grande por sí sola puede dejar el daño sin resolver.",
      "tip": "Revise a simple vista si hay grietas, molduras sueltas o una placa inclinada. Una foto del área ayuda a explicar el problema. Llámenos para consultar las opciones de refuerzo.",
      "card": "Evalúe el refuerzo del marco junto al pestillo."
    }
  }
};
