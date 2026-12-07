// Golpe Fantasma (phantom-force) — como en los juegos: el Pokémon se hunde en su propia sombra y desaparece (mientras no
// está, no se le puede golpear); su sombra se desliza por el suelo hasta detrás del rival, allí se abre una grieta de
// oscuridad (un desgarrón negro y morado con jirones que giran), el Pokémon sale de ella envuelto en llamas fantasmales y
// golpea por la espalda con tres zarpazos de energía espectral; luego la grieta se cierra.
// Con animación propia el ataque entero va aquí (conversor.js no le pone el "dos turnos" de dosturnos.js).
(()=>{
const HUNDE=.42,LLEGA=.64,ABRE=.2,SALE=.16,GOLPE=LLEGA+ABRE+SALE,FIN=GOLPE+.34,DUR=FIN+.6;
// destino: detrás del rival, en la línea que va del usuario al rival
function detras(m,tg,x0,y0){const dx=tg.x-x0,dy=tg.y-y0,L=Math.hypot(dx,dy)||1;return{x:Math.max(LIM.x0,Math.min(LIM.x1,tg.x+dx/L*48)),y:Math.max(LIM.y0,Math.min(LIM.y1,tg.y+dy/L*18))}}
// Charco de sombra en el suelo con remolino morado
function charco(x,y,r,a){if(a<=0||r<=1)return;aura(x,y,r*1.7,r*.9,'#4c1d95',.5*a);cx.save();cx.globalAlpha=clamp01(a);
 cx.fillStyle='#0b0616';cx.beginPath();cx.ellipse(x,y,r,r*.42,0,0,7);cx.fill();
 cx.strokeStyle='#7c3aed';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(x,y,r,r*.42,0,0,7);cx.stroke();
 cx.strokeStyle='rgba(196,181,253,.8)';cx.lineWidth=1.5;for(let i=0;i<3;i++){const an=T*5+i*2.1;cx.beginPath();cx.ellipse(x,y,r*.7,r*.28,0,an,an+1.2);cx.stroke()}cx.restore()}
// Grieta: desgarrón vertical negro, borde morado ondulante y jirones que giran alrededor
function grieta(x,y,k,a){if(a<=0||k<=0)return;const rx=20*k,ry=50*k;aura(x,y,rx*2.8,ry*1.6,'#4c1d95',.6*a);cx.save();cx.globalAlpha=clamp01(a);
 const P=[];for(let i=0;i<26;i++){const an=i/26*PI*2,q=1+.13*Math.sin(an*5+T*12)+.06*Math.sin(an*9-T*20);P.push([x+Math.cos(an)*rx*q,y+Math.sin(an)*ry*q])}
 cx.fillStyle='#8b5cf6';cx.beginPath();P.forEach(p=>cx.lineTo(p[0]+(p[0]-x)*.2,p[1]+(p[1]-y)*.08));cx.closePath();cx.fill();
 const G=cx.createRadialGradient(x,y,1,x,y,ry);G.addColorStop(0,'#000');G.addColorStop(.65,'#0b0616');G.addColorStop(1,'#2e1065');cx.fillStyle=G;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fill();
 cx.strokeStyle='#c4b5fd';cx.lineWidth=2;cx.lineCap='round';for(let i=0;i<4;i++){const an=T*4+i*1.6;cx.globalAlpha=clamp01(a)*(.5+.5*Math.sin(T*6+i));cx.beginPath();cx.ellipse(x,y,rx*1.6,ry*1.12,0,an,an+.9);cx.stroke()}
 // ojos de la oscuridad: dos destellos dentro de la grieta antes de salir
 cx.restore()}
CUSTOM['phantom-force']={
 mv:{cu:'phantom-force',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Golpe Fantasma',key:'phantom-force',p:90,cd:4.2,c:1,r:300,u:0,tk:0,t:'ghost',cat:'phy',acc:100,sty:'hit',cu:'phantom-force',est:'contacto'}),
 start(m,tg,p){const s={id:'phantom-force',t:0,p,x0:m.x,y0:m.y};m.sc=s;nuevaFx('phantom-force',m,tg,{life:DUR,p,sc:s,x0:m.x,y0:m.y,dx:m.x,dy:m.y,gx:m.x,gy:m.y})},
 run(m,dt,s){const t=s.t,tg=m.tg,fuera=()=>{m.invA=null;m.inv=null};
  if(m.dead){fuera();return true}
  if(s.h){m.sqz=Math.max(0,.35-(t-GOLPE)*2);return t>=FIN}             // ya golpeó: solo queda recuperarse
  if(!tg||tg.dead){fuera();m.sqz=0;return t>.05}                        // sin rival: vuelve a aparecer donde está
  if(t<HUNDE){const u=t/HUNDE;m.invA=1-u*u;m.sqz=.45*u;if(t>.12)m.inv='ghost';m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);return false}
  m.inv='ghost';
  if(t<LLEGA){m.invA=0;m.sqz=0;const D=detras(m,tg,s.x0,s.y0);s.dx=D.x;s.dy=D.y;return false}
  if(!s.tp){s.tp=1;const D=detras(m,tg,s.x0,s.y0);m.x=s.gx=D.x;m.y=s.gy=D.y;m.a=Math.atan2(tg.y-m.y,tg.x-m.x)}
  if(t<LLEGA+ABRE){m.invA=0;return false}
  if(t<GOLPE){const u=(t-LLEGA-ABRE)/SALE;m.invA=u;m.a=Math.atan2(tg.y-m.y,tg.x-m.x);
   const dx=tg.x-s.gx,dy=tg.y-s.gy,L=Math.hypot(dx,dy)||1,ox=tg.x-dx/L*30,oy=tg.y-dy/L*10;m.x=lerp(s.gx,ox,u*u);m.y=lerp(s.gy,oy,u*u);return false}
  s.h=1;fuera();{golpe(tg,m,s.p);tg.flash=.12;const C=cen(tg);shk=Math.max(shk,12);imp(C.x,C.y,'ghost',1.6);destello(C.x,C.y,'#ede9fe',50);s.go={x:C.x,y:C.y,T0:T};
    for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-40,l:R(.5,.9),c:i%2?'#a78bfa':'#4c1d95',s:R(4,8)})}
    const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;tg.kx=(tg.kx||0)+dx/L*120;tg.ky=(tg.ky||0)+dy/L*50}
  return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.invA=null;o.inv=null;e.life=0;return}const s=o.sc===e.sc?e.sc:null;
  if(!s&&!e.sc.h&&!e.suelto){e.suelto=1;if(o.inv==='ghost'){o.inv=null;o.invA=null}}   // si algo cortó el ataque a medias, que no se quede invisible
  if(s){e.dx=s.dx;e.dy=s.dy;if(s.tp){e.gx=s.gx;e.gy=s.gy}if(s.go)e.go=s.go}
  // humo morado y negro mientras se hunde
  if(e.t<HUNDE+.08)for(let i=0;i<2;i++)pt({x:e.x0+R(-22,22),y:e.y0-R(0,50)*(1-e.t/HUNDE),vx:R(-25,25),vy:-R(50,120),l:R(.45,.8),c:i?'#a78bfa':'#2e1065',s:R(4,8)});
  // jirones alrededor de la grieta
  if(e.t>LLEGA&&e.t<GOLPE+.25&&Math.random()<.8){const a=R(0,7);pt({x:e.gx+Math.cos(a)*30,y:e.gy-34+Math.sin(a)*50,vx:-Math.cos(a)*40,vy:-R(20,70),l:R(.5,.9),c:Math.random()<.5?'#6d28d9':'#c4b5fd',s:R(3,6)})}
  // llamas fantasmales que le envuelven al salir
  if(e.t>LLEGA+ABRE&&e.t<GOLPE+.3){const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-20,20),y:C.y+R(-10,30),vx:R(-20,20),vy:-R(60,140),l:R(.35,.6),c:i?'#8b5cf6':'#c4b5fd',s:R(4,7),g:i})}},
 esuelo(e){
  // charco de sombra donde se hunde (crece y luego se cierra)
  const r0=e.t<HUNDE?34*suave(e.t/.2):34*clamp01(1-(e.t-HUNDE)/.25);charco(e.x0,e.y0+2,r0,1);
  // su sombra se desliza por el suelo hasta detrás del rival
  if(e.t>HUNDE-.1&&e.t<LLEGA+.05){const u=suave((e.t-HUNDE+.1)/(LLEGA-HUNDE+.1)),x=lerp(e.x0,e.dx,u),y=lerp(e.y0,e.dy,u)+2;
   for(let i=4;i>=0;i--){const v=Math.max(0,u-i*.05),xx=lerp(e.x0,e.dx,v),yy=lerp(e.y0,e.dy,v)+2;sombra(xx,yy,22-i*3,.5-i*.08)}
   aura(x,y,40,18,'#6d28d9',.5)}
  // charco bajo la grieta
  if(e.t>=LLEGA){const r=e.t<LLEGA+ABRE?30*suave((e.t-LLEGA)/ABRE):e.t<GOLPE+.25?30:30*clamp01(1-(e.t-GOLPE-.25)/.3);charco(e.gx,e.gy+2,r,1);
   // la grieta va por debajo de los Pokémon: el usuario sale por delante de ella y el rival se sigue viendo
   const k=e.t<LLEGA+ABRE?suave((e.t-LLEGA)/ABRE):e.t<GOLPE+.25?1:clamp01(1-(e.t-GOLPE-.25)/.3);grieta(e.gx,e.gy-36,k,1);
   // dos ojos que brillan dentro de la grieta justo antes de salir
   if(e.t<LLEGA+ABRE+.04&&k>.6){for(const sg of[-1,1])glow(e.gx+sg*7,e.gy-44,7,'#f0abfc',.9)}}},
 edraw(e){
  // tres zarpazos espectrales
  const g=e.go;if(g){for(let i=0;i<3;i++){const u=(T-g.T0-i*.04)/.4;if(u<0||u>1)continue;cx.save();cx.translate(g.x,g.y);cx.rotate(-.9+i*.12);cx.lineCap='round';const of=(i-1)*14,q=clamp01(u*4);
    for(const [lw,c,al] of [[14,'rgba(76,29,149,.6)',.9],[6,'#a78bfa',1],[2,'#ede9fe',1]]){cx.globalAlpha=al*(1-u);cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(-40,of-10);cx.quadraticCurveTo(lerp(-40,0,q),of+6*q,lerp(-40,44,q),of-10+18*q);cx.stroke()}cx.restore()}
   const u=(T-g.T0)/.55;if(u<1)aura(g.x,g.y,40+u*40,44+u*40,'#4c1d95',(1-u)*.5)}}
};
})();
