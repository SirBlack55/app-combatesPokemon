// Lanzallamas (flamethrower): el fuego se acumula en la boca y sale un chorro continuo y turbulento (núcleo amarillo
// casi blanco, naranja y bordes rojos) que envuelve al rival en llamas, con brasas y humo. Choca como rayo.
(()=>{
const DUR=1.45,CARGA=.2,LLEGA=.13,CORTA=1.02;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*20,y:d.A.y+d.uy*10,d}}
CUSTOM['flamethrower']={
 mv:{cu:'flamethrower',est:'distancia'},
 choque:{fija:CARGA+LLEGA+.01},                // en un pulso el rayo sale entero desde el principio
 fallback:()=>({n:'Lanzallamas',key:'flamethrower',p:90,cd:4,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'beam',cu:'flamethrower'}),
 start(m,tg,p){m.sc={id:'flamethrower',t:0};nuevaFx('flamethrower',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:.08;if(s.t>CARGA&&s.t<CORTA)m.x+=Math.sin(s.t*80)*.5;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(t.dead&&e.t<CORTA)e.t=CORTA;
  if(e.t>=CARGA&&!e.ap){fijaRayo(e);const dx=e.ap.x-o.x,dy=e.ap.y-o.y,L=Math.hypot(dx,dy)||1;e.rastro=rastroFuego(o,o.x+dx/L*22,o.y+dy/L*10,e.ap.x,e.ap.y,{w:18,rev:0})}   // suelo calcinado por donde pasa
  const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){for(let i=0;i<2;i++){const a=R(0,7),r=R(24,44);pt({x:B.x+Math.cos(a)*r,y:B.y+Math.sin(a)*r,vx:-Math.cos(a)*r*5,vy:-Math.sin(a)*r*5,l:.2,c:i?'#fde047':'#fb923c',s:R(2,4),g:1})}return}
  if(e.t<CORTA){
   const k=clamp01((e.t-CARGA)/LLEGA);if(e.rastro&&!e.cho)e.rastro.rev=Math.max(e.rastro.rev,k);
   for(let i=0;i<3;i++){const s=R(0,k),x=lerp(B.x,d.B.x,s),y=lerp(B.y,d.B.y,s);pt({x:x+d.nx*R(-8,8)*s*2,y:y+d.ny*R(-8,8)*s*2,vx:d.ux*R(80,200)+R(-40,40),vy:d.uy*R(80,200)-R(40,120),l:R(.3,.6),c:['#fde047','#f97316','#dc2626'][i],s:R(1.5,3),g:i==0?1:0,sh:'v'})}
   if(!e.ok&&rayoToca(e,B,k,t,34)){e.ok=1;golpe(t,o,e.p);shk=Math.max(shk,6)}
   if(e.ok&&rayoToca(e,B,k,t,40)){
    const C=cen(t);for(let i=0;i<3;i++)pt({x:C.x+R(-22,22),y:C.y+R(-10,30),vx:R(-30,30),vy:-R(90,200),l:R(.3,.55),c:['#fde047','#f97316','#dc2626'][i],s:R(4,8),g:i==0?1:0});
    if(Math.random()<.08)humo(C.x+R(-14,14),C.y-44,'#78716c',1,12);shk=Math.max(shk,2.5)}}
  else if(!e.fin){e.fin=1;if(e.ok&&!t.dead){const C=cen(t);imp(C.x,C.y,'fire',1.2);humo(C.x,C.y-40,'#78716c',4,14)}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA){const k=e.t/CARGA;aura(B.x,B.y,10+k*26,10+k*26,'#ea580c',.8);glow(B.x,B.y,6+k*12,'#fde047',1);return}
  const k=clamp01((e.t-CARGA)/LLEGA),cola=clamp01((e.t-CORTA)/.22),fin=1-clamp01((e.t-CORTA-.1)/.3);if(fin<=0)return;
  // chorro: muchas "bocanadas" de fuego que avanzan por la línea, crecen y ondulan
  const N=38,len=d.L-20,bola=(i,esc)=>{const s=((i/N)+T*2.4)%1;if(s>k||s<cola)return null;
   const r=(6+s*22)*(1+.25*Math.sin(i*7.3+T*20))*esc,ond=Math.sin(s*11-T*24+i)*(3+s*12);return{x:B.x+d.ux*len*s+d.nx*ond,y:B.y+d.uy*len*s+d.ny*ond-s*s*8,r,s}};
  // capas de fuera a dentro: rojo y naranja con mezcla normal (conservan el color sobre la hierba), núcleo amarillo-blanco sumado
  cx.save();
  for(const [col,esc,al] of [['#b91c1c',1.75,.55],['#ea580c',1.3,.7],['#f59e0b',.9,.8]]){for(let i=0;i<N;i++){const b=bola(i,esc);if(!b)continue;cx.globalAlpha=al*fin*(b.s<.08?b.s/.08:1);cx.drawImage(humoSpr(col),b.x-b.r,b.y-b.r,b.r*2,b.r*2)}}
  cx.globalCompositeOperation='lighter';for(let i=0;i<N;i++){const b=bola(i,.6);if(!b)continue;cx.globalAlpha=.85*fin;cx.drawImage(glowSpr('#fde047'),b.x-b.r,b.y-b.r,b.r*2,b.r*2)}
  cx.restore();
  // el rival envuelto en llamas
  if(e.ok&&!e.cho&&!t.dead&&e.t<CORTA+.25){const C=cen(t),a=fin;cx.save();
   for(let i=0;i<8;i++){const f=(T*3+i/8)%1,x=C.x+Math.sin(i*2.3)*20,y=C.y+18-f*64,r=(24-f*15);cx.globalAlpha=(1-f)*.85*a;cx.drawImage(humoSpr(i%2?'#dc2626':'#f97316'),x-r,y-r*1.4,r*2,r*2.8)}
   cx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=(T*3.4+i/5)%1,x=C.x+Math.sin(i*1.9)*14,y=C.y+14-f*50,r=12-f*8;cx.globalAlpha=(1-f)*.8*a;cx.drawImage(glowSpr('#fde047'),x-r,y-r*1.3,r*2,r*2.6)}
   cx.restore()}
  glow(B.x,B.y,22,'#fff3b0',fin*(1-cola))}
};
})();
