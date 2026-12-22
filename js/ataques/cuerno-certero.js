// Cuerno Certero (smart-strike) — como en Sol y Luna: el cuerno del Pokémon brilla como acero pulido con una mira que
// apunta al rival; se lanza en línea recta y lo ensarta con un golpe certero que suelta un destello plateado en cruz
// (nunca falla: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.13,DUR=1.4;
CUSTOM['smart-strike']={
 mv:{cu:'smart-strike',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cuerno Certero',key:'smart-strike',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:0,sty:'hit',cu:'smart-strike',est:'contacto'}),
 start(m,tg,p){m.sc={id:'smart-strike',t:0,p};nuevaFx('smart-strike',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'steel',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o),t=e.tg;dibujaRastro(e,o,'grayscale(1) brightness(1.6)');
  if(!e.go&&t&&!t.dead&&e.t<CARGA+VIAJE){const T2=cen(t),k=clamp01(e.t/CARGA),r=40-20*k;cx.save();cx.globalAlpha=k;cx.strokeStyle='#e2e8f0';cx.lineWidth=2;cx.beginPath();cx.arc(T2.x,T2.y,r,0,7);for(let i=0;i<4;i++){const an=i*PI/2;cx.moveTo(T2.x+Math.cos(an)*(r-8),T2.y+Math.sin(an)*(r-8));cx.lineTo(T2.x+Math.cos(an)*(r+8),T2.y+Math.sin(an)*(r+8))}cx.stroke();cx.restore();
   const x=C.x+Math.cos(o.a)*22,y=C.y-14;estrella4(x,y,12*k,'#fff',k,T*6)}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y,74*(1-u*.4),'#f1f5f9',1-u,0);estrella4(g.x,g.y,40*(1-u*.4),'#fff',1-u,PI/4);elipse(g.x,g.y,14+u*56,'#cbd5e1',1-u,4*(1-u)+1,.8)}}}
};
})();
