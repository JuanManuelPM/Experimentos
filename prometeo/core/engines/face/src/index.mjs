import {clamp,event} from '../../../shared/events.mjs';
export class FaceEngine {
 constructor({tauMs=70}={}){this.tauMs=tauMs;this.neutral={};this.range={};this.values={};this.last=null}
 calibrate(samples){if(!samples.length)throw Error('neutral samples required');const by={};for(const s of samples)for(const [k,v] of Object.entries(s))if(Number.isFinite(v))(by[k]??=[]).push(v);this.neutral=Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v.sort((a,b)=>a-b)[Math.floor(v.length/2)]]));this.values={};return {...this.neutral}}
 setRange(channel,max){if(!Number.isFinite(max)||max<=(this.neutral[channel]??0))throw Error('invalid range');this.range[channel]=max}
 step({t,channels,head=null,gaze=null,visible=true}){if(!Number.isFinite(t)||this.last!==null&&t<this.last)throw Error('timestamp');if(!visible||!channels){this.last=null;this.values={};return[event('face','face.lost',t,{})]}const a=this.last===null?1:1-Math.exp(-(t-this.last)/this.tauMs);this.last=t;const next={};for(const [k,v] of Object.entries(channels)){if(!Number.isFinite(v))continue;const b=this.neutral[k]??0,r=this.range[k]??1,q=clamp((v-b)/Math.max(.001,r-b),0,1);next[k]=((this.values[k]??q)*(1-a)+q*a)}this.values=next;const out=[event('face','face.channels',t,{channels:{...next}})];if(head)out.push(event('face','face.head',t,{head}));if(gaze)out.push(event('face','face.gaze',t,{gaze}));return out}
}
