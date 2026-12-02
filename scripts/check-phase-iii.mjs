import assert from 'node:assert/strict';
import { build } from 'esbuild';

// Bundle the TypeScript catalog for execution without changing production routes.
const output=await build({
  entryPoints:['src/data/vehicleLookup.ts'],
  bundle:true,platform:'node',format:'esm',write:false,logLevel:'silent'
});
const {evaluateVehicle,modelsFor,YEAR_OPTIONS,ALL_MAKES}=await import(
  'data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].contents).toString('base64')
);
function check(year,make,model,expectedCategory,expectedStatus){
  const res=evaluateVehicle({year,make,model});
  assert.equal(res.category,expectedCategory,year+' '+make+' '+model);
  assert.equal(res.status,expectedStatus,year+' '+make+' '+model);
  assert(res.headline.includes(''+year)||year==="I'm not sure");
  assert(res.detail.includes('Call'));
}
assert.equal(YEAR_OPTIONS[0],'2027');
assert.equal(YEAR_OPTIONS[27],'2000');
assert(YEAR_OPTIONS.includes('1999 or older'));
assert(YEAR_OPTIONS.includes("I'm not sure"));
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
console.log('Phase III catalog and classification: 16 assertions/conditions passed');
