// Brazo Pincho (needle-arm) — como en Rubí y Zafiro: el brazo del Pokémon se cubre de pinchos verdes afilados; se lanza
// y le da al rival un manotazo con el brazo espinoso que le clava las púas y suelta astillas verdes (puede hacer
// retroceder: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.12,DUR=1.4;
function pinchos(x,y,an,k,a){if(a<=0||k<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle='#4d7c0f';cx.strokeStyle='#ecfccb';cx.lineWidth=1.3;
 cx.beginPath();cx.ellipse(10,0,18*k,7*k,0,0,7);cx.fill();for(let i=0;i<7;i++){const px=-4+i*5*k,sg=i%2?1:-1;cx.beginPath();cx.moveTo(px-2.5,sg*5*k);cx.lineTo(px,sg*15*k);cx.lineTo(px+2.5,sg*5*k);cx.closePath();cx.fillStyle='#a3e635';cx.fill();cx.stroke()}cx.restore()}
CUSTOM['needle-arm']={
 mv:{cu:'needle-arm',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Brazo Pincho',key:'needle-arm',p:60,cd:3.2,c:1,r:300,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'hit',cu:'needle-arm',est:'contacto'}),
 start(m,tg,p){m.sc={id:'needle-arm',t:0,p};nuevaFx('needle-arm',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'leaf',1.3);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,280),vy:Math.sin(a)*R(120,280),l:.4,c:i%2?'#a3e635':'#3f6212',s:R(2,3),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);if(!e.go||T-e.go.T0<.2){const k=clamp01(e.t/CARGA),a=e.go?1-(T-e.go.T0)/.2:1,an=o.a+(o.embiste?0:-.6);pinchos(C.x+Math.cos(an)*14,C.y+8,an,k,a)}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const b=g.an+PI+(i-2)*.35,L=20+u*40;cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#a3e635':'#ecfccb';cx.lineWidth=3;cx.beginPath();cx.moveTo(g.x+Math.cos(b)*10,g.y+Math.sin(b)*10);cx.lineTo(g.x+Math.cos(b)*L,g.y+Math.sin(b)*L);cx.stroke()}cx.restore();estrella4(g.x,g.y,50*(1-u*.4),'#f7fee7',1-u,u)}}}
};
})();
