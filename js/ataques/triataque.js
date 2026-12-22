// Triataque (tri-attack) — como en los juegos: delante del Pokémon se forma un triángulo con tres esferas en las puntas
// (fuego, hielo y electricidad: roja, azul y amarilla) que gira y sale disparado hacia el rival; al llegar las tres
// estallan cada una con su elemento (puede quemar, congelar o paralizar: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.4,VEL=480,COL=['#ef4444','#38bdf8','#facc15'];
CUSTOM['tri-attack']={
 mv:{cu:'tri-attack'},
 fallback:()=>({n:'Triataque',key:'tri-attack',p:80,cd:3.9,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',cu:'tri-attack'}),
 start(m,tg,p){m.sc={id:'tri-attack',t:0};const d=dirA(m,tg);nuevaFx('tri-attack',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*30,y:d.A.y+d.uy*12,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.2:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*30;e.y=d.A.y+d.uy*12;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,9);imp(C.x,C.y,'normal',1.3);e.x=C.x;e.y=C.y;
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,280),vy:Math.sin(a)*R(120,280),l:.5,c:COL[i%3],s:R(3,5),g:1})}}}
  if(e.t>4||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.7;for(let i=0;i<3;i++){const an=i/3*PI*2-PI/2,x=e.x+Math.cos(an)*u*40,y=e.y+Math.sin(an)*u*40;aura(x,y,24+u*20,24+u*20,COL[i],.6*(1-u));estrella4(x,y,30*(1-u*.4),'#fff',1-u,u)}return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1,R0=28*k,rot=T*8;const P=[0,1,2].map(i=>{const an=rot+i/3*PI*2;return[e.x+Math.cos(an)*R0,e.y+Math.sin(an)*R0]});
  cx.save();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2.5;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.stroke();cx.restore();
  P.forEach((p,i)=>{aura(p[0],p[1],18,18,COL[i],.6);glow(p[0],p[1],11,COL[i],.9);cx.save();cx.fillStyle='#fff';cx.beginPath();cx.arc(p[0],p[1],3.5*k,0,7);cx.fill();cx.restore()})}
};
})();
