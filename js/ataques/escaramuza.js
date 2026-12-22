// Escaramuza (first-impression) — como en Sol y Luna: nada más salir, el Pokémon se lanza sobre el rival por sorpresa a
// toda velocidad (aparece una "!" de susto sobre el rival) y le golpea con un impacto verde de bicho enorme. Sólo
// funciona al principio (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.12,VIAJE=.09,DUR=1.25,FILTRO='sepia(1) saturate(4) hue-rotate(40deg) brightness(1.2)';
CUSTOM['first-impression']={
 mv:{cu:'first-impression',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Escaramuza',key:'first-impression',p:90,cd:4,c:1,r:320,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'hit',pr:2,cu:'first-impression',est:'contacto'}),
 start(m,tg,p){m.sc={id:'first-impression',t:0,p};nuevaFx('first-impression',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.4,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'bug',1.6);destello(C.x,C.y,'#f7fee7',60)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,6);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,t=e.tg;dibujaRastro(e,o,FILTRO);
  if(t&&!t.dead&&e.t<.6){const C=cen(t),a=e.t<.05?e.t/.05:e.t>.45?1-(e.t-.45)/.15:1,y=C.y-48-Math.min(1,e.t*20)*6;cx.save();cx.globalAlpha=a;cx.font='bold 26px sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#1e293b';cx.fillStyle='#fde047';cx.strokeText('!',C.x+16,y);cx.fillText('!',C.x+16,y);cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,84*(1-u*.4),'#ecfccb',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(g.x,g.y,14+q*80,i%2?'#bef264':'#65a30d',1-q,6*(1-q)+1,.8)}}}}
};
})();
