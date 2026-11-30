import {mount as mountV1} from '../v1/sdk.mjs';
export * from './rig.mjs';
// Same contract as V1, with smaller sensor proof and updated face cadence.
export function mount(container,{models=['face'],onData=()=>{},onStatus=()=>{},onReady=()=>{}}={}){
 const valid=['face','hand','pose','depth','audio','asr'];if(!models.length||models.some(x=>!valid.includes(x)))throw new Error('Invalid model');
 const url=new URL('./runtime.html',import.meta.url);url.searchParams.set('models',models.join(','));url.searchParams.set('parent',location.origin);url.searchParams.set('proof','1');
 const frame=document.createElement('iframe');frame.title='Prometeo · sensor';frame.allow=[...(models.some(x=>['face','hand','pose','depth'].includes(x))?['camera']:[]),...(models.some(x=>['audio','asr'].includes(x))?['microphone']:[])].join('; ');frame.referrerPolicy='origin';frame.style.cssText='width:100%;height:100%;display:block;border:0;background:#080808';let dead=false;
 const receive=e=>{if(dead||e.source!==frame.contentWindow||e.origin!==url.origin||e.data?.protocol!=='prometeo.capabilities/1')return;const m=e.data;if(m.type==='ready')onReady(m.models);else if(models.includes(m.id)&&m.type==='data')onData(m.id,m.data,m.time);else if(models.includes(m.id)&&m.type==='status')onStatus(m.id,m.state,m.message)};
 window.addEventListener('message',receive);frame.src=url.href;container.appendChild(frame);return {element:frame,destroy(){if(dead)return;dead=true;frame.contentWindow?.postMessage({protocol:'prometeo.capabilities/1',type:'stop'},url.origin);window.removeEventListener('message',receive);frame.remove()}};
}
export function mountAvatar(container,{profile,mode='face'}={}){const f=document.createElement('iframe'),u=new URL('./index.html',import.meta.url);u.searchParams.set('mode',mode);u.searchParams.set('embed','1');if(profile)u.searchParams.set('profile',profile);f.src=u.href;f.title='Prometeo · avatar';f.allow='camera; microphone';f.style.cssText='width:100%;height:100%;min-height:420px;border:0';container.appendChild(f);return {element:f,destroy(){f.remove()}}}
