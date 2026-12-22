// Garra Umbría (shadow-claw) — como en los juegos: de la sombra del Pokémon sale una garra enorme de sombra (negra con
// borde morado) que se alarga hasta el rival y le araña con tres zarpazos oscuros. No hace falta acercarse del todo:
// la garra de sombra llega por sí sola. Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.12,DUR=1.35;
CUSTOM['shadow-claw']={
 mv:{cu:'shadow-claw',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Garra Umbría',key:'shadow-claw',p:70,cd:3.5,c:1,r:300,u:0,tk:1,t:'ghost',cat:'phy',acc:100,sty:'slash',cu:'shadow-claw',est:'contacto'}),
 start(m,tg,p){m.sc={id:'shadow-claw',t:0,p};nuevaFx('shadow-claw',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:44,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'ghost',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE)pt({x:o.x+R(-20,20),y:o.y+R(-2,4),vx:R(-10,10),vy:-R(30,70),l:.4,c:Math.random()<.5?'#1e1b4b':'#6d28d9',s:R(4,7)})},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE+.3){const a=e.t<CARGA+VIAJE?clamp01(e.t/CARGA):1-(e.t-CARGA-VIAJE)/.3;cx.save();cx.globalAlpha=.7*a;cx.fillStyle='#0f0a1e';cx.beginPath();cx.ellipse(o.x,o.y+4,42,16,0,0,7);cx.fill();cx.restore()}},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0;
  // la garra de sombra
  if(d<.5){const a=d<.35?1:1-(d-.35)/.15;cx.save();cx.translate(g.x-30,g.y+20);cx.globalAlpha=a;cx.fillStyle='#0f0a1e';cx.strokeStyle='#8b5cf6';cx.lineWidth=2.5;
   for(let i=0;i<3;i++){const an=-1.2+i*.35,L=lerp(20,64,clamp01(d*8));cx.beginPath();cx.moveTo(-6+i*6,0);cx.quadraticCurveTo(Math.cos(an)*L*.6-6,Math.sin(an)*L*.6,Math.cos(an+.3)*L,Math.sin(an+.3)*L);cx.lineTo(4+i*6,0);cx.closePath();cx.fill();cx.stroke()}cx.restore()}
  for(let i=0;i<3;i++){const u=(d-.05-i*.04)/.45;if(u<0||u>=1)continue;cx.save();cx.translate(g.x,g.y);cx.rotate(-.8);cx.lineCap='round';const of=(i-1)*15,q=clamp01(u*5);
   for(const [lw,c] of [[14,'rgba(15,10,30,.7)'],[5,'#7c3aed'],[1.6,'#ddd6fe']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(-46,of);cx.quadraticCurveTo(0,of+8*q,lerp(-46,46,q),of);cx.stroke()}cx.restore()}}
};
})();
