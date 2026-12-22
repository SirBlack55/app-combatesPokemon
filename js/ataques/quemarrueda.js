// Quemarrueda (spin-out) — como en Escarlata y Púrpura: el Pokémon hace girar sus ruedas/patas a lo loco contra el suelo
// (chispas y humo de goma quemada), sale derrapando y embiste al rival como un trompo de acero; tras el esfuerzo queda
// más lento (baja mucho su Velocidad: las flechas salen solas). Choca como embestida.
(()=>{
const CARGA=.4,VIAJE=.16,DUR=1.7;
CUSTOM['spin-out']={
 mv:{cu:'spin-out',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Quemarrueda',key:'spin-out',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',cu:'spin-out',est:'contacto'}),
 start(m,tg,p){m.sc={id:'spin-out',t:0,p,gi:0};nuevaFx('spin-out',m,tg,{life:DUR,p,mc:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.8,sep:28,sqz:.2,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'steel',1.6);
   for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:R(.3,.5),c:i%2?'#fde047':'#fff',s:R(2,3),sh:'v',g:1})}}});
  if(!m.dead){if(!s.go){s.gi+=dt*(s.t<CARGA?20:34);m.tilt=Math.sin(s.gi)*.25}else m.tilt=0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(!e.go){if(Math.random()<.8){const a=o.a+PI+R(-.6,.6);pt({x:o.x,y:o.y+4,vx:Math.cos(a)*R(120,260),vy:-R(40,160),gy:500,l:.35,c:Math.random()<.5?'#fde047':'#fff',s:2,sh:'v',g:1})}
   if(Math.random()<.4)humo(o.x-Math.cos(o.a)*20,o.y,'#57534e',1,10);const L=e.mc[e.mc.length-1];if(!L||Math.hypot(o.x-L.x,o.y-L.y)>8)e.mc.push({x:o.x,y:o.y,T0:T})}},
 esuelo(e){cx.save();cx.lineCap='round';for(let i=1;i<e.mc.length;i++){const p=e.mc[i],q=e.mc[i-1],a=clamp01(1-(T-p.T0)/1.2);if(a<=0)continue;cx.globalAlpha=.6*a;cx.strokeStyle='#1c1917';cx.lineWidth=5;for(const off of [-10,10]){cx.beginPath();cx.moveTo(q.x,q.y+off*.4);cx.lineTo(p.x,p.y+off*.4);cx.stroke()}}cx.restore()},
 edraw(e){const o=e.o,C=cen(o);if(!e.go||T-e.go.T0<.15){const k=clamp01(e.t/.15)*(e.go?1-(T-e.go.T0)/.15:1);if(k>0){cx.save();cx.globalAlpha=k*.8;cx.strokeStyle='#e2e8f0';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<4;i++){const an=-T*24+i*PI/2;cx.beginPath();cx.ellipse(C.x,o.y-4,40,14,0,an,an+.9);cx.stroke()}cx.restore();aura(C.x,C.y,40,44,'#94a3b8',.35*k)}}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){estrella4(g.x,g.y,64*(1-u*.4),'#f8fafc',1-u,u);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#cbd5e1';cx.lineWidth=3;for(let i=0;i<3;i++){const r=14+u*50+i*8,an=-T*20+i*2;cx.beginPath();cx.arc(g.x,g.y,r,an,an+2.2);cx.stroke()}cx.restore()}}}
};
})();
