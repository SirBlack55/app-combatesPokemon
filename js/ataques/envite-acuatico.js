// Envite Acuático (wave-crash) — como en Leyendas: Arceus / Escarlata y Púrpura: el Pokémon se envuelve en una ola de
// agua (una burbuja ondulante con espuma) y embiste como una ola que rompe: la cresta de agua va por delante, rompe
// contra el rival en un gran salpicón y deja un charco (el daño de retroceso lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.16,DUR=1.5;
CUSTOM['wave-crash']={
 mv:{cu:'wave-crash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Envite Acuático',key:'wave-crash',p:120,cd:5.5,c:1,r:300,u:0,tk:1,t:'water',cat:'phy',acc:100,sty:'hit',cu:'wave-crash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'wave-crash',t:0,p};nuevaFx('wave-crash',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.9,sep:32,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T};tg.flash=.12;shk=Math.max(shk,13);imp(C.x,C.y,'water',1.7);
   for(let i=0;i<34;i++){const a=R(-PI,0)+R(-.5,.5),v=R(150,420);pt({x:C.x,y:C.y+10,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:900,l:R(.5,1),c:['#38bdf8','#bae6fd','#fff','#0ea5e9'][i%4],s:R(3,6)})}
   nuevaFx('_charcoV',m,null,{deco:true,life:5,x:tg.x,y:tg.y+4})}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const C=cen(o);for(let i=0;i<2;i++){const a=R(0,7);pt({x:C.x+Math.cos(a)*38,y:C.y+Math.sin(a)*42,vx:-Math.sin(a)*80-Math.cos(o.a)*(o.embiste?200:0),vy:Math.cos(a)*40,l:.3,c:i?'#e0f2fe':'#38bdf8',s:R(2,4)})}}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,56,24,'#0284c7',.5*clamp01(e.t/CARGA));const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1)elipse(g.gx,g.gy+4,24+u*90,'#bae6fd',1-u,6*(1-u)+1)}},
 edraw(e){const o=e.o;
  if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o);
   // burbuja de agua ondulante
   cx.save();cx.globalAlpha=.5*k;cx.fillStyle='#38bdf8';cx.beginPath();for(let i=0;i<=24;i++){const an=i/24*PI*2,r=(40+Math.sin(an*5+T*14)*3)*k;cx.lineTo(C.x+Math.cos(an)*r,C.y+4+Math.sin(an)*r*1.05)}cx.closePath();cx.fill();
   cx.globalAlpha=.9*k;cx.strokeStyle='#e0f2fe';cx.lineWidth=3;cx.stroke();cx.restore();
   // cresta de la ola por delante mientras embiste
   if(o.embiste||e.t>CARGA){const an=o.a,x=C.x+Math.cos(an)*34,y=C.y+Math.sin(an)*14;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=.9;const G=cx.createLinearGradient(-20,0,20,0);G.addColorStop(0,'#0284c7');G.addColorStop(1,'#e0f2fe');cx.fillStyle=G;
    cx.beginPath();cx.moveTo(-26,-44);cx.quadraticCurveTo(26,-40,22,0);cx.quadraticCurveTo(26,40,-26,44);cx.quadraticCurveTo(0,0,-26,-44);cx.closePath();cx.fill();cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){cx.save();cx.globalAlpha=1-u;cx.fillStyle='#bae6fd';for(let i=0;i<10;i++){const an=-PI+i/9*PI,L=(24+u*60)*(i%2?1:.7);cx.beginPath();cx.ellipse(g.x+Math.cos(an)*L,g.y+Math.sin(an)*L,4,10*(1-u)+3,an+PI/2,0,7);cx.fill()}cx.restore();estrella4(g.x,g.y,70*(1-u*.4),'#f0f9ff',1-u,u)}}}
};
})();
