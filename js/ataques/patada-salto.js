// Patada Salto (jump-kick) — como en los juegos: el Pokémon toma carrerilla, salta y cae sobre el rival con una patada
// en picado: el pie brilla en blanco y el golpe estalla en una estrella con ondas (si falla se hace daño él: lo pone el
// motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.2,DUR=1.4;
CUSTOM['jump-kick']={
 mv:{cu:'jump-kick',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Patada Salto',key:'jump-kick',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:95,sty:'kick',cu:'jump-kick',est:'contacto'}),
 start(m,tg,p){m.sc={id:'jump-kick',t:0,p};nuevaFx('jump-kick',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'fighting',1.5)}});
  if(!m.dead){if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI*.85)*48;m.tilt=.35*(Math.cos(m.a)>=0?1:-1)}else if(!s.go&&s.t<CARGA){m.sqz=.3*s.t/CARGA}else m.tilt=0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(1.6) saturate(.5)');if(o.embiste){const x=C.x+Math.cos(o.a)*22,y=C.y+18;glow(x,y,14,'#fff',.9);aura(x,y,26,26,'#fdba74',.5)}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y,60*(1-u*.4),'#fff',1-u,u);estrella5(g.x,g.y,34*(1-u*.4),'#fdba74',1-u,-u);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*64,'#fed7aa',1-q,4*(1-q)+1,.8)}}}}
};
})();
