// Joya de Luz (power-gem) — como en los juegos: alrededor del Pokémon aparecen gemas facetadas que brillan y giran, y
// salen disparadas una tras otra hacia el rival dejando estelas de destellos; cada una revienta en un brillo de cristal.
// Proyectil (la primera gema es la que puede chocar).
(()=>{
const FORMA=.42,SEP=.07,VEL=560,N=5,COL=['#f43f5e','#f59e0b','#22d3ee','#a855f7','#34d399'];
function gema(x,y,s,rot,c,a){if(a<=0)return;aura(x,y,s*2.4,s*2.4,c,.4*a);cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';
 const P=[[0,-s],[s*.75,-s*.25],[s*.5,s*.8],[-s*.5,s*.8],[-s*.75,-s*.25]];
 cx.fillStyle=c;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fill();
 cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.moveTo(0,-s);cx.lineTo(-s*.75,-s*.25);cx.lineTo(0,-s*.1);cx.closePath();cx.fill();
 cx.fillStyle='rgba(0,0,0,.2)';cx.beginPath();cx.moveTo(0,-s*.1);cx.lineTo(s*.5,s*.8);cx.lineTo(-s*.5,s*.8);cx.closePath();cx.fill();
 cx.strokeStyle='rgba(15,23,42,.5)';cx.lineWidth=2.4;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1.1;cx.stroke();cx.restore()}
CUSTOM['power-gem']={
 mv:{cu:'power-gem'},
 fallback:()=>({n:'Joya de Luz',key:'power-gem',p:80,cd:3.9,c:1,r:260,u:0,t:'rock',cat:'spe',acc:100,sty:'orb',cu:'power-gem'}),
 start(m,tg,p){m.sc={id:'power-gem',t:0};nuevaFx('power-gem',m,tg,{life:4,p,dm:p.p,g:Array.from({length:N},(_,i)=>({a:i/N*PI*2,c:COL[i],x:m.x,y:m.y-34,fase:0,h:[]}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<FORMA?.25*s.t/FORMA:0;return s.t>=FORMA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  for(let i=0;i<N;i++){const g=e.g[i],sal=FORMA+i*SEP;
   if(g.fase===0){if(o.dead){g.fase=3;continue}const C=cen(o),an=g.a+e.t*5,k=clamp01(e.t/.25);g.x=C.x+Math.cos(an)*44*k;g.y=C.y-4+Math.sin(an)*26*k;vivas++;
    if(e.t>=sal){g.fase=1;g.vx=g.vy=0;if(i===0)destello(g.x,g.y,'#fff',30)}continue}
   if(g.fase===1){vivas++;if(t&&!t.dead){const C=cen(t),an=Math.atan2(C.y-g.y,C.x-g.x);g.vx=lerp(g.vx,Math.cos(an)*VEL,Math.min(1,dt*12));g.vy=lerp(g.vy,Math.sin(an)*VEL,Math.min(1,dt*12))}
    g.x+=g.vx*dt;g.y+=g.vy*dt;g.h.push({x:g.x,y:g.y});if(g.h.length>8)g.h.shift();
    if(Math.random()<.6)pt({x:g.x+R(-5,5),y:g.y+R(-5,5),vx:R(-30,30),vy:R(-30,30),l:R(.3,.5),c:Math.random()<.5?'#fff':g.c,s:R(2.5,4),sh:'s',r:R(0,6),g:1});
    const C=t&&!t.dead?cen(t):null;
    if(C&&Math.hypot(C.x-g.x,C.y-g.y)<20){g.fase=2;g.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'rock',1.2)}shk=Math.max(shk,5);destello(g.x,g.y,'#fff',36);
     for(let j=0;j<8;j++){const a=R(0,7);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(120,260),vy:Math.sin(a)*R(120,260),l:.45,c:j%2?g.c:'#fff',s:R(3,5),sh:'d',r:a,vr:R(-10,10),g:1})}}
    else if(!C&&e.t>FORMA+1.5)g.fase=3}
   if(g.fase===2&&T-g.T0<.35)vivas++}
  // la primera gema en vuelo es la que choca con otros proyectiles
  const f=e.g.find(g=>g.fase===1);e.bola=f?{x:f.x,y:f.y+34}:null;
  e.life=vivas?4:0},
 edraw(e){for(const g of e.g){
   if(g.fase===0){gema(g.x,g.y,13+3*Math.sin(T*10+g.a),T*3+g.a,g.c,clamp01(e.t/.2));continue}
   if(g.fase===1){if(g.h.length>1){cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(let i=1;i<g.h.length;i++){const u=i/g.h.length;cx.globalAlpha=u*.6;cx.strokeStyle=g.c;cx.lineWidth=12*u;cx.beginPath();cx.moveTo(g.h[i-1].x,g.h[i-1].y);cx.lineTo(g.h[i].x,g.h[i].y);cx.stroke()}cx.restore()}
    gema(g.x,g.y,15,Math.atan2(g.vy,g.vx)+PI/2,g.c,1);continue}
   if(g.fase===2){const u=(T-g.T0)/.35;if(u<1){estrella4(g.x,g.y,40*(1-u*.4),'#fff',1-u,u*2);elipse(g.x,g.y,10+u*40,g.c,1-u,4*(1-u)+1,1)}}}}
};
})();
