/**
 * Phase III: offline, self-contained vehicle lookup catalog.
 * This deliberately does not call APIs, store user submissions, or track events.
 * Catalog models are recognition aids, not a claim of complete manufacturer coverage.
 * Unknown models/manufacturers can always be typed; uncertain cases request confirmation.
 */
export const MAKE_MODELS: Record<string, readonly string[]> = {
  Acura:["Integra","TLX","ILX","MDX","RDX","NSX","TSX"],
  Alfa Romeo:["Giulia","Stelvio","Tonale","4C"],
  Audi:["A3","A4","A5","A6","A7","A8","Q3","Q4 e-tron","Q5","Q6 e-tron","Q7","Q8","Q8 e-tron","e-tron","e-tron GT","TT","R8"],
  Bentley:["Bentayga","Continental GT","Flying Spur","Mulsanne"],
  BMW:["2 Series","3 Series","4 Series","5 Series","7 Series","8 Series","X1","X2","X3","X4","X5","X6","X7","XM","i3","i4","i5","i7","iX","iX1"],
  Buick:["Encore","Encore GX","Enclave","Envision","Regal","LaCrosse","LeSabre","Park Avenue"],
  Cadillac:["Escalade","CT4","CT5","XT4","XT5","XT6","Lyriq","Optiq","Vistiq","Celestiq","DeVille","Seville","CTS","ATS","SRX"],
  Chevrolet:["Silverado","Colorado","Equinox","Traverse","Tahoe","Suburban","Malibu","Camaro","Corvette","Trax","Trailblazer","Blazer","Bolt EV","Bolt EUV","Equinox EV","Blazer EV","Silverado EV","Spark EV","Impala","Cruze","Sonic"],
  Chrysler:["300","Pacifica","Voyager","Town & Country","200","Sebring"],
  Dodge:["Charger","Challenger","Durango","Hornet","Journey","Grand Caravan","Ram 1500","Dakota","Charger Daytona"],
  Fiat:["500","500e","500X","124 Spider"],
  Fisker:["Ocean","Karma"],
  Ford:["F-150","F-150 Lightning","F-250","F-350","Ranger","Maverick","Explorer","Escape","Expedition","Edge","Bronco","Bronco Sport","Mustang","Mustang Mach-E","Transit","E-Transit","Fusion","Focus","Fiesta","Taurus"],
  Genesis:["G70","G80","G90","GV60","GV70","GV80","Electrified G80","Electrified GV70"],
  GMC:["Sierra 1500","Sierra 2500HD","Canyon","Terrain","Acadia","Yukon","Hummer EV Pickup","Hummer EV SUV","Savana"],
  Honda:["Accord","Civic","CR-V","HR-V","Pilot","Passport","Odyssey","Ridgeline","Fit","Insight","Prologue","Element","S2000"],
  Hummer:["H2","H3","H1"],
  Hyundai:["Elantra","Sonata","Tucson","Santa Fe","Palisade","Kona","Kona Electric","Ioniq","Ioniq 5","Ioniq 6","Ioniq 9","Venue","Santa Cruz","Veloster"],
  Infiniti:["Q50","Q60","QX50","QX55","QX60","QX80","G35","G37","FX35","JX35"],
  Jaguar:["F-Pace","E-Pace","I-Pace","XF","XE","XJ","F-Type"],
  Jeep:["Wrangler","Grand Cherokee","Cherokee","Compass","Renegade","Gladiator","Wagoneer","Grand Wagoneer","Avenger","Recon"],
  Kia:["Forte","K4","K5","Soul","Seltos","Sportage","Sorento","Telluride","Carnival","Niro","Niro EV","EV3","EV4","EV5","EV6","EV9"],
  Lamborghini:["Huracan","Urus","Aventador","Revuelto"],
  Land Rover:["Range Rover","Range Rover Sport","Range Rover Evoque","Range Rover Velar","Defender","Discovery","Discovery Sport","LR4"],
  Lexus:["IS","ES","GS","LS","UX","NX","RX","GX","LX","RC","LC","RZ","CT"],
  Lincoln:["Navigator","Aviator","Corsair","Nautilus","MKZ","MKC","MKX","Continental"],
  Lotus:["Emira","Evija","Eletre","Emeya"],
  Lucid:["Air","Gravity"],
  Maserati:["Ghibli","Grecale","Levante","Quattroporte","GranTurismo","GranCabrio","Folgore"],
  Mazda:["Mazda3","Mazda6","CX-3","CX-30","CX-5","CX-50","CX-70","CX-90","MX-5 Miata","MX-30"],
  "Mercedes-Benz":["C-Class","E-Class","S-Class","A-Class","CLA","GLA","GLB","GLC","GLE","GLS","G-Class","Sprinter","EQB","EQA","EQC","EQE","EQS","EQE SUV","EQS SUV","G 580 with EQ Technology"],
  Mercury:["Grand Marquis","Milan","Mariner","Mountaineer","Sable"],
  Mini:["Cooper","Countryman","Clubman","Cooper Electric","Aceman"],
  Mitsubishi:["Outlander","Outlander Sport","Eclipse Cross","Mirage","Lancer","Galant","i-MiEV"],
  Nissan:["Altima","Sentra","Maxima","Versa","Rogue","Rogue Sport","Kicks","Murano","Pathfinder","Armada","Frontier","Titan","Leaf","Ariya","370Z","Z","Juke"],
  Oldsmobile:["Alero","Aurora","Bravada","Cutlass","Intrigue","Silhouette"],
  Polestar:["1","2","3","4","5"],
  Pontiac:["G6","G8","Grand Prix","Grand Am","Firebird","Bonneville","Vibe","Solstice"],
  Porsche:["911","Cayenne","Macan","Macan Electric","Panamera","Taycan","Boxster","Cayman","718"],
  Ram:["1500","2500","3500","ProMaster","ProMaster City","1500 REV"],
  Rivian:["R1T","R1S","R2","R3"],
  Rolls-Royce:["Ghost","Phantom","Cullinan","Wraith","Spectre"],
  Saab:["9-3","9-5","9-7X"],
  Saturn:["Aura","Ion","Vue","Outlook","Sky","S-Series"],
  Scion:["tC","xB","xD","FR-S","iA","iM"],
  Smart:["Fortwo","EQ Fortwo"],
  Subaru:["Outback","Forester","Crosstrek","Impreza","Legacy","Ascent","WRX","BRZ","Solterra"],
  Suzuki:["Grand Vitara","SX4","Kizashi","Forenza","XL7"],
  Tesla:["Model 3","Model S","Model X","Model Y","Cybertruck","Roadster"],
  Toyota:["Camry","Corolla","RAV4","Highlander","Grand Highlander","Tacoma","Tundra","4Runner","Sequoia","Sienna","Prius","Crown","bZ4X","bZ","C-HR","Land Cruiser","GR86","Supra","Avalon","Yaris"],
  Volkswagen:["Jetta","Passat","Golf","GTI","Golf R","Tiguan","Atlas","Taos","Beetle","Arteon","ID.4","ID. Buzz","ID.7","Touareg"],
  Volvo:["XC40","XC60","XC90","S60","S90","V60","V90","C40 Recharge","EX30","EX40","EX90","EC40"],
  VinFast:["VF 6","VF 7","VF 8","VF 9"]
};

