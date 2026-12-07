// Cabezazo (skull-bash) — como en los juegos: el Pokémon mete la cabeza y se prepara (el cuerpo se le endurece con un
// brillo blanco y sube su Defensa), luego embiste con la cabeza por delante a toda velocidad y el golpe retumba con una
// onda de choque. Con animación propia la carga va aquí (conversor.js no le pone el "dos turnos"). Choca como embestida.
(()=>{
const CARGA=.62,VIAJE=.15,DUR=1.6;
CUSTOM['skull-bash']={
 mv:{cu:'skull-bash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cabezazo',key:'skull-bash',p:130,cd:6,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'skull-bash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'skull-bash',t:0,p};nuevaFx('skull-bash',m,tg,{life:DUR,p})},
 run(m,dt,s){if(!s.def&&s.t>.25){s.def=1;try{stg(m,{def:1})}catch(er){}}   // como en los juegos: al prepararse sube la Defensa
  return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:1,sep:30,sqz:.5,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,15);imp(C.x,C.y,'normal',1.8);destello(C.x,C.y,'#fff',70)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);if(o.sc&&o.sc.go)e.go=o.sc.go},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,54,24,'#94a3b8',.45*clamp01(e.t/CARGA))},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(2) saturate(0)');
  if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o);glow(C.x,C.y,30+k*10,'#f8fafc',.4*k*(.7+.3*Math.sin(T*20)));for(let i=0;i<2;i++){const q=(e.t*2.5+i/2)%1;elipse(C.x,C.y,50*(1-q)+10,'#e2e8f0',q*.8*k,2.5,1)}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,90*(1-u*.4),'#fff',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(g.x,g.y,14+q*90,'#e2e8f0',1-q,6*(1-q)+1,.8)}}}}
};
})();
