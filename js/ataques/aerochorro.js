// Aerochorro (aeroblast) — como en Oro y Plata: el Pokémon toma aire con fuerza (remolinos que se le juntan delante) y
// dispara un vórtice de viento comprimido: un rayo blanco y celeste en espiral que taladra el aire hasta el rival y
// estalla en una ráfaga (alta probabilidad de crítico: lo pone el motor). No persigue al rival. Choca como rayo.
(()=>{
const DUR=1.6,CARGA=.45,LLEGA=.1,CORTA=1.05;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*26,y:d.A.y+d.uy*12,d}}
CUSTOM['aeroblast']={
 mv:{cu:'aeroblast'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Aerochorro',key:'aeroblast',p:100,cd:4.5,c:1,r:260,u:0,t:'flying',cat:'spe',acc:95,sty:'beam',cu:'aeroblast'}),
 start(m,tg,p){m.sc={id:'aeroblast',t:0};nuevaFx('aeroblast',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.08;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*10*dt;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){if(Math.random()<.8){const a=R(0,7);pt({x:B.x+Math.cos(a)*60,y:B.y+Math.sin(a)*44,vx:-Math.cos(a)*200,vy:-Math.sin(a)*150,l:.3,c:'#f0f9ff',s:2,sh:'k',r:a+PI/2})}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,9);destello(B.x,B.y,'#fff',60)}
  if(e.t<CORTA){shk=Math.max(shk,4);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,36)){e.ok=1;golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'flying',1.8);shk=Math.max(shk,13)}
   if(e.ok&&Math.random()<.5){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:.35,c:'#fff',s:2,sh:'v',g:1})}}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA){const k=e.t/CARGA;for(let i=0;i<3;i++){const an=-T*12+i*2.1;elipse(B.x,B.y,(30-k*16)+i*4,'#e0f2fe',k*.8,2.5,.7)}glow(B.x,B.y,8+k*16,'#f0f9ff',.9*k);return}
  if(e.t>=CORTA+.2)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
  rayoCapas(B.x,B.y,X,Y,[[46,'rgba(125,211,252,.35)',1],[28,'#bae6fd',.8],[14,'#f0f9ff',.95],[5,'#ffffff',1,'lighter']],f,.05);
  const L=Math.hypot(X-B.x,Y-B.y);cx.save();cx.globalAlpha=.85*f;cx.strokeStyle='#fff';cx.lineWidth=2.5;for(let i=0;i<14;i++){const s=((i/14)+T*2.5)%1,x=B.x+d.ux*L*s,y=B.y+d.uy*L*s,w=18*(1-s*.3);cx.beginPath();cx.ellipse(x,y,w*.35,w,Math.atan2(d.uy,d.ux),T*20+i,T*20+i+PI);cx.stroke()}cx.restore();
  glow(B.x,B.y,26,'#fff',.9*f);if(k>=1&&e.ok)estrella4(X,Y,54,'#f0f9ff',f,T*4)}
};
})();
