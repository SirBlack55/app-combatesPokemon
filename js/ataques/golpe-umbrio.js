// Golpe Umbrío (shadow-force) — como en Platino: el Pokémon se funde en la oscuridad y desaparece del todo (el campo se
// oscurece y no se le puede golpear); de pronto surge de un remolino negro justo delante del rival, envuelto en sombras,
// y lo embiste con un estallido de oscuridad enorme. Con animación propia el ataque entero va aquí (conversor.js no le
// pone el «dos turnos» de dosturnos.js).
(()=>{
const DESAP=.45,OCULTO=.45,SALE=.15,GOLPE=DESAP+OCULTO+SALE,FIN=GOLPE+.35,DUR=FIN+.7;
function sitio(m,tg){const dx=m.x-tg.x,dy=m.y-tg.y,L=Math.hypot(dx,dy)||1;return{x:Math.max(LIM.x0,Math.min(LIM.x1,tg.x+dx/L*50)),y:Math.max(LIM.y0,Math.min(LIM.y1,tg.y+dy/L*18))}}
CUSTOM['shadow-force']={
 mv:{cu:'shadow-force',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Golpe Umbrío',key:'shadow-force',p:120,cd:5,c:1,r:300,u:0,tk:0,t:'ghost',cat:'phy',acc:100,sty:'hit',cu:'shadow-force',est:'contacto'}),
 start(m,tg,p){const s={id:'shadow-force',t:0,p};m.sc=s;nuevaFx('shadow-force',m,tg,{life:DUR,p,sc:s,x0:m.x,y0:m.y})},
 run(m,dt,s){const t=s.t,tg=m.tg,fuera=()=>{m.invA=null;m.inv=null};
  if(m.dead){fuera();return true}
  if(s.h){m.sqz=Math.max(0,.3-(t-GOLPE)*2);return t>=FIN}
  if(!tg||tg.dead){fuera();m.sqz=0;return t>.05}
  if(t<DESAP){const u=t/DESAP;m.invA=1-u;m.sqz=-.2*u;if(t>.15)m.inv='ghost';return false}
  m.inv='ghost';
  if(t<DESAP+OCULTO){m.invA=0;const P=sitio(m,tg);s.px=P.x;s.py=P.y;return false}
  if(!s.tp){s.tp=1;m.x=s.px;m.y=s.py;m.a=Math.atan2(tg.y-m.y,tg.x-m.x)}
  if(t<GOLPE){m.invA=(t-DESAP-OCULTO)/SALE;m.a=Math.atan2(tg.y-m.y,tg.x-m.x);m.sqz=.3;return false}
  s.h=1;fuera();golpe(tg,m,s.p);tg.flash=.15;const C=cen(tg);shk=Math.max(shk,16);imp(C.x,C.y,'ghost',1.9);destello(C.x,C.y,'#ddd6fe',80);s.go={x:C.x,y:C.y,T0:T};
  for(let i=0;i<26;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,380),vy:Math.sin(a)*R(150,380),l:R(.5,.9),c:i%2?'#1e1b4b':'#7c3aed',s:R(4,8)})}
  const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;tg.kx=(tg.kx||0)+dx/L*160;tg.ky=(tg.ky||0)+dy/L*60;return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.invA=null;o.inv=null;e.life=0;return}const s=o.sc===e.sc?e.sc:null;
  if(!s&&!e.sc.h&&!e.suelto){e.suelto=1;if(o.inv==='ghost'){o.inv=null;o.invA=null}}
  if(s){if(s.px!=null){e.px=s.px;e.py=s.py}if(s.go)e.go=s.go}
  if(e.t<DESAP+.1)for(let i=0;i<2;i++)pt({x:e.x0+R(-24,24),y:e.y0-R(0,60),vx:R(-30,30),vy:-R(40,110),l:R(.5,.8),c:i?'#4c1d95':'#0f0a1e',s:R(5,9)})},
 esuelo(e){const r=e.t<DESAP?40*suave(e.t/.2):40*clamp01(1-(e.t-DESAP)/.3);if(r>1){aura(e.x0,e.y0+2,r*1.6,r*.7,'#1e1b4b',.6)}
  if(e.px!=null&&e.t>DESAP+OCULTO*.4&&e.t<GOLPE+.3){const k=clamp01((e.t-DESAP-OCULTO*.4)/.2)*clamp01((GOLPE+.3-e.t)/.2);aura(e.px,e.py+2,60*k,26*k,'#0f0a1e',.8);cx.save();cx.globalAlpha=k;cx.strokeStyle='#7c3aed';cx.lineWidth=2.5;for(let i=0;i<3;i++){const an=-T*8+i*2.1;cx.beginPath();cx.ellipse(e.px,e.py+2,44-i*10,(44-i*10)*.4,0,an,an+2);cx.stroke()}cx.restore()}},
 edraw(e){const v=e.t<DESAP+OCULTO?clamp01(e.t/DESAP)*.35:e.t<GOLPE+.5?.35*clamp01(1-(e.t-GOLPE)/.5):0;if(v>0){cx.save();cx.globalAlpha=v;cx.fillStyle='#0b0616';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.7;if(u<1){aura(g.x,g.y,80+u*60,70+u*50,'#1e1b4b',.7*(1-u));aura(g.x,g.y,40+u*40,36+u*30,'#7c3aed',.5*(1-u));for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.15);elipse(g.x,g.y,20+q*120,i%2?'#c4b5fd':'#4c1d95',1-q,7*(1-q)+1,.7)}estrella4(g.x,g.y,80*(1-u*.4),'#ede9fe',1-u,u)}}}
};
})();
