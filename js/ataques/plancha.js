// Plancha (lunge) — como en Sol y Luna: el Pokémon se envuelve en energía verde de bicho y se abalanza sobre el rival con
// todo el cuerpo; el golpe estalla en un destello verde con ondas, y el rival se queda sin fuerzas (bajada de Ataque:
// la enseñan las flechas automáticas de _fx.js). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.15,DUR=1.35,FILTRO='sepia(1) saturate(4) hue-rotate(40deg) brightness(1.2)';
CUSTOM['lunge']={
 mv:{cu:'lunge',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Plancha',key:'lunge',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'hit',cu:'lunge',est:'contacto'}),
 start(m,tg,p){m.sc={id:'lunge',t:0,p};nuevaFx('lunge',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.7,sep:28,sqz:.45,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'bug',1.5);destello(C.x,C.y,'#f7fee7',56)}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI)*26}else if(s.h)m.z=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.6){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*30,y:C.y+Math.sin(a)*34,vx:-Math.cos(a)*50,vy:-Math.sin(a)*50,l:.3,c:'#bef264',s:R(2,3.5),g:1})}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,54,24,'#4d7c0f',.5*clamp01(e.t/CARGA))},
 edraw(e){const o=e.o;dibujaRastro(e,o,FILTRO);if(e.t<CARGA+VIAJE){const C=cen(o);aura(C.x,C.y,40,46,'#84cc16',.35*clamp01(e.t/CARGA))}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,74*(1-u*.4),'#ecfccb',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(g.x,g.y,12+q*70,i%2?'#bef264':'#65a30d',1-q,5*(1-q)+1,.8)}}}}
};
})();
