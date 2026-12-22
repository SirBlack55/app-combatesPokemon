// Ladrón (thief) — como en los juegos: el Pokémon se lanza con sigilo, golpea al rival con un manotazo oscuro y le
// arrebata el objeto: una bolsita sale volando del rival hasta el usuario (el robo de verdad lo hace el motor).
// Choca como embestida.
(()=>{
const CARGA=.2,VIAJE=.12,DUR=1.4;
function bolsa(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#a16207';cx.strokeStyle='#422006';cx.lineWidth=2;cx.beginPath();cx.moveTo(-s*.8,-s*.3);cx.quadraticCurveTo(-s,s,0,s);cx.quadraticCurveTo(s,s,s*.8,-s*.3);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#ca8a04';cx.beginPath();cx.ellipse(0,-s*.45,s*.5,s*.25,0,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['thief']={
 mv:{cu:'thief',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ladrón',key:'thief',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'thief',est:'contacto'}),
 start(m,tg,p){m.sc={id:'thief',t:0,p};nuevaFx('thief',m,tg,{life:DUR,p,tiene:!!tg.obj})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.9,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'dark',1.2)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;dibujaRastro(e,o,'brightness(.35) sepia(1) hue-rotate(220deg) saturate(2)');const g=e.go;if(!g)return;const d=T-g.T0;
  if(d<.35){const u=d/.35;cx.save();cx.translate(g.x,g.y);cx.rotate(.5);cx.lineCap='round';for(const [lw,c] of [[14,'rgba(30,27,75,.6)'],[5,'#7c3aed'],[1.5,'#ede9fe']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.arc(0,0,30,-2.2,-2.2+3*clamp01(u*5));cx.stroke()}cx.restore()}
  // la bolsita del rival sale volando hasta el ladrón
  if(e.tiene&&d<.7){const u=clamp01((d-.05)/.55),C=cen(o),x=lerp(g.x,C.x,u),y=lerp(g.y,C.y-30,u)-Math.sin(u*PI)*60;glow(x,y,16,'#fde68a',.6);bolsa(x,y,10,u*10,1-clamp01((u-.85)/.15))}}
};
})();
