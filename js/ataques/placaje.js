// Placaje (tackle) — como en los juegos: el Pokémon toma impulso, se lanza con todo el cuerpo contra el rival y lo
// golpea con un impacto blanco seco (estrella de golpe y polvo). El ataque más clásico. Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.13,DUR=1.2;
CUSTOM['tackle']={
 mv:{cu:'tackle',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Placaje',key:'tackle',p:40,cd:2.4,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'tackle',est:'contacto'}),
 start(m,tg,p){m.sc={id:'tackle',t:0,p};nuevaFx('tackle',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.8,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,7);imp(C.x,C.y,'normal',1.1);humo(tg.x,tg.y,'#d6d3d1',3,12)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(1.6) saturate(.4)');const g=e.go;if(g){const u=(T-g.T0)/.35;if(u<1){estrella4(g.x,g.y,54*(1-u*.4),'#fff',1-u,u);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<6;i++){const b=i/6*PI*2+.3;cx.beginPath();cx.moveTo(g.x+Math.cos(b)*20,g.y+Math.sin(b)*20);cx.lineTo(g.x+Math.cos(b)*(32+u*12),g.y+Math.sin(b)*(32+u*12));cx.stroke()}cx.restore()}}}
};
})();
