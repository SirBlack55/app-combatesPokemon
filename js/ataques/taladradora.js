// Taladradora (drill-run) — como en los juegos: el Pokémon se convierte en un taladro: un cono de energía terrosa con
// estrías que giran le envuelve apuntando al rival, arranca girando (levantando tierra) y le perfora con un estallido de
// tierra y piedras. Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.16,DUR=1.4;
function taladro(x,y,an,L,w,fase,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(0,-w,0,w);G.addColorStop(0,'#fde68a');G.addColorStop(.5,'#d6a550');G.addColorStop(1,'#78350f');cx.fillStyle=G;
 cx.beginPath();cx.moveTo(0,-w);cx.lineTo(L,0);cx.lineTo(0,w);cx.quadraticCurveTo(-w*.4,0,0,-w);cx.closePath();cx.fill();cx.strokeStyle='#422006';cx.lineWidth=2;cx.stroke();
 cx.save();cx.clip();cx.strokeStyle='rgba(66,32,6,.65)';cx.lineWidth=3;for(let i=-1;i<7;i++){const x0=((i*14+fase)%(L+14))-14;cx.beginPath();cx.moveTo(x0,-w);cx.lineTo(x0+10,w);cx.stroke()}cx.restore();
 cx.restore()}
CUSTOM['drill-run']={
 mv:{cu:'drill-run',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Taladradora',key:'drill-run',p:80,cd:3.9,c:1,r:320,u:0,tk:1,t:'ground',cat:'phy',acc:95,sty:'hit',cu:'drill-run',est:'contacto'}),
 start(m,tg,p){m.sc={id:'drill-run',t:0,p};nuevaFx('drill-run',m,tg,{life:DUR,p,f:0})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:36,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,11);imp(C.x,C.y,'ground',1.5);escombros(tg.x,tg.y,'#78350f',14,320);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320),l:.4,c:i%2?'#d6a550':'#fde68a',s:R(2,4),sh:'v',g:i%2})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.f+=dt*(o.embiste?500:200);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){for(let i=0;i<2;i++){const b=o.a+PI+R(-.6,.6);pt({x:o.x+R(-10,10),y:o.y+R(-2,4),vx:Math.cos(b)*R(80,200),vy:Math.sin(b)*R(40,90)-R(60,160),gy:700,l:R(.3,.5),c:['#a16207','#d6a550','#78350f'][i%3],s:R(2,4)})}}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),a=e.t<CARGA+VIAJE?1:1-(e.t-CARGA-VIAJE)/.05;
   cx.save();cx.globalAlpha=.6*k;cx.strokeStyle='#fde68a';cx.lineWidth=2;for(let i=0;i<3;i++){const an=-T*20+i*2.1;cx.beginPath();cx.ellipse(C.x,C.y,32,14,o.a,an,an+1.2);cx.stroke()}cx.restore();
   taladro(C.x+Math.cos(o.a)*6,C.y+Math.sin(o.a)*3,o.a,70*k,22*k,e.f,a)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,70*(1-u*.4),'#fef3c7',1-u,u);for(let i=0;i<3;i++){const q=clamp01(u*1.5-i*.15);elipse(g.x,g.y,10+q*60,'#d6a550',1-q,4*(1-q)+1,1)}}}}
};
})();
