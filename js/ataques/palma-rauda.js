// Palma Rauda (upper-hand) — como en Escarlata y Púrpura: el Pokémon se adelanta en un destello y le da al rival un
// golpe de palma hacia arriba: una mano de energía naranja sube desde abajo con un impacto que lo hace retroceder (ataca
// antes que nadie: prioridad, lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.1,VIAJE=.1,DUR=1.2;
CUSTOM['upper-hand']={
 mv:{cu:'upper-hand',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Palma Rauda',key:'upper-hand',p:65,cd:3,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'upper-hand',est:'contacto',pr:3}),
 start(m,tg,p){m.sc={id:'upper-hand',t:0,p};nuevaFx('upper-hand',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.9,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'fighting',1.3)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(1.6) sepia(.8)');const g=e.go;if(!g)return;const d=T-g.T0,u=d/.45;if(u>=1)return;const y=g.y+20-clamp01(d/.1)*40;
  cx.save();cx.globalAlpha=(1-u)*.9;cx.fillStyle='#fb923c';cx.strokeStyle='#fff7ed';cx.lineWidth=2;cx.beginPath();cx.ellipse(g.x,y,16,20,0,0,7);cx.fill();cx.stroke();for(let i=0;i<4;i++){cx.beginPath();cx.ellipse(g.x-12+i*8,y-24,3.5,9,0,0,7);cx.fill();cx.stroke()}cx.restore();
  for(let i=0;i<3;i++){cx.save();cx.globalAlpha=(1-u)*.6;cx.strokeStyle='#fdba74';cx.lineWidth=3;cx.beginPath();cx.moveTo(g.x-14+i*14,y+30);cx.lineTo(g.x-14+i*14,y+60);cx.stroke();cx.restore()}estrella4(g.x,g.y-10,50*(1-u*.4),'#fff',1-u,u)}
};
})();
