export function renderTake(tape,rate=24000){
 if(!Array.isArray(tape)||!tape.length)throw Error('Grabación vacía');
 const end=Math.max(...tape.map(e=>Math.round(e.t*rate/1000)+Math.round(.65*rate)));if(end>rate*180)throw Error('Límite de exportación: 180 segundos');
 const pcm=new Float32Array(end);
 for(const e of tape){const start=Math.round(e.t*rate/1000),dur=e.mode==='drums'?.22:.55,f=440*2**((e.n-69)/12),amp=.18*(e.velocity??.8);let seed=(e.n*7919+start)|0;for(let i=0;i<Math.ceil(dur*rate)&&start+i<pcm.length;i++){const t=i/rate,env=Math.min(1,t/.008)*Math.exp(-t/(e.mode==='drums'?.055:.16));seed=(Math.imul(seed,1664525)+1013904223)|0;let x;if(e.mode==='drums'){const base=55+(e.n-60)*18;x=.8*Math.sin(2*Math.PI*(base*t+45*(1-Math.exp(-t*20))/20))+.18*(seed/2147483648)}else if(e.mode==='air')x=Math.sin(2*Math.PI*f*t);else x=(Math.sin(2*Math.PI*f*t)+.32*Math.sin(4*Math.PI*f*t)+.14*Math.sin(6*Math.PI*f*t))/1.46;pcm[start+i]+=amp*env*x}}
 let peak=0;for(const x of pcm)peak=Math.max(peak,Math.abs(x));if(peak>.92)for(let i=0;i<pcm.length;i++)pcm[i]*=.92/peak;return pcm
}
export function noteAt(p){if(!p||p.x<.08||p.x>=.92||p.y<.35||p.y>=.75)return -1;return Math.min(7,Math.floor((p.x-.08)/.84*8))}
