// Mazazo (wood-hammer) — como en los juegos: el Pokémon se lanza contra el rival y sobre él aparece un tronco enorme
// a modo de mazo (corteza con vetas y anillos en la punta, envuelto en luz verde) que cae de golpe; el suelo retumba, salen
// astillas y hojas (el daño de retroceso lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.13,ALZA=.22,BAJA=.09,DUR=1.6;
function tronco(x,y,an,L,r,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(0,-r,0,r);G.addColorStop(0,'#a16207');G.addColorStop(.5,'#78350f');G.addColorStop(1,'#451a03');cx.fillStyle=G;cx.beginPath();cx.roundRect(-L*.1,-r,L,r*2,r*.3);cx.fill();
 cx.strokeStyle='rgba(41,24,10,.7)';cx.lineWidth=2;for(let i=0;i<4;i++){const y=-r*.6+i*r*.4;cx.beginPath();cx.moveTo(-L*.05,y);cx.quadraticCurveTo(L*.4,y+3*Math.sin(i),L*.85,y);cx.stroke()}
 cx.fillStyle='#d6a550';cx.beginPath();cx.ellipse(L*.9,0,r*.35,r,0,0,7);cx.fill();cx.strokeStyle='#78350f';cx.lineWidth=1.5;for(let i=1;i<4;i++){cx.beginPath();cx.ellipse(L*.9,0,r*.35*i/4,r*i/4,0,0,7);cx.stroke()}
 cx.restore()}
CUSTOM['wood-hammer']={
 mv:{cu:'wood-hammer',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Mazazo',key:'wood-hammer',p:120,cd:5.5,c:1,r:300,u:0,tk:1,t:'leaf',cat:'phy',acc:100,sty:'hit',cu:'wood-hammer',est:'contacto'}),
 start(m,tg,p){m.sc={id:'wood-hammer',t:0,p};nuevaFx('wood-hammer',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ALZA+BAJA+.4,rebote:0,sep:34,alGolpe(tg){s.mz={T0:T,tg}}});
  if(s.mz){const d=T-s.mz.T0,tg=s.mz.tg;m.z=d<ALZA?Math.sin(d/ALZA*PI*.5)*24:Math.max(0,24-(d-ALZA)/BAJA*24);
   if(d>=ALZA+BAJA&&!s.ok){s.ok=1;m.z=0;if(!tg.dead){golpe(tg,m,s.p);tg.flash=.15;const C=cen(tg);imp(C.x,C.y,'leaf',1.8);shk=Math.max(shk,16);destello(C.x,C.y-20,'#ecfccb',70);escombros(tg.x,tg.y,'#78350f',14,320);humo(tg.x,tg.y,'#a8a29e',6,18);
     for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y-20,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-80,gy:300,l:R(.6,1),c:i%3?'#4ade80':'#d6a550',s:R(3.5,5),sh:'l',r:a,vr:R(-8,8)})}
     const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;m.kx=(m.kx||0)-dx/L*180;m.ky=(m.ky||0)-dy/L*70}}}
  return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.mz&&!e.M)e.M=o.sc.mz},
 esuelo(e){const M=e.M;if(!M)return;const d=T-M.T0-ALZA-BAJA;if(d>0&&d<.6){const t=M.tg;elipse(t.x,t.y+4,24+d/.6*90,'#78350f',1-d/.6,8*(1-d/.6)+1)}},
 edraw(e){const M=e.M,o=e.o;if(!M){if(e.t<CARGA+VIAJE){const C=cen(o);aura(C.x,C.y,40,46,'#16a34a',.35*clamp01(e.t/CARGA))}return}
  const d=T-M.T0,t=M.tg,C=cen(t),lado=Math.cos(o.a)>=0?-1:1,pv={x:C.x+lado*70,y:C.y-24};
  // el mazo se alza detrás y cae sobre el rival
  let an;if(d<ALZA)an=lerp(-PI/2-.2*lado,-PI/2-1.1*lado,suave(d/ALZA));else{const u=clamp01((d-ALZA)/BAJA);an=lerp(-PI/2-1.1*lado,lado<0?0:PI,u*u)}
  const a=d<ALZA+BAJA+.25?1:clamp01(1-(d-ALZA-BAJA-.25)/.3);if(a<=0)return;
  aura(pv.x+Math.cos(an)*60,pv.y+Math.sin(an)*60,60,40,'#22c55e',.35*a);tronco(pv.x,pv.y,an,110,20,a);
  if(d>=ALZA+BAJA){const u=(d-ALZA-BAJA)/.35;if(u<1)estrella4(C.x,C.y-10,90*(1-u*.4),'#ecfccb',1-u,u)}}
};
})();
