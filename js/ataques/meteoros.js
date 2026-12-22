// Meteoros (swift) — como en los juegos: de la boca del Pokémon sale una lluvia de estrellas amarillas de cinco puntas
// que giran y vuelan en curva, una detrás de otra, persiguiendo al rival (nunca falla: lo pone el motor) y estallan en
// destellos al llegar. Proyectil (la primera estrella puede chocar).
(()=>{
const CARGA=.18,SEP=.06,VEL=520,N=6;
CUSTOM['swift']={
 mv:{cu:'swift'},
 fallback:()=>({n:'Meteoros',key:'swift',p:60,cd:3.2,c:1,r:260,u:0,t:'normal',cat:'spe',acc:0,sty:'orb',cu:'swift'}),
 start(m,tg,p){m.sc={id:'swift',t:0};nuevaFx('swift',m,tg,{life:4,p,dm:p.p,s:Array.from({length:N},(_,i)=>({f:0,w:(i%2?1:-1)*R(.5,1.1),x:m.x,y:m.y}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA+N*SEP?.12:0;return s.t>=CARGA+N*SEP+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const q=e.s[i];
   if(q.f===0){if(o.dead){q.f=3;continue}vivas++;const d=dirA(o,t);q.x=d.A.x+d.ux*20;q.y=d.A.y+d.uy*8;if(e.t>=CARGA+i*SEP){q.f=1;const an=Math.atan2(d.uy,d.ux)+q.w;q.vx=Math.cos(an)*VEL;q.vy=Math.sin(an)*VEL;q.r=0}continue}
   if(q.f===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-q.y,C.x-q.x);q.vx=lerp(q.vx,Math.cos(an)*VEL,Math.min(1,dt*6));q.vy=lerp(q.vy,Math.sin(an)*VEL,Math.min(1,dt*6))}
    q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=dt*12;if(Math.random()<.5)pt({x:q.x,y:q.y,vx:R(-20,20),vy:R(-20,20),l:.3,c:'#fef9c3',s:R(2,3),sh:'s',g:1});
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-q.x,C.y-q.y)<20){q.f=2;q.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'normal',1.1)}shk=Math.max(shk,3)}
    else if(!C&&e.t>3)q.f=3}
   if(q.f===2&&T-q.T0<.3)vivas++}
  const f=e.s.find(q=>q.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 edraw(e){for(const q of e.s){if(q.f===1){aura(q.x,q.y,18,18,'#eab308',.4);estrella5(q.x,q.y,16,'#fde047',1,q.r);continue}
  if(q.f===2){const u=(T-q.T0)/.3;if(u<1)estrella4(q.x,q.y,30*(1-u*.4),'#fef9c3',1-u,u*3)}}}
};
})();
