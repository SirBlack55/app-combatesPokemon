// Saña (thrash) — como en los juegos: el Pokémon pierde los estribos (aura roja, marca de enfado) y se lanza contra el
// rival repartiendo golpes a lo loco: una nube de polvo de pelea con estallidos de golpes por todas partes. Después se
// queda confuso (eso lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.25,VIAJE=.13,PELEA=.7,DUR=1.8;
CUSTOM['thrash']={
 mv:{cu:'thrash',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Saña',key:'thrash',p:120,cd:5.5,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'punch',cu:'thrash',est:'contacto'}),
 start(m,tg,p){m.sc={id:'thrash',t:0,p};nuevaFx('thrash',m,tg,{life:DUR,p,gs:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:PELEA+.25,rebote:0,sep:26,alCargar(u){m.x+=Math.sin(u*80)*1.2},alGolpe(tg){golpe(tg,m,s.p);s.raf={T0:T,tg}}});
  if(s.raf){const d=T-s.raf.T0,tg=s.raf.tg;if(d<PELEA){if(!tg.dead){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1,q=Math.min(1,dt*10);m.x+=(tg.x-dx/L*26-m.x)*q;m.y+=(tg.y-dy/L*10-m.y)*q}m.x+=R(-3,3);m.tilt=Math.sin(d*50)*.3;m.z=Math.abs(Math.sin(d*25))*10}
   else if(!s.fuera){s.fuera=1;m.tilt=0;m.z=0;const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;m.kx=(m.kx||0)-dx/L*180;m.ky=(m.ky||0)-dy/L*70}}
  return r},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.raf&&!e.T0)e.T0=o.sc.raf.T0;
  if(e.T0){const d=T-e.T0;if(d<PELEA&&t&&!t.dead){if(!e.ul||T-e.ul>.07){e.ul=T;const C=cen(t);e.gs.push({x:(C.x+o.x)/2+R(-34,34),y:C.y+R(-30,20),T0:T,s:R(16,26),r:R(0,6)});shk=Math.max(shk,4);if(Math.random()<.4)t.flash=.05;humo((o.x+t.x)/2+R(-20,20),t.y+R(-4,4),'#d6d3d1',1,16)}}}
  e.gs=e.gs.filter(g=>T-g.T0<.18)},
 esuelo(e){const o=e.o,a=e.t<1.2?clamp01(e.t/CARGA):clamp01(1-(e.t-1.2)/.3);aura(o.x,o.y+2,56,24,'#dc2626',.45*a)},
 edraw(e){const o=e.o,C=cen(o);
  if(e.t<1.1){const p=1+.2*Math.sin(T*34);cx.save();cx.translate(C.x+16,C.y-36);cx.scale(p,p);cx.lineCap='round';for(const [lw,c] of [[5.5,'#fff'],[3,'#e11d48']]){cx.strokeStyle=c;cx.lineWidth=lw;for(let i=0;i<4;i++){cx.save();cx.rotate(i*PI/2);cx.beginPath();cx.moveTo(3,-9);cx.quadraticCurveTo(3,-3,9,-3);cx.stroke();cx.restore()}}cx.restore()}
  if(!e.T0)return;const d=T-e.T0;
  if(d<PELEA){const t=e.tg,x=t?(t.x+o.x)/2:C.x,y=t?cen(t).y:C.y;aura(x,y+10,60,40,'#a8a29e',.5)}
  for(const g of e.gs){const u=(T-g.T0)/.18;estrella4(g.x,g.y,g.s*(1+u*.6),'#fff',1-u,g.r);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#dc2626';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<6;i++){const b=g.r+i/6*PI*2;cx.beginPath();cx.moveTo(g.x+Math.cos(b)*g.s*.6,g.y+Math.sin(b)*g.s*.6);cx.lineTo(g.x+Math.cos(b)*g.s*1.2,g.y+Math.sin(b)*g.s*1.2);cx.stroke()}cx.restore()}}
};
})();
