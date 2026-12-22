// Fitoimpulso (grassy-glide) — como en Espada y Escudo: el Pokémon se desliza a toda velocidad por la hierba como si
// patinara, levantando hojas y briznas de hierba a su paso, y embiste al rival (con Campo de Hierba tiene prioridad: lo
// pone el motor). Deja una estela de hierba aplastada. Choca como embestida.
(()=>{
const CARGA=.16,VIAJE=.2,DUR=1.3;
CUSTOM['grassy-glide']={
 mv:{cu:'grassy-glide',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Fitoimpulso',key:'grassy-glide',p:55,cd:3,c:1,r:320,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'hit',cu:'grassy-glide',est:'contacto'}),
 start(m,tg,p){m.sc={id:'grassy-glide',t:0,p};nuevaFx('grassy-glide',m,tg,{life:DUR,p,ruta:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.8,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'leaf',1.2);
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,240),vy:Math.sin(a)*R(100,240)-60,gy:250,l:R(.6,1),c:i%2?'#4ade80':'#86efac',s:R(3.5,5),sh:'l',r:a,vr:R(-8,8)})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(o.embiste){e.ruta.push({x:o.x,y:o.y+6});for(let i=0;i<3;i++){const b=o.a+PI+R(-.7,.7);pt({x:o.x+R(-8,8),y:o.y+4,vx:Math.cos(b)*R(80,200),vy:-R(60,160),gy:400,l:R(.4,.7),c:i?'#22c55e':'#bbf7d0',s:R(3,5),sh:i?'l':undefined,r:b,vr:R(-8,8)})}}},
 esuelo(e){if(e.ruta.length>1){const a=e.t<1?1:clamp01(1-(e.t-1)/.3);cx.save();cx.lineCap='round';cx.globalAlpha=.45*a;cx.strokeStyle='#15803d';cx.lineWidth=18;cx.beginPath();e.ruta.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke();cx.restore()}},
 edraw(e){const o=e.o;if(o.embiste){const C=cen(o);aura(C.x,C.y+10,40,30,'#22c55e',.4)}const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,54*(1-u*.4),'#dcfce7',1-u,u);elipse(g.x,g.y,14+u*50,'#4ade80',1-u,4,1)}}}
};
})();
