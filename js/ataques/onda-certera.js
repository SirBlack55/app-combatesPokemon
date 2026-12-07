// Onda Certera (focus-blast) — como en los juegos: el Pokémon concentra toda su energía (líneas de fuerza que se cierran
// sobre él y anillos naranjas) en una esfera grande de energía amarilla y naranja, la dispara con un empujón y la esfera
// estalla contra el rival en una explosión enorme. Falla a veces (eso lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.6,VEL=430;
function esfera(x,y,r,a){if(a<=0)return;aura(x,y,r*2.4,r*2.4,'#ea580c',.45*a);glow(x,y,r*1.5,'#fde68a',.8*a);cx.save();cx.globalAlpha=clamp01(a);
 const G=cx.createRadialGradient(x-r*.25,y-r*.25,1,x,y,r);G.addColorStop(0,'#fffbeb');G.addColorStop(.45,'#fde047');G.addColorStop(1,'#ea580c');cx.fillStyle=G;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
 cx.strokeStyle='rgba(255,247,237,.85)';cx.lineWidth=2;for(let i=0;i<3;i++){const an=T*9+i*2.1;cx.beginPath();cx.arc(x,y,r*.75,an,an+1.2);cx.stroke()}cx.restore()}
CUSTOM['focus-blast']={
 mv:{cu:'focus-blast'},
 fallback:()=>({n:'Onda Certera',key:'focus-blast',p:120,cd:5,c:1,r:260,u:0,t:'fighting',cat:'spe',acc:70,sty:'orb',cu:'focus-blast'}),
 start(m,tg,p){m.sc={id:'focus-blast',t:0};const d=dirA(m,tg);nuevaFx('focus-blast',m,tg,{life:5,p,dm:p.p,x:d.A.x+d.ux*30,y:d.A.y+d.uy*12,a:Math.atan2(d.uy,d.ux),h:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.35*s.t/CARGA:0;if(s.t<CARGA)m.x+=Math.sin(s.t*80)*.5;if(s.t>CARGA&&s.t<CARGA+.12)m.x-=Math.cos(m.a)*60*dt;return s.t>=CARGA+.18||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.8-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*30;e.y=d.A.y+d.uy*12;e.a=Math.atan2(d.uy,d.ux);return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,6);destello(e.x,e.y,'#fef3c7',56)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*1.5)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};e.h.push({x:e.x,y:e.y});if(e.h.length>9)e.h.shift();
  if(Math.random()<.8)pt({x:e.x+R(-10,10),y:e.y+R(-10,10),vx:-Math.cos(e.a)*80+R(-30,30),vy:-Math.sin(e.a)*80+R(-30,30),l:R(.3,.5),c:Math.random()<.5?'#fdba74':'#fef08a',s:R(3,5),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<28){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'fighting',2);destello(C.x,C.y,'#fff',90);luz(t.x,t.y,'#f97316',200,.6);onda(C.x,C.y,'#fdba74',180);e.x=C.x;e.y=C.y;
   for(let i=0;i<30;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(200,460),vy:Math.sin(a)*R(200,460),l:R(.4,.8),c:['#fde047','#fb923c','#fff'][i%3],s:R(3,6),g:1})}}}
  if(e.t>4.5||e.x<-80||e.x>AW+80||e.y<-100||e.y>AH+80)e.life=0},
 edraw(e){
  if(e.boom!=null){const u=e.boom/.8;aura(e.x,e.y,60+u*90,60+u*90,'#ea580c',(1-u)*.6);glow(e.x,e.y,90*(1-u)+20,'#fef3c7',1-u);elipse(e.x,e.y,30+u*130,'#fb923c',1-u,8*(1-u)+1,1);estrella4(e.x,e.y,120*(1-u*.5),'#fff7ed',1-u,u);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1;
  // líneas de fuerza que se cierran sobre la esfera mientras carga
  if(e.t<CARGA){cx.save();cx.lineCap='round';cx.strokeStyle='#fed7aa';cx.lineWidth=2;for(let i=0;i<8;i++){const an=i/8*PI*2+T*2,q=(e.t*3+i/8)%1,r0=80*(1-q)+20,r1=r0+18;cx.globalAlpha=q;cx.beginPath();cx.moveTo(e.x+Math.cos(an)*r0,e.y+Math.sin(an)*r0);cx.lineTo(e.x+Math.cos(an)*r1,e.y+Math.sin(an)*r1);cx.stroke()}cx.restore();
   for(let i=0;i<2;i++){const q=(e.t*2+i/2)%1;elipse(e.x,e.y,50*(1-q)+10,'#fb923c',q*.9,3,1)}}
  if(e.h.length>2){cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(let i=1;i<e.h.length;i++){const p=e.h[i-1],q=e.h[i],u=i/e.h.length;cx.globalAlpha=u*.6;cx.strokeStyle='#f97316';cx.lineWidth=34*u;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}cx.restore()}
  esfera(e.x,e.y,(6+k*20)*(1+.05*Math.sin(T*30)),1)}
};
})();
