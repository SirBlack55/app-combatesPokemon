// Bola Sombra (shadow-ball): una esfera de sombra negra y morada con lenguas de llama oscura se forma tragándose la luz
// de alrededor, avanza ondulando con humo morado detrás y revienta en una nube de sombra.
(()=>{
const CARGA=.4,VEL=390;
function lenguas(x,y,r,a){cx.save();cx.translate(x,y);cx.globalAlpha=a;cx.fillStyle='rgba(46,16,101,.85)';cx.beginPath();
 for(let i=0;i<=28;i++){const an=i/28*PI*2,q=r*(1.18+.22*Math.sin(an*7+T*16)+.12*Math.sin(an*3-T*9));cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();cx.restore()}
CUSTOM['shadow-ball']={
 mv:{cu:'shadow-ball',est:'distancia'},
 fallback:()=>({n:'Bola Sombra',key:'shadow-ball',p:80,cd:3.9,c:1,r:260,u:0,t:'ghost',cat:'spe',acc:100,sty:'orb',cu:'shadow-ball'}),
 start(m,tg,p){m.sc={id:'shadow-ball',t:0};const d=dirA(m,tg);nuevaFx('shadow-ball',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*28,y:d.A.y+d.uy*14,a:Math.atan2(d.uy,d.ux),ph:0})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:0;return s.t>=CARGA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*28;e.y=d.A.y+d.uy*14;
   for(let i=0;i<2;i++){const a=R(0,7),r=R(45,80);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.33,c:i?'#a78bfa':'#6d28d9',s:R(2,4),g:1})}return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3.5)}
  e.ph+=dt;const w=Math.sin(e.ph*11)*55;e.x+=(Math.cos(e.a)*VEL-Math.sin(e.a)*w)*dt;e.y+=(Math.sin(e.a)*VEL+Math.cos(e.a)*w)*dt;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.3)humo(e.x,e.y,'#4c1d95',1,10);
  pt({x:e.x+R(-8,8),y:e.y+R(-8,8),vx:R(-25,25),vy:-R(10,40),l:.5,c:Math.random()<.5?'#7c3aed':'#c4b5fd',s:R(1.5,3),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<20){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);
   imp(e.x,e.y,'ghost',1.4);luz(e.x,e.y+20,'#7c3aed',140,.6);onda(e.x,e.y,'#a78bfa',140);humo(e.x,e.y,'#2e1065',5,18);humo(e.x,e.y,'#6d28d9',4,14);shk=Math.max(shk,8);
   for(let i=0;i<16;i++){const a=R(0,7),v=R(100,300);pt({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.4,.8),c:i%2?'#c4b5fd':'#7c3aed',s:R(2,4),g:1,sh:'v'})}}}
  if(e.x<-40||e.x>AW+40||e.y<-60||e.y>AH+40)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.7;
   cx.save();cx.globalAlpha=(1-u)*.85;cx.fillStyle='#1e0b3a';cx.beginPath();cx.arc(e.x,e.y,20+u*55,0,7);cx.fill();cx.restore();
   elipse(e.x,e.y,24+u*80,'#a78bfa',(1-u),5,1);glow(e.x,e.y,50+u*60,'#7c3aed',(1-u)*.8);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1,r=(5+k*13)*(1+.06*Math.sin(T*30));
  glow(e.x,e.y,r*3.4,'#7c3aed',.7);lenguas(e.x,e.y,r,k);
  cx.save();cx.translate(e.x,e.y);const G=cx.createRadialGradient(0,0,1,0,0,r);G.addColorStop(0,'#000');G.addColorStop(.6,'#1e0b3a');G.addColorStop(.88,'#5b21b6');G.addColorStop(1,'#c4b5fd');
  cx.fillStyle=G;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();
  cx.strokeStyle='rgba(196,181,253,.7)';cx.lineWidth=1.5;for(let i=0;i<2;i++){cx.beginPath();cx.arc(0,0,r*.55,-T*9+i*PI,-T*9+i*PI+1.6);cx.stroke()}cx.restore()}
};
})();
