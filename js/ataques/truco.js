// Truco (trick) — como en los juegos: el Pokémon hace un pase de magia; de cada uno sale flotando su objeto envuelto en luz
// psíquica, los dos se cruzan en el aire dejando un ocho de cintas brillantes, dan unas vueltas de trilero para despistar y
// cada uno cae en manos del otro con un ¡puf! de confeti (el cambio lo pone el motor).
(()=>{
const SUBE=.4,LIO=.85,BAJA=.4,FIN=SUBE+LIO+BAJA,DUR=FIN+.5;
function bolsa(x,y,s,rot,c,a){if(s<=.02||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle='#1e1b4b';cx.lineWidth=2.4;cx.fillStyle=c[0];cx.beginPath();cx.moveTo(-5,-8);cx.bezierCurveTo(-20,0,-18,17,0,17);cx.bezierCurveTo(18,17,20,0,5,-8);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=c[1];cx.beginPath();cx.ellipse(-6,3,3.4,6,.5,0,7);cx.fill();cx.fillStyle=c[0];cx.beginPath();cx.moveTo(-5,-9);cx.lineTo(-11,-18);cx.lineTo(-3,-15);cx.lineTo(0,-20);cx.lineTo(4,-15);cx.lineTo(11,-18);cx.lineTo(5,-9);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fde047';cx.beginPath();cx.roundRect(-7.5,-11,15,5,2.5);cx.fill();cx.stroke();cx.font='900 17px system-ui';cx.textAlign='center';cx.fillStyle='#fff';cx.lineWidth=3;cx.strokeText('?',1,11);cx.fillText('?',1,11);cx.restore()}
const COL=[['#6366f1','#c7d2fe'],['#ec4899','#fbcfe8']];
CUSTOM['trick']={
 mv:{cu:'trick',r:320},
 fallback:()=>({n:'Truco',key:'trick',p:0,cd:12.6,c:1,r:320,u:0,t:'psychic',cat:'sta',ef:{ob:'truco',of:1,d:'Intercambia su objeto con el del rival'},acc:100,cu:'trick'}),
 visual(m,tg){m.sc={id:'trick',t:0};nuevaFx('trick',m,tg,{life:DUR,A:cen(m),B:cen(tg),h:[[],[]]})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<FIN?5+4*Math.sin(t*8):0;m.tilt=t<FIN?Math.sin(t*8)*.08:0;const f=t>=FIN||m.dead;if(f){m.z=0;m.tilt=0}return f},
 // sitio de cada bolsa: i=0 la del atacante, i=1 la del rival
 pos(e,i,t){const D=i?e.B:e.A,H=i?e.A:e.B,mx=(e.A.x+e.B.x)/2,my=Math.min(e.A.y,e.B.y)-66,s=i?1:-1,q=Math.max(44,Math.abs(e.B.x-e.A.x)*.26),lado=e.B.x>=e.A.x?1:-1;
  if(t<SUBE){const u=suave(t/SUBE);return{x:lerp(D.x,mx+s*lado*q,u),y:lerp(D.y-8,my,u)-Math.sin(u*PI)*24,s:.2+.9*suave(t/.18)}}
  const u=clamp01((t-SUBE)/LIO),b=(i?0:PI)+suave(u)*PI*5,X=mx+Math.cos(b)*q*lado,Y=my+Math.sin(b)*26;if(t<SUBE+LIO)return{x:X,y:Y,s:1.1+.28*Math.sin(b)};const v=suave((t-SUBE-LIO)/BAJA);return{x:lerp(X,H.x,v),y:lerp(Y,H.y-8,v)-Math.sin(v*PI)*22,s:1.1-.75*clamp01((v-.7)/.3)}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||o.dead){e.life=0;return}e.A={x:o.x,y:o.y-34};e.B={x:t.x,y:t.y-34};
  if(!e.em){e.em=1;for(const C of [e.A,e.B]){destello(C.x,C.y,'#f5d0fe',34);for(let i=0;i<9;i++){const a=i/9*PI*2;pt({x:C.x,y:C.y,vx:Math.cos(a)*120,vy:Math.sin(a)*120,l:.35,c:i%2?'#f0abfc':'#fde047',s:3.5,sh:'k',r:a})}}}
  if(e.t<FIN)for(const i of [0,1]){const P=this.pos(e,i,e.t);e.h[i].push([P.x,P.y]);if(e.h[i].length>16)e.h[i].shift();if(Math.random()<.5)pt({x:P.x+R(-10,10),y:P.y+R(-10,10),vx:R(-20,20),vy:R(10,50),l:.5,c:['#fde047','#f0abfc','#a5b4fc'][Math.floor(R(0,3))],s:R(2.4,4),sh:'k',r:R(0,3),g:1})}
  else if(!e.ok){e.ok=1;shk=Math.max(shk,4);for(const C of [e.A,e.B]){humo(C.x,C.y,'#e9d5ff',7,16);destello(C.x,C.y,'#fdf4ff',36);for(let i=0;i<16;i++){const a=R(-PI,0);pt({x:C.x,y:C.y-6,vx:Math.cos(a)*R(60,190),vy:Math.sin(a)*R(90,230),gy:260,sw:60,l:R(.6,1.1),c:['#f472b6','#818cf8','#fde047','#4ade80'][i%4],s:R(3,5),sh:'c',r:a,vr:R(-9,9)})}}}},
 esuelo(e){const k=suave(e.t/.2)*clamp01((DUR-e.t)/.4);for(const C of [e.A,e.B])aura(C.x,C.y+40,54*k,23*k,'#7e22ce',.6*k)},
 edraw(e){const t=e.t,k=suave(t/.2)*clamp01((FIN+.1-t)/.2);if(k>0)for(const m of [e.o,e.tg]){const C=cen(m);cx.save();cx.lineWidth=2.6;for(let i=0;i<2;i++){cx.globalAlpha=.7*k;cx.strokeStyle=i?'#a5b4fc':'#f0abfc';cx.beginPath();cx.ellipse(C.x,C.y,(36+i*8)+3*Math.sin(T*9+i),(42+i*8)+3*Math.cos(T*9+i),T*(i?-1:1),0,4.6);cx.stroke()}cx.restore()}
  for(const i of [0,1]){const H=e.h[i];if(H.length>1&&t<FIN){cx.save();cx.lineCap='round';for(const [w,c] of [[13,COL[i][0]],[5,COL[i][1]]]){cx.strokeStyle=c;for(let j=1;j<H.length;j++){cx.globalAlpha=.75*j/H.length;cx.lineWidth=Math.max(.5,w*j/H.length);cx.beginPath();cx.moveTo(H[j-1][0],H[j-1][1]);cx.lineTo(H[j][0],H[j][1]);cx.stroke()}}cx.restore()}}
  if(t<FIN){const P=[0,1].map(i=>({...this.pos(e,i,t),i})).sort((a,b)=>a.s-b.s);for(const p of P){aura(p.x,p.y,34*p.s,34*p.s,'#c026d3',.45);bolsa(p.x,p.y,p.s,Math.sin(T*11+p.i*2)*.28,COL[p.i],1)}if(t>SUBE*.6&&t<SUBE+LIO){const mx=(P[0].x+P[1].x)/2,my=(P[0].y+P[1].y)/2;estrella4(mx,my,15+6*Math.sin(T*16),'#fdf4ff',.8,T*3)}}}
};
})();
