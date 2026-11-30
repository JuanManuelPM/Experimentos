// Layered vector portrait, driven by independent facial coefficients.
const C=(v,a,b)=>Math.max(a,Math.min(b,v));
function shade(hex,k){if(!/^#[0-9a-f]{6}$/i.test(hex))hex='#b77b59';let n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(C(v+k,0,255)).toString(16).padStart(2,'0')).join('')}
export function drawAvatar(c,p,r,{live=false}={}){
 const W=c.canvas.width,H=c.canvas.height;const S=Math.min(W/520,H/480);
 const b=(n)=>r[n]||0,sk=p.skin,ha=p.hair,ey=p.eyes,sh=p.shape||{},wid=sh.width||1,eyes=sh.eyes||1,chin=sh.chin||1,nose=sh.nose||1;
 const path=(d,fill,stroke=null,lw=1)=>{const a=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(a)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke(a)}};
 const oval=(x,y,rx,ry,fill,stroke=null,lw=1)=>{if(rx<=0||ry<=0)return;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
 const grad=(x,y,x2,y2,stops)=>{const g=c.createLinearGradient(x,y,x2,y2);for(const [a,b] of stops)g.addColorStop(a,b);return g};
 const radial=(x,y,rr,stops)=>{const g=c.createRadialGradient(x,y,0,x,y,rr);for(const [a,b] of stops)g.addColorStop(a,b);return g};
 c.clearRect(0,0,W,H);c.fillStyle=radial(W*.5,H*.42,W*.65,[[0,'#202326'],[.6,'#111315'],[1,'#08090a']]);c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2+8*S);c.scale(S,S);
 // silhouette, clothing and neck
 oval(0,199,160,24,'#060708');
 path('M -172 219 Q -168 158 -110 143 L -54 125 L 54 125 L 110 143 Q 168 158 172 219 Z',grad(-170,145,130,220,[[0,'#30363b'],[.5,'#20262b'],[1,'#0b1014']]),'#373c40',1);
 path('M -52 92 L -47 146 Q 0 191 47 146 L 52 92 Z',grad(-52,100,58,130,[[0,shade(sk,-42)],[.6,sk],[1,shade(sk,-36)]]));
 path('M -68 145 Q 0 198 68 145 M -79 151 Q 0 213 79 151',null,'#151a1d',3);
 c.translate((r.yaw||0)*20,(r.pitch||0)*16);c.rotate(r.roll||0);c.scale(wid*(1-Math.abs(r.yaw||0)*.11),1);
 const jaw=b('jawOpen'),shift=(r.yaw||0)*22,jx=(b('jawLeft')-b('jawRight'))*10;
 // ears
 for(const side of [-1,1]){oval(side*104,4,20,34,shade(sk,-19),'#00000035',1);oval(side*108,7,10,23,shade(sk,-40));oval(side*104,9,5,13,shade(sk,-10))}
 const bottom=125+(chin-1)*34+jaw*13;
 path('M -105 -37 C -105 -105 -61 -139 0 -139 C 64 -139 104 -102 104 -35 C 106 37 82 82 47 '+(bottom-17)+' Q 15 '+bottom+' '+jx+' '+bottom+' Q -32 '+bottom+' -55 '+(bottom-20)+' C -91 76 -106 33 -105 -37 Z',grad(-111,-70,109,90,[[0,shade(sk,-26)],[.27,shade(sk,22)],[.62,sk],[1,shade(sk,-40)]]),'#00000044',1.5);
 oval(-50+shift,25,39,25,radial(-50+shift,25,39,[[0,'#ff9c7b28'],[1,'#ff9c7b00']]));
 oval(50+shift,25,39,25,radial(50+shift,25,39,[[0,'#ff9c7b28'],[1,'#ff9c7b00']]));
 // hair presets
 if(p.style!=='bald'){
 const hg=grad(-100,-145,90,-40,[[0,shade(ha,24)],[.48,ha],[1,shade(ha,-16)]]);
 if(p.style==='crop')path('M -105 -29 Q -123 -88 -89 -123 Q -50 -163 4 -153 Q 87 -161 111 -97 L 105 -26 L 86 -58 L 76 -87 Q 0 -106 -79 -83 L -88 -30 Z',hg);
 else if(p.style==='long')path('M -104 70 Q -137 23 -123 -84 Q -116 -157 -3 -163 Q 102 -162 121 -75 Q 137 20 109 86 L 86 55 L 88 -57 Q 44 -74 16 -112 Q -32 -78 -85 -65 L -88 63 Z',hg);
 else path('M -107 -27 Q -134 -86 -105 -111 Q -85 -151 -30 -153 Q 25 -178 81 -147 Q 121 -132 116 -83 L 103 -26 L 87 -69 Q 63 -61 26 -105 Q -1 -69 -56 -73 Q -77 -66 -91 -40 Z',hg);
 for(let i=0;i<7;i++){const x=-79+i*24;path('M '+x+' -112 Q '+(x+8)+' -142 '+(x+27)+' -146',null,shade(ha,20)+'80',1.3)}
 }
 // eyebrows and expressive eyes, mirrored subject left is right on screen.
 for(const side of [-1,1]){
 const suffix=side===1?'Left':'Right',x=side*43*eyes+shift*.72,y=-23+(r.pitch||0)*4;
 const blink=b('eyeBlink'+suffix),squint=b('eyeSquint'+suffix),wide=b('eyeWide'+suffix),up=b('browOuterUp'+suffix)*12+b('browInnerUp')*8,down=b('browDown'+suffix)*10;
 const yy=y-25-up+down;
 path('M '+(x-24)+' '+(yy+side*2)+' Q '+x+' '+(yy-9)+' '+(x+24)+' '+(yy-side*2),null,shade(ha,-5),6);
 const open=Math.max(.65,10*(1-blink)*(1-.48*squint)+wide*4),gx=(b('eyeLookOut'+suffix)-b('eyeLookIn'+suffix))*side*7+(r.yaw||0)*6,gy=(b('eyeLookDown'+suffix)-b('eyeLookUp'+suffix))*5;
 const lid='M '+(x-25)+' '+y+' Q '+x+' '+(y-open*2)+' '+(x+25)+' '+y+' Q '+x+' '+(y+open*1.45)+' '+(x-25)+' '+y+' Z';
 path(lid,'#e8dfd3',shade(sk,-55),1.7);
 c.save();c.clip(new Path2D(lid));oval(x+gx,y+gy,10,10,ey);oval(x+gx,y+gy,5.2,5.2,'#111418');oval(x+gx-3,y+gy-4,2,2,'#ffffffd0');c.restore();
 path('M '+(x-25)+' '+y+' Q '+x+' '+(y-open*2)+' '+(x+25)+' '+y,null,shade(sk,-72),2.5);
 if(blink>.8)path('M '+(x-24)+' '+y+' Q '+x+' '+(y+3)+' '+(x+24)+' '+y,null,shade(sk,-70),2);
 }
 // nose with directional lighting
 const ny=14*nose+(r.pitch||0)*4,nx=shift*1.32;
 path('M '+(nx-8)+' -22 Q '+(nx-8)+' 1 '+(nx-14)+' '+ny+' Q '+nx+' '+(ny+13)+' '+(nx+14)+' '+ny+' Q '+(nx+7)+' 1 '+(nx+8)+' -22',grad(nx-15,0,nx+16,0,[[0,shade(sk,14)+'88'],[.55,sk+'11'],[1,shade(sk,-35)+'88']]));
 oval(nx-8,ny+3,4.7,2.5,shade(sk,-65));oval(nx+8,ny+3,4.7,2.5,shade(sk,-65));
 // lips, jaw, smile, frown, funnel
 const sl=b('mouthSmileRight'),sr=b('mouthSmileLeft'),fl=b('mouthFrownRight'),fr=b('mouthFrownLeft'),puck=Math.max(b('mouthPucker'),b('mouthFunnel')),press=(b('mouthPressLeft')+b('mouthPressRight'))*.5;
 const mx=shift+jx*.45,my=55+(chin-1)*9+jaw*5,mw=33+(sl+sr)*9-puck*19,ml=my-sl*14+fl*10,mr=my-sr*14+fr*10,oh=Math.max(.6,3+jaw*38+puck*9-press*4);
 const mouth='M '+(mx-mw)+' '+ml+' Q '+mx+' '+(my-oh*.55-b('mouthUpperUpLeft')*6-b('mouthUpperUpRight')*6)+' '+(mx+mw)+' '+mr+' Q '+mx+' '+(my+oh*1.3)+' '+(mx-mw)+' '+ml+' Z';
 path(mouth,'#311a20',shade(sk,-54),1.3);
 c.save();c.clip(new Path2D(mouth));if(oh>5){path('M '+(mx-mw)+' '+(my-oh*.7)+' L '+(mx+mw)+' '+(my-oh*.7)+' L '+(mx+mw*.74)+' '+(my+1.5)+' Q '+mx+' '+(my+5)+' '+(mx-mw*.74)+' '+(my+1.5)+' Z','#eee2d4');oval(mx,my+oh*.92,mw*.5,Math.max(2,oh*.27),'#a95f60')}c.restore();
 path('M '+(mx-mw)+' '+ml+' Q '+(mx-12)+' '+(my-oh*.53-3)+' '+mx+' '+(my-oh*.35)+' Q '+(mx+12)+' '+(my-oh*.53-3)+' '+(mx+mw)+' '+mr,null,shade(sk,-42),2.3);
 path('M '+(mx-mw)+' '+ml+' Q '+mx+' '+(my+oh*1.3+2)+' '+(mx+mw)+' '+mr,null,shade(sk,-24),2.4);
 if(p.glasses){for(const side of [-1,1]){const x=side*43*eyes+shift*.72;oval(x,-23,31,23,null,'#252a2e',3)}path('M '+(-12+shift)+' -24 Q '+shift+' -29 '+(12+shift)+' -24',null,'#252a2e',3)}
 c.restore();if(!live){c.fillStyle='#ffffff50';c.font='12px system-ui';c.textAlign='center';c.fillText('Sin seguimiento activo',W/2,H-17)}
}
