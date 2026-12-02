/**
 * Phase III: offline, self-contained vehicle lookup catalog.
 * This deliberately does not call APIs, store user submissions, or track events.
 * Catalog models are recognition aids, not a claim of complete manufacturer coverage.
 * Unknown models/manufacturers can always be typed; uncertain cases request confirmation.
 */
export const MAKE_MODELS: Record<string, readonly string[]> = {
  Acura:["Integra","TLX","ILX","MDX","RDX","NSX","TSX"],
  "Alfa Romeo":["Giulia","Stelvio","Tonale","4C"],
  "Aston Martin":["DB11","DB12","DBX","Vantage","Vanquish"],
  Audi:["A3","A4","A5","A6","A7","A8","Q3","Q4 e-tron","Q5","Q6 e-tron","Q7","Q8","Q8 e-tron","e-tron","e-tron GT","TT","R8"],
  Bentley:["Bentayga","Continental GT","Flying Spur","Mulsanne"],
  BMW:["2 Series","3 Series","4 Series","5 Series","7 Series","8 Series","X1","X2","X3","X4","X5","X6","X7","XM","i3","i4","i5","i7","iX","iX1"],
  Buick:["Encore","Encore GX","Enclave","Envision","Rendezvous","Regal","LaCrosse","LeSabre","Park Avenue"],
  Cadillac:["Escalade","CT4","CT5","XT4","XT5","XT6","Lyriq","Optiq","Vistiq","Celestiq","DeVille","Seville","CTS","ATS","SRX"],
  Chevrolet:["Silverado","Colorado","Equinox","Traverse","Tahoe","Suburban","Malibu","Camaro","Corvette","Trax","Trailblazer","Blazer","Bolt EV","Bolt EUV","Equinox EV","Blazer EV","Silverado EV","Spark EV","Volt","Impala","Cruze","Sonic"],
  Chrysler:["300","PT Cruiser","Crossfire","Pacifica","Voyager","Town & Country","200","Sebring"],
  Dodge:["Charger","Challenger","Durango","Hornet","Journey","Grand Caravan","Ram 1500","Dakota","Charger Daytona"],
  Ferrari:["296","488","F8 Tributo","Portofino","Roma","SF90 Stradale","Purosangue"],
  Fiat:["500","500e","500X","500L","124 Spider"],
  Fisker:["Ocean","Karma"],
  Ford:["F-150","F-150 Lightning","F-250","F-350","Ranger","Maverick","Explorer","Escape","Expedition","Excursion","Escape Hybrid","Edge","EcoSport","Bronco","Bronco Sport","Mustang","Mustang Mach-E","Transit","E-Transit","Fusion","Focus","Fiesta","Taurus","Crown Victoria","Ford GT"],
  Genesis:["G70","G80","G90","GV60","GV70","GV80","Electrified G80","Electrified GV70"],
  GMC:["Sierra 1500","Sierra 2500HD","Canyon","Terrain","Acadia","Yukon","Hummer EV Pickup","Hummer EV SUV","Sierra EV","Savana"],
  Honda:["Accord","Civic","CR-V","HR-V","Pilot","Passport","Odyssey","Ridgeline","Fit","Insight","Prologue","Element","S2000","Clarity","Clarity Electric"],
  Geo:["Metro","Prizm","Tracker","Storm"],
  Hummer:["H2","H3","H1"],
  Hyundai:["Elantra","Sonata","Tucson","Santa Fe","Palisade","Kona","Kona Electric","Ioniq","Ioniq Electric","Ioniq 5","Ioniq 6","Ioniq 9","Venue","Santa Cruz","Veloster"],
  Infiniti:["Q50","Q60","QX50","QX55","QX60","QX80","G35","G37","FX35","JX35"],
  Jaguar:["F-Pace","E-Pace","I-Pace","XF","XE","XJ","F-Type"],
  Isuzu:["Amigo","Ascender","Axiom","i-280","i-290","i-350","i-370","Rodeo","Trooper","VehiCROSS"],
  Jeep:["Wrangler","Grand Cherokee","Cherokee","Compass","Renegade","Gladiator","Wagoneer","Grand Wagoneer","Wagoneer S","Avenger","Recon"],
  Kia:["Rio","Optima","Forte","K4","K5","Soul","Soul EV","Seltos","Sportage","Sorento","Telluride","Carnival","Niro","Niro EV","EV3","EV4","EV5","EV6","EV9"],
  Lamborghini:["Huracan","Urus","Aventador","Revuelto"],
  "Land Rover":["Range Rover","Range Rover Sport","Range Rover Evoque","Range Rover Velar","Defender","Discovery","Discovery Sport","LR4"],
  Lexus:["IS","ES","GS","LS","UX","NX","RX","GX","LX","RC","LC","RZ","CT","LFA"],
  Lincoln:["Navigator","Aviator","Corsair","Nautilus","MKZ","MKC","MKX","Continental"],
  Lotus:["Emira","Evija","Eletre","Emeya"],
  Lucid:["Air","Gravity"],
  "Karma Automotive":["Revero","GS-6"],
  Maserati:["Ghibli","Grecale","Levante","Quattroporte","GranTurismo","GranCabrio","Folgore"],
  Mazda:["Mazda3","Mazda6","CX-3","CX-30","CX-5","CX-50","CX-70","CX-90","MX-5 Miata","MX-30","RX-8","MPV","Tribute"],
  McLaren:["570S","600LT","650S","720S","750S","Artura","GT","GTS","P1"],
  "Mercedes-Benz":["C-Class","E-Class","S-Class","A-Class","CLA","GLA","GLB","GLC","GLE","GLS","G-Class","Sprinter","EQB","EQA","EQC","EQE","EQS","EQE SUV","EQS SUV","G 580 with EQ Technology"],
  Mercury:["Grand Marquis","Marauder","Milan","Mariner","Mountaineer","Sable"],
  Mini:["Cooper","Countryman","Clubman","Cooper Electric","Countryman Electric","Aceman"],
  Mitsubishi:["Outlander","Outlander Sport","Eclipse Cross","Mirage","Lancer","Lancer Evolution","Galant","Eclipse","Endeavor","Montero","i-MiEV"],
  Nissan:["Altima","Sentra","Maxima","Versa","Rogue","Rogue Sport","Kicks","Murano","Pathfinder","Armada","Frontier","Titan","Leaf","Ariya","350Z","370Z","Z","GT-R","Juke","Xterra","Murano CrossCabriolet"],
  Oldsmobile:["Alero","Aurora","Bravada","Cutlass","Intrigue","Silhouette"],
  Polestar:["1","2","3","4","5"],
  Pontiac:["G6","G8","Grand Prix","Grand Am","Firebird","Bonneville","Vibe","Solstice"],
  Plymouth:["Breeze","Neon","Prowler","Voyager"],
  Porsche:["911","Cayenne","Macan","Macan Electric","Panamera","Taycan","Boxster","Cayman","718"],
  Ram:["1500","2500","3500","ProMaster","ProMaster City","1500 REV"],
  Rivian:["R1T","R1S","R2","R3"],
  "Rolls-Royce":["Ghost","Phantom","Cullinan","Wraith","Spectre"],
  "Scout Motors":["Traveler","Terra"],
  Saab:["9-3","9-5","9-7X"],
  Saturn:["Aura","Ion","Vue","Outlook","Sky","S-Series"],
  Scion:["tC","xB","xD","FR-S","iA","iM"],
  Smart:["Fortwo","EQ Fortwo"],
  Subaru:["Outback","Forester","Crosstrek","Impreza","Legacy","Ascent","WRX","BRZ","Solterra"],
  Suzuki:["Grand Vitara","SX4","Kizashi","Forenza","XL7"],
  Tesla:["Model 3","Model S","Model X","Model Y","Cybertruck","Roadster"],
  Toyota:["Camry","Corolla","RAV4","Highlander","Grand Highlander","Tacoma","Tundra","4Runner","Sequoia","Sienna","Prius","Crown","bZ4X","bZ","bZ Woodland","C-HR","Land Cruiser","GR86","Supra","Avalon","Yaris"],
  Volkswagen:["Jetta","Passat","Golf","e-Golf","GTI","Golf R","Tiguan","Atlas","Taos","Beetle","Arteon","ID.4","ID. Buzz","ID.7","Touareg"],
  Volvo:["XC40","XC60","XC90","S60","S90","V60","V90","C40 Recharge","XC40 Recharge","EX30","EX60","EX40","EX90","EC40"],
  VinFast:["VF 6","VF 7","VF 8","VF 9"]
};

