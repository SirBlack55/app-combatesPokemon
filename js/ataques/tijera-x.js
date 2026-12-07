// Tijera X (x-scissor) — como en los juegos: el Pokémon cruza los brazos/garras cargándolos de energía verde de bicho,
// embiste y abre los brazos de golpe dejando dos tajos verdes que se cruzan formando una X enorme sobre el rival.
// Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.13,DUR=1.3;
function tajo(x,y,an,L,k,a){if(a<=0||k<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);const l=L*k;
 for(const [w,c,al] of [[12,'rgba(77,124,15,.55)',1],[6,'#a3e635',1],[2.2,'#f7fee7',1]]){cx.globalAlpha=al*a;cx.fillStyle=c;cx.beginPath();cx.moveTo(-l,0);cx.quadraticCurveTo(0,-w,l,0);cx.quadraticCurveTo(0,w*.4,-l,0);cx.closePath();cx.fill()}cx.restore()}
CUSTOM['x-scissor']={
 mv:{cu:'x-scissor',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Tijera X',key:'x-scissor',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'slash',cu:'x-scissor',est:'contacto'}),
 start(m,tg,p){m.sc={id:'x-scissor',t:0,p};nuevaFx('x-scissor',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.85,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,10);imp(C.x,C.y,'bug',1.3);
   for(let i=0;i<16;i++){const a=(i%2?.8:-.8)+(i%4<2?0:PI)+R(-.2,.2);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(180,360),vy:Math.sin(a)*R(180,360),l:.4,c:i%3?'#bef264':'#fff',s:R(2,4),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.5){const C=cen(o);pt({x:C.x+R(-20,20),y:C.y+R(-16,16),vx:R(-20,20),vy:-R(20,60),l:.3,c:'#bef264',s:R(2,3),g:1})}},
 edraw(e){const o=e.o;
  // brazos cruzados con energía verde mientras carga y embiste
  if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o),x=C.x+Math.cos(o.a)*16,y=C.y;tajo(x,y,.8,22,k,.9);tajo(x,y,-.8,22,k,.9)}
  const g=e.go;if(g){const d=T-g.T0;
   // la X: un tajo y luego el otro, que se abren muy rápido
   for(const [an,del] of [[.78,0],[-.78,.05]]){const u=(d-del)/.45;if(u<0||u>=1)continue;tajo(g.x,g.y,an,56,clamp01(u*6),1-u*u)}
   const u=d/.35;if(u<1)estrella4(g.x,g.y,50*(1-u*.4),'#f7fee7',1-u,PI/4)}}
};
})();
