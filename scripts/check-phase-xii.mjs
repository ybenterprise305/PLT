import assert from 'node:assert/strict';
import { validateCsv, summarize, REQUIRED } from './phase-xii-measure.mjs';

const header=REQUIRED.join(',');
const valid=[
  '2026-11-23,google_ads_search,automotive,broward,100,14,12,10,8,6,5,150000,19000,52000,28000',
  '2026-11-23,google_organic,residential,palm_beach,50,7,5,4,3,2,2,43000,7000,16000,0'
];
const rows=validateCsv(header+'\n'+valid.join('\n')+'\n');
assert.equal(rows.length,2);
const result=summarize(rows);
assert.equal(result.totals.completed_jobs,7);
assert.equal(result.totals.revenue_cents,193000);
assert.equal(result.derived.connected_rate_pct,82.35);
assert.equal(result.derived.dispatch_rate_pct,72.73);
assert.equal(result.derived.contribution_cents,71000);
assert.equal(result.derived.cost_per_completed_job_cents,5600);
assert.equal(result.derived.cost_per_qualified_call_cents,3500);
assert.equal(result.derived.revenue_per_qualified_call_cents,17545.45);
assert.equal(result.derived.return_on_ad_spend,5.36);
assert.equal(result.has_real_world_verification,false);
const unknown=validateCsv(header+'\n2026-11-23,unknown,unknown,unknown,10,2,,,,,,,,,\n');
assert.equal(summarize(unknown).derived.connected_rate_pct,null);
assert.equal(summarize(unknown).totals.revenue_cents,null);
assert.equal(summarize(unknown).totals.sessions,10);
assert.equal(summarize(unknown).derived.return_on_ad_spend,null);
assert.equal(summarize(rows.slice(1)).derived.return_on_ad_spend,null);
assert.deepEqual(validateCsv([header, valid[0].replace(',100,', ',"100",')].join('\r\n')),rows.slice(0,1));

for(const [name,csv] of Object.entries({
  extra_personal_identifier:header+',customer_phone\n'+valid[0]+',5550107',
  unknown_channel:header+'\n'+valid[0].replace('google_ads_search','whatsapp'),
  duplicate:header+'\n'+valid[0]+'\n'+valid[0],
  invalid_week:header+'\n'+valid[0].replace('2026-11-23','2026-11-24'),
  invalid_calendar_date:header+'\n'+valid[0].replace('2026-11-23','2026-13-23'),
  negative_value:header+'\n'+valid[0].replace(',150000,',',-1,'),
  invalid_funnel:header+'\n'+valid[0].replace(',12,10,8,6,5,',',12,10,11,6,5,'),
  invalid_funnel_across_unknown:header+'\n'+valid[0].replace(',12,10,8,6,5,',',12,,13,6,5,'),
  malformed_quote:header+'\n'+valid[0].replace(',100,',',10"0",'),
  merged_header_columns:header.replace('week_start,channel','week_start|channel')+'\n'+valid[0],
  bad_cents:header+'\n'+valid[0].replace(',150000,',',1500.50,'),
  positive_revenue_without_jobs:header+'\n'+valid[0].replace(',6,5,150000,',',6,0,150000,')
})){
  assert.throws(()=>validateCsv(csv),Error,name);
}
assert.deepEqual(validateCsv(header+'\n'+valid[0].replace('google_ads_search','unknown'))[0].channel,'unknown');
assert.equal(summarize(rows).data_type,'aggregate_observation_only');
assert.throws(()=>summarize([{...rows[0],sessions:Number.MAX_SAFE_INTEGER},rows[1]]),/sessions total exceeds safe integer/);
assert.throws(()=>summarize([{...rows[0],parts_cents:Number.MAX_SAFE_INTEGER,revenue_cents:0}]),/Contribution exceeds safe integer/);
console.log('Phase XII aggregate-only reporting: valid, missing, rejected PII, cohort consistency and rate tests passed.');
