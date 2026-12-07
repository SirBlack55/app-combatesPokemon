// Pájaro Osado (brave-bird): el Pokémon sube al cielo, se envuelve en un aura de fuego azul con forma de pájaro (alas de
// llama abiertas) y se lanza en picado contra el rival; el choque estalla en plumas y llamas azules (el retroceso lo pone el motor).
(()=>{
const SUBE=.42,CAE=.2,DUR=1.6,ALTO=110;
function pajaro(x,y,ang,s,a){cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);
 // alas de llama: dos abanicos de lenguas azules hacia atrás
 for(const sg of[-1,1])for(let i=0;i<5;i++){const an=PI+sg*(.55+i*.18),L=s*(1.5-i*.16),ox=-s*.2,oy=sg*s*.15,fl=Math.sin(T*24+i)*.06;
  cx.save();cx.translate(ox,oy);cx.rotate(an+fl*sg);cx.globalAlpha=clamp01(a)*.95;cx.drawImage(humoSpr(i%2?'#1d4ed8':'#3b82f6'),0,-s*.2,L,s*.4);cx.restore()}
 // cuerpo/pico de luz
 cx.globalAlpha=clamp01(a);cx.drawImage(humoSpr('#60a5fa'),-s*.9,-s*.35,s*1.6,s*.7);cx.restore();
 cx.save();cx.globalCompositeOperation='lighter';cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);cx.drawImage(glowSpr('#bfdbfe'),-s*.3,-s*.25,s*.9,s*.5);cx.restore()}
CUSTOM['brave-bird']={
 mv:{cu:'brave-bird',r:340,tk:0,est:'contacto'},
 fallback:()=>({n:'Pájaro Osado',key:'brave-bird',p:120,cd:4.5,c:1,r:340,u:0,tk:0,t:'flying',cat:'phy',acc:100,sty:'hit',cu:'brave-bird',est:'contacto'}),
 start(m,tg,p){m.sc={id:'brave-bird',t:0,p};nuevaFx('brave-bird',m,tg,{life:DUR,p})},
 run(m,dt,s){const t=s.t,tg=m.tg;if(m.dead){m.z=0;m.embiste=false;return true}
  if(t<SUBE){m.z=suave(t/SUBE)*ALTO;m.tilt=-.2;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);return false}
  if(!s.h){if(!tg||tg.dead){m.z=0;m.tilt=0;return true}if(s.x1==null){s.xa=m.x;s.ya=m.y;s.x1=tg.x-Math.cos(m.a)*26;s.y1=tg.y-Math.sin(m.a)*10}
   const u=clamp01((t-SUBE)/CAE);m.embiste=true;m.x=lerp(s.xa,s.x1,u*u);m.y=lerp(s.ya,s.y1,u*u);m.z=ALTO*(1-u*u);m.tilt=.5;
   if(u>=1){s.h=1;s.th=t;m.embiste=false;m.z=0;m.tilt=0;golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,14);imp(C.x,C.y,'flying',1.7);destello(C.x,C.y,'#dbeafe',64);luz(C.x,C.y+20,'#3b82f6',140,.6);
    for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340)-60,gy:120,sw:90,l:R(.8,1.3),c:i%2?'#f8fafc':'#cbd5e1',s:R(5,8),sh:'l',r:a,vr:R(-4,4)})}
    for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,300),vy:Math.sin(a)*R(150,300),l:R(.3,.6),c:i%2?'#3b82f6':'#93c5fd',s:R(4,7),g:1})}
    m.kx=(m.kx||0)-Math.cos(m.a)*200;m.ky=(m.ky||0)-Math.sin(m.a)*90}return false}
  m.sqz=Math.max(0,.4-(t-s.th)*2);return t>=s.th+.35},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<SUBE+CAE&&e.t>.15)for(let i=0;i<2;i++)pt({x:C.x+R(-14,14),y:C.y+R(-10,10),vx:-Math.cos(o.a)*R(100,260),vy:-Math.sin(o.a)*R(100,260)-R(0,60),l:R(.3,.5),c:i?'#1d4ed8':'#60a5fa',s:R(4,7)})},
 esuelo(e){const o=e.o;if(e.t<SUBE+CAE)sombra(o.x,o.y+4,18,.35)},
 edraw(e){const o=e.o,C=cen(o),k=clamp01((e.t-.1)/(SUBE-.1)),a=e.t<SUBE+CAE+.05?1:clamp01(1-(e.t-SUBE-CAE-.05)/.25);if(a<=0||k<=0)return;
  const ang=o.embiste?Math.atan2(Math.sin(o.a)*.6+.6,Math.cos(o.a)):Math.cos(o.a)>=0?0:PI;pajaro(C.x,C.y,ang,72*k,a);aura(C.x,C.y,50*k,40*k,'#1d4ed8',.5*a)}
};
})();
