// Pirueta Helada (ice-spinner) — como en Escarlata y Púrpura: el Pokémon se cubre los pies de hielo y gira como un
// patinador artístico (el sprite da vueltas de verdad: frente, lado, espalda), con un remolino de cristales a su
// alrededor; sale patinando sin dejar de girar, deja en el suelo las marcas de las cuchillas (una espiral donde empezó a
// girar y la estela hasta el rival) y choca contra él en un estallido de hielo. Choca como embestida.
(()=>{
const GIRA=.36,VIAJE=.24,DUR=1.5;
CUSTOM['ice-spinner']={
 mv:{cu:'ice-spinner',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Pirueta Helada',key:'ice-spinner',p:80,cd:3.9,c:1,r:320,u:0,tk:1,t:'ice',cat:'phy',acc:100,sty:'hit',cu:'ice-spinner',est:'contacto'}),
 start(m,tg,p){m.sc={id:'ice-spinner',t:0,p,x0:m.x,y0:m.y,ang:m.a};nuevaFx('ice-spinner',m,tg,{life:DUR,p,x0:m.x,y0:m.y,ruta:[]})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(m.dead){m.embiste=false;return true}
  const vel=t<GIRA?8+t/GIRA*22:t<GIRA+VIAJE+.1?30:Math.max(0,30-(t-GIRA-VIAJE-.1)*80);s.ang+=vel*dt;m.a=s.ang;   // girar = ir cambiando hacia dónde mira
  if(t<GIRA){m.sqz=.15;return false}
  if(!s.h){if(!tg||tg.dead){m.embiste=false;return true}if(s.x1==null){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;s.xa=m.x;s.ya=m.y;s.x1=tg.x-dx/L*34;s.y1=tg.y-dy/L*12;s.nx=-dy/L;s.ny=dx/L}
   const u=clamp01((t-GIRA)/VIAJE),cur=Math.sin(u*PI)*26;m.embiste=true;m.x=lerp(s.xa,s.x1,u)+s.nx*cur;m.y=lerp(s.ya,s.y1,u)+s.ny*cur*.5;m.sqz=0;   // patina haciendo una curva
   if(u>=1){s.h=1;s.th=t;m.embiste=false;golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,12);imp(C.x,C.y,'ice',1.6);destello(C.x,C.y,'#f0f9ff',56);tg.flash=.1;s.go={x:C.x,y:C.y,T0:T};
    for(let i=0;i<26;i++){const a=R(0,7),v=R(150,380);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,gy:650,l:R(.5,.9),c:i%3?'#e0f2fe':'#7dd3fc',s:R(3,6),sh:'d',r:a,vr:R(-12,12),g:1})}
    const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;m.kx=(m.kx||0)-dx/L*200;m.ky=(m.ky||0)-dy/L*90}return false}
  if(t>=s.th+.32){if(tg)m.a=Math.atan2(tg.y-m.y,tg.x-m.x);return true}return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<GIRA+VIAJE+.1){if(!e.ul||Math.hypot(o.x-e.ul.x,o.y-e.ul.y)>6){e.ul={x:o.x,y:o.y};e.ruta.push({x:o.x,y:o.y+6})}
   for(let i=0;i<2;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*30,y:o.y+2+Math.sin(a)*12,vx:-Math.sin(a)*160,vy:Math.cos(a)*60-R(20,60),l:R(.25,.45),c:i?'#fff':'#bae6fd',s:R(2,3.5),sh:'d',r:a,g:1})}}
  if(e.t>=GIRA+VIAJE+.1&&!e.deja){e.deja=1;nuevaFx('_patines',o,null,{deco:true,life:5,x0:e.x0,y0:e.y0+6,ruta:e.ruta.slice()})}},
 esuelo(e){const o=e.o,a=e.t<GIRA+VIAJE+.1?1:clamp01(1-(e.t-GIRA-VIAJE-.1)/.3);if(a<=0)return;
  // hielo bajo los pies que gira con él
  aura(o.x,o.y+4,46,20,'#38bdf8',.45*a);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=-T*14+i*2.1;cx.globalAlpha=.9*a;cx.strokeStyle=i%2?'#f0f9ff':'#7dd3fc';cx.lineWidth=3;cx.beginPath();cx.ellipse(o.x,o.y+4,34,15,0,an,an+1.3);cx.stroke()}cx.restore()},
 edraw(e){const o=e.o,C=cen(o),a=e.t<GIRA+VIAJE+.1?1:clamp01(1-(e.t-GIRA-VIAJE-.1)/.3);
  if(a>0){// remolino de cristales alrededor del cuerpo
   for(let i=0;i<6;i++){const an=-T*12+i/6*PI*2,x=o.x+Math.cos(an)*34,y=C.y+18+Math.sin(an)*13-i%2*14;if(Math.sin(an)<0)continue;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=a;cx.fillStyle='rgba(186,230,253,.9)';cx.strokeStyle='#fff';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(0,-8);cx.lineTo(4,0);cx.lineTo(0,8);cx.lineTo(-4,0);cx.closePath();cx.fill();cx.stroke();cx.restore()}
   cx.save();cx.globalAlpha=.55*a;cx.strokeStyle='#e0f2fe';cx.lineWidth=2;for(let k=0;k<2;k++){cx.beginPath();cx.ellipse(C.x,C.y+6-k*18,30-k*4,9,0,-T*16+k,-T*16+k+2.2);cx.stroke()}cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u>0&&u<1){estrella4(g.x,g.y,60*(1-u*.4),'#bae6fd',1-u,u);elipse(g.x,g.y+30,20+u*80,'#e0f2fe',1-u,5*(1-u)+1)}}}
};
// Marcas de patín en el suelo (decoración): espiral donde giró y doble línea de cuchilla hasta el rival; se derriten poco a poco
CUSTOM['_patines']={mv:{},fallback:()=>null,start(){},run(){return true},eup(e,dt){e.t+=dt;e.life=5-e.t},
 esuelo(e){const a=Math.min(1,e.t/.1)*clamp01(e.life/1.5);if(a<=0)return;cx.save();cx.lineCap='round';cx.lineJoin='round';
  const raya=(P,off,lw,c,al)=>{cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>{const q=P[Math.min(P.length-1,i+1)],r=P[Math.max(0,i-1)],dx=q.x-r.x,dy=q.y-r.y,L=Math.hypot(dx,dy)||1;cx.lineTo(p.x-dy/L*off,p.y+dx/L*off*.5)});cx.stroke()};
  // espiral de la pirueta
  const S=[];for(let i=0;i<=60;i++){const u=i/60,an=u*PI*4,r=6+u*26;S.push({x:e.x0+Math.cos(an)*r,y:e.y0+Math.sin(an)*r*.5})}
  for(const P of [S,e.ruta])if(P.length>2){raya(P,0,9,'rgba(125,211,252,.35)',1);raya(P,-3,1.6,'#f0f9ff',.9);raya(P,3,1.6,'#f0f9ff',.9)}
  cx.restore()},edraw(){}};
})();
