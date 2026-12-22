// Metaláser (steel-beam) — como en Espada y Escudo: el Pokémon concentra todo su acero en un punto que brilla cada vez
// más (destellos plateados que se cierran sobre él) y dispara un láser enorme de acero, plateado con núcleo blanco y
// rayas metálicas que lo recorren; el esfuerzo le hace daño a él mismo (lo pone el motor). No persigue al rival. Choca
// como rayo.
(()=>{
const DUR=1.6,CARGA=.5,LLEGA=.08,CORTA=1.1;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*26,y:d.A.y+d.uy*12,d}}
CUSTOM['steel-beam']={
 mv:{cu:'steel-beam'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Metaláser',key:'steel-beam',p:140,cd:6,c:1,r:260,u:0,t:'steel',cat:'spe',acc:95,sty:'beam',cu:'steel-beam'}),
 start(m,tg,p){m.sc={id:'steel-beam',t:0};nuevaFx('steel-beam',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.35*s.t/CARGA:.08;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*14*dt;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){if(Math.random()<.7){const a=R(0,7);pt({x:B.x+Math.cos(a)*50,y:B.y+Math.sin(a)*40,vx:-Math.cos(a)*170,vy:-Math.sin(a)*130,l:.3,c:Math.random()<.5?'#fff':'#cbd5e1',s:R(2,4),sh:'d',r:a,g:1})}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,9);destello(B.x,B.y,'#fff',70)}
  if(e.t<CORTA){shk=Math.max(shk,4);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,38)){e.ok=1;golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'steel',1.8);shk=Math.max(shk,13)}
   if(e.ok&&Math.random()<.6){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:.35,c:Math.random()<.5?'#fde047':'#fff',s:R(2,3.5),sh:'v',g:1})}}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA){const k=e.t/CARGA;glow(B.x,B.y,10+k*24,'#f8fafc',.9*k);estrella4(B.x,B.y,20+k*40,'#fff',k,e.t*6);return}
  if(e.t>=CORTA+.2)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
  rayoCapas(B.x,B.y,X,Y,[[52,'rgba(100,116,139,.45)',1],[36,'#94a3b8',.85],[22,'#e2e8f0',.9],[9,'#ffffff',1,'lighter']],f,.05);
  cx.save();cx.globalAlpha=.7*f;cx.strokeStyle='#475569';cx.lineWidth=2;for(let i=0;i<10;i++){const s=((i/10)+T*3)%1*k,x=lerp(B.x,d.B.x,s),y=lerp(B.y,d.B.y,s);cx.beginPath();cx.moveTo(x+d.nx*16,y+d.ny*16);cx.lineTo(x-d.nx*16,y-d.ny*16);cx.stroke()}cx.restore();
  glow(B.x,B.y,30,'#fff',.9*f);if(k>=1&&e.ok)estrella4(X,Y,54,'#f1f5f9',f,T*4)}
};
})();
