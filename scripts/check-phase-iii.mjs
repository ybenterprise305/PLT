import assert from 'node:assert/strict';
import { build } from 'esbuild';

// Bundle the TypeScript catalog for execution without changing production routes.
const output=await build({
  entryPoints:['src/data/vehicleLookup.ts'],
  bundle:true,platform:'node',format:'esm',write:false,logLevel:'silent'
});
const {evaluateVehicle,modelsFor,YEAR_OPTIONS,ALL_MAKES,MAKE_MODELS,LEGACY_YEAR,UNCERTAIN}=await import(
  'data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].contents).toString('base64')
);
function check(year,make,model,expectedCategory,expectedStatus){
  const res=evaluateVehicle({year,make,model});
  assert.equal(res.category,expectedCategory,year+' '+make+' '+model);
  assert.equal(res.status,expectedStatus,year+' '+make+' '+model);
  assert(res.headline.includes(year)||year===UNCERTAIN);
  assert(res.detail.includes('Call'));
}
assert.deepEqual(YEAR_OPTIONS,[...Array.from({length:28},(_,index)=>String(2027-index)),LEGACY_YEAR,UNCERTAIN]);
assert(ALL_MAKES.includes('Tesla')&&ALL_MAKES.includes('Rivian')&&ALL_MAKES.includes('Lucid'));
assert(!ALL_MAKES.includes('BYD'));
assert(modelsFor('Toyota').includes('Camry'));
assert(!modelsFor('Toyota').includes('Civic'));
check('2022','Toyota','Camry','mainstream','supported');
check('2021','Honda','Civic','mainstream','supported');
check('2025','Tesla','Model Y','battery-electric','check');
check('2025','Rivian','R1S','battery-electric','check');
check('2025','Lucid','Air','battery-electric','check');
check('2025','Ford','F-150 Lightning','battery-electric','check');
check('2025','Ford','F-150','mainstream','supported');
check('2024','Hyundai','Ioniq 5','battery-electric','check');
check('2001','Cadillac','DeVille','possible-vats','check');
check('1999 or older','Chevrolet','Impala','legacy-unknown','check');
check('2020','Lamborghini','Urus','specialty','check');
check('2020','Toyota','Unlisted model','unlisted','check');
check('2020','BYD','Atto 3','unlisted','check');
check("I'm not sure",'Honda','Accord','uncertain','check');
check('2020',"I'm not sure",'Accord','uncertain','check');
check('2020','Honda',"I'm not sure",'uncertain','check');
check('2024','Volvo','XC40 Recharge','battery-electric','check');
check('2024','GMC','Sierra EV','battery-electric','check');
check('2024','Jeep','Wagoneer S','battery-electric','check');
check('2020','Volkswagen','e-Golf','battery-electric','check');
check('2022','Hyundai','Ioniq','powertrain-uncertain','check');
check('2024','Dodge','Charger Daytona','powertrain-uncertain','check');
check('2020','Polestar','1','specialty','check');
check('2024','Nissan','GT-R','specialty','check');
check('2024','Ferrari','296','specialty','check');
check('2027','Honda','Civic','new-model-year','check');
check('2022','  toyota ',' camry ','mainstream','supported');
check('2025','Toyota','Accord','unlisted','check');
for (const make of ALL_MAKES) assert(make.toLowerCase() !== 'byd');
for (const models of Object.values(MAKE_MODELS)) assert.equal(new Set(models).size,models.length);
assert.equal(evaluateVehicle({year:'2022',make:'Toyota',model:'Camry'},{manual:true}).status,'check');
assert.equal(evaluateVehicle({year:'2022',make:'',model:'Camry'}).status,'check');
console.log(JSON.stringify({makes:Object.keys(MAKE_MODELS).length,modelEntries:Object.values(MAKE_MODELS).flat().length,years:YEAR_OPTIONS.length,classification:'passed'}));
