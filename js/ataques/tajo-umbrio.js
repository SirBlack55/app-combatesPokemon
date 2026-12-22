// Tajo Umbrío (night-slash) — como en los juegos: el Pokémon se lanza en un instante y corta al rival con una garra de
// oscuridad: un tajo negro y morado en media luna, rápido como un parpadeo, que deja una raja oscura en el aire (alta
// probabilidad de crítico: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.2,VIAJE=.1,DUR=1.3;
CUSTOM['night-slash']={
 mv:{cu:'night-slash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Tajo Umbrío',key:'night-slash',p:70,cd:3.6,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'slash',cu:'night-slash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'night-slash',t:0,p};nuevaFx('night-slash',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.9,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'dark',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(.35)');const g=e.go;if(!g)return;const d=T-g.T0,u=d/.55;if(u>=1)return;
  const sw=g.an-1.4+clamp01(d/.07)*2.8;cx.save();for(let i=0;i<4;i++)mediaLuna(g.x,g.y,sw-i*.3,58,15,i?'rgba(76,29,149,.6)':'#0f0a1e',(1-u)*(1-i*.2));cx.globalCompositeOperation='lighter';mediaLuna(g.x,g.y,sw,56,4,'#c4b5fd',1-u);cx.restore();
  const an=g.an+PI/2.5;cx.save();cx.globalAlpha=(1-u)*.9;cx.fillStyle='#0b0616';cx.beginPath();cx.ellipse(g.x,g.y,64*clamp01(d/.08),5*(1-u),an,0,7);cx.fill();cx.strokeStyle='#8b5cf6';cx.lineWidth=1.5;cx.stroke();cx.restore()}
};
})();
