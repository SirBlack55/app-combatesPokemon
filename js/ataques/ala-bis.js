// Ala Bis (dual-wingbeat) — como en Espada y Escudo: el Pokémon se lanza y golpea al rival dos veces seguidas con las
// alas, una por cada lado: dos arcos blancos y celestes que se cruzan en X con plumas volando (el segundo golpe lo pone
// el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,DUR=1.4;
CUSTOM['dual-wingbeat']={
 mv:{cu:'dual-wingbeat',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ala Bis',key:'dual-wingbeat',p:40,cd:3.4,c:1,r:300,u:0,tk:1,t:'flying',cat:'phy',acc:90,sty:'slash',cu:'dual-wingbeat',est:'contacto'}),
 start(m,tg,p){m.sc={id:'dual-wingbeat',t:0,p};nuevaFx('dual-wingbeat',m,tg,{life:DUR,p,pl:Array.from({length:10},()=>({an:R(0,7),v:R(60,150),r:R(0,7)}))})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'flying',1.2)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;if(g&&T-g.T0>=.11&&!e.seg){e.seg=1;shk=Math.max(shk,8);imp(g.x,g.y,'flying',1)}},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(1.8) saturate(.3)');const g=e.go;if(!g)return;const d=T-g.T0;
  [[0,1],[.11,-1]].forEach(([q,sg])=>{const u=(d-q)/.35;if(u<0||u>=1)return;cx.save();cx.lineCap='round';for(const [lw,c] of [[14,'rgba(186,230,253,.5)'],[5,'#f0f9ff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();const a0=g.an+sg*.9,sw=sg*clamp01(u*5)*1.8;cx.arc(g.x,g.y,44,a0-PI/2*sg,a0-PI/2*sg-sw,sg>0);cx.stroke()}cx.restore();estrella4(g.x,g.y,40*(1-u*.4),'#fff',1-u,u+q)});
  if(d<1)for(const p of e.pl){const x=g.x+Math.cos(p.an)*p.v*d,y=g.y+Math.sin(p.an)*p.v*d*.6+d*d*60;cx.save();cx.translate(x,y);cx.rotate(p.r+d*4);cx.globalAlpha=1-d;cx.fillStyle='#f8fafc';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.ellipse(0,0,8,3,0,0,7);cx.fill();cx.stroke();cx.restore()}}
};
})();
