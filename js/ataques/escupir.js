// Escupir (spit-up) — como en los juegos: el Pokémon suelta de golpe la energía que tenía guardada con Reserva: una bola
// de energía blanca y naranja sale de su boca (más grande cuantas más reservas: lo pone el motor) y estalla contra el
// rival. Proyectil (puede chocar).
(()=>{
const CARGA=.3,VEL=480;
CUSTOM['spit-up']={
 mv:{cu:'spit-up'},
 fallback:()=>({n:'Escupir',key:'spit-up',p:100,cd:4.5,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'spit-up'}),
 start(m,tg,p){m.sc={id:'spit-up',t:0};const n=Math.max(1,Math.min(3,(m.reserva||m.stock||1)));nuevaFx('spit-up',m,tg,{life:4,p,dm:p.p,rr:10+n*4,x:m.x,y:m.y,a:0})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.escFx=s.t<CARGA?1+.12*s.t/CARGA:1;m.sqz=s.t>CARGA&&s.t<CARGA+.1?.35:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*20;e.y=d.A.y+d.uy*10;e.a=Math.atan2(d.uy,d.ux);return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,5);destello(e.x,e.y,'#fff7ed',40)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};if(Math.random()<.6)pt({x:e.x,y:e.y,vx:R(-30,30),vy:R(-30,30),l:.3,c:'#fed7aa',s:R(2,4),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'normal',1.5);e.x=C.x;e.y=C.y}}
  if(e.t>4||e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.6;aura(e.x,e.y,40+u*50,40+u*50,'#ea580c',.5*(1-u));estrella4(e.x,e.y,70*(1-u*.4),'#fff7ed',1-u,u);return}
  const k=e.t<CARGA?e.t/CARGA:1,r=e.rr*(.3+.7*k)*(1+.08*Math.sin(T*30));aura(e.x,e.y,r*2.2,r*2.2,'#f97316',.45);glow(e.x,e.y,r*1.4,'#fff7ed',.8);cx.save();cx.fillStyle='#fff';cx.beginPath();cx.arc(e.x,e.y,r*.6,0,7);cx.fill();cx.restore()}
};
})();
