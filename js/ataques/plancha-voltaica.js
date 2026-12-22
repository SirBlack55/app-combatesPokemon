// Plancha Voltaica (supercell-slam) — como en Escarlata y Púrpura (DLC): el Pokémon se carga de electricidad (rayos por
// todo el cuerpo), da un gran salto y cae en plancha sobre el rival; en el choque un rayo enorme baja del cielo sobre el
// punto del impacto y la electricidad se extiende por el suelo (si falla, se hace daño: lo pone el motor).
(()=>{
const CARGA=.3,SALTO=.36,DUR=1.6;
CUSTOM['supercell-slam']={
 mv:{cu:'supercell-slam',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Plancha Voltaica',key:'supercell-slam',p:100,cd:4.6,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:95,sty:'hit',cu:'supercell-slam',est:'contacto'}),
 start(m,tg,p){m.sc={id:'supercell-slam',t:0,p};nuevaFx('supercell-slam',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SALTO,tras:.4,rebote:.7,sep:16,sqz:.45,
  alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'elec',1.8);destello(C.x,C.y,'#fefce8',90);luz(tg.x,tg.y,'#facc15',220,.6)}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/SALTO);m.z=Math.sin(u*PI)*90}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+SALTO){const C=cen(o);if(Math.random()<.6){const a=R(0,7);pt({x:C.x+Math.cos(a)*28,y:C.y+Math.sin(a)*32,vx:R(-60,60),vy:R(-60,60),l:.15,c:'#fde047',s:R(2,3),sh:'s',g:1})}}},
 esuelo(e){const g=e.go;if(g){const u=(T-g.T0)/.7;if(u<1){elipse(g.gx,g.gy+4,30+u*120,'#facc15',1-u,6*(1-u)+1);elipse(g.gx,g.gy+4,24+u*100,'#fff',(1-u)*.7,2)}}},
 edraw(e){const o=e.o;
  if(e.t<CARGA+SALTO){const k=clamp01(e.t/CARGA),C=cen(o);aura(C.x,C.y,44,50,'#facc15',.35*k);for(let i=0;i<2;i++){const a=R(0,7),b=a+R(.7,1.4),rr=28;relampago(C.x+Math.cos(a)*rr,C.y+Math.sin(a)*rr,C.x+Math.cos(b)*rr,C.y+Math.sin(b)*rr,{n:4,amp:7,w:1.8})}}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){if(u<.5)relampago(g.x+R(-10,10),g.y-260,g.x,g.y,{n:10,amp:22,w:6*(1-u),a:1-u*2,ramas:3});
   // electricidad que corre por el suelo
   for(let i=0;i<6;i++){const an=i/6*PI*2+.3,r=30+u*90;relampago(g.gx,g.gy+2,g.gx+Math.cos(an)*r,g.gy+2+Math.sin(an)*r*.45,{n:5,amp:8,w:2,a:1-u})}
   estrella4(g.x,g.y,90*(1-u*.4),'#fefce8',1-u,u)}}}
};
})();