export const YEAR_OPTIONS = [
  ...Array.from({length:28},(_,i)=>String(2027-i)),
  "1999 or older",
  "I'm not sure"
] as const;
export const UNCERTAIN = "I'm not sure";
export const OTHER = "Other (type)";
export const ALL_MAKES = [...Object.keys(MAKE_MODELS).sort((a,b)=>a.localeCompare(b)),OTHER,UNCERTAIN];

export type VehicleSelection = {year:string; make:string; model:string};
export type LookupResult = {status:"supported"|"check"; headline:string; detail:string; category:string; vehicle:string};

const EV_BRANDS = new Set(["Tesla","Rivian","Lucid","Polestar","VinFast"]);
const EV_MODELS:Record<string,readonly string[]> = {
  Audi:["Q4 e-tron","Q6 e-tron","Q8 e-tron","e-tron","e-tron GT"],
  BMW:["i3","i4","i5","i7","iX","iX1"],
  Cadillac:["Lyriq","Optiq","Vistiq","Celestiq"],
  Chevrolet:["Bolt EV","Bolt EUV","Equinox EV","Blazer EV","Silverado EV","Spark EV"],
  Dodge:["Charger Daytona"],
  Fiat:["500e"],
  Ford:["F-150 Lightning","Mustang Mach-E","E-Transit"],
  Genesis:["GV60","Electrified G80","Electrified GV70"],
  GMC:["Hummer EV Pickup","Hummer EV SUV"],
  Honda:["Prologue"],
  Hyundai:["Kona Electric","Ioniq 5","Ioniq 6","Ioniq 9"],
  Jaguar:["I-Pace"],
  Kia:["Niro EV","EV3","EV4","EV5","EV6","EV9"],
  Lotus:["Evija","Eletre","Emeya"],
  Maserati:["Folgore"],
  Mazda:["MX-30"],
  "Mercedes-Benz":["EQB","EQA","EQC","EQE","EQS","EQE SUV","EQS SUV","G 580 with EQ Technology"],
  Mini:["Cooper Electric","Aceman"],
  Mitsubishi:["i-MiEV"],
  Nissan:["Leaf","Ariya"],
  Porsche:["Macan Electric","Taycan"],
  Ram:["1500 REV"],
  "Rolls-Royce":["Spectre"],
  Smart:["EQ Fortwo"],
  Subaru:["Solterra"],
  Toyota:["bZ4X","bZ"],
  Volkswagen:["ID.4","ID. Buzz","ID.7"],
  Volvo:["C40 Recharge","EX30","EX40","EX90","EC40"]
};
// GM VATS/Pass-Key availability varies by actual vehicle equipment and year.
// A cautious older-GM referral is preferable to an invented trim-level diagnosis.
const POTENTIAL_VATS = new Set(["Buick","Cadillac","Chevrolet","Oldsmobile","Pontiac"]);
const SPECIALTY_MODELS: Record<string, readonly string[]> = {Acura:["NSX"],Chevrolet:["Corvette"],Ford:["Ford GT"],Nissan:["370Z","Z"],Toyota:["Supra"]};
const SPECIALTY = new Set(["Alfa Romeo","Bentley","Ferrari","Fisker","Hummer","Jaguar","Lamborghini","Land Rover","Lotus","Maserati","Porsche","Rolls-Royce","Saab","Smart"]);
const DEFAULT_DETAIL = "We come to your location for mobile car key cutting and programming. Call now to arrange service and confirm the right key for your vehicle.";
const CHECK_DETAIL = "Our team can check the key type and programming options for your exact vehicle. Call to confirm service.";

