import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const out='prometeo/capacidades/v4/qa-out';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));
let report={status:'FAIL',errors,slides:[]};
try{
 await page.goto('http://127.0.0.1:8765/prometeo/capacidades/v4/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.__prometeoQA?.().avatar==='luna',null,{timeout:180000});
 await page.screenshot({path:out+'/01-neutral.png'});
 for(let i=0;i<2;i++){
  await page.getByRole('button',{name:'Reproducir'}).click();
  await page.waitForFunction(()=>{const q=window.__prometeoQA?.();return q?.found>=5&&!q.busy},null,{timeout:180000});
  const q=await page.evaluate(()=>window.__prometeoQA());
  report.slides.push(q);
  await page.screenshot({path:out+'/0'+(i+2)+'-tracking.png'});
  await page.getByRole('button',{name:'Pausar'}).click();
  await page.keyboard.press('ArrowRight');
 }
 report.status='PASS';
}catch(e){report.error=e.message;await page.screenshot({path:out+'/failure.png'}).catch(()=>{})}
finally{await fs.writeFile(out+'/report.json',JSON.stringify(report,null,2));await browser.close()}
if(report.status!=='PASS')process.exitCode=1;
