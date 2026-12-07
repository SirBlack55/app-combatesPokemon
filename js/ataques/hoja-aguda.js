// Hoja Aguda (leaf-blade) — como en los juegos: el brazo/hoja del Pokémon se alarga en una cuchilla verde brillante,
// embiste y corta al rival de un solo tajo enorme en media luna verde, del que salen hojas volando. Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.13,DUR=1.35;
function hoja(x,y,an,L,w,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(0,-w,0,w);G.addColorStop(0,'#d9f99d');G.addColorStop(.5,'#4ade80');G.addColorStop(1,'#166534');cx.fillStyle=G;
 cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(L*.5,-w,L,0);cx.quadraticCurveTo(L*.5,w,0,0);cx.closePath();cx.fill();cx.strokeStyle='#f0fdf4';cx.lineWidth=1.5;cx.stroke();
 cx.strokeStyle='rgba(22,101,52,.7)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(2,0);cx.lineTo(L*.92,0);cx.stroke();cx.restore()}
CUSTOM['leaf-blade']={
 mv:{cu:'leaf-blade',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Hoja Aguda',key:'leaf-blade',p:90,cd:4,c:1,r:300,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'slash',cu:'leaf-blade',est:'contacto'}),
 start(m,tg,p){m.sc={id:'leaf-blade',t:0,p};nuevaFx('leaf-blade',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:32,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,11);imp(C.x,C.y,'leaf',1.4);destello(C.x,C.y,'#f0fdf4',50);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-60,gy:250,l:R(.6,1),c:i%3?'#4ade80':'#bef264',s:R(3.5,5.5),sh:'l',r:a,vr:R(-8,8)})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;
  if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o),an=o.a-(o.embiste?.2:1);glow(C.x+Math.cos(o.a)*30,C.y,24*k,'#86efac',.5*k);hoja(C.x+Math.cos(o.a)*8,C.y+4,an,58*k,11*k,1)}
  const g=e.go;if(g){const u=(T-g.T0)/.42;if(u<1){const sw=g.an-1.4+suave(Math.min(1,u*3))*2.8;cx.save();cx.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){const q=i/4;mediaLuna(g.x,g.y,sw-q*.45,62,16,i?'rgba(74,222,128,.55)':'#f0fdf4',(1-u)*(1-q))}cx.restore();estrella4(g.x,g.y,56*(1-u*.4),'#dcfce7',1-u,u)}}}
};
})();
