// Picotazo Veneno (poison-sting) — como en los juegos: el Pokémon dispara un aguijón morado y afilado, con una gotita de
// veneno en la punta, que vuela recto y se clava en el rival soltando burbujas tóxicas (puede envenenar: lo pone el
// motor). Proyectil (puede chocar).
(()=>{
const CARGA=.15,VEL=700;
CUSTOM['poison-sting']={
 mv:{cu:'poison-sting',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Picotazo Veneno',key:'poison-sting',p:15,cd:2,c:1,r:260,u:0,t:'poison',cat:'phy',acc:100,sty:'orb',cu:'poison-sting'}),
 start(m,tg,p){m.sc={id:'poison-sting',t:0};const d=dirA(m,tg);nuevaFx('poison-sting',m,tg,{life:3,p,dm:p.p,x:d.A.x+d.ux*20,y:d.A.y+d.uy*8,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);m.sqz=s.t<CARGA?.25:0;return s.t>=CARGA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}if(e.t<CARGA)return;
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*5)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<20){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.08;imp(C.x,C.y,'poison',1);e.x=C.x;e.y=C.y;
   for(let i=0;i<10;i++)pt({x:C.x+R(-10,10),y:C.y+R(-10,10),vx:R(-30,30),vy:-R(40,100),l:R(.5,.8),c:i%2?'#c084fc':'#7e22ce',s:R(2.5,4.5)})}}
  if(e.t>3||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.t<CARGA)return;if(e.boom!=null){const u=e.boom/.6;aura(e.x,e.y,30+u*20,30+u*20,'#7e22ce',.5*(1-u));for(let i=0;i<3;i++){const q=(u*1.5+i*.2)%1;cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#e9d5ff';cx.lineWidth=1.5;cx.beginPath();cx.arc(e.x+(i-1)*10,e.y-q*30,3+q*4,0,7);cx.stroke();cx.restore()}return}
  cx.save();cx.translate(e.x,e.y);cx.rotate(e.a);cx.fillStyle='#7e22ce';cx.strokeStyle='#f3e8ff';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(14,0);cx.lineTo(-10,-5);cx.lineTo(-6,0);cx.lineTo(-10,5);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='#d946ef';cx.beginPath();cx.arc(14,0,3,0,7);cx.fill();cx.globalAlpha=.5;cx.strokeStyle='#e9d5ff';cx.lineWidth=2;cx.beginPath();cx.moveTo(-10,0);cx.lineTo(-40,0);cx.stroke();cx.restore()}
};
})();
