// Cólera Ardiente (temper-flare) — como en Escarlata y Púrpura: el Pokémon, furioso, se envuelve en llamas rojas que
// suben con rabia (marca de enfado), embiste ardiendo y el golpe estalla en una explosión de fuego (más fuerte si su
// ataque anterior falló: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.14,DUR=1.4;
CUSTOM['temper-flare']={
 mv:{cu:'temper-flare',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cólera Ardiente',key:'temper-flare',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:100,sty:'hit',cu:'temper-flare',est:'contacto'}),
 start(m,tg,p){m.sc={id:'temper-flare',t:0,p};nuevaFx('temper-flare',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,alCargar(u){m.x+=Math.sin(u*80)*1},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'fire',1.6);luz(tg.x,tg.y,'#ef4444',160,.5);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320)-50,l:R(.4,.7),c:['#fde047','#f97316','#dc2626'][i%3],s:R(3,6),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE){const C=cen(o);for(let i=0;i<3;i++)pt({x:C.x+R(-24,24),y:C.y+R(-10,30),vx:R(-15,15)-Math.cos(o.a)*(o.embiste?180:0),vy:-R(80,180),l:R(.3,.5),c:['#fde047','#f97316','#dc2626'][i],s:R(4,8),g:i<2?1:0})}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE)aura(o.x,o.y+2,58,24,'#b91c1c',.55*clamp01(e.t/CARGA))},
 edraw(e){const o=e.o,C=cen(o);if(e.t<CARGA+VIAJE){aura(C.x,C.y,44,54,'#dc2626',.45*clamp01(e.t/CARGA));
   const p=1+.2*Math.sin(T*34);cx.save();cx.translate(C.x+16,C.y-36);cx.scale(p,p);cx.lineCap='round';for(const [lw,c] of [[5.5,'#fff'],[3,'#e11d48']]){cx.strokeStyle=c;cx.lineWidth=lw;for(let i=0;i<4;i++){cx.save();cx.rotate(i*PI/2);cx.beginPath();cx.moveTo(3,-9);cx.quadraticCurveTo(3,-3,9,-3);cx.stroke();cx.restore()}}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,40+u*50,40+u*50,'#dc2626',.6*(1-u));glow(g.x,g.y,50*(1-u)+10,'#fde68a',1-u);estrella4(g.x,g.y,70*(1-u*.4),'#fff7ed',1-u,u)}}}
};
})();
