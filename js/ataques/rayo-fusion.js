// Rayo Fusión (fusion-bolt) — como en Blanco y Negro 2: el Pokémon se convierte en un rayo: se envuelve en electricidad
// azul y amarilla, sale disparado como un relámpago dejando una estela de rayos y se estrella contra el rival en una
// descarga enorme (pega más tras Llama Fusión: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.45,VIAJE=.12,DUR=1.6;
CUSTOM['fusion-bolt']={
 mv:{cu:'fusion-bolt',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Rayo Fusión',key:'fusion-bolt',p:100,cd:4.5,c:1,r:300,u:0,tk:0,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'fusion-bolt',est:'contacto'}),
 start(m,tg,p){m.sc={id:'fusion-bolt',t:0,p};nuevaFx('fusion-bolt',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead){s.fx0=m.x;s.fy0=m.y;m.flash=Math.floor(s.t*20)%2?.06:0}return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.8,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,x0:s.fx0,y0:s.fy0};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'elec',2);destello(C.x,C.y,'#eff6ff',90);luz(tg.x,tg.y,'#60a5fa',220,.6);
   for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,400),vy:Math.sin(a)*R(150,400),l:R(.3,.6),c:i%2?'#93c5fd':'#fde047',s:R(2,3.5),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'brightness(2) sepia(1) saturate(4) hue-rotate(180deg)');const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);
  if(k>0){aura(C.x,C.y,48,54,'#3b82f6',.5*k*(.7+.3*Math.sin(T*40)));if(Math.floor(T*30)%2)for(let i=0;i<4;i++){const an=R(0,7);relampago(C.x+Math.cos(an)*14,C.y+Math.sin(an)*14,C.x+Math.cos(an)*R(36,56),C.y+Math.sin(an)*R(36,56),{n:4,amp:8,w:2,c:i%2?'#93c5fd':'#fde047',a:k})}}
  const g=e.go;if(g){const d=T-g.T0;if(d<.25&&g.x0!=null)relampago(g.x0,g.y0-30,g.x,g.y,{n:12,amp:26,w:5,c:'#93c5fd',a:1-d/.25});const u=d/.55;if(u<1){aura(g.x,g.y,70+u*50,60+u*40,'#2563eb',.6*(1-u));if(u<.6)for(let i=0;i<7;i++){const an=i/7*PI*2+g.T0;relampago(g.x,g.y,g.x+Math.cos(an)*(60+u*60),g.y+Math.sin(an)*(50+u*40),{n:6,amp:14,w:2.5,c:i%2?'#93c5fd':'#fde047',a:1-u/.6})}estrella4(g.x,g.y,80*(1-u*.4),'#fff',1-u,u)}}}
};
})();
