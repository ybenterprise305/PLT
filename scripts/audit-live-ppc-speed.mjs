// Read-only production-page browser timing audit. Runs from GitHub Actions runner.
// Lab observations only, not field Core Web Vitals or PageSpeed Insights scores.
import { chromium, devices } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const slugs = [
'car-key-replacement','lost-car-keys','car-key-fob-programming','ignition-repair',
'car-lockout','house-lockout','emergency-locksmith','truck-lockout','safe-lockout',
'storage-unit-lockout','broken-key-extraction','lock-rekeying','lock-change',
'lock-repair','deadbolt-installation','smart-lock-installation','commercial-locksmith'];
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const results=[];
const specs=[{name:'mobile',viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},
{name:'desktop',viewport:{width:1440,height:900},deviceScaleFactor:1,isMobile:false,hasTouch:false}];
try{
for(const spec of specs){
 const context=await browser.newContext({...spec,userAgent:spec.name==='mobile'?devices['iPhone 13'].userAgent:undefined});
 for(let i=0;i<slugs.length;i+=3){
  await Promise.all(slugs.slice(i,i+3).map(async slug=>{
   const url='https://prolocksmith-tech.com/lp/'+slug+'/';
   const page=await context.newPage();
   await page.addInitScript(()=>{
     window.__speed={lcp:0,cls:0};
     try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__speed.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});}catch{}
     try{new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__speed.cls+=e.value;}).observe({type:'layout-shift',buffered:true});}catch{}
   });
   try{
    const t=Date.now();
    const response=await page.goto(url,{waitUntil:'load',timeout:45000});
    await page.waitForTimeout(1700);
    const data=await page.evaluate(()=>{
      const nav=performance.getEntriesByType('navigation')[0];
      const paint=performance.getEntriesByType('paint');
      const fcp=paint.find(x=>x.name==='first-contentful-paint')?.startTime??null;
      const resources=performance.getEntriesByType('resource');
      return {fcp_ms:fcp,lcp_ms:window.__speed?.lcp??null,cls:window.__speed?.cls??null,
        ttfb_ms:nav?.responseStart??null,domcontentloaded_ms:nav?.domContentLoadedEventEnd??null,
        load_ms:nav?.loadEventEnd??null,resource_count:resources.length,
        transfer_kib:Math.round(resources.reduce((a,x)=>a+(x.transferSize||0),0)/1024),
        hero_image_loaded:!!document.querySelector('.paid-hero-image img')?.complete,
        hero_natural_width:document.querySelector('.paid-hero-image img')?.naturalWidth||0,
        h1:document.querySelector('h1')?.textContent?.trim()||''};
    });
    const row={slug,device:spec.name,status:response?.status()??null,elapsed_ms:Date.now()-t,...data};
    results.push(row);
    console.log(JSON.stringify(row));
   }catch(e){const row={slug,device:spec.name,error:String(e)};results.push(row);console.log(JSON.stringify(row));}
   finally{await page.close();}
  }));
 }
 await context.close();
}
}finally{await browser.close();}
await mkdir('reports',{recursive:true});
const output={source:'live production via GitHub Actions Chromium',at:new Date().toISOString(),caveats:'Unthrottled GitHub-runner lab, not PSI Lighthouse scoring, field INP or representative mobile network',results};
await writeFile('reports/ppc-live-speed.json',JSON.stringify(output,null,2));
const markdown=['# Live PPC performance sweep','',output.at,'','Unthrottled GitHub Actions Chromium browser. These timings are not PageSpeed Insights scores or CrUX field metrics.','',
'| Page | Device | HTTP | FCP ms | LCP ms | CLS | Load ms | Transfer KiB |',
'|---|---|---:|---:|---:|---:|---:|---:|'];
for(const r of results.sort((a,b)=>a.slug.localeCompare(b.slug)||a.device.localeCompare(b.device))){
 markdown.push(`| ${r.slug} | ${r.device} | ${r.status||r.error||'error'} | ${Math.round(r.fcp_ms||0)} | ${Math.round(r.lcp_ms||0)} | ${(r.cls??0).toFixed(3)} | ${Math.round(r.load_ms||0)} | ${r.transfer_kib??'-'} |`);
}
await writeFile('reports/ppc-live-speed.md',markdown.join('\n'));
if(process.env.GITHUB_STEP_SUMMARY){const {appendFile}=await import('node:fs/promises');await appendFile(process.env.GITHUB_STEP_SUMMARY,markdown.join('\n'));}
if(results.length!==34||results.some(r=>r.error||r.status!==200||!r.hero_image_loaded||r.hero_natural_width===0))process.exitCode=1;