function normalized(v:string):string {return v.trim().replace(/\s+/g," ").slice(0,100);}
function canonicalMake(raw:string):string|undefined {return Object.keys(MAKE_MODELS).find(m=>m.toLowerCase()===normalized(raw).toLowerCase());}
export function modelsFor(make:string):readonly string[] {return MAKE_MODELS[canonicalMake(make)||""]||[];}
export function evaluateVehicle(selection:VehicleSelection):LookupResult {
  const year=normalized(selection.year), make=normalized(selection.make), model=normalized(selection.model);
  const knownMake=canonicalMake(make);
  const knownModel=knownMake&&modelsFor(knownMake).find(x=>x.toLowerCase()===model.toLowerCase());
  const vehicle=[year!==UNCERTAIN?year:"",make!==UNCERTAIN?make:"",model!==UNCERTAIN?model:""].filter(Boolean).join(" ")||"your vehicle";
  let category="mainstream";
  if(!year||!make||!model||!YEAR_OPTIONS.includes(year as typeof YEAR_OPTIONS[number])||year===UNCERTAIN||make===UNCERTAIN||model===UNCERTAIN)category="uncertain";
  else if(year==="1999 or older")category="legacy-unknown";
  else if(!knownMake||!knownModel)category="unlisted";
  else if(EV_BRANDS.has(knownMake)||EV_MODELS[knownMake]?.some(m=>m.toLowerCase()===knownModel.toLowerCase()))category="battery-electric";
  else if(POTENTIAL_VATS.has(knownMake)&&Number(year)<=2005)category="possible-vats";
  else if(SPECIALTY.has(knownMake)||SPECIALTY_MODELS[knownMake]?.includes(knownModel))category="specialty";
  if(category!=="mainstream")return {status:"check",category,vehicle,headline:"Let's confirm key service for "+vehicle+".",detail:CHECK_DETAIL};
  return {status:"supported",category,vehicle,headline:"Yes — we can help make a key for your "+vehicle+".",detail:DEFAULT_DETAIL};
}
