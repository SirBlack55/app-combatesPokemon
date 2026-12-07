// Esfera Aural (aura-sphere) — como en los juegos (Lucario): el Pokémon junta las manos y concentra su aura en una esfera
// azul brillante, con anillos de energía que se cierran sobre ella; la dispara y la esfera persigue al rival (nunca
// falla) dejando una estela azul, y revienta en un estallido de aura. Proyectil (puede chocar).
(()=>{
const CARGA=.42,VEL=500;
function esfera(x,y,r,a){if(a<=0)return;aura(x,y,r*2.6,r*2.6,'#1d4ed8',.5*a);glow(x,y,r*1.6,'#93c5fd',.8*a);cx.save();cx.globalAlpha=clamp01(a);
 const G=cx.createRadialGradient(x-r*.25,y-r*.25,1,x,y,r);G.addColorStop(0,'#ffffff');G.addColorStop(.45,'#bfdbfe');G.addColorStop(1,'#2563eb');cx.fillStyle=G;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
 cx.strokeStyle='rgba(219,234,254,.9)';cx.lineWidth=2;for(let i=0;i<2;i++){const an=T*8+i*PI;cx.beginPath();cx.ellipse(x,y,r*1.25,r*.45,an*.3+i,0,7);cx.stroke()}cx.restore()}
CUSTOM['aura-sphere']={
 mv:{cu:'aura-sphere'},
 fallback:()=>({n:'Esfera Aural',key:'aura-sphere',p:80,cd:3.9,c:1,r:260,u:0,t:'fighting',cat:'spe',acc:0,sty:'orb',cu:'aura-sphere'}),
 start(m,tg,p){m.sc={id:'aura-sphere',t:0};const d=dirA(m,tg);nuevaFx('aura-sphere',m,tg,{life:5,p,dm:p.p,x:d.A.x+d.ux*24,y:d.A.y+d.uy*10,a:Math.atan2(d.uy,d.ux),h:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.1?.1:0;if(s.t>CARGA&&s.t<CARGA+.1)m.x-=Math.cos(m.a)*40*dt;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*24;e.y=d.A.y+d.uy*10;e.a=Math.atan2(d.uy,d.ux);
   if(Math.random()<.8){const a=R(0,7);pt({x:e.x+Math.cos(a)*40,y:e.y+Math.sin(a)*30,vx:-Math.cos(a)*120,vy:-Math.sin(a)*90,l:.3,c:Math.random()<.5?'#60a5fa':'#dbeafe',s:R(2,3.5),g:1})}return}
  if(!e.sal){e.sal=1;destello(e.x,e.y,'#dbeafe',44);shk=Math.max(shk,4)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*6)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};e.h.push({x:e.x,y:e.y});if(e.h.length>10)e.h.shift();
  if(Math.random()<.7)pt({x:e.x+R(-6,6),y:e.y+R(-6,6),vx:-Math.cos(e.a)*60+R(-20,20),vy:-Math.sin(e.a)*60+R(-20,20),l:R(.3,.5),c:Math.random()<.5?'#93c5fd':'#fff',s:R(2,4),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'fighting',1.4);destello(C.x,C.y,'#eff6ff',64);luz(C.x,C.y+30,'#3b82f6',150,.5);e.x=C.x;e.y=C.y}}
  if(e.t>4||e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){
  if(e.boom!=null){const u=e.boom/.7;aura(e.x,e.y,40+u*70,40+u*70,'#1d4ed8',(1-u)*.55);for(let i=0;i<3;i++){const q=clamp01(u*1.4-i*.15);elipse(e.x,e.y,14+q*90,i%2?'#bfdbfe':'#3b82f6',(1-q),6*(1-q)+1,1)}estrella4(e.x,e.y,80*(1-u*.5),'#dbeafe',1-u,u);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1;
  if(e.t<CARGA){for(let i=0;i<3;i++){const q=(e.t*2.5+i/3)%1;elipse(e.x,e.y,40*(1-q)+8,'#93c5fd',q*.9,2.5,1)}}
  if(e.h.length>2){cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(let i=1;i<e.h.length;i++){const p=e.h[i-1],q=e.h[i],u=i/e.h.length;cx.globalAlpha=u*.6;cx.strokeStyle='#3b82f6';cx.lineWidth=24*u;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}cx.restore()}
  esfera(e.x,e.y,(5+k*14)*(1+.06*Math.sin(T*30)),1)}
};
})();
