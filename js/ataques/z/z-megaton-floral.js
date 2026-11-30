// Movimiento Z · PLANTA · Megatón Floral: una flor gigante y una bomba de energía que cae en ella
// Tipo leaf. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.leaf={dur:1.75,golpe:1.08,flash:'#dcfce7',
 up(e,dt){if(e.t<1.1&&Math.random()<.7){const a=R(0,7),r=R(90,150);zP(e.X+Math.cos(a)*r,e.Y+Math.sin(a)*r*.5,-Math.cos(a)*120,-Math.sin(a)*60,.8,['#f9a8d4','#86efac'][Math.floor(R(0,2))],R(4,7),{sh:'l',r:R(0,6),vr:R(-4,4)})}},
 draw(e){const t=e.t,fin=t>1.4?Math.max(0,(1.75-t)/.35):1,u=zSuave(t/.7),X=e.X,Y=e.Y+28;
  for(let i=0;i<10;i++){const a=i/10*PI*2+t*.4,r=78*u;cx.save();cx.translate(X+Math.cos(a)*r*.45,Y+Math.sin(a)*r*.45*.4);cx.rotate(a);cx.globalAlpha=.9*fin;cx.fillStyle=i%2?'#f472b6':'#f9a8d4';
   cx.beginPath();cx.ellipse(r*.35,0,r*.45,r*.16,0,0,7);cx.fill();cx.restore()}
  cx.globalAlpha=fin;cx.fillStyle='#fde047';cx.beginPath();cx.ellipse(X,Y,16*u,7*u,0,0,7);cx.fill();
  if(t>.75&&t<1.08){const k=(t-.75)/.33,y=zMez(e.Y-260,e.Y,k*k);const g=cx.createRadialGradient(X,y,4,X,y,42);g.addColorStop(0,'#f0fdf4');g.addColorStop(.5,'#4ade80');g.addColorStop(1,'rgba(22,163,74,0)');
   cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,y,42,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#4ade80',200,50);ring(e.X,e.Y,'#f9a8d4',230,.9,10);imp(e.X,e.Y,'leaf',4);
  for(let i=0;i<46;i++){const a=R(0,7),v=R(120,380);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v,R(.7,1.3),['#f9a8d4','#86efac','#f472b6','#fff'][i%4],R(4,8),{sh:'l',r:R(0,6),vr:R(-6,6),gy:120})}}};
zRegistra('leaf');
