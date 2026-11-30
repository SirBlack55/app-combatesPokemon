// Movimiento Z · ROCA · Aplastamiento Gigalítico: una roca gigante cae sobre el rival
// Tipo rock. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.rock={dur:1.7,golpe:1.2,flash:'#e7e5e4',
 init(e,m){e.pt=[];for(let i=0;i<11;i++){const a=i/11*PI*2;e.pt.push([Math.cos(a)*R(.8,1.1),Math.sin(a)*R(.8,1.1)])}},
 up(e,dt){const t=e.t,o=e.o;if(t<.8&&Math.random()<.7){const a=R(0,7);zP(o.x+Math.cos(a)*120,o.y-150+Math.sin(a)*60,-Math.cos(a)*150,-Math.sin(a)*80,.6,'#a8a29e',R(3,7),{sh:'r',r:R(0,6),vr:3})}},
 draw(e){const t=e.t,o=e.o;if(t>1.2)return;let x,y,r;
  if(t<.8){r=75*zSuave(t/.7);x=o.x;y=o.y-150+Math.sin(t*8)*3}else{const u=(t-.8)/.4;r=75;x=zMez(o.x,e.X,u);y=zMez(o.y-150,e.Y,u)-Math.sin(u*PI)*90}
  if(r<2)return;cx.globalAlpha=1;const g=cx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#d6d3d1');g.addColorStop(.7,'#78716c');g.addColorStop(1,'#44403c');
  cx.fillStyle=g;cx.beginPath();e.pt.forEach(([a,b],i)=>i?cx.lineTo(x+a*r,y+b*r):cx.moveTo(x+a*r,y+b*r));cx.closePath();cx.fill();
  cx.strokeStyle='#292524';cx.lineWidth=3;cx.stroke();cx.beginPath();cx.moveTo(x-r*.4,y-r*.1);cx.lineTo(x+r*.1,y+r*.2);cx.lineTo(x+r*.35,y-r*.3);cx.stroke();
  if(t>.8){cx.globalAlpha=.3;cx.fillStyle='#000';cx.beginPath();cx.ellipse(e.X,e.Y+40,r*(t-.8)*2.5,r*(t-.8),0,0,7);cx.fill()}},
 impacto(e){imp(e.X,e.Y,'rock',4);ring(e.X,e.Y+30,'#a8a29e',210,.8,12);blast(e.X,e.Y,'#e7e5e4',140);
  for(let i=0;i<34;i++)zP(e.X+R(-30,30),e.Y,R(-320,320),R(-420,-80),R(.7,1.3),['#78716c','#a8a29e','#57534e'][i%3],R(5,13),{gy:800,sh:'r',r:R(0,6),vr:R(-8,8)})}};
zRegistra('rock');
