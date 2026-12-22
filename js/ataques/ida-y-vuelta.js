// Ida y Vuelta (u-turn) — como en Diamante y Perla: el Pokémon sale disparado hacia el rival, le golpea de pasada con un
// destello verde y vuelve a toda velocidad en un arco, dejando una estela verde con forma de U (después se retira del
// combate para que entre otro: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.18,VIAJE=.14,DUR=1.4;
CUSTOM['u-turn']={
 mv:{cu:'u-turn',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ida y Vuelta',key:'u-turn',p:70,cd:4,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'hit',cu:'u-turn',est:'contacto'}),
 start(m,tg,p){m.sc={id:'u-turn',t:0,p};nuevaFx('u-turn',m,tg,{life:DUR,p,pts:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:1.4,sep:24,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'bug',1.3)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t>CARGA*.5&&e.t<CARGA+VIAJE+.4){const C=cen(o),L=e.pts[e.pts.length-1],off=e.go?Math.sin(clamp01((T-e.go.T0)/.35)*PI)*36:0;if(!L||Math.hypot(C.x-L.x,C.y+off-L.y)>6)e.pts.push({x:C.x,y:C.y+off,T0:T})}},
 edraw(e){const o=e.o;dibujaRastro(e,o,'sepia(1) saturate(5) hue-rotate(50deg) brightness(1.2)');
  const P=e.pts.filter(p=>T-p.T0<.6);if(P.length>1){cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [lw,c] of [[16,'rgba(132,204,22,.35)'],[6,'#a3e635'],[2,'#f7fee7']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>{cx.globalAlpha=1;i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)});cx.globalAlpha=clamp01(1-(T-P[P.length-1].T0)/.6);cx.stroke()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,52*(1-u*.4),'#ecfccb',1-u,u);elipse(g.x,g.y,14+u*54,'#84cc16',1-u,4*(1-u)+1,.8)}}}
};
})();
