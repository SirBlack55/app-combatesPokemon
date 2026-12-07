// Rayo Señal (signal-beam) — como en los juegos: el Pokémon dispara un rayo de luz parpadeante hecho de destellos de
// colores (rojo, verde y amarillo) que corren por el haz como señales luminosas; al rival le deja deslumbrado. No persigue
// al rival. Choca como rayo.
(()=>{
const DUR=1.2,CARGA=.25,LLEGA=.08,CORTA=.85,COL=['#f87171','#4ade80','#facc15','#60a5fa'];
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*24,y:d.A.y+d.uy*12,d}}
CUSTOM['signal-beam']={
 mv:{cu:'signal-beam'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Rayo Señal',key:'signal-beam',p:75,cd:3.7,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'beam',cu:'signal-beam'}),
 start(m,tg,p){m.sc={id:'signal-beam',t:0};nuevaFx('signal-beam',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:.05;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){if(Math.random()<.6){const a=R(0,7);pt({x:B.x+Math.cos(a)*30,y:B.y+Math.sin(a)*24,vx:-Math.cos(a)*90,vy:-Math.sin(a)*70,l:.25,c:COL[Math.floor(R(0,4))],s:R(2,3.5),sh:'s',g:1})}return}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,30)){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'bug',1.2);shk=Math.max(shk,7)}
   if(e.ok&&Math.random()<.5){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,240),vy:Math.sin(a)*R(100,240),l:.35,c:COL[Math.floor(R(0,4))],s:R(3,5),sh:'s',r:a,g:1})}}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA){const k=e.t/CARGA;glow(B.x,B.y,10+k*14,COL[Math.floor(T*12)%4],.8);return}
  if(e.t>=CORTA+.15)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.15,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
  rayoCapas(B.x,B.y,X,Y,[[22,'rgba(163,230,53,.35)',1],[10,'#ecfccb',.9],[4,'#ffffff',1,'lighter']],f,.05);
  // destellos de colores que corren por el haz
  for(let i=0;i<9;i++){const s=((i/9)+T*2.6)%1*k,x=lerp(B.x,d.B.x,s),y=lerp(B.y,d.B.y,s),c=COL[(i+Math.floor(T*10))%4];glow(x,y,15,c,.95*f);estrella4(x,y,10,c,f,T*8+i)}
  glow(B.x,B.y,22,'#ecfccb',.8*f)}
};
})();
