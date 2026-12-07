// Tormenta Floral (petal-blizzard) — como en los juegos: alrededor del Pokémon se levanta un remolino de pétalos rosas y
// blancos que gira cada vez más deprisa y se abre en una tormenta que barre todo el campo; los pétalos golpean a todos los
// que alcanza (en 2v2 también al aliado: dobles-area.js).
(()=>{
const CARGA=.4,VEL=360,RMAX=330,DUR=1.9,NP=80;
function petalo(x,y,s,rot,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-s);cx.quadraticCurveTo(s*.8,-s*.2,0,s);cx.quadraticCurveTo(-s*.8,-s*.2,0,-s);cx.fill();
 cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.ellipse(-s*.15,-s*.3,s*.15,s*.4,0,0,7);cx.fill();cx.restore()}
CUSTOM['petal-blizzard']={
 mv:{cu:'petal-blizzard',r:260,tk:0,est:'area'},
 fallback:()=>({n:'Tormenta Floral',key:'petal-blizzard',p:90,cd:4.2,c:1,r:260,u:0,tk:0,t:'leaf',cat:'phy',acc:100,sty:'storm',cu:'petal-blizzard',est:'area'}),
 start(m,tg,p){m.sc={id:'petal-blizzard',t:0};nuevaFx('petal-blizzard',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y),x0:m.x,y0:m.y,pe:Array.from({length:NP},()=>({a:R(0,7),r:R(.3,1.1),h:R(0,70),s:R(6,10),c:Math.random()<.6?'#f472b6':Math.random()<.5?'#fbcfe8':'#fff',ph:R(0,6)}))})},
 run(m,dt,s){m.a+=dt*(s.t<CARGA?6:2);m.z=s.t<CARGA?Math.sin(s.t/CARGA*PI)*8:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(e.t<CARGA){e.x0=o.x;e.y0=o.y}
  const r=(e.t-CARGA)*VEL;if(!e.ok&&t&&!t.dead&&r>=e.D-20){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'leaf',1.2);shk=Math.max(shk,7)}},
 esuelo(e){if(e.t>CARGA){const r=(e.t-CARGA)*VEL,a=clamp01(1-r/RMAX);aura(e.x0,e.y0,r*.9+40,r*.45+20,'#f9a8d4',.4*a)}},
 edraw(e){const k=e.t<CARGA?e.t/CARGA:1,r0=(e.t-CARGA)*VEL,f=e.t<CARGA?1:clamp01(1-r0/RMAX);if(f<=0)return;
  for(const p of e.pe){const an=p.a+e.t*(4+k*6)*(p.r>.7?1:1.3),R0=e.t<CARGA?(20+p.r*40)*k:20+p.r*40+r0*p.r,x=e.x0+Math.cos(an)*R0,y=e.y0-10-p.h*k*(e.t<CARGA?1:.7)+Math.sin(an)*R0*.45;
   petalo(x,y,p.s,an*2+p.ph,p.c,f)}}
};
})();
