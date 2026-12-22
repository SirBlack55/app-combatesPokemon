// Acua Jet (aqua-jet) — como en los juegos: el Pokémon se envuelve en un chorro de agua en espiral y sale disparado a
// toda velocidad contra el rival, dejando una estela de agua; al chocar estalla en salpicaduras (ataca antes que nadie:
// prioridad, lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.12,VIAJE=.14,DUR=1.2;
CUSTOM['aqua-jet']={
 mv:{cu:'aqua-jet',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Acua Jet',key:'aqua-jet',p:40,cd:2.2,c:1,r:300,u:0,tk:1,t:'water',cat:'phy',acc:100,sty:'hit',cu:'aqua-jet',est:'contacto',pr:1}),
 start(m,tg,p){m.sc={id:'aqua-jet',t:0,p};nuevaFx('aqua-jet',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.8,sep:28,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,8);imp(C.x,C.y,'water',1.3);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-80,gy:600,l:R(.4,.7),c:i%2?'#38bdf8':'#e0f2fe',s:R(3,5)})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(o.embiste&&Math.random()<.9)pt({x:o.x+R(-10,10),y:o.y-20+R(-10,10),vx:-Math.cos(o.a)*R(60,140),vy:R(-30,30),gy:200,l:.4,c:Math.random()<.5?'#7dd3fc':'#f0f9ff',s:R(3,5)})},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(3) hue-rotate(170deg) brightness(1.2)');const k=e.go?clamp01(1-(T-e.go.T0)/.15):clamp01(e.t/CARGA);
  if(k>0){aura(C.x,C.y,40,46,'#0ea5e9',.4*k);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=-T*22+i*2.1;for(const [lw,c] of [[8,'rgba(14,165,233,.5)'],[3,'#f0f9ff']]){cx.globalAlpha=k;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(C.x,C.y,36,44,o.a,an,an+1.8);cx.stroke()}}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){aura(g.x,g.y,50+u*30,46+u*24,'#38bdf8',.5*(1-u));for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*60,'#e0f2fe',1-q,5*(1-q)+1,.8)}}}}
};
})();