export const UNCERTAIN = "I'm not sure";
export const LEGACY_YEAR = "1999 or older";
export const OTHER = "Other (type)";

export const YEAR_OPTIONS = [
  ...Array.from({length:28},(_,i)=>String(2027-i)),
  LEGACY_YEAR,
  UNCERTAIN
] as const;
export const ALL_MAKES = [...Object.keys(MAKE_MODELS).sort((a,b)=>a.localeCompare(b)),OTHER,UNCERTAIN];

export type VehicleSelection = {year:string; make:string; model:string};
export type LookupResult = {status:"supported"|"check"; headline:string; detail:string; category:string; vehicle:string; parts:string[]};

const EV_BRANDS = new Set(["Tesla","Rivian","Lucid","VinFast"]);
const EV_MODELS:Record<string,readonly string[]> = {
  Audi:["Q4 e-tron","Q6 e-tron","Q8 e-tron","e-tron","e-tron GT"],
  BMW:["i3","i4","i5","i7","iX","iX1"],
  Cadillac:["Lyriq","Optiq","Vistiq","Celestiq"],
  Chevrolet:["Bolt EV","Bolt EUV","Equinox EV","Blazer EV","Silverado EV","Spark EV"],
  Fiat:["500e"],
  Ford:["F-150 Lightning","Mustang Mach-E","E-Transit"],
  Genesis:["GV60","Electrified G80","Electrified GV70"],
  GMC:["Hummer EV Pickup","Hummer EV SUV","Sierra EV"],
  Honda:["Prologue","Clarity Electric"],
  Hyundai:["Kona Electric","Ioniq Electric","Ioniq 5","Ioniq 6","Ioniq 9"],
  Jaguar:["I-Pace"],
  Kia:["Niro EV","Soul EV","EV3","EV4","EV5","EV6","EV9"],
  Lotus:["Evija","Eletre","Emeya"],
  Maserati:["Folgore"],
  Mazda:["MX-30"],
  "Mercedes-Benz":["EQB","EQA","EQC","EQE","EQS","EQE SUV","EQS SUV","G 580 with EQ Technology"],
  Mini:["Cooper Electric","Countryman Electric","Aceman"],
  Mitsubishi:["i-MiEV"],
  Nissan:["Leaf","Ariya"],
  Polestar:["2","3","4","5"],
  Porsche:["Macan Electric","Taycan"],
  Ram:["1500 REV"],
  "Rolls-Royce":["Spectre"],
  Smart:["EQ Fortwo"],
  Subaru:["Solterra"],
  Toyota:["bZ4X","bZ","bZ Woodland"],
  Volkswagen:["e-Golf","ID.4","ID. Buzz","ID.7"],
  Volvo:["C40 Recharge","XC40 Recharge","EX30","EX40","EX60","EX90","EC40"],
  Jeep:["Wagoneer S","Recon"]
};
// GM VATS/Pass-Key availability varies by actual vehicle equipment and year.
// A cautious older-GM referral is preferable to an invented trim-level diagnosis.
const POTENTIAL_VATS = new Set(["Buick","Cadillac","Chevrolet","Oldsmobile","Pontiac"]);
const SPECIALTY_MODELS: Record<string, readonly string[]> = {
  Acura:["NSX"], Chevrolet:["Corvette"], Ford:["Ford GT"], Lexus:["LFA"],
  Mitsubishi:["Lancer Evolution"], Nissan:["GT-R","350Z","370Z","Z"],
  Toyota:["Supra"], Polestar:["1"],
};
const SPECIALTY = new Set([
  "Alfa Romeo","Aston Martin","Bentley","Ferrari","Fisker","Hummer","Jaguar",
  "Karma Automotive","Lamborghini","Land Rover","Lotus","Maserati","McLaren",
  "Porsche","Rolls-Royce","Saab","Scout Motors","Smart",
]);
const AMBIGUOUS_POWERTRAIN: Record<string, readonly string[]> = {
  Honda:["Clarity"], Hyundai:["Ioniq"], Jeep:["Avenger"], Mini:["Countryman"],
  Volvo:["XC40"], Dodge:["Charger Daytona"],
};
const DEFAULT_DETAIL = "We cut and program compatible keys at your location. Call now for more information and to get a technician on the way.";
const CHECK_DETAIL = "Call now for more information so we can confirm the best key solution for your vehicle.";

