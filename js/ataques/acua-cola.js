// Acua Cola (aqua-tail) — como en los juegos: la cola del Pokémon se envuelve en un torbellino de agua; salta, gira y
// le da al rival un coletazo de agua que estalla en una ola de salpicaduras. Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.15,DUR=1.4;
CUSTOM['aqua-tail']={
 mv:{cu:'aqua-tail',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Acua Cola',key:'aqua-tail',p:90,cd:4.2,c:1,r:300,u:0,tk:1,t:'water',cat:'phy',acc:90,sty:'hit',cu:'aqua-tail',est:'contacto'}),
 start(m,tg,p){m.sc={id:'aqua-tail',t:0,p,ang:m.a};nuevaFx('aqua-tail',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,11);imp(C.x,C.y,'water',1.5);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,320),vy:Math.sin(a)*R(120,320)-80,gy:600,l:R(.4,.8),c:i%2?'#38bdf8':'#e0f2fe',s:R(3,6)})}}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI)*30;s.ang+=dt*28;m.a=s.ang}else if(s.h&&m.tg)m.a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x);return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o),x=C.x-Math.cos(o.a)*24,y=C.y+14;aura(x,y,26*k,20*k,'#0ea5e9',.5*k);cx.save();cx.globalAlpha=k;cx.strokeStyle='#e0f2fe';cx.lineWidth=2.5;for(let i=0;i<3;i++){const an=-T*16+i*2.1;cx.beginPath();cx.ellipse(x,y,18,12,0,an,an+1.5);cx.stroke()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<4;i++)mediaLuna(g.x,g.y,g.an-1.2+u*2-i*.3,56,16,i?'rgba(56,189,248,.5)':'#f0f9ff',(1-u)*(1-i*.25));cx.restore();
   cx.save();cx.globalAlpha=(1-u)*.8;cx.fillStyle='#38bdf8';cx.beginPath();cx.moveTo(g.x-50,g.y+26);for(let i=0;i<=10;i++){const q=i/10;cx.lineTo(g.x-50+q*100,g.y+26-Math.sin(q*PI)*50*(1-u)-Math.sin(q*12+T*10)*5)}cx.lineTo(g.x+50,g.y+26);cx.closePath();cx.fill();cx.restore()}}}
};
})();
