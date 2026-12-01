import {Gestures,Latch,features,inMenuZone} from './engine.mjs';
const ok=(v,m)=>{if(!v)throw Error(m)},r=[];let e,a,t;const f=(x=.8,y=.2,pinch=.7,open=true)=>({x,y,px:x,py:y,pinch,open,scale:.15});function feed(ms,v,target=null){for(let i=0;i<ms;i+=50){t+=50;e.step(t,v,target)}}function test(n,fn){a=[];t=0;e=new Gestures(x=>a.push(x));feed(400,null);fn();r.push(n)}
test('50 openings and closings; held palms never repeat',()=>{for(let i=0;i<50;i++){feed(1800,f());feed(1200,f());ok(e.menu,'open');feed(400,null);feed(1800,f());ok(!e.menu,'close');feed(400,null)}ok(a.length===100,'count')});
test('100 short gestures ignored',()=>{for(let i=0;i<100;i++){feed(1000,f());feed(400,null)}ok(!a.length,'short')});
test('8 hours simulated non-command feature streams',()=>{for(let i=0;i<576000;i++){t+=50;e.step(t,f(.2+i%17*.025,.5+i%8*.03,.15+i%9*.07,i%3===0))}ok(!a.length,'false')});
test('unstable palm ignored',()=>{for(let i=0;i<100;i++)feed(300,f(i%2?.74:.91,.2));ok(!e.menu,'moving')});
test('tracking gap resets hold',()=>{feed(1000,f());t+=600;e.step(t,f());feed(1800,f());ok(!e.menu,'gap');feed(400,null);feed(1800,f());ok(e.menu,'rearm')});
test('held pinch ignored until released',()=>{e.setMenu(true,t);feed(600,f(.5,.5,.15,false),'a');ok(!a.some(x=>x.type==='SELECT'),'held');feed(400,f(.5,.5,.8,false));feed(600,f(.5,.5,.15,false),'a');ok(a.filter(x=>x.type==='SELECT').length===1,'select')});
test('100 exact selections with release',()=>{e.setMenu(true,t);for(let i=0;i<100;i++){feed(400,f(.5,.5,.8,false));feed(400,f(.5,.5,.15,false),'m'+i);feed(400,f(.5,.5,.15,false),'m'+i);ok(a.filter(x=>x.type==='SELECT').at(-1)?.target==='m'+i,'target')}ok(a.filter(x=>x.type==='SELECT').length===100,'count')});
test('changing target resets dwell',()=>{e.setMenu(true,t);feed(400,f(.5,.5,.8,false));feed(100,f(.5,.5,.1,false),'a');feed(100,f(.5,.5,.1,false),'b');feed(100,f(.5,.5,.1,false),'a');ok(!a.some(x=>x.type==='SELECT'),'cross')});
test('timeout',()=>{e.setMenu(true,t);feed(16000,null);ok(!e.menu,'timeout')});
test('multiple hands rejected',()=>ok(features({landmarks:[[],[]]})===null,'multiple'));
test('pinch cancel and rearm',()=>{let p=new Latch();ok(!p.step(f(.5,.5,.1,false)),'unarmed');p.step(f());ok(p.step(f(.5,.5,.1,false))==='press','press');ok(!p.step(f(.5,.5,.1,false)),'repeat');ok(p.step(null)==='cancel','cancel');ok(!p.step(f(.5,.5,.1,false)),'loss');p.step(f());ok(p.step(f(.5,.5,.1,false))==='press','again')});
test('open palm only in declared camera zone',()=>{ok(inMenuZone(f(.75,.32)),'inside');ok(!inMenuZone(f(.67,.32))&&!inMenuZone(f(.8,.40))&&!inMenuZone(f(.8,.2,.2,false)),'outside')});
test('malformed hand coordinates rejected',()=>ok(features({landmarks:[Array(21).fill({x:NaN,y:0})]})===null,'malformed'));
console.log(JSON.stringify({pass:r.length,scope:'synthetic features only',tests:r}));
