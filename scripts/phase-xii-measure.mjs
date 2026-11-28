// Phase XII: aggregate-only measurement validation. Never accepts or exports customer-level records.
import fs from 'node:fs';
import path from 'node:path';

export const METRICS = ['sessions','phone_clicks','inbound_calls','connected_calls','qualified_calls','dispatched_jobs','completed_jobs','revenue_cents','parts_cents','technician_cents','ad_spend_cents'];
export const DIMENSIONS = ['week_start','channel','service','region'];
export const REQUIRED = [...DIMENSIONS,...METRICS];
export const ALLOWED_CHANNELS = new Set(['google_ads_search','google_lsa','google_organic','google_business_profile','bing_organic','referral','direct','social','other','unknown']);
export const ALLOWED_SERVICES = new Set(['automotive','residential','commercial','emergency','mixed','unknown']);
export const ALLOWED_REGIONS = new Set(['miami_dade','broward','palm_beach','other','unknown']);

// Source-agnostic counts can be unknown. A zero must mean a verified zero, not an absent integration.
// Each row represents ONE call-received-week cohort tracked through a common, documented as-of date.
// No deduplication or client-level attribution is attempted in this script.
export function parseCsv(text) {
  const rows=[]; let row=[],field='',quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(quoted){
      if(ch==='"' && text[i+1]==='"'){field+='"';i++;}
      else if(ch==='"')quoted=false;
      else field+=ch;
    }else if(ch==='"')quoted=true;
    else if(ch===','){row.push(field);field='';}
    else if(ch==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}
    else field+=ch;
  }
  if(quoted)throw new Error('Unterminated CSV quote');
  if(field.length||row.length){row.push(field.replace(/\r$/,''));rows.push(row);}
  return rows.filter(row=>row.some(x=>x.trim())).map(row=>row.map(x=>x.trim()));
}
function integer(value,column,rowNumber) {
  if(value==='')return null;
  if(!/^\d+$/.test(value))throw new Error('Row '+rowNumber+': '+column+' must be nonnegative whole number of events or cents, or blank for unknown');
  const number=Number(value);
  if(!Number.isSafeInteger(number))throw new Error('Row '+rowNumber+': '+column+' exceeds safe integer range');
  return number;
}
export function validateCsv(content){
  const [header,...rows]=parseCsv(content);
  if(!header || header.join('|')!==REQUIRED.join('|')) throw new Error('CSV header must match exactly the approved aggregate columns; personal identifiers and extra columns are prohibited');
  const keys=new Set();
  const validated=rows.map((columns,i)=>{
    const n=i+2;
    if(columns.length!==REQUIRED.length)throw new Error('Row '+n+': unexpected column count');
    const record=Object.fromEntries(REQUIRED.map((name,j)=>[name,columns[j]]));
    if(!/^\d{4}-\d{2}-\d{2}$/.test(record.week_start) || new Date(record.week_start+'T00:00:00Z').toISOString().slice(0,10)!==record.week_start || new Date(record.week_start+'T00:00:00Z').getUTCDay()!==1)
      throw new Error('Row '+n+': week_start must be valid ISO Monday date');
    for(const [column,allowed] of [['channel',ALLOWED_CHANNELS],['service',ALLOWED_SERVICES],['region',ALLOWED_REGIONS]]){
      if(!allowed.has(record[column]))throw new Error('Row '+n+': unsupported '+column+' value');
    }
    const key=DIMENSIONS.map(k=>record[k]).join('|');
    if(keys.has(key))throw new Error('Row '+n+': duplicate dimension combination');
    keys.add(key);
    for(const metric of METRICS)record[metric]=integer(record[metric],metric,n);
    // Funnel checks apply only to the call cohort, not web clicks or sessions.
    const funnel=['inbound_calls','connected_calls','qualified_calls','dispatched_jobs','completed_jobs'];
    for(let j=1;j<funnel.length;j++){
      const a=record[funnel[j-1]],b=record[funnel[j]];
      if(a!=null&&b!=null&&b>a)throw new Error('Row '+n+': '+funnel[j]+' exceeds '+funnel[j-1]+' for same call cohort');
    }
    if(record.completed_jobs===0 && record.revenue_cents!=null && record.revenue_cents>0)
      throw new Error('Row '+n+': positive collected job revenue with zero completed jobs; reconcile the cohort');
    return record;
  });
  if(!validated.length)throw new Error('At least one aggregate row is required');
  return validated;
}
export function summarize(rows){
  const totals={};
  for(const metric of METRICS){
    // Unknown metric in any input row => overall is unknown, not artificially zero.
    totals[metric]=rows.some(row=>row[metric]===null) ? null : rows.reduce((sum,row)=>sum+row[metric],0);
  }
  const rate=(num,den)=>num===null||den===null||den===0?null:Number((100*num/den).toFixed(2));
  const divide=(num,den)=>num===null||den===null||den===0?null:Number((num/den).toFixed(2));
  return {
    data_type:'aggregate_observation_only',
    has_real_world_verification:false, // source/account auditing performed independently
    rows:rows.length,
    weeks:[...new Set(rows.map(row=>row.week_start))].sort(),
    totals,
    derived:{
      connected_rate_pct:rate(totals.connected_calls,totals.inbound_calls),
      qualified_rate_pct:rate(totals.qualified_calls,totals.connected_calls),
      completion_rate_pct:rate(totals.completed_jobs,totals.dispatched_jobs),
      cost_per_qualified_call_cents:divide(totals.ad_spend_cents,totals.qualified_calls),
      cost_per_completed_job_cents:divide(totals.ad_spend_cents,totals.completed_jobs),
      contribution_cents:[totals.revenue_cents,totals.parts_cents,totals.technician_cents,totals.ad_spend_cents].every(x=>x!==null)
        ? totals.revenue_cents-totals.parts_cents-totals.technician_cents-totals.ad_spend_cents : null
    },
    caveats:[
      'A phone_click is click intent only; never equate it with an inbound or connected call.',
      'Channel attribution and join accuracy must be verified in source accounts and the dispatch system.',
      'Rows are aggregated call-received-week cohorts with shared as-of date; late completed jobs require refreshed cohorts.',
      'Blank values mean unknown. 0 requires verified source-backed zero. Cross-channel totals require deduplication upstream.',
      'No customer names, phone numbers, call IDs, addresses, click IDs, recordings or ticket identifiers are accepted.'
    ]
  };
}

if(process.argv[1] && path.resolve(process.argv[1])===path.resolve(new URL(import.meta.url).pathname)){
  const input=process.argv[2];
  if(!input)throw new Error('Usage: node scripts/phase-xii-measure.mjs <approved-aggregate.csv> [output.json]');
  const rows=validateCsv(fs.readFileSync(input,'utf8'));
  const result=summarize(rows);
  const output=process.argv[3];
  if(output)fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
  else console.log(JSON.stringify(result,null,2));
}
