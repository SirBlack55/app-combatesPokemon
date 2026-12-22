// Chispa (spark) — como en los juegos: el Pokémon se carga de electricidad (chispas y arcos pequeños por todo el
// cuerpo), embiste y suelta una descarga al chocar: rayos cortos alrededor del rival (puede paralizar: lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,DUR=1.3;
CUSTOM['spark']={
 mv:{cu:'spark',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Chispa',key:'spark',p:65,cd:3.3,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'spark',est:'contacto'}),
 start(m,tg,p){m.sc={id:'spark',t:0,p};nuevaFx('spark',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'elec',1.3)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.6){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*26,y:C.y+Math.sin(a)*30,vx:R(-60,60),vy:R(-60,60),l:.15,c:Math.random()<.5?'#fde047':'#fff',s:R(2,3),sh:'s',g:1})}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o);aura(C.x,C.y,38,44,'#facc15',.35*k);for(let i=0;i<2;i++){const a=R(0,7),b=a+R(.6,1.3),r=26;relampago(C.x+Math.cos(a)*r,C.y+Math.sin(a)*r,C.x+Math.cos(b)*r,C.y+Math.sin(b)*r,{n:4,amp:6,w:1.6})}}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){for(let i=0;i<6;i++){const an=i/6*PI*2+g.T0,r=20+u*30;relampago(g.x+Math.cos(an)*8,g.y+Math.sin(an)*8,g.x+Math.cos(an)*r,g.y+Math.sin(an)*r,{n:4,amp:6,w:2,a:1-u})}estrella4(g.x,g.y,54*(1-u*.4),'#fefce8',1-u,u)}}}
};
})();
