// Movimiento Z exclusivo · Primarina · Sinfonía de la Diva Marina (oceanic-operetta): canta y forma una burbuja gigante que estalla sobre el rival
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['oceanic-operetta']={t:'water',dur:1.95,golpe:1.3,flash:'#e0f2fe',
 up(e,dt){const o=e.o;if(e.t<1.1&&Math.random()<.5)zP(o.x+R(-50,50),o.y-30,R(-30,30),R(-90,-50),1,['#bae6fd','#f0abfc','#fff'][Math.floor(R(0,3))],R(3,5))},
 draw(e){const t=e.t,o=e.o,X=t<1.05?o.x:zMez(o.x,e.X,(t-1.05)/.25),Y=t<1.05?o.y-150:zMez(o.y-150,e.Y,(t-1.05)/.25),r=t<1.05?80*zSuave(t/.9):80;
  if(t<1.1){cx.globalAlpha=.9;cx.fillStyle='#e0f2fe';cx.strokeStyle='#e0f2fe';cx.lineWidth=2;   // notas musicales que giran
   for(let i=0;i<8;i++){const a=t*2.5+i*PI/4,d=r+30,nx=X+Math.cos(a)*d,ny=Y+Math.sin(a)*d*.6;cx.beginPath();cx.ellipse(nx,ny,6,4.5,-.4,0,7);cx.fill();cx.beginPath();cx.moveTo(nx+5,ny);cx.lineTo(nx+5,ny-18);cx.lineTo(nx+12,ny-14);cx.stroke()}}
  if(t>1.3||r<2)return;const g=cx.createRadialGradient(X-r*.3,Y-r*.3,r*.1,X,Y,r);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(.5,'rgba(125,211,252,.45)');g.addColorStop(1,'rgba(14,165,233,.75)');
  cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill();cx.strokeStyle='#f0f9ff';cx.lineWidth=3;cx.stroke();
  cx.globalAlpha=.7;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(X-r*.4,Y-r*.45,r*.22,r*.12,-.6,0,7);cx.fill()},
 impacto(e){blast(e.X,e.Y,'#38bdf8',230,70);ring(e.X,e.Y,'#f0abfc',200,.7,8);ring(e.X,e.Y,'#fff',260,.9,10);imp(e.X,e.Y,'water',5);
  for(let i=0;i<40;i++){const a=R(0,7),v=R(150,420);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v-60,R(.6,1.1),['#7dd3fc','#e0f2fe','#f0abfc'][i%3],R(3,8),{gy:400})}}};
zRegistraX('oceanic-operetta');
