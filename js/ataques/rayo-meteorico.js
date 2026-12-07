// Rayo Meteórico (meteor-beam) — el disparo (2º turno; la carga con subida de At. Esp. la hace dosturnos.js).
// Sobre el Pokémon se juntan meteoritos girando que se funden en una esfera dorada, y sale un rayo cósmico dorado y
// anaranjado con rocas y estrellas que lo recorren. No persigue al rival. Choca como rayo.
(()=>{
const DUR=1.6,CARGA=.38,LLEGA=.1,CORTA=1.05;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*24,y:d.A.y+d.uy*12,d}}
CUSTOM['meteor-beam']={
 mv:{cu:'meteor-beam'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Rayo Meteórico',key:'meteor-beam',p:120,cd:5,c:1,r:280,u:1,t:'rock',cat:'spe',acc:90,sty:'beam',cu:'meteor-beam'}),
 start(m,tg,p){m.sc={id:'meteor-beam',t:0};nuevaFx('meteor-beam',m,tg,{life:DUR,p,mt:Array.from({length:6},(_,i)=>({a:i/6*PI*2,r:R(50,80),i}))})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.06;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*14*dt;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}
  if(e.t>=CARGA)fijaRayo(e);const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA)return;
  if(!e.sal){e.sal=1;destello(B.x,B.y,'#fef3c7',56);shk=Math.max(shk,6)}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);shk=Math.max(shk,3.5);
   if(!e.ok&&rayoToca(e,B,k,t,36)){e.ok=1;golpe(t,o,e.p);const C=cen(t);imp(C.x,C.y,'rock',1.6);shk=Math.max(shk,10)}
   if(e.ok&&rayoToca(e,B,k,t,44)&&Math.random()<.5){const C=cen(t);pt({x:C.x,y:C.y,vx:R(-200,200),vy:-R(100,300),gy:800,l:.6,c:'#a8a29e',s:R(3,6),sh:'r',r:R(0,6),vr:R(-8,8)})}
   pt({x:lerp(B.x,d.B.x,R(0,k)),y:lerp(B.y,d.B.y,R(0,k)),vx:R(-30,30),vy:R(-30,30),l:.3,c:Math.random()<.5?'#fde68a':'#fff',s:R(2,4),sh:'s',g:1})}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  // meteoritos que giran y se juntan en la esfera
  if(e.t<CARGA+.08){const k=clamp01(e.t/CARGA);for(const q of e.mt){const r=q.r*(1-k),an=q.a+e.t*6,x=B.x+Math.cos(an)*r,y=B.y+Math.sin(an)*r*.7-(1-k)*40;roca(x,y,6+q.i%2*2,an*2,q.i,1);
    cx.save();cx.globalAlpha=.6;cx.strokeStyle='#fb923c';cx.lineWidth=3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.sin(an)*14,y-Math.cos(an)*10);cx.stroke();cx.restore()}
   aura(B.x,B.y,10+k*28,10+k*28,'#f59e0b',.8);glow(B.x,B.y,6+k*16,'#fff7ed',1)}
  if(e.t>CARGA&&e.t<CORTA+.2){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
   rayoCapas(B.x,B.y,X,Y,[[44,'#7c2d12',.35],[32,'#ea580c',.7],[20,'#f59e0b',.9],[10,'#fef3c7',1,'lighter']],f,.08);
   // rocas y estrellas que recorren el rayo
   for(let i=0;i<6;i++){const s=((i/6)+T*1.8)%1*k,x=lerp(B.x,d.B.x,s)+d.nx*Math.sin(i*2+T*8)*10,y=lerp(B.y,d.B.y,s)+d.ny*Math.sin(i*2+T*8)*10;if(i%2)roca(x,y,5,T*9+i,i,f);else estrella4(x,y,10,'#fde68a',f,T*5+i)}
   glow(B.x,B.y,34,'#fff7ed',f);glow(X,Y,40,'#fde68a',f*.9)}}
};
})();
