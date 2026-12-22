// Ala Mortífera (oblivion-wing) — como en X e Y: el Pokémon abre las alas y dispara un rayo rojo carmesí que absorbe la
// vida del rival; de él vuelven unas partículas rojas que curan al usuario (la curación la pone el motor). No persigue
// al rival. Choca como rayo.
(()=>{
const DUR=1.9,CARGA=.45,LLEGA=.1,CORTA=1;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*24,y:d.A.y+d.uy*12,d}}
CUSTOM['oblivion-wing']={
 mv:{cu:'oblivion-wing'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Ala Mortífera',key:'oblivion-wing',p:80,cd:4.2,c:1,r:260,u:0,t:'flying',cat:'spe',acc:100,sty:'beam',cu:'oblivion-wing'}),
 start(m,tg,p){m.sc={id:'oblivion-wing',t:0};nuevaFx('oblivion-wing',m,tg,{life:DUR,p,lu:Array.from({length:10},()=>({d:R(0,.3),o:R(-30,30),f:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?-.2*s.t/CARGA:0;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t<CARGA){if(Math.random()<.7){const a=R(0,7);pt({x:B.x+Math.cos(a)*50,y:B.y+Math.sin(a)*40,vx:-Math.cos(a)*160,vy:-Math.sin(a)*120,l:.3,c:'#fca5a5',s:R(2,3),g:1})}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,8);destello(B.x,B.y,'#fecaca',60)}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,34)){e.ok=1;e.T0=T;golpe(t,o,e.p);t.flash=.15;imp(e.cx,e.cy,'flying',1.6);shk=Math.max(shk,11)}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const B=boca(e),d=B.d,C=cen(o);
  if(e.t<CARGA){const k=e.t/CARGA;aura(C.x,C.y,60*k,40*k,'#991b1b',.4*k);glow(B.x,B.y,8+k*16,'#f87171',.9*k);return}
  if(e.t<CORTA+.2){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);rayoCapas(B.x,B.y,X,Y,[[40,'rgba(127,29,29,.45)',1],[24,'#dc2626',.85],[10,'#fecaca',.95],[3,'#fff',1,'lighter']],f,.06);glow(B.x,B.y,24,'#fecaca',.8*f)}
  if(e.ok&&e.cx!=null&&!o.dead)for(const l of e.lu){const q=(T-e.T0-.2-l.d)/.6;if(q<0||q>1)continue;const x=lerp(e.cx,C.x,suave(q)),y=lerp(e.cy,C.y,suave(q))-Math.sin(q*PI)*(30+l.o)+Math.sin(T*8+l.f)*4;glow(x,y,6,'#ef4444',.9);glow(x,y,2.5,'#fff',1)}}
};
})();
