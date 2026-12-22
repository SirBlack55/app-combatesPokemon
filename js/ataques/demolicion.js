// Demolición (brick-break) — como en los juegos: el Pokémon levanta la mano brillante en posición de kárate, embiste y
// suelta un tajo de mano de arriba abajo: una línea de energía blanca y naranja corta en vertical y saltan pedazos de
// cristal (rompe Reflejo y Pantalla de Luz: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.13,DUR=1.35;
CUSTOM['brick-break']={
 mv:{cu:'brick-break',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Demolición',key:'brick-break',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'brick-break',est:'contacto'}),
 start(m,tg,p){m.sc={id:'brick-break',t:0,p};nuevaFx('brick-break',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'fighting',1.4);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x+R(-10,10),y:C.y+R(-20,20),vx:Math.cos(a)*R(120,280),vy:Math.sin(a)*R(120,280)-60,gy:700,l:R(.5,.8),c:i%2?'#e0f2fe':'#fff',s:R(4,7),sh:'d',r:a,vr:R(-12,12),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),x=C.x+Math.cos(o.a)*14,y=C.y-26*k;glow(x,y,16*k,'#fed7aa',.9*k);
   cx.save();cx.translate(x,y);cx.globalAlpha=k;cx.fillStyle='#fff7ed';cx.strokeStyle='#ea580c';cx.lineWidth=2;cx.beginPath();cx.roundRect(-5,-12,10,24,4);cx.fill();cx.stroke();cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){const k=clamp01(u*6),L=56*k;cx.save();cx.lineCap='round';for(const [lw,c] of [[16,'rgba(234,88,12,.45)'],[7,'#fdba74'],[2.5,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(g.x+6,g.y-L);cx.lineTo(g.x-6,g.y+L);cx.stroke()}cx.restore();
   estrella4(g.x,g.y,50*(1-u*.4),'#fff7ed',1-u,u)}}}
};
})();
