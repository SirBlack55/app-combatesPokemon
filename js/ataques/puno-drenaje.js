// Puño Drenaje (drain-punch) — como en los juegos: el puño del Pokémon se carga de energía verde, embiste y golpea; del
// golpe salen orbes verdes de energía que vuelven volando hasta el Pokémon, que brilla al recuperar vida (la vida la
// pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.13,DRENA=.55,DUR=1.7;
function puno(x,y,an,s,c,a){if(a<=0)return;aura(x,y,s*2.2,s*2.2,c,.5*a);cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);
 cx.fillStyle='#f0fdf4';cx.strokeStyle=c;cx.lineWidth=2.5;cx.beginPath();cx.roundRect(-s,-s*.8,s*2,s*1.6,s*.6);cx.fill();cx.stroke();
 cx.lineWidth=1.5;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(s*.35,i*s*.45);cx.lineTo(s*.95,i*s*.45);cx.stroke()}cx.restore()}
CUSTOM['drain-punch']={
 mv:{cu:'drain-punch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Puño Drenaje',key:'drain-punch',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'drain-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'drain-punch',t:0,p};nuevaFx('drain-punch',m,tg,{life:DUR,p,orb:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:DRENA+.1,rebote:.8,sep:30,alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'fighting',1.3)}})},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.go){const d=T-e.go.T0;if(d>.08&&d<DRENA&&!t.dead&&Math.random()<.5)e.orb.push({u:0,v:R(1.8,2.4),s:R(4,7),w:R(-1,1)});
   if(d>=DRENA+.35&&!e.cura){e.cura=1;const B=cen(o);luz(o.x,o.y,'#4ade80',100,.5);for(let i=0;i<12;i++)pt({x:o.x+R(-26,26),y:o.y-R(0,40),vy:-R(60,140),vx:R(-15,15),l:R(.5,.9),c:i%2?'#bbf7d0':'#4ade80',s:R(3,5),sh:'s',g:1})}}
  for(const b of e.orb)b.u+=b.v*dt;e.orb=e.orb.filter(b=>b.u<1)},
 edraw(e){const o=e.o,t=e.tg;
  if(e.t<CARGA+VIAJE+.05){const k=suave(e.t/CARGA),C=cen(o);puno(C.x+Math.cos(o.a)*24,C.y+6,o.a,9*k+2,'#22c55e',k)}
  const g=e.go;if(!g||!t)return;const d=T-g.T0,A=cen(t),B=cen(o);
  if(d<.4){const u=d/.4;estrella4(g.x,g.y,60*(1-u*.4),'#dcfce7',1-u,u);elipse(g.x,g.y,14+u*50,'#4ade80',1-u,4,1)}
  for(const b of e.orb){const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,w=Math.sin(b.u*PI)*b.w*40,x=A.x+dx*b.u-dy/L*w,y=A.y+dy*b.u+dx/L*w-Math.sin(b.u*PI)*24;
   aura(x,y,b.s*2.4,b.s*2.4,'#16a34a',.5);glow(x,y,b.s*1.5,'#86efac',.85);cx.save();cx.fillStyle='#f0fdf4';cx.beginPath();cx.arc(x,y,b.s*.45,0,7);cx.fill();cx.restore()}
  if(d>.1&&d<DRENA+.5)aura(B.x,B.y,38,46,'#22c55e',.3)}
};
})();
