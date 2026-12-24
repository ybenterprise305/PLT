import { PAYMENT_METHODS } from '../config/business';
export type ResourceLink = readonly [label: string, href: string];

interface GuideText {
  title: string;
  summary: string;
  sections: readonly (readonly [heading: string, ...paragraphs: string[]])[];
  comparison?: { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[] };
}

export interface LocksmithGuide extends GuideText {
  slug: string;
  category: 'Automotive' | 'Residential' | 'Commercial' | 'Emergency' | 'Pricing';
  service: ResourceLink;
  related: readonly ResourceLink[];
  sources?: readonly ResourceLink[];
  es?: GuideText & { service: ResourceLink; related?: readonly ResourceLink[] };
}

const priceComparison: ResourceLink = ['Consumer Reports: car key replacement comparison', 'https://www.consumerreports.org/car-maintenance/how-to-replace-your-car-key-fob/'];
const ford: ResourceLink = ['Ford owner manual: replacing a lost key or remote', 'https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2134031&Uid=G2309772&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1405311&userMarket=USA&vFilteringEnabled=False&variantid=9379'];
const toyota: ResourceLink = ['Toyota owner manuals and warranty information', 'https://www.toyota.com/owners/warranty-owners-manuals'];
const rekey: ResourceLink = ['Schlage guidance on rekeying its locks', 'https://schlage-res.zendesk.com/hc/en-us/articles/39886333039636-Can-I-Rekey-My-Schlage-Lock'];
const exits: ResourceLink = ['OSHA guidance on workplace exit routes', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.36'];
const fire: ResourceLink = ['Allegion: panic hardware and fire exit hardware', 'https://kc.allegion.com/kb/article/what-is-the-difference-between-panic-hardware-and-fire-exit-hardware/'];
const auto: ResourceLink = ['Automotive locksmith and key programming', '/services/automotive-locksmith'];
const keys: ResourceLink = ['Mobile car key replacement', '/services/key-replacement'];
const home: ResourceLink = ['Residential locksmith services', '/services/residential-locksmith'];
const business: ResourceLink = ['Commercial locksmith services', '/services/commercial-locksmith'];
const urgent: ResourceLink = ['emergency lockout service', '/services/emergency-lockout-service'];
const compatibility: ResourceLink = ['Car key and fob compatibility guide', '/tips/vehicle-key-compatibility'];
const pricing: ResourceLink = ['Locksmith pricing factors', '/tips/locksmith-pricing-factors'];

export const LOCKSMITH_TIPS_DATA: LocksmithGuide[] = [
  {
    slug: 'vehicle-key-compatibility',
    title: "How to check a car key or fob before buying it",
    summary: "Compare the vehicle, original part and seller’s listing side by side before paying for a replacement remote.",
    category: 'Automotive', service: keys, related: [auto, pricing, ['Spare key versus all keys lost', '/blog/spare-car-key-vs-all-keys-lost']], sources: [ford, toyota, priceComparison],
    comparison: {
      caption: 'What a replacement may need to do',
      columns: ['Key type', 'What to confirm'],
      rows: [
        ['Mechanical blade', 'The physical cut and whether the vehicle also checks an electronic chip.'],
        ['Transponder key', 'The blade, chip compatibility and whether the vehicle must recognize the chip.'],
        ['Remote or proximity fob', 'Remote buttons, passive access, starting and any emergency blade are separate functions to check.'],
      ],
    },
    sections: [
      ["Start with the vehicle record", "Write down model year, make, model, trim and start type. A listing spanning several model years may include a change in electronics. Check the parts catalog for your market or ask a parts department to confirm the match privately."],
      ["Read the fine print on the item", "Look for the manufacturer part number on the original or its paperwork. Compare the entire suffix. A matching radio identifier is a clue, but it cannot establish that the chip and every feature match. Ask whether the listing includes electronics or just an empty housing."],
      ["Before breaking the seal", "Check if the seller accepts returns after a programming attempt. Confirm with the person doing the pairing that they support this exact part. Without an original to compare, obtain a vehicle-specific reference before ordering."],
    ],
    es: {
      title: "Cómo elegir una llave o un control compatible con su auto",
      summary: "Antes de hacer un pedido, compare los datos del vehículo con la referencia completa del control y lo que incluye el anuncio.",
      service: ['Reemplazo de llaves de auto', '/services/key-replacement'],
      related: [['Cerrajería de autos', '/services/automotive-locksmith'], ['Factores que afectan el precio', '/tips/locksmith-pricing-factors']],
      comparison: {caption: 'Qué comprobar según el tipo de llave', columns: ['Tipo', 'Qué confirmar'], rows: [
        ['Llave metálica', 'El corte y si el auto también exige un chip.'],
        ['Llave con transpondedor', 'Compatibilidad de la llave y el chip, y si el auto debe reconocerlo.'],
        ['Control remoto o de proximidad', 'Botones, apertura por proximidad, arranque y llave de emergencia, si aplica.'],
      ]},
      sections: [
        ["Identifique la versión exacta", "Anote el año del modelo, la marca, la versión y si arranca con botón o con llave. Dentro de una misma generación pueden cambiar los componentes. Si tiene dudas, consulte el catálogo de repuestos para su mercado."],
        ["Revise el número de pieza", "Compare también las letras del final. Que coincidan los botones o el código de radio no basta para saber si funcionará el chip. Lea bien la descripción para descartar que le estén vendiendo una carcasa vacía."],
        ["Conserve la opción de devolverlo", "Pregunte si aceptan devoluciones una vez abierto el paquete o después de intentar programarlo. Si perdió el original, pida que le confirmen la referencia para su vehículo antes de comprar."],
      ],
    },
  },
  {
    slug: 'locksmith-pricing-factors',
    title: "What affects a mobile locksmith estimate?",
    summary: "Use a written scope to separate the visit, labor and materials. A small change in the job can explain a large difference between estimates.",
    category: 'Pricing', service: ['Contact dispatch about an estimate', '/contact'], related: [keys, ['Car key programming cost factors', '/blog/how-much-does-car-key-programming-cost'], ['Lock rekeying', '/services/lock-rekeying']],
    comparison: { caption: 'Questions to ask for a comparable estimate', columns: ['Service', 'Ask about'], rows: [
      ['Lockout', 'What the visit and opening include, and when extra work would need approval.'],
      ['Rekey or replace', 'How many locks and keys are included, and whether new hardware or repair is needed.'],
      ['Car key replacement', 'The part, blade cutting, programming, verification and whether a working key is available.'],
      ['Commercial door', 'Whether the fault is in the lock, the door alignment or another component, and who can assess any rated opening.'],
    ]},
    sections: [
      ["Count the work in units", "One front door might have two keyed cylinders. A request for three doors could therefore involve more than three locks. Count the cylinders, desired keys and any parts you already own before comparing two offers."],
      ["Clarify the minimum charge", "Ask whether the service visit is included in the labor figure or added to it. If another person might bring a spare, ask when a cancellation charge would apply. Write down what is payable if no work goes ahead."],
      ["Agree on a point to pause", "If a repair turns into a replacement, ask for a revised total before approving the part. Keep the itemized receipt with the model information so you can identify the hardware later."],
    ],
    es: {
      title: "Cómo comparar presupuestos de cerrajería móvil",
      summary: "Dos presupuestos pueden parecer muy distintos si uno incluye la visita y el otro solo indica la mano de obra. Compare el mismo trabajo en ambos.",
      service: ['Contactar para consultar un presupuesto', '/contact'],
      related: [['Reemplazo de llaves de auto', '/services/key-replacement'], ['Cambio de combinación de cerraduras', '/services/lock-rekeying']],
      comparison: { caption: 'Preguntas para comparar presupuestos', columns: ['Servicio', 'Qué preguntar'], rows: [
        ['Apertura', 'Qué incluye la visita y cuándo se solicitaría su aprobación para trabajo adicional.'],
        ['Cambio de combinación o cerradura', 'Cuántas cerraduras y llaves incluye, y si hacen falta piezas nuevas.'],
        ['Llave de auto', 'Si incluye el repuesto, corte, programación y prueba de funciones.'],
      ]},
      sections: [
        ["Cuente los cilindros y las copias", "Una sola puerta puede llevar una cerradura en la manija y un cerrojo aparte. Indique cuántos cilindros quiere cambiar y con cuántas llaves desea quedarse al final."],
        ["Aclare el costo de la visita", "Pregunte si el desplazamiento se descuenta del trabajo o se cobra por separado. Si un familiar va en camino con una copia, averigüe hasta qué momento puede cancelar sin costo."],
        ["Si cambia el trabajo, revise el total", "Cuando una reparación requiera sustituir una pieza, pida el nuevo importe antes de autorizarla. Guarde el recibo detallado y la referencia del modelo instalado por si necesita otro repuesto."],
      ],
    },
  },
  {
    slug: 'lockout-what-to-do',
    title: "Who can help with a routine lockout?",
    summary: "Locked out of a car, apartment complex or workplace? Find out who can let you in, what your coverage includes and when to call a locksmith.",
    category: 'Emergency', service: urgent,
    related: [['Vehicle lockout guidance', '/blog/what-to-do-when-locked-out-of-car'], ['Home lockout guidance', '/blog/what-to-do-when-locked-out-of-house'], pricing],
    sections: [
      ["Which door is blocking you?", "Use this checklist for routine lockouts when everyone is safe. From a safe spot, check the entrance name or parking level. A map pin can send help to the front office when you are actually at the back gate. Write down the nearest sign and the name of the street you came in on."],
      ["Car door locked? Check your coverage before booking a visit", "If you already use the manufacturer’s app, look for remote unlock. With a rental, use the assistance number on the agreement. For your own car, ask your roadside provider whether it must dispatch the locksmith itself. Some plans require approval before you hire anyone. Tell them whether the key is on the seat or missing entirely. Getting the door open only solves the first problem."],
      ["At a gate or apartment lobby, ask which entrance your pass covers", "Try the resident intercom or call the number posted at the entrance. Tell management the gate name and what the reader displayed. If a replacement fob opens the lobby but the garage rejects it, ask whether parking access was transferred. Once you reach your apartment, check whether the lease includes an after-hours key service and what it costs."],
      ["At work, check who can authorize entry", "Call the shift lead or building security. Ask whether a supervisor can meet you with a spare and whether your badge works outside normal hours. If the building is open but your suite is locked, confirm who can approve a locksmith visit and be present to show authorization."],
      ["Before a locksmith heads out", "Name the exact door and say what you need afterward. For example, “My car is in the garage on level two. I have access to the garage, but my only key is in the trunk.” Ask what proof to have ready, whether that access is possible for your vehicle and what the quoted amount covers. If roadside assistance is already sending someone, confirm cancellation before booking a second visit."],
    ],
    es: {
      title: "¿A quién llamar si se quedó afuera?",
      summary: "Primero ubique el acceso que falla y averigüe quién lo administra. Puede ahorrarse una visita si el problema es una credencial vencida.",
      service: ['Aperturas de emergencia de domingo a viernes', '/services/emergency-lockout-service'],
      related: [['Factores que afectan el precio', '/tips/locksmith-pricing-factors'], ['Contacto de servicio móvil', '/contact']],
      sections: [
        ["Distinga la entrada común de la privada", "Si la tarjeta no abre el portón del garaje, consulte al administrador antes de pedir que le abran el apartamento. Una tarjeta desactivada y una cerradura dañada se resuelven de manera distinta."],
        ["Revise la asistencia disponible", "En un auto alquilado, consulte las instrucciones de la agencia. Si está frente al negocio, localice al encargado de las llaves. En una vivienda alquilada, pregunte si hay servicio de apertura y cuánto cuesta."],
        ["Piense en lo que necesitará al entrar", "Si dejó una copia adentro, puede bastar con abrir. Si perdió la única llave del auto, también necesitará arrancarlo. Aclare qué resultado necesita para que le indiquen qué cubre la visita."],
      ],
    },
  },
  {
    slug: 'rental-lock-changes',
    title: "How to document a rental lock change",
    summary: "Give the owner and tenant a clear record of what changed, who approved it and how many keys were handed over.",
    category: 'Residential', service: home, related: [['Compare rekeying and replacement', '/blog/rekeying-vs-changing-locks-difference'], ['Residential lock rekeying', '/services/lock-rekeying']], sources: [rekey],
    sections: [
      ["Separate permission from scheduling", "Check the lease and ask the authorized property contact for written instructions. List the exact doors and who will pay. If permission is disputed, pause the change until responsibility and authorization are clear."],
      ["Record the starting condition", "With permission, photograph existing trim damage and note any latch that was already sticking. Avoid including key cuts or access codes in photos. Ask where removed hardware should be returned."],
      ["Make a handover receipt", "Record the date, door label, number of copies and recipient. Test the authorized keys with the door open. Keep the receipt separate from the keys and send it only to the appropriate parties."],
    ],
  },
  {
    slug: 'business-key-handover',
    title: "A key return checklist for employee departures",
    summary: "Reconcile the keys that were issued with the ones returned. A missing cabinet key calls for a different response from a missing building master.",
    category: 'Commercial', service: business, related: [['Master-key system planning', '/tips/master-key-system-architecture'], ['Commercial door latching problems', '/tips/commercial-door-latch-alignment']], sources: [exits],
    sections: [
      ["Build a return row", "Use an internal key ID, holder, issue date, return date and initials. Include spare sets from company vehicles or shift drawers. Keep the key-to-door reference separate from the tag carried by employees."],
      ["Check every type of credential", "Returning a brass key does not retire an individual keypad code, mobile credential or alarm permission. Have the authorized administrator review each system and record which access was withdrawn."],
      ["Resolve each exception", "For a missing key, identify affected doors from the restricted register. Ask management to prioritize sensitive rooms and arrange any approved cylinder changes. Verify that the next shift has a tested set before closing the record."],
    ],
  },
  {
    slug: 'how-to-extract-broken-key',
    title: "A key snapped in the lock. Should you try to remove it?",
    summary: "A loose piece on the ground is worth keeping. A fragment still inside the cylinder is best left undisturbed until it can be removed without pushing it farther in.",
    category: 'Emergency', service: urgent, related: [['Lock repair', '/services/lock-repair'], ['Key stuck or hard to turn in the ignition', '/tips/failing-car-ignition-symptoms']],
    sections: [
      ["Account for the pieces", "Collect anything that fell free. Lay the pieces beside an intact spare on a flat surface without inserting either into the lock. A missing tip can explain why the spare stops short."],
      ["Leave the opening clear", "Avoid glue, wire and a second key. Adhesive can bond moving parts together, and probing can leave the fragment beyond reach. If the door is already open, avoid shutting yourself out while arranging help."],
      ["Find out why the key broke", "Recall whether the blade was bent, the lock had become stiff or the door needed lifting to close. Ask for the mechanism to be checked after extraction before using a newly cut key."],
    ],
  },
  {
    slug: 'transponder-car-key-programming-guide',
    title: "What does the chip in a car key actually do?",
    summary: "A transponder helps the vehicle recognize an authorized key. The blade, door buttons and starting authorization can work independently.",
    category: 'Automotive', service: auto, related: [compatibility, ['What affects car key programming cost?', '/blog/how-much-does-car-key-programming-cost']], sources: [ford, toyota],
    sections: [
      ["Read the three results separately", "A correctly cut blade may turn the door cylinder. A radio remote may operate the central locks. Neither result proves the vehicle has accepted the starting credential. Note the exact security indicator or message if one appears."],
      ["Compare with a recognized key", "If a known working key starts the same vehicle normally, the new key deserves a compatibility and enrollment check. If both fail together, avoid buying a third key until the vehicle side has been assessed."],
      ["Use the instructions for your vehicle", "Check the owner’s manual for the number of working keys required for any supported owner procedure. If the prerequisites are missing, stop. Generic button sequences for remote locks may have nothing to do with engine authorization."],
    ],
  },
  {
    slug: 'how-to-fix-sticking-door-lock',
    title: "How to narrow down a sticking door lock",
    summary: "Compare the key, inside turn and door position one at a time. You may be able to identify the fault without removing any hardware.",
    category: 'Residential', service: ['Lock repair', '/services/lock-repair'], related: [['When to rekey or replace a lock', '/blog/rekeying-vs-changing-locks-difference'], ['Deadbolt replacement considerations', '/tips/high-security-vs-standard-deadbolts']],
    sections: [
      ["Start with a clean key", "Wipe loose dirt off the blade with a dry cloth. Compare it with a less-used copy. If only one catches, put that copy aside. Stop if either blade is bent or starts to flex."],
      ["Check for pressure from the frame", "With the door open, operate the inside turn gently and retract the bolt fully. If it runs smoothly there but catches during normal closing, look for a shiny rub mark on the frame plate. Check for a folded mat or loose debris at the sill."],
      ["Skip the household oil", "Look up the lock model before adding anything to the cylinder. Follow only the maker’s maintenance instructions. If the turn binds even in open air, or the door has dropped, arrange repair before a key snaps."],
    ],
  },
  {
    slug: 'smart-lock-dead-battery-override',
    title: "Smart lock battery dead? How to restore normal operation",
    summary: "Check the exact model before using backup power. Some locks accept external power, others use a physical key, and the wrong procedure can erase your settings.",
    category: 'Residential', service: ['Lock and security hardware service', '/services/security-hardware'], related: [home, ['Emergency lockout guidance', '/tips/lockout-what-to-do']],
    sections: [
      ["If you are outside", "Find the model in your app or purchase receipt. Look up the manufacturer’s instructions for a depleted battery. Use only an authorized backup key or the specified backup power method with your own credential. Avoid a factory reset."],
      ["If you can reach the battery compartment", "Keep the door open. Replace the whole set with fresh batteries of the type specified for that model. Match each polarity mark and check that the cover sits flat. Stop if you find leakage or damaged contacts."],
      ["Test before closing", "Operate the lock with the door open if the manual permits. Retract the bolt completely. If the motor struggles only with the door shut, inspect for rubbing at the frame before assuming another set of batteries will help."],
    ],
  },
  {
    slug: 'high-security-vs-standard-deadbolts',
    title: "Standard or high-security deadbolt? Compare the features",
    summary: "Separate three buying decisions. How durable is the hardware, who can order a spare and will the lock fit the door?",
    category: 'Residential', service: ['Lock installation', '/services/lock-installation'], related: [['Rekeying or changing the locks', '/blog/rekeying-vs-changing-locks-difference'], home], sources: [rekey],
    sections: [
      ["Define what you want to improve", "For frequent use, compare published ratings for the exact model and the same test standard. If uncontrolled copying is the concern, ask how the supplier verifies authorization for additional keys. A product name alone answers neither question."],
      ["Check the replacement process", "Ask where future keys can be made, what proof is needed and whether another authorized person can order them. Account for the cost and wait for an extra key when comparing two products."],
      ["Inspect the supporting frame", "Look for cracked wood, loose trim or a bolt that barely enters the frame. Resolve a poor fit before paying for upgraded hardware. Check building restrictions and the manufacturer’s door measurements before placing an order."],
    ],
  },
  {
    slug: 'commercial-door-latch-alignment',
    title: "How to document a commercial latch alignment problem",
    summary: "A few observations can help a door technician distinguish a strike alignment issue from a closing-speed or hardware problem.",
    category: 'Commercial', service: business, related: [['Commercial door lock repair', '/blog/storefront-door-will-not-latch-or-lock'], ['Employee key handover', '/tips/business-key-handover']], sources: [exits, fire],
    sections: [
      ["Locate the contact mark", "During a normal closing cycle, watch from outside the swing path. Afterward, look for fresh marks above or below the opening in the strike plate. A mark gives a direction to investigate without proving which component moved."],
      ["Record the conditions", "Compare a quiet period with a busy one. Note whether the latch misses only when another entrance opens or when the building ventilation changes. A short video of the door without customers in view can help show intermittent behavior."],
      ["Protect the exit function", "Report any impairment to the person responsible for the building immediately. Leave rated hardware, panic devices and closer settings to qualified personnel. Keep exit routes usable throughout the repair."],
    ],
  },
  {
    slug: 'master-key-system-architecture',
    title: "How to plan a master key system by access role",
    summary: "Sketch a permission table before choosing cylinders. It is easier to remove an unnecessary permission on paper than after keys are issued.",
    category: 'Commercial', service: business, related: [['Business key handover', '/tips/business-key-handover'], ['Commercial door latching problems', '/tips/commercial-door-latch-alignment']],
    sections: [
      ["Start with a blank grid", "Write room names across the top and job roles down the side. Mark only required intersections. A cleaner may need the lobby and supply room while a records clerk needs the lobby and file room."],
      ["Read the columns as well as the rows", "Look down the file room column to check every role with access. If a temporary worker needs only one room, identify that exception separately instead of assigning a broad supervisor key."],
      ["Plan for a lost key", "For each role, count the doors affected if that key disappears. Review the broadest permissions with management. Keep the approved matrix private and have a locksmith evaluate whether existing cylinders can support the plan."],
    ],
  },
  {
    slug: 'failing-car-ignition-symptoms',
    title: "Is the ignition wearing out or is the key failing?",
    summary: "Track a pattern across several uses. Which key was involved, where did it catch and did the engine crank? These clues help separate mechanical wear from a starting fault.",
    category: 'Automotive', service: auto, related: [compatibility, ['Why a key may not turn', '/blog/why-wont-car-key-turn-in-ignition']], sources: [ford, toyota],
    sections: [
      ["Compare the history of both keys", "If the everyday key has gradually become harder to insert while a rarely used spare works smoothly, ask for a blade inspection. Trouble with both keys at the same point can indicate wear inside the cylinder."],
      ["Record the stage where it fails", "Separate difficulty inserting, rotating or removing the key from a normal turn followed by silence or cranking. Record any dash warning exactly. Starting trouble after a full turn can involve systems outside the lock."],
      ["Stop before the key breaks", "A key that needs bending pressure or repeatedly sticks on removal deserves prompt attention. Avoid repeated attempts and keep the vehicle safely parked. Ask about mechanical inspection for binding or vehicle diagnosis for electrical symptoms."],
    ],
  },
];
