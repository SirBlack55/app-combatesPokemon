// Fuerza Lunar (moonblast) — como en los juegos: el cielo se oscurece y aparece una luna llena enorme, rosada y brillante,
// sobre el Pokémon; su luz baja hasta él en una columna y se condensa delante en una esfera de luz rosa con destellos que
// giran. La esfera sale disparada dejando una estela de estrellas y estalla contra el rival en un gran resplandor rosa.
// Proyectil (puede chocar).
(()=>{
const LUNA=.55,VEL=470,ALT=200;
function luna(x,y,r,a){if(a<=0)return;aura(x,y,r*2.5,r*2.5,'#ec4899',.38*a);aura(x,y,r*1.6,r*1.6,'#f9a8d4',.5*a);
 cx.save();cx.globalAlpha=clamp01(a);const G=cx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);G.addColorStop(0,'#fff1f8');G.addColorStop(.5,'#fbcfe8');G.addColorStop(1,'#f472b6');
 cx.fillStyle=G;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
 for(const [dx,dy,q] of [[-.35,-.2,.22],[.25,.25,.28],[.42,-.33,.13],[-.15,.48,.12],[.02,-.02,.09],[-.55,.2,.08]]){cx.fillStyle='rgba(190,24,93,.22)';cx.beginPath();cx.arc(x+dx*r,y+dy*r,q*r,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.arc(x+dx*r-q*r*.25,y+dy*r-q*r*.25,q*r*.55,0,7);cx.fill()}
 cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r-1,0,7);cx.stroke();
 cx.globalAlpha=clamp01(a)*.55;cx.strokeStyle='#fbcfe8';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,r*1.22+Math.sin(T*4)*2,0,7);cx.stroke();cx.restore()}
function esfera(x,y,r,a){if(a<=0)return;aura(x,y,r*2.4,r*2.4,'#ec4899',.45*a);glow(x,y,r*1.7,'#fbcfe8',.8*a);
 cx.save();cx.globalAlpha=clamp01(a);const G=cx.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);G.addColorStop(0,'#ffffff');G.addColorStop(.5,'#fce7f3');G.addColorStop(1,'#f472b6');cx.fillStyle=G;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.restore();
 for(let i=0;i<3;i++){const an=T*6+i*2.1;estrella4(x+Math.cos(an)*r*1.5,y+Math.sin(an)*r*1.5*.6,r*.5,'#fff',a,an)}}
CUSTOM['moonblast']={
 mv:{cu:'moonblast'},
 fallback:()=>({n:'Fuerza Lunar',key:'moonblast',p:95,cd:4.2,c:1,r:260,u:0,t:'fairy',cat:'spe',acc:100,sty:'orb',cu:'moonblast'}),
 start(m,tg,p){m.sc={id:'moonblast',t:0};const d=dirA(m,tg);nuevaFx('moonblast',m,tg,{life:5,p,dm:p.p,x:d.A.x+d.ux*26,y:d.A.y+d.uy*12,a:Math.atan2(d.uy,d.ux),lx:m.x+R(-20,20),ly:Math.max(m.y-ALT,(typeof CAM!=='undefined'?CAM.y-H/(2*CAM.z):0)+70),h:[]})},   // la luna siempre dentro de la pantalla
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<LUNA?-.12*Math.min(1,s.t/.2):0;m.sqz=s.t>LUNA-.08&&s.t<LUNA+.1?.25:0;return s.t>=LUNA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.t<LUNA){dim=Math.max(dim,.32*Math.min(1,e.t/.2));if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*26;e.y=d.A.y+d.uy*12;e.a=Math.atan2(d.uy,d.ux);
   // motas de luz de luna que caen
   if(Math.random()<.7)pt({x:e.lx+R(-30,30),y:e.ly+R(0,40),vx:(e.x-e.lx)*R(1.4,1.9),vy:(e.y-e.ly)*R(1.4,1.9),l:.5,c:Math.random()<.5?'#fdf2f8':'#f9a8d4',s:R(2,3.5),sh:'s',g:1});return}
  if(e.boom!=null){e.boom+=dt;e.life=.8-e.boom;return}
  if(!e.sal){e.sal=1;destello(e.x,e.y,'#fdf2f8',40)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3.5)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};e.h.push({x:e.x,y:e.y});if(e.h.length>10)e.h.shift();
  if(Math.random()<.8)pt({x:e.x+R(-8,8),y:e.y+R(-8,8),vx:-Math.cos(e.a)*60+R(-30,30),vy:-Math.sin(e.a)*60+R(-30,30),l:R(.4,.7),c:Math.random()<.5?'#fff':'#f9a8d4',s:R(3,5),sh:'s',r:R(0,6),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'fairy',1.7);destello(C.x,C.y,'#fff',70);luz(C.x,C.y+26,'#f472b6',150,.6);
   for(let i=0;i<26;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,380),vy:Math.sin(a)*R(150,380),l:R(.5,.9),c:['#fff','#f9a8d4','#fbcfe8'][i%3],s:R(3,6),sh:'s',r:a,g:1})}}}
  if(e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){const o=e.o;
  // la luna (aparece y se desvanece cuando sale la esfera)
  const la=e.t<LUNA?clamp01(e.t/.25):clamp01(1-(e.t-LUNA)/.45);
  if(la>0){luna(e.lx,e.ly,48,la);
   // columna de luz de luna hasta el Pokémon
   if(e.t<LUNA+.15){cx.save();const G=cx.createLinearGradient(0,e.ly,0,e.y);G.addColorStop(0,'rgba(253,242,248,.6)');G.addColorStop(1,'rgba(244,114,182,.25)');cx.globalAlpha=la*.9;cx.fillStyle=G;cx.beginPath();cx.moveTo(e.lx-20,e.ly+30);cx.lineTo(e.lx+20,e.ly+30);cx.lineTo(e.x+34,e.y);cx.lineTo(e.x-34,e.y);cx.closePath();cx.fill();cx.restore()}}
  if(e.boom!=null){const u=e.boom/.8;aura(e.x,e.y,40+u*80,40+u*80,'#ec4899',(1-u)*.55);elipse(e.x,e.y,24+u*100,'#fbcfe8',1-u,6*(1-u)+1,1);estrella4(e.x,e.y,90*(1-u*.5),'#fdf2f8',1-u,u);return}
  const k=e.t<LUNA?clamp01((e.t-.15)/(LUNA-.15)):1;
  // estela de luz rosa
  if(e.h.length>2){cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(let i=1;i<e.h.length;i++){const p=e.h[i-1],q=e.h[i],u=i/e.h.length;cx.globalAlpha=u*.7;cx.strokeStyle='#f9a8d4';cx.lineWidth=24*u;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}cx.restore()}
  esfera(e.x,e.y,(7+k*14)*(1+.08*Math.sin(T*24)),k>0?1:0)}
};
})();
