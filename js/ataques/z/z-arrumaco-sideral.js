// Movimiento Z · HADA · Arrumaco Sideral: una lluvia de estrellas forma una estrella gigante que cae sobre el rival
// Tipo fairy. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.fairy={dur:1.75,golpe:1.05,flash:'#fce7f3',
 up(e,dt){if(e.t<.95)for(let i=0;i<3;i++)zP(e.X+R(-220,220),e.Y-R(160,240),0,R(60,160),R(.5,.9),['#f9a8d4','#fff','#f0abfc'][i],R(3,6),{sh:'s',g:1,r:R(0,6),vr:4})},
 draw(e){const t=e.t,fin=t>1.4?Math.max(0,(1.75-t)/.35):1;
  {const g=cx.createRadialGradient(e.X,e.Y-60,10,e.X,e.Y-60,280);g.addColorStop(0,'rgba(131,24,67,.45)');g.addColorStop(1,'rgba(131,24,67,0)');cx.globalAlpha=Math.min(1,t/.3)*fin;cx.fillStyle=g;cx.beginPath();cx.arc(e.X,e.Y-60,280,0,7);cx.fill()}
  if(t<1.05){const k=t<.8?0:((t-.8)/.25)**2,r=48*zSuave(t/.7),x=e.X,y=zMez(e.Y-170,e.Y,k);if(r>2){cx.globalAlpha=1;const g=cx.createRadialGradient(x,y,2,x,y,r*1.5);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(244,114,182,0)');
   cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*1.5,0,7);cx.fill();cx.fillStyle='#fbcfe8';zEstrella(x,y,r,t*3);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.stroke()}}
  if(t>1.05&&t<1.6){const u=(t-1.05)/.55;cx.globalAlpha=1-u;cx.fillStyle='#f472b6';for(let i=0;i<8;i++){const a=i/8*PI*2,d=u*120;zCorazon(e.X+Math.cos(a)*d,e.Y+Math.sin(a)*d,10+u*6)}}},
 impacto(e){blast(e.X,e.Y,'#f9a8d4',200,50);ring(e.X,e.Y,'#fff',150,.5,8);imp(e.X,e.Y,'fairy',4);
  for(let i=0;i<40;i++){const a=R(0,7),v=R(150,420);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v,R(.6,1.1),['#f9a8d4','#fff','#f0abfc'][i%3],R(4,8),{sh:'s',g:1,r:R(0,6),vr:5})}}};
zRegistra('fairy');
