// Malicioso (leer) — como en los juegos: al Pokémon le brillan los ojos con un destello rojo y lanza una mirada
// amenazante (dos haces rojos) al rival (a los dos en 2v2), que se estremece. La bajada de Defensa la enseñan las
// flechas automáticas de _fx.js.
(()=>{
const DUR=1.15,BRILLA=.26,MIRA=.38;
CUSTOM['leer']={
 mv:{cu:'leer'},
 fallback:()=>({n:'Malicioso',key:'leer',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{def:-1},d:'Rival: −1 Defensa'},acc:100,cu:'leer'}),
 visual(m,tg){m.sc={id:'leer',t:0};const L=(typeof dob==='function'&&dob()&&typeof rivalesDe==='function')?rivalesDe(m):[tg];
  for(const t of L.filter(Boolean))nuevaFx('leer',m,t,{life:DUR})},
 start(){},
 run(m,dt,s){if(m.tg&&s.t<.12)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.sqz=s.t<BRILLA?.15*s.t/BRILLA:0;return s.t>=.72||m.dead},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.o.dead||!t||t.dead){e.life=0;return}
  if(e.t>BRILLA&&e.t<BRILLA+MIRA){t.x+=Math.sin(e.t*120)*.6;dim=Math.max(dim,.18)}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),ex=A.x+Math.cos(an)*10,ey=A.y-12;
  // destello rojo de los ojos
  const k=e.t<BRILLA?e.t/BRILLA:clamp01(1-(e.t-BRILLA-MIRA)/.2);
  if(k>0)for(const sg of[-1,1]){const x=ex+sg*7;glow(x,ey,14*k,'#ef4444',.9*k);estrella4(x,ey,16*k,'#fecaca',k,e.t*3)}
  // la mirada: dos haces rojos hasta el rival
  if(e.t>BRILLA&&e.t<BRILLA+MIRA+.15){const f=e.t<BRILLA+MIRA?1:1-(e.t-BRILLA-MIRA)/.15,u=clamp01((e.t-BRILLA)/.08);cx.save();cx.lineCap='round';
   for(const sg of[-1,1]){const x0=ex+sg*7,X=lerp(x0,C.x+sg*5,u),Y=lerp(ey,C.y-6,u);for(const [lw,c] of [[7,'rgba(185,28,28,.5)'],[2.6,'#f87171'],[1,'#fff']]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x0,ey);cx.lineTo(X,Y);cx.stroke()}}
   cx.restore();aura(C.x,C.y,40,46,'#b91c1c',.35*f);
   // rayitas de susto sobre el rival
   cx.save();cx.globalAlpha=f;cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<3;i++){const b=-PI/2+(i-1)*.5,r1=46+Math.sin(T*40+i)*3;cx.beginPath();cx.moveTo(C.x+Math.cos(b)*34,C.y+Math.sin(b)*34);cx.lineTo(C.x+Math.cos(b)*r1,C.y+Math.sin(b)*r1);cx.stroke()}cx.restore()}}
};
})();
