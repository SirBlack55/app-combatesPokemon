// Hidropulso (water-pulse) — como en los juegos: el Pokémon forma entre sus manos una esfera de agua que late con ondas
// concéntricas y la dispara; la esfera vuela soltando anillos de ondas y revienta contra el rival en ondas de agua que lo
// marean (puede confundir: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.35,VEL=470;
function esfera(x,y,r,a){if(a<=0)return;aura(x,y,r*2.2,r*2.2,'#0284c7',.4*a);cx.save();cx.globalAlpha=clamp01(a);
 const G=cx.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);G.addColorStop(0,'#f0f9ff');G.addColorStop(.5,'#7dd3fc');G.addColorStop(1,'#0369a1');cx.fillStyle=G;cx.beginPath();cx.arc(x,y,r*(1+.06*Math.sin(T*20)),0,7);cx.fill();
 cx.strokeStyle='rgba(240,249,255,.8)';cx.lineWidth=1.5;for(let i=0;i<2;i++){const q=(T*2+i/2)%1;cx.globalAlpha=clamp01(a)*(1-q);cx.beginPath();cx.arc(x,y,r*(.3+q*.7),0,7);cx.stroke()}cx.restore()}
CUSTOM['water-pulse']={
 mv:{cu:'water-pulse'},
 fallback:()=>({n:'Hidropulso',key:'water-pulse',p:60,cd:3.3,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'orb',cu:'water-pulse'}),
 start(m,tg,p){m.sc={id:'water-pulse',t:0};const d=dirA(m,tg);nuevaFx('water-pulse',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*24,y:d.A.y+d.uy*10,a:Math.atan2(d.uy,d.ux),an:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.25*s.t/CARGA:0;return s.t>=CARGA+.12||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*24;e.y=d.A.y+d.uy*10;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};if(!e.ua||T-e.ua>.07){e.ua=T;e.an.push({x:e.x,y:e.y,T0:T,a:e.a})}e.an=e.an.filter(q=>T-q.T0<.4);
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<22){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.1;shk=Math.max(shk,7);imp(C.x,C.y,'water',1.3);e.x=C.x;e.y=C.y;
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260),gy:500,l:R(.4,.7),c:i%2?'#bae6fd':'#38bdf8',s:R(3,5)})}}}
  if(e.t>4||e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.7;for(let i=0;i<3;i++){const q=clamp01(u*1.4-i*.15);elipse(e.x,e.y,12+q*70,i%2?'#bae6fd':'#0ea5e9',1-q,5*(1-q)+1,1)}return}
  for(const q of e.an){const u=(T-q.T0)/.4;cx.save();cx.translate(q.x,q.y);cx.rotate(q.a);cx.globalAlpha=(1-u)*.8;cx.strokeStyle='#bae6fd';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,0,4+u*4,14+u*14,0,0,7);cx.stroke();cx.restore()}
  esfera(e.x,e.y,e.t<CARGA?4+12*e.t/CARGA:16,1)}
};
})();
