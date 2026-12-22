// Desarme (knock-off) — como en los juegos: el Pokémon se lanza y le da un manotazo oscuro de revés al rival; si lleva
// objeto, la bolsita sale despedida lejos rodando por el suelo y desaparece (lo de quitarlo lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.12,DUR=1.6;
function bolsa(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#a16207';cx.strokeStyle='#422006';cx.lineWidth=2;cx.beginPath();cx.moveTo(-s*.8,-s*.3);cx.quadraticCurveTo(-s,s,0,s);cx.quadraticCurveTo(s,s,s*.8,-s*.3);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#ca8a04';cx.beginPath();cx.ellipse(0,-s*.45,s*.5,s*.25,0,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['knock-off']={
 mv:{cu:'knock-off',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Desarme',key:'knock-off',p:65,cd:3.4,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'knock-off',est:'contacto'}),
 start(m,tg,p){m.sc={id:'knock-off',t:0,p};nuevaFx('knock-off',m,tg,{life:DUR,p,tiene:!!tg.obj})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gy:tg.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'dark',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0;
  if(d<.4){const u=d/.4;cx.save();cx.translate(g.x,g.y);cx.rotate(g.an);cx.lineCap='round';for(const [lw,c] of [[18,'rgba(30,27,75,.55)'],[6,'#6d28d9'],[2,'#ede9fe']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.4);cx.beginPath();cx.arc(-10,0,36,-1.6,-1.6+2.6*clamp01(u*5));cx.stroke()}cx.restore();estrella4(g.x,g.y,50*(1-u),'#ede9fe',1-u,u)}
  // el objeto sale despedido rodando
  if(e.tiene&&d<1.1){const u=clamp01(d/.9),dist=160*u,x=g.x+Math.cos(g.an)*dist,base=g.gy+Math.sin(g.an)*dist*.5,h=Math.abs(Math.sin(u*PI*2.2))*(1-u)*70;sombra(x,base+4,9,.3*(1-u));bolsa(x,base-10-h,10,u*20,1-clamp01((d-.8)/.3))}}
};
})();
