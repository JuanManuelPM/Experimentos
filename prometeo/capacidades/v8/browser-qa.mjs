import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const id=process.argv[2]||'encuentro',out='prometeo/capacidades/v8/qa-out/'+id;await fs.mkdir(out,{recursive:true});
const b=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const r={id,status:'FAIL',errors:[],network:[]};p.on('pageerror',e=>r.errors.push(e.message));p.on('requestfailed',x=>r.network.push(x.url()+': '+x.failure()?.errorText));
try{await p.goto('http://127.0.0.1:8765/prometeo/capacidades/v8/?scene='+id,{waitUntil:'domcontentloaded'});
const frame=p.frameLocator('#frame');await p.waitForFunction(()=>!!window.__prometeoGallery?.().child,null,{timeout:90000});
await frame.getByRole('button',{name:'Reproducir'}).waitFor({timeout:60000});
if(['encuentro','voz','nix'].includes(id))await p.waitForFunction(()=>!!window.__prometeoGallery?.().child?.avatar,null,{timeout:180000});
await frame.getByRole('button',{name:'Reproducir'}).click();
await p.waitForFunction(id=>{const q=window.__prometeoGallery?.().child;if(!q)return false;if(id==='encuentro')return q.faceEvidence>=8&&q.audioTime>.5&&q.mouth>.015;if(id==='voz')return q.audioTime>.5&&q.mouth>.015;if(id==='cuerpo')return q.bodySamples?.length>=12&&q.bodySamples.slice(-12).filter(s=>s.valid&&s.bones===8&&s.inFrame&&s.angleError<35&&s.maxAngle<85).length>=9;if(id==='escucha')return q.categories?.length>0;if(id==='transcripcion')return q.transcript?.trim().length>3;if(id==='profundidad')return q.depth>=2&&q.depthBackend==='wasm';return q.found>=3},id,{timeout:240000});
r.result=await p.evaluate(()=>window.__prometeoGallery());await p.screenshot({path:out+'/result.png'});if(id==='cuerpo'){for(let k=0;k<4;k++){await p.waitForTimeout(550);await p.screenshot({path:out+'/pose-'+k+'.png'})}}if(id==='encuentro'){await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>window.__prometeoGallery?.().id==='rostro',null,{timeout:30000});r.navigation=true}r.status='PASS';
}catch(e){r.error=e.message;r.last=await p.evaluate(()=>window.__prometeoGallery?.()).catch(()=>null);await p.screenshot({path:out+'/failure.png'}).catch(()=>{})}
finally{console.log(JSON.stringify(r));await fs.writeFile(out+'/report.json',JSON.stringify(r,null,2));await b.close()}if(r.status!=='PASS')process.exitCode=1;
