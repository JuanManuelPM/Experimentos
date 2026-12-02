import {clamp,event} from '../../../shared/events.mjs';
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y});
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const mul=(a,s)=>({x:a.x*s,y:a.y*s});
export class OneEuro {
 constructor({minCutoff=1.5,beta=.015,dCutoff=1}={}){Object.assign(this,{minCutoff,beta,dCutoff});this.reset()}
 reset(p=null,t=null){this.value=p?{...p}:null;this.raw=p?{...p}:null;this.t=t;this.velocity={x:0,y:0}}
 alpha(fc,dt){return 1/(1+1/(2*Math.PI*fc*dt))}
 step(p,t){if(!this.value||this.t===null||t<=this.t||t-this.t>250){this.reset(p,t);return {...p}}const dt=(t-this.t)/1000,der=mul(sub(p,this.raw),1/dt),a=this.alpha(this.dCutoff,dt);this.velocity=add(mul(this.velocity,1-a),mul(der,a));const k=this.alpha(this.minCutoff+this.beta*Math.hypot(this.velocity.x,this.velocity.y),dt);this.value=add(mul(this.value,1-k),mul(p,k));this.raw={...p};this.t=t;return {...this.value}}
}
export function observation(landmarks,{width=1920,height=1080,aspect=4/3,mirror=true,t,id='hand',category=null}={}){
 if(!Array.isArray(landmarks)||landmarks.length!==21||!landmarks.every(point)||!Number.isFinite(t))return null;
 const p=i=>({x:(mirror?1-landmarks[i].x:landmarks[i].x)*width,y:landmarks[i].y*height});
 const distance=(a,b)=>Math.hypot((landmarks[a].x-landmarks[b].x)*aspect,landmarks[a].y-landmarks[b].y);
 const scale=distance(0,9);if(scale<.035)return null;
 const palm=mul([0,5,9,13,17].map(p).reduce(add,{x:0,y:0}),.2),axis=add(p(5),mul(sub(p(6),p(5)),2.4));
 return {id,t,index:p(8),palm,axis,pinch:distance(4,8)/scale,scale,category,width,height}
}
export class HandEngine {
 constructor({close=.28,open=.46,onset=.42,dwellMs=80,lossMs=180,clickRadius=10,filter={},strategy='hybrid',targetResolver=null,closingMs=350}={}){if(!(close<onset&&onset<open))throw Error('invalid pinch hysteresis');Object.assign(this,{close,open,onset,dwellMs,lossMs,clickRadius,strategy,targetResolver,closingMs});this.filter=new OneEuro(filter);this.reset()}
 reset(){this.state='unarmed';this.last=null;this.pos=null;this.stable=null;this.stableTarget=null;this.anchor=null;this.palmStart=null;this.since=null;this.target=null;this.moved=0;this.offset={x:0,y:0};this.filter.reset()}
 step(s,t=s?.t){if(!Number.isFinite(t))throw Error('timestamp required');const out=[],send=(type,payload)=>out.push(event('hands',type,t,payload));if(this.last!==null&&t<this.last)throw Error('out-of-order hand sample');
 const valid=s&&point(s.index)&&point(s.palm)&&Number.isFinite(s.pinch);if(!valid||(this.last!==null&&t-this.last>this.lossMs)){if(this.state==='held')send('pointer.cancel',{point:this.pos,target:this.target,reason:'tracking-loss'});this.reset();if(!valid)return out}
 this.last=t;const raw=this.strategy==='palm'?s.palm:this.strategy==='axis'?(s.axis||s.index):s.index;const p=this.strategy==='raw'?{...raw}:this.filter.step(raw,t);const bound=v=>({x:clamp(v.x,0,(s.width||1920)-1),y:clamp(v.y,0,(s.height||1080)-1)});
 if(this.state==='unarmed'){this.pos=bound(p);if(s.pinch>=this.open){this.state='hover';this.stable={...this.pos};this.stableTarget=this.targetResolver?this.targetResolver(this.pos):s.targetId??null}}
 else if(this.state==='hover'){if(s.pinch<=this.onset){this.state='closing';this.anchor={...(this.stable||this.pos||p)};this.palmStart={...s.palm};this.target=this.stableTarget;this.since=t;this.pos={...this.anchor};}else{this.offset=mul(this.offset,.75);this.pos=bound(add(p,this.offset));this.stable={...this.pos};this.stableTarget=this.targetResolver?this.targetResolver(this.pos):s.targetId??null}}
 else if(this.state==='closing'){this.pos={...this.anchor};if(s.pinch>=this.open){this.state='hover';this.offset=sub(this.pos,p);this.stable={...this.pos};this.stableTarget=this.targetResolver?this.targetResolver(this.pos):s.targetId??null;}else if(t-this.since>this.closingMs){this.state='unarmed';this.anchor=null;this.target=null;}else if(s.pinch<=this.close&&t-this.since>=this.dwellMs){this.state='held';this.palmStart={...s.palm};this.moved=0;send('pointer.down',{point:{...this.anchor},target:this.target})}}
 else if(this.state==='held'){if(s.pinch>=this.open){const q={...this.pos};send('pointer.up',{point:q,target:this.target});if(this.moved<=this.clickRadius)send('pointer.click',{point:q,target:this.target});this.state='hover';this.offset=sub(q,p);this.stable=q;this.stableTarget=this.targetResolver?this.targetResolver(q):s.targetId??null;this.anchor=this.target=null;}else{const next=bound(add(this.anchor,sub(s.palm,this.palmStart)));this.moved=Math.max(this.moved,dist(next,this.anchor));this.pos=next;send('pointer.drag',{point:{...next},target:this.target})}}
 if(this.pos)send('pointer.move',{point:{...this.pos},state:this.state});return out}
}
export class DualPinch {
 constructor({dwellMs=180,lossMs=180}={}){this.dwellMs=dwellMs;this.lossMs=lossMs;this.reset()}
 reset(){this.armed=false;this.anchor=null;this.active=false;this.last=null}
 step(pair,t){const out=[];const emit=(type,payload)=>out.push(event('hands',type,t,payload));if(this.last!==null&&t<this.last)throw Error('out-of-order pair');if(!pair||this.last!==null&&t-this.last>this.lossMs){if(this.active)emit('transform.cancel',{});this.reset();if(!pair)return out}this.last=t;
 if(!Array.isArray(pair)||pair.length!==2||pair.some(p=>!point(p.palm)||!Number.isFinite(p.pinch))){if(this.active)emit('transform.cancel',{});this.reset();return out}const [a,b]=[...pair].sort((x,y)=>x.palm.x-y.palm.x),d=dist(a.palm,b.palm),angle=Math.atan2(b.palm.y-a.palm.y,b.palm.x-a.palm.x),center=mul(add(a.palm,b.palm),.5);
 if(a.pinch>=.46&&b.pinch>=.46){if(this.active)emit('transform.end',{});this.armed=true;this.active=false;this.anchor=null;return out}
 if(a.pinch>.28||b.pinch>.28||d<20){if(this.active)emit('transform.cancel',{});this.armed=false;this.anchor=null;this.active=false;return out}
 if(!this.armed)return out;if(!this.anchor){this.anchor={d,angle,t};return out}if(!this.active){if(t-this.anchor.t<this.dwellMs)return out;this.active=true;emit('transform.start',{center});return out}
 emit('transform.change',{center,scale:clamp(d/this.anchor.d,.25,4),angle:Math.atan2(Math.sin(angle-this.anchor.angle),Math.cos(angle-this.anchor.angle))});return out}
}
