import {event,clamp} from '../../../shared/events.mjs';
export const BINDINGS=[[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28]];
const valid=p=>p&&[p.x,p.y,p.z].every(Number.isFinite)&&(p.visibility??1)>=.5;
export function boneVectors(points){return BINDINGS.map(([a,b])=>{if(!valid(points?.[a])||!valid(points?.[b]))return null;const p=points[a],q=points[b],v=[q.x-p.x,q.y-p.y,q.z-p.z],length=Math.hypot(...v);return length>.000001?{a,b,length,unit:v.map(x=>x/length)}:null})}
export function angularError(a,b){const x=boneVectors(a),y=boneVectors(b),angles=x.map((v,i)=>v&&y[i]?Math.acos(clamp(v.unit.reduce((s,n,j)=>s+n*y[i].unit[j],0),-1,1))*180/Math.PI:null).filter(v=>v!==null);return{mean:angles.length?angles.reduce((a,b)=>a+b,0)/angles.length:null,count:angles.length,angles}}
export class BodyEngine{
 constructor(){this.frames=[];this.recording=false;this.last=-Infinity}
 start(t){this.frames=[];this.recording=true;this.origin=t;this.last=t}
 stop(){this.recording=false;return this.export()}
 step({t,world}){if(!Number.isFinite(t)||t<this.last)throw Error('timestamp');this.last=t;if(!world||world.length!==33)return[event('body','body.lost',t,{})];const bones=boneVectors(world);if(this.recording)this.frames.push({ms:t-this.origin,world:world.map(p=>valid(p)?{x:p.x,y:p.y,z:p.z,visibility:p.visibility??1}:null)});return[event('body','body.pose',t,{world:world.map(p=>valid(p)?{...p}:null)}),event('body','body.bones',t,{bones})]}
 export(){return {schema:'core.motion/v1',coordinates:'backend-relative-not-calibrated-metres',frames:this.frames.map(f=>({...f,world:f.world.map(p=>p?{...p}:null)}))}}
}
