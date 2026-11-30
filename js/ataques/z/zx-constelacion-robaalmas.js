// Movimiento Z exclusivo · Marshadow · Constelación Robaalmas (soul-stealing-7-star-strike): arrastra al rival a las sombras y le golpea siete veces, una por estrella
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['soul-stealing-7-star-strike']={t:'ghost',dur:2.1,golpe:1.5,flash:'#bbf7d0',
 init(e){e.st=Array.from({length:7},(_,i)=>({a:-PI/2+i*PI*2/7,t0:.5+i*.12}))},
 run(m,dt,s){const tg=s.tg;if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}
  const k=Math.floor((s.t-.5)/.12);if(s.t>.5&&k<7){const a=-PI/2+k*PI*2/7;m.x=tg.x+Math.cos(a)*70;m.y=tg.y+Math.sin(a)*45;m.a=Math.atan2(tg.y-m.y,tg.x-m.x)}   // aparece en cada estrella
  else if(s.t>1.34&&s.t<1.5){const u=(s.t-1.34)/.16;m.x=zMez(tg.x,tg.x,u);m.y=zMez(tg.y-80,tg.y-10,u);m.z=60*(1-u)}
  else if(s.t>=1.5&&!s.vu){s.vu=1;m.z=0;m.x=tg.x-Math.cos(m.a)*50;m.y=tg.y-Math.sin(m.a)*50}},
 draw(e){const t=e.t,fin=t>1.8?Math.max(0,(2.1-t)/.3):1,a=Math.min(1,t/.4)*fin,X=e.X,Y=e.Y;
  const g=cx.createRadialGradient(X,Y,10,X,Y,260);g.addColorStop(0,'rgba(5,46,22,.85)');g.addColorStop(1,'rgba(2,6,23,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,260,0,7);cx.fill();
  for(const s of e.st){const on=t>s.t0,x=X+Math.cos(s.a)*110,y=Y+Math.sin(s.a)*80;cx.globalAlpha=a*(on?1:.35);cx.fillStyle=on?'#86efac':'#334155';zEstrella(x,y,on?14:9,t);cx.fill();
   if(on&&t-s.t0<.12){cx.strokeStyle='#bbf7d0';cx.lineWidth=5;cx.globalAlpha=1;cx.beginPath();cx.moveTo(x,y);cx.lineTo(X,Y);cx.stroke()}}
  if(t>.5&&t<1.34){const k=Math.floor((t-.5)/.12);cx.globalAlpha=.8;cx.fillStyle='#fff';cx.beginPath();cx.arc(X+R(-10,10),Y+R(-10,10),20+k*2,0,7);cx.fill()}},
 up(e,dt){const t=e.t;if(t>.5&&t<1.34){e.tg.kx+=R(-60,60);if(Math.random()<.5)zP(e.X,e.Y,R(-200,200),R(-200,200),.4,'#22c55e',R(3,6))}},
 impacto(e){blast(e.X,e.Y,'#22c55e',230,60);ring(e.X,e.Y,'#bbf7d0',240,.8,10);imp(e.X,e.Y,'ghost',5);
  for(let i=0;i<7;i++){const a=-PI/2+i*PI*2/7;zP(e.X,e.Y,Math.cos(a)*380,Math.sin(a)*380,.8,'#86efac',10,{sh:'s',g:1,r:0,vr:6})}}};
zRegistraX('soul-stealing-7-star-strike');
