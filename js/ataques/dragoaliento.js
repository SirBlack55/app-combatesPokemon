// Dragoaliento (dragon-breath) — como en los juegos: el Pokémon toma aire y exhala un chorro de aliento de dragón: una
// llamarada en cono de color azul, morado y verdoso que se abre hacia el rival y lo envuelve (puede paralizar: lo pone
// el motor). No persigue al rival. Choca como rayo.
(()=>{
const DUR=1.3,CARGA=.22,LLEGA=.14,CORTA=.8,COL=['#818cf8','#a78bfa','#2dd4bf','#c4b5fd'];
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*20,y:d.A.y+d.uy*10,d}}
CUSTOM['dragon-breath']={
 mv:{cu:'dragon-breath'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Dragoaliento',key:'dragon-breath',p:60,cd:3.3,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'beam',cu:'dragon-breath'}),
 start(m,tg,p){m.sc={id:'dragon-breath',t:0};nuevaFx('dragon-breath',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<CARGA?-.15*s.t/CARGA:0;m.sqz=s.t<CARGA?.2:.05;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t>CARGA&&e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);for(let i=0;i<4;i++){const u=R(0,k),w=u*36,x=lerp(B.x,d.B.x,u)+d.nx*R(-w,w),y=lerp(B.y,d.B.y,u)+d.ny*R(-w,w);pt({x,y,vx:d.ux*120+R(-30,30),vy:d.uy*120+R(-30,30)-20,l:R(.2,.4),c:COL[i],s:R(4,9),g:1})}
   if(!e.ok&&rayoToca(e,B,k,t,40)){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'dragon',1.3);shk=Math.max(shk,7)}}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;if(e.t<CARGA||e.t>=CORTA+.2)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,L=Math.hypot(d.B.x-B.x,d.B.y-B.y)*k;
  cx.save();cx.translate(B.x,B.y);cx.rotate(Math.atan2(d.uy,d.ux));cx.globalAlpha=.75*f;const G=cx.createLinearGradient(0,0,L,0);G.addColorStop(0,'rgba(237,233,254,.9)');G.addColorStop(.4,'rgba(129,140,248,.75)');G.addColorStop(1,'rgba(45,212,191,.3)');cx.fillStyle=G;
  cx.beginPath();cx.moveTo(0,-6);for(let i=0;i<=10;i++){const q=i/10;cx.lineTo(L*q,-6-q*34+Math.sin(T*24+i)*4)}for(let i=10;i>=0;i--){const q=i/10;cx.lineTo(L*q,6+q*34+Math.sin(T*22+i)*4)}cx.closePath();cx.fill();cx.restore();
  glow(B.x,B.y,18,'#ede9fe',.8*f)}
};
})();
