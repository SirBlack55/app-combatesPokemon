// Poder Pasado (ancient-power) — como en los juegos: del suelo se arrancan rocas antiguas envueltas en un brillo blanco
// y dorado que suben flotando alrededor del Pokémon, giran un momento y salen disparadas una tras otra contra el rival.
// A veces sube todas las características (las flechas las pone _fx.js solo). Proyectil (la primera roca puede chocar).
(()=>{
const SUBE=.5,SEP=.08,VEL=520,N=5;
CUSTOM['ancient-power']={
 mv:{cu:'ancient-power'},
 fallback:()=>({n:'Poder Pasado',key:'ancient-power',p:60,cd:3.4,c:1,r:260,u:0,t:'rock',cat:'spe',acc:100,sty:'orb',cu:'ancient-power'}),
 start(m,tg,p){m.sc={id:'ancient-power',t:0};nuevaFx('ancient-power',m,tg,{life:4,p,dm:p.p,ro:Array.from({length:N},(_,i)=>({a:i/N*PI*2+R(-.2,.2),i:i%6,s:R(12,17),f:0,x:m.x,y:m.y,z:0,gx:m.x,gy:m.y}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<SUBE?.15:0;return s.t>=SUBE+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const r=e.ro[i],sal=SUBE+i*SEP;
   if(r.f===0){if(o.dead){r.f=3;continue}vivas++;const an=r.a+e.t*2.5,k=suave(e.t/SUBE);r.gx=o.x+Math.cos(an)*52;r.gy=o.y+Math.sin(an)*20;r.x=r.gx;r.y=r.gy;r.z=12+k*54+Math.sin(T*5+i)*4;
    if(!r.arr&&e.t>i*.05){r.arr=1;escombros(r.gx,r.gy,'#78716c',4,140)}
    if(e.t>=sal){r.f=1;r.vx=r.vy=0;r.y=r.gy-r.z}continue}
   if(r.f===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-r.y,C.x-r.x);r.vx=lerp(r.vx,Math.cos(an)*VEL,Math.min(1,dt*10));r.vy=lerp(r.vy,Math.sin(an)*VEL,Math.min(1,dt*10))}
    r.x+=r.vx*dt;r.y+=r.vy*dt;if(Math.random()<.5)pt({x:r.x,y:r.y,vx:R(-20,20),vy:R(-20,20),l:.35,c:Math.random()<.5?'#fef9c3':'#fff',s:R(2,3),sh:'s',g:1});
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-r.x,C.y-r.y)<22){r.f=2;r.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'rock',1.3)}shk=Math.max(shk,6);escombros(t.x,t.y,'#78716c',6,240)}
    else if(!C&&e.t>3)r.f=3}
   if(r.f===2&&T-r.T0<.3)vivas++}
  const f=e.ro.find(r=>r.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 esuelo(e){for(const r of e.ro)if(r.f===0){sombra(r.gx,r.gy+4,r.s,.3);const k=clamp01(1-e.t/.5);if(k>0){cx.save();cx.globalAlpha=k;cx.fillStyle='#57534e';cx.beginPath();cx.ellipse(r.gx,r.gy+4,r.s,r.s*.4,0,0,7);cx.fill();cx.restore()}}},
 edraw(e){for(const r of e.ro){
  if(r.f===0){const y=r.gy-r.z;aura(r.x,y,r.s*2.2,r.s*2.2,'#fde68a',.45*clamp01(e.t/.3));glow(r.x,y,r.s*1.4,'#fef9c3',.5);roca(r.x,y,r.s,T*2+r.a,r.i,1);continue}
  if(r.f===1){aura(r.x,r.y,r.s*2,r.s*2,'#fde68a',.4);roca(r.x,r.y,r.s,T*10+r.a,r.i,1);continue}
  if(r.f===2){const u=(T-r.T0)/.3;if(u<1)estrella4(r.x,r.y,36*(1-u*.5),'#fef3c7',1-u,u*3)}}}
};
})();
