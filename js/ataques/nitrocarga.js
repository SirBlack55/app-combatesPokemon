// Nitrocarga (flame-charge) — como en Blanco y Negro: el Pokémon se envuelve en llamas que le salen de los pies, toma
// carrerilla y embiste al rival como un cohete, dejando un rastro de fuego; tras el golpe va más rápido (sube su
// Velocidad: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.15,DUR=1.5;
CUSTOM['flame-charge']={
 mv:{cu:'flame-charge',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Nitrocarga',key:'flame-charge',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'flame-charge',est:'contacto'}),
 start(m,tg,p){m.sc={id:'flame-charge',t:0,p,fx0:m.x,fy0:m.y};nuevaFx('flame-charge',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead){s.fx0=m.x;s.fy0=m.y}return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,9);imp(C.x,C.y,'fire',1.4);luz(tg.x,tg.y,'#f97316',140,.4);rastroFuego(m,s.fx0,s.fy0,m.x,m.y,{w:14,dura:2.2})}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(!e.go){for(let i=0;i<2;i++)pt({x:o.x+R(-14,14),y:o.y+R(-4,4),vx:-Math.cos(o.a)*R(40,120)+R(-30,30),vy:-R(60,160),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][Math.floor(R(0,3))],s:R(3,6),g:1})}},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(6) hue-rotate(-15deg)');const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);
  if(k>0){aura(C.x,C.y+6,40,46,'#ea580c',.45*k);cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=C.x+(i-2.5)*10,h=(30+Math.sin(T*22+i*1.9)*10)*k;cx.globalAlpha=.7;cx.fillStyle=i%2?'#fb923c':'#fde047';cx.beginPath();cx.moveTo(x-6,o.y+6);cx.quadraticCurveTo(x-6,o.y-h*.4,x+Math.sin(T*16+i)*4,o.y-h);cx.quadraticCurveTo(x+6,o.y-h*.4,x+6,o.y+6);cx.closePath();cx.fill()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){aura(g.x,g.y,50+u*30,46+u*30,'#f97316',.55*(1-u));glow(g.x,g.y,22*(1-u),'#fde047',1-u);estrella4(g.x,g.y,50*(1-u*.4),'#fff7ed',1-u,u)}}}
};
})();
