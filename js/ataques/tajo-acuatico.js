// Tajo Acuático (aqua-cutter) — como en Escarlata y Púrpura: el Pokémon dispara a presión un chorro de agua que sale
// como una cuchilla en forma de media luna, azul y blanca, que vuela girando y corta al rival en un tajo de espuma (alta
// probabilidad de crítico: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.2,VEL=680;
CUSTOM['aqua-cutter']={
 mv:{cu:'aqua-cutter',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Tajo Acuático',key:'aqua-cutter',p:70,cd:3.6,c:1,r:260,u:0,tk:0,t:'water',cat:'phy',acc:100,sty:'slash',cu:'aqua-cutter',est:'distancia'}),
 start(m,tg,p){m.sc={id:'aqua-cutter',t:0};const d=dirA(m,tg);nuevaFx('aqua-cutter',m,tg,{life:3,p,dm:p.p,x:d.A.x+d.ux*22,y:d.A.y,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);m.tilt=s.t<CARGA?-.25:s.t<CARGA+.1?.25:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.5-e.boom;return}if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t||o);e.x=d.A.x+d.ux*22;e.y=d.A.y;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.7)pt({x:e.x+R(-10,10),y:e.y+R(-14,14),vx:-Math.cos(e.a)*100,vy:R(-20,60),gy:300,l:.35,c:Math.random()<.5?'#7dd3fc':'#e0f2fe',s:R(2,4)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;golpe(t,o,e.p,e.dm);t.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'water',1.3);
   for(let i=0;i<16;i++){const a=e.a+R(-1.4,1.4);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-60,gy:500,l:.5,c:i%2?'#38bdf8':'#f0f9ff',s:R(2,4)})}}}
  if(e.t>3||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.t<CARGA||e.x==null)return;if(e.boom!=null){const u=e.boom/.5;cx.save();cx.lineCap='round';for(const [lw,c] of [[14,'rgba(56,189,248,.5)'],[4,'#f0f9ff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(e.x-40,e.y+30);cx.lineTo(e.x+40,e.y-30);cx.stroke()}cx.restore();estrella4(e.x,e.y,44*(1-u*.4),'#e0f2fe',1-u,u);return}
  cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<3;i++)mediaLuna(e.x-Math.cos(e.a)*i*10,e.y-Math.sin(e.a)*i*10,e.a,26,9,i?'rgba(56,189,248,.5)':'#e0f2fe',1-i*.3);cx.restore()}
};
})();
