// Geometry is evaluated in image space with aspect-corrected distances.
// The open-palm fallback requires four extended, straight fingers, upright wrist axis and separated thumb/index.
export function features(r,aspect=4/3){
 if(r?.landmarks?.length!==1)return null;
 const p=r.landmarks[0];if(p.length!==21||!p.every(q=>Number.isFinite(q.x)&&Number.isFinite(q.y)))return null;
 const c=r.gestures?.[0]?.[0],xy=i=>[p[i].x*aspect,p[i].y],d=(a,b)=>Math.hypot((p[a].x-p[b].x)*aspect,p[a].y-p[b].y);
 const s=Math.max(.035,d(0,9)),pinch=d(4,8)/s;
 const straight=(m,j,k,t)=>{const a=xy(m),b=xy(j),v=xy(k),z=xy(t);const u=[b[0]-a[0],b[1]-a[1]],w=[z[0]-b[0],z[1]-b[1]];const cosine=(u[0]*w[0]+u[1]*w[1])/(Math.hypot(...u)*Math.hypot(...w)+1e-8);return cosine>.72&&d(m,t)>d(m,j)*1.6&&d(0,t)>d(0,k)*1.06};
 const extended=[[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].filter(a=>straight(...a)).length;
 const upright=p[0].y-p[12].y>s*.55;
 const classified=c?.categoryName==='Open_Palm'&&c.score>=.62;
 const geometric=extended===4&&upright&&pinch>.55;
 const open=(classified&&extended>=3&&upright&&pinch>.46)||geometric;
 return{x:1-p[8].x,y:p[8].y,px:1-(p[0].x+p[5].x+p[9].x+p[13].x+p[17].x)/5,py:(p[0].y+p[5].y+p[9].y+p[13].y+p[17].y)/5,open,pinch,scale:s,category:c?.categoryName||'None',confidence:c?.score||0,extended,geometric}
}
export const inMenuZone=f=>!!(f&&f.scale>=.045&&f.open&&f.px>.68&&f.py<.39&&f.py>.025);

export class Gestures{
constructor(emit){this.emit=emit;this.menu=false;this.last=-Infinity;this.reset()}
reset(){this.since=null;this.anchor=null;this.clear=null;this.armed=false;this.release=false;this.pin=null;this.target=null;this.progress=0}
setMenu(v,t,origin='manual'){this.menu=v;this.changed=t;this.reset();this.emit({type:v?'MENU_OPEN':'MENU_CLOSE',t,origin})}
step(t,f,target){if(t<this.last)return;if(t-this.last>250)this.reset();this.last=t;if(this.menu&&t-this.changed>15000){this.setMenu(false,t,'timeout');return}const valid=f&&f.scale>=.045;const z=inMenuZone(f);
if(!z){this.since=null;this.anchor=null;this.progress=0;this.clear??=t;if(t-this.clear>=250)this.armed=true}else{this.clear=null;if(this.armed){if(this.since===null||Math.hypot(f.px-this.anchor.x,f.py-this.anchor.y)>.065){this.since=t;this.anchor={x:f.px,y:f.py}}this.progress=Math.min(1,(t-this.since)/1500);if(this.progress===1){this.setMenu(!this.menu,t,'gesture');return}}}
if(!this.menu||!valid){this.release=false;this.pin=null;this.target=null;return}if(f.pinch>.46){this.release=true;this.pin=null;this.target=null;return}if(!this.release||f.pinch>=.28||!target||z){this.pin=null;this.target=null;return}if(this.target!==target){this.target=target;this.pin=t;return}if(t-this.pin>=160){this.release=false;this.pin=null;this.changed=t;this.emit({type:'SELECT',target,t,origin:'gesture'})}}
}
export class Latch{constructor(){this.ready=false;this.down=false}step(f){if(!f){const d=this.down;this.down=false;this.ready=false;return d?'cancel':null}if(f.pinch>.46){const d=this.down;this.down=false;this.ready=true;return d?'release':null}if(this.ready&&!this.down&&f.pinch<.28){this.down=true;this.ready=false;return 'press'}return null}}
