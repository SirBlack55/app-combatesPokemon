// Pulso Dragón (dragon-pulse): el Pokémon abre la boca y concentra energía dracónica azul y violeta; sale una onda de
// choque con forma de cabeza de dragón (fauces abiertas, cuernos y ojos brillantes) con una estela en espiral, y estalla
// contra el rival. Proyectil (puede chocar).
(()=>{
const CARGA=.34,VEL=470;
function cabeza(x,y,ang,s,a){cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);const ab=.35+.15*Math.sin(T*14);
 aura(-s*.3,0,s*1.6,s*1.2,'#4338ca',.7);
 cx.lineJoin='round';const G=cx.createLinearGradient(-s,0,s*1.2,0);G.addColorStop(0,'rgba(67,56,202,.2)');G.addColorStop(.5,'#6366f1');G.addColorStop(1,'#a5b4fc');
 cx.fillStyle=G;cx.strokeStyle='#e0e7ff';cx.lineWidth=2;
 // mandíbula de arriba y de abajo (abiertas)
 for(const sg of[-1,1]){cx.beginPath();cx.moveTo(-s*.6,0);cx.lineTo(-s*.2,sg*s*.42);cx.lineTo(s*.55,sg*s*(.18+ab*.4));cx.lineTo(s*1.15,sg*s*ab*.15);cx.lineTo(s*.4,sg*s*.06);cx.closePath();cx.fill();cx.stroke()}
 // cuernos hacia atrás
 cx.fillStyle='#c7d2fe';for(const sg of[-1,1]){cx.beginPath();cx.moveTo(-s*.15,sg*s*.36);cx.quadraticCurveTo(-s*.7,sg*s*.75,-s*1.15,sg*s*.62);cx.lineTo(-s*.45,sg*s*.3);cx.closePath();cx.fill()}
 // ojos
 for(const sg of[-1,1])glow(s*.05,sg*s*.28,s*.22,'#f0abfc',1);
 glow(s*.55,0,s*.5,'#e0e7ff',.8);cx.restore()}
CUSTOM['dragon-pulse']={
 mv:{cu:'dragon-pulse'},
 fallback:()=>({n:'Pulso Dragón',key:'dragon-pulse',p:85,cd:4,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'orb',cu:'dragon-pulse'}),
 start(m,tg,p){m.sc={id:'dragon-pulse',t:0};const d=dirA(m,tg);nuevaFx('dragon-pulse',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*26,y:d.A.y+d.uy*13,a:Math.atan2(d.uy,d.ux),h:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:0;return s.t>=CARGA+.12||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.7-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*26;e.y=d.A.y+d.uy*13;e.a=Math.atan2(d.uy,d.ux);
   const a=R(0,7),r=R(30,60);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*4,l:.25,c:Math.random()<.5?'#818cf8':'#c084fc',s:R(2,4),g:1});return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};e.h.push({x:e.x,y:e.y});if(e.h.length>14)e.h.shift();
  if(Math.random()<.6)pt({x:e.x+R(-10,10),y:e.y+R(-10,10),vx:-Math.cos(e.a)*80+R(-30,30),vy:-Math.sin(e.a)*80+R(-30,30),l:.4,c:Math.random()<.5?'#a5b4fc':'#7c3aed',s:R(2,4),g:1,sh:'d',r:R(0,6)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);shk=Math.max(shk,11);imp(C.x,C.y,'dragon',1.6);destello(C.x,C.y,'#e0e7ff',56);onda(C.x,C.y,'#a5b4fc',150);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:R(.4,.8),c:i%2?'#818cf8':'#c084fc',s:R(3,5),g:1,sh:'d',r:a})}}}
  if(e.x<-60||e.x>AW+60||e.y<-80||e.y>AH+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.7;aura(e.x,e.y,40+u*70,40+u*70,'#4f46e5',(1-u)*.6);elipse(e.x,e.y,24+u*90,'#c7d2fe',1-u,6*(1-u)+1,1);return}
  if(e.t<CARGA){const k=e.t/CARGA;aura(e.x,e.y,10+k*24,10+k*24,'#6366f1',.8);glow(e.x,e.y,6+k*14,'#e0e7ff',1);return}
  // estela en espiral (dos hebras) detrás de la cabeza
  const n=e.h.length;if(n>2){cx.save();cx.lineCap='round';for(const f of[0,PI]){cx.strokeStyle=f?'#c084fc':'#818cf8';cx.lineWidth=4;cx.beginPath();e.h.forEach((p,i)=>{const w=Math.sin(i*.9-T*18+f)*12*(i/n);cx.globalAlpha=.8;cx.lineTo(p.x-Math.sin(e.a)*w,p.y+Math.cos(e.a)*w)});cx.stroke()}
   cx.globalAlpha=.4;cx.strokeStyle='#6366f1';cx.lineWidth=16;cx.beginPath();e.h.forEach(p=>cx.lineTo(p.x,p.y));cx.stroke();cx.restore()}
  cabeza(e.x,e.y,e.a,31*(1+.06*Math.sin(T*30)),1)}
};
})();
