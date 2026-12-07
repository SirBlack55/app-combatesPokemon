// A Bocajarro (close-combat) — como en los juegos: el Pokémon se lanza contra el rival y le suelta una ráfaga de
// puñetazos y patadas a toda velocidad (estallidos de golpe por todo el cuerpo del rival, rayas de velocidad) y salta
// hacia atrás. La bajada de Defensa y Def. Esp. del usuario la enseñan las flechas automáticas. Choca como embestida.
(()=>{
const CARGA=.2,VIAJE=.12,RAFAGA=.62,DUR=1.7;
CUSTOM['close-combat']={
 mv:{cu:'close-combat',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'A Bocajarro',key:'close-combat',p:120,cd:5,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:100,sty:'punch',cu:'close-combat',est:'contacto'}),
 start(m,tg,p){m.sc={id:'close-combat',t:0,p};nuevaFx('close-combat',m,tg,{life:DUR,p,gs:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:RAFAGA+.3,rebote:0,sep:30,alGolpe(tg){golpe(tg,m,s.p);s.raf={T0:T,tg}}});
  if(s.raf){const d=T-s.raf.T0,tg=s.raf.tg;
   if(d<RAFAGA){if(!tg.dead){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1,q=Math.min(1,dt*12);m.x+=(tg.x-dx/L*30-m.x)*q;m.y+=(tg.y-dy/L*12-m.y)*q;m.a=Math.atan2(dy,dx)}   // le sigue mientras le pega
    m.x+=Math.cos(m.a)*Math.sin(d*70)*3;m.sqz=.2+.15*Math.sin(d*60)}
   else if(!s.fuera){s.fuera=1;const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;m.kx=(m.kx||0)-dx/L*230;m.ky=(m.ky||0)-dy/L*90;m.sqz=0}
   else m.z=Math.sin(clamp01((d-RAFAGA)/.28)*PI)*18}
  return r},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.raf&&!e.T0)e.T0=s.raf.T0;
  if(!e.T0&&e.t<CARGA+VIAJE){const C=cen(o);pt({x:C.x+R(-22,22),y:C.y+R(-10,30),vx:R(-20,20),vy:-R(40,90),l:R(.3,.5),c:Math.random()<.5?'#f97316':'#fdba74',s:R(3,5)})}
  if(e.T0){const d=T-e.T0;
   if(d<RAFAGA&&t&&!t.dead){if(!e.ul||T-e.ul>.05){e.ul=T;const C=cen(t);e.gs.push({x:C.x+R(-28,28),y:C.y+R(-28,24),T0:T,s:R(16,28),r:R(0,6)});shk=Math.max(shk,4);t.x+=R(-2,2);if(Math.random()<.4)t.flash=.05;
     pt({x:C.x+R(-20,20),y:C.y+R(-20,20),vx:R(-160,160),vy:R(-160,60),l:.25,c:'#fff',s:R(3,5),sh:'k',r:R(0,6)})}}
   else if(d>=RAFAGA&&!e.fin){e.fin=1;if(t&&!t.dead){const C=cen(t);destello(C.x,C.y,'#fff7ed',64);shk=Math.max(shk,12);imp(C.x,C.y,'fighting',1.5)}}}
  e.gs=e.gs.filter(g=>T-g.T0<.18)},
 esuelo(e){const o=e.o,a=e.t<CARGA+VIAJE?clamp01(e.t/CARGA):0;if(a>0)aura(o.x,o.y+2,54,22,'#c2410c',.5*a)},
 edraw(e){const o=e.o,t=e.tg;if(!e.T0||!t)return;const d=T-e.T0;
  if(d<RAFAGA){const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x);
   // rayas de velocidad de los golpes
   cx.save();cx.lineCap='round';cx.strokeStyle='#fff';for(let i=0;i<5;i++){const q=(T*9+i/5)%1,off=(i-2)*10,x=lerp(A.x,C.x,.2+q*.6)-Math.sin(an)*off,y=lerp(A.y,C.y,.2+q*.6)+Math.cos(an)*off;cx.globalAlpha=.7*(1-q);cx.lineWidth=2;cx.beginPath();cx.moveTo(x-Math.cos(an)*18,y-Math.sin(an)*18);cx.lineTo(x+Math.cos(an)*10,y+Math.sin(an)*10);cx.stroke()}cx.restore();
   // estallidos de cada golpe
   for(const g of e.gs){const u=(T-g.T0)/.18;estrella4(g.x,g.y,g.s*(1+u*.6),'#fff7ed',1-u,g.r);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#ea580c';cx.lineWidth=2.5;cx.lineCap='round';
    for(let i=0;i<7;i++){const b=g.r+i/7*PI*2,r0=g.s*.6,r1=g.s*(1.1+u*.5);cx.beginPath();cx.moveTo(g.x+Math.cos(b)*r0,g.y+Math.sin(b)*r0);cx.lineTo(g.x+Math.cos(b)*r1,g.y+Math.sin(b)*r1);cx.stroke()}cx.restore()}}
  else{const u=(d-RAFAGA)/.4;if(u<1){const C=cen(t);estrella4(C.x,C.y,70*(1-u*.4),'#fed7aa',1-u,u);elipse(C.x,C.y,20+u*70,'#f97316',1-u,5*(1-u)+1,1)}}}
};
})();
