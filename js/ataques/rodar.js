// Rodar (rollout) — como en los juegos: el Pokémon se hace una bola y sale rodando contra el rival levantando polvo, con
// líneas de velocidad; al chocar rebota. Se repite varios usos seguidos y cada vez pega más fuerte y rueda más deprisa
// (lo pone el motor: rep). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.2,DUR=1.4;
CUSTOM['rollout']={
 mv:{cu:'rollout',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Rodar',key:'rollout',p:30,cd:2,c:1,r:300,u:0,tk:1,t:'rock',cat:'phy',acc:90,sty:'hit',cu:'rollout',est:'contacto'}),
 start(m,tg,p){m.sc={id:'rollout',t:0,p,gi:0};nuevaFx('rollout',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:1.1,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'rock',1.3);escombros(tg.x,tg.y,'#a8a29e',8,240)}});
  if(s.t<CARGA+VIAJE+.1&&!m.dead){s.gi+=dt*(s.t<CARGA?14:30);m.tilt=s.gi;if(m.embiste&&Math.random()<.7)pt({x:m.x+R(-8,8),y:m.y+2,vx:-Math.cos(m.a)*R(40,100),vy:-R(20,60),gy:300,l:.4,c:'#d6d3d1',s:R(2,4)})}else m.tilt=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(.9) sepia(.5)');
  if(e.t<CARGA+.25&&!e.go){const k=clamp01(e.t/.15);cx.save();cx.globalAlpha=.8*k;cx.strokeStyle='#e7e5e4';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<3;i++){const an=-T*16+i*2.1;cx.beginPath();cx.arc(C.x,C.y+4,30,an,an+1.2);cx.stroke()}
   for(let i=0;i<4;i++){const y=C.y-16+i*11,L=18+i%2*12;cx.globalAlpha=.6*k;cx.beginPath();cx.moveTo(C.x-Math.cos(o.a)*(36),y);cx.lineTo(C.x-Math.cos(o.a)*(36+L),y);cx.stroke()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,52*(1-u*.4),'#fff',1-u,u);elipse(g.x,g.y+20,20+u*50,'#a8a29e',1-u,4*(1-u)+1,.4)}}}
};
})();