function normalized(value: string) {
  return value.trim().replace(/\s+/g, " ").slice(0, 100);
}

const makesByName = new Map(Object.keys(MAKE_MODELS).map(make => [make.toLowerCase(), make]));
function canonicalMake(make: string) {
  return makesByName.get(normalized(make).toLowerCase());
}

export function modelsFor(make: string): readonly string[] {
  return MAKE_MODELS[canonicalMake(make) ?? ""] ?? [];
}

export function evaluateVehicle(selection: VehicleSelection, { manual = false } = {}): LookupResult {
  const year = normalized(selection.year);
  const make = normalized(selection.make);
  const model = normalized(selection.model);
  const knownMake = canonicalMake(make);
  const knownModel = modelsFor(make).find(value => value.toLowerCase() === model.toLowerCase());
  const parts = [year, knownMake ?? make, knownModel ?? model].filter(Boolean);
  const vehicle = parts.filter(value => value !== UNCERTAIN).join(" ") || "your vehicle";
  let category = "mainstream";

  if (!YEAR_OPTIONS.includes(year as typeof YEAR_OPTIONS[number]) || !make || !model ||
      year === UNCERTAIN || make === UNCERTAIN || model === UNCERTAIN) category = "uncertain";
  else if (manual || !knownMake || !knownModel) category = "unlisted";
  else if (year === LEGACY_YEAR) category = "legacy-unknown";
  else if (AMBIGUOUS_POWERTRAIN[knownMake]?.includes(knownModel)) category = "powertrain-uncertain";
  else if (EV_BRANDS.has(knownMake) || EV_MODELS[knownMake]?.includes(knownModel)) category = "battery-electric";
  else if (POTENTIAL_VATS.has(knownMake) && Number(year) <= 2005) category = "possible-vats";
  else if (SPECIALTY.has(knownMake) || SPECIALTY_MODELS[knownMake]?.includes(knownModel)) category = "specialty";
  else if (year === "2027") category = "new-model-year";

  if (category !== "mainstream") {
    return { status: "check", category, vehicle, parts, headline: "Call to confirm key service for " + vehicle + ".", detail: CHECK_DETAIL };
  }
  return { status: "supported", category, vehicle, parts, headline: "Yes — we can help make a key for your " + vehicle + ".", detail: DEFAULT_DETAIL };
}
