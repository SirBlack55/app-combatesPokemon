// Pico Taladro (drill-peck) — como en los juegos: el Pokémon se lanza girando sobre sí mismo como un taladro, con el
// pico por delante envuelto en un cono de aire en espiral, y perfora al rival con un impacto que suelta chispas de
// viento. Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.16,DUR=1.4;
CUSTOM['drill-peck']={
 mv:{cu:'drill-peck',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Pico Taladro',key:'drill-peck',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'flying',cat:'phy',acc:100,sty:'hit',cu:'drill-peck',est:'contacto'}),
 start(m,tg,p){m.sc={id:'drill-peck',t:0,p,gi:0};nuevaFx('drill-peck',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:26,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'flying',1.4);
   for(let i=0;i<14;i++){const a=s.go.an+R(-1.2,1.2);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320),l:.35,c:'#fff',s:R(2,3),sh:'v',g:1})}}});
  if(!s.go&&s.t>CARGA*.3&&!m.dead){s.gi+=dt*(s.t<CARGA?20:40);m.tilt=Math.sin(s.gi)*.5}else m.tilt=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,4);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(1.6) saturate(.4)');
  if(!e.go||T-e.go.T0<.12){const k=clamp01(e.t/CARGA)*(e.go?1-(T-e.go.T0)/.12:1);if(k>0){cx.save();cx.translate(C.x,C.y);cx.rotate(o.a);cx.globalAlpha=k;
   const g=cx.createLinearGradient(-10,0,60,0);g.addColorStop(0,'rgba(224,242,254,0)');g.addColorStop(1,'rgba(224,242,254,.8)');cx.fillStyle=g;cx.beginPath();cx.moveTo(-6,-26);cx.lineTo(62,0);cx.lineTo(-6,26);cx.closePath();cx.fill();
   cx.strokeStyle='#fff';cx.lineWidth=2;for(let i=0;i<5;i++){const q=((T*6+i/5)%1),x=lerp(-4,58,q),w=26*(1-q/1.05);cx.globalAlpha=k*.9;cx.beginPath();cx.ellipse(x,0,3,w,0,0,7);cx.stroke()}cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,54*(1-u*.4),'#fff',1-u,u);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#e0f2fe';cx.lineWidth=2.5;for(let i=0;i<3;i++){const r=10+u*50+i*8,an=-T*20+i*2;cx.beginPath();cx.arc(g.x,g.y,r,an,an+2.4);cx.stroke()}cx.restore()}}}
};
})();
