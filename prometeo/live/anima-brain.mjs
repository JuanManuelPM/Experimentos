// Bounded local command dialogue. Never infer observations from a user prompt.
export function command(text,memory={name:''}){
 const s=String(text||'').trim().slice(0,300),n=s.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/^(olvida|olvid[aá]|borra|borr[aá]) (mi nombre|la memoria)[.!]?$/i.test(s))return{reply:'Olvidé el nombre guardado.',action:'forget'};
 const name=s.match(/^(?:recordá|recuerda|guarda|guardá) que me llamo ([\p{L}][\p{L} '\-]{0,39})[.!]?$/iu);if(name)return{reply:'Voy a recordar ese nombre en este navegador.',action:'remember',name:name[1].trim()};
 if(/^(como me llamo|cual es mi nombre)[?¿.!]*$/.test(n.replace(/^¿/,'')))return{reply:memory.name?'Me pediste que recuerde '+memory.name+'.':'No tengo un nombre guardado.',action:'none'};
 if(/^(hola|buen dia|buenos dias|buenas tardes|buenas noches)[!. ]*$/.test(n))return{reply:memory.name?'Hola, '+memory.name+'.':'Hola. Estoy acá.',action:'happy'};
 if(/^(salta|salta un poco|salto)[!. ]*$/.test(n))return{reply:'¡Salto!',action:'happy'};
 if(/^(descansa|dormi|duerme|a dormir)[!. ]*$/.test(n))return{reply:'Voy a descansar.',action:'sleep'};
 if(/^(mira|mira aca|prest[aá] atencion)[!. ]*$/.test(n))return{reply:'Estoy atento.',action:'curious'};
 if(/^(que ves|que escuchas|me ves|me escuchas)[?¿.!]*$/.test(n.replace(/^¿/,'')))return{reply:'Solo puedo informar detecciones de los sensores activos; no puedo describir lo que no detecté.',action:'none'};
 return{reply:'Todavía no entiendo esa instrucción. Puedo saludar, saltar, descansar y recordar un nombre si me lo pedís.',action:'none'}
}
export function soundKind(categories){const top=categories?.[0];if(!top||!Number.isFinite(top.score)||top.score<.55)return null;const s=top.categoryName||'';if(/applause|clapping/i.test(s))return{kind:'clap',raw:s,score:top.score};if(/speech|conversation|narration|talk/i.test(s))return{kind:'speech',raw:s,score:top.score};if(/silence/i.test(s))return{kind:'silence',raw:s,score:top.score};return{kind:'other',raw:s,score:top.score}}
