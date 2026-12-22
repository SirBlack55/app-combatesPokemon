// Garra Dragón (dragon-claw) — como en los juegos: las garras del Pokémon se alargan con energía de dragón (azul y
// morada, brillante), embiste y araña al rival con tres zarpazos enormes en diagonal que dejan un rastro de energía.
// Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.13,DUR=1.35;
CUSTOM['dragon-claw']={
 mv:{cu:'dragon-claw',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Garra Dragón',key:'dragon-claw',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'dragon',cat:'phy',acc:100,sty:'slash',cu:'dragon-claw',est:'contacto'}),
 start(m,tg,p){m.sc={id:'dragon-claw',t:0,p};nuevaFx('dragon-claw',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'dragon',1.4)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.6){const C=cen(o);pt({x:C.x+Math.cos(o.a)*20+R(-8,8),y:C.y+R(-8,8),vx:R(-20,20),vy:-R(20,60),l:.3,c:Math.random()<.5?'#818cf8':'#c4b5fd',s:R(2,4),g:1})}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),x=C.x+Math.cos(o.a)*20,y=C.y;aura(x,y,26*k,26*k,'#4f46e5',.55*k);
   cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=o.a-.4+i*.4;for(const [lw,c] of [[6,'rgba(79,70,229,.5)'],[2.5,'#c7d2fe']]){cx.globalAlpha=k;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.cos(an)*22*k,y+Math.sin(an)*22*k);cx.stroke()}}cx.restore()}
  const g=e.go;if(g){for(let i=0;i<3;i++){const u=(T-g.T0-i*.04)/.45;if(u<0||u>=1)continue;cx.save();cx.translate(g.x,g.y);cx.rotate(-.8);cx.lineCap='round';const of=(i-1)*15,q=clamp01(u*5);
    for(const [lw,c] of [[14,'rgba(67,56,202,.55)'],[6,'#818cf8'],[2,'#eef2ff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(-46,of);cx.quadraticCurveTo(0,of+8*q,lerp(-46,46,q),of);cx.stroke()}cx.restore()}
   const u=(T-g.T0)/.4;if(u<1)estrella4(g.x,g.y,54*(1-u*.4),'#e0e7ff',1-u,u)}}
};
})();
