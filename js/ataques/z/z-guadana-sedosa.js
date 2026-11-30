// Movimiento Z · BICHO · Guadaña Sedosa: hilos de seda que envuelven al rival y lo despedazan
// Tipo bug. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.bug={dur:1.7,golpe:1.2,flash:'#ecfccb',
 draw(e){const t=e.t,o=e.o;cx.lineWidth=2;cx.strokeStyle='#f8fafc';
  if(t<.8){const u=Math.min(1,t/.6);cx.globalAlpha=.85;for(let i=0;i<7;i++){const a=t*6+i*.9,k=u;cx.beginPath();cx.moveTo(o.x,o.y-34);
   cx.quadraticCurveTo(zMez(o.x,e.X,.5)+Math.cos(a)*60,zMez(o.y-34,e.Y,.5)+Math.sin(a)*60,zMez(o.x,e.X,k)+Math.cos(a+i)*20*k,zMez(o.y-34,e.Y,k)+Math.sin(a+i)*20*k);cx.stroke()}}
  if(t>.6&&t<1.22){const u=Math.min(1,(t-.6)/.4);cx.globalAlpha=.9;cx.fillStyle='rgba(248,250,252,.85)';cx.beginPath();cx.ellipse(e.X,e.Y,40*u,52*u,0,0,7);cx.fill();
   cx.strokeStyle='#cbd5e1';for(let i=0;i<6;i++){cx.beginPath();cx.ellipse(e.X,e.Y,40*u,52*u,i*.5+t*2,0,PI);cx.stroke()}}
  if(t>1.15&&t<1.5){const u=(t-1.15)/.35;cx.globalAlpha=1-u;cx.strokeStyle='#84cc16';cx.lineWidth=8;cx.lineCap='round';
   for(const[a,b]of[[-1,-1],[1,-1]]){cx.beginPath();cx.moveTo(e.X+a*60,e.Y+b*60);cx.lineTo(e.X-a*60,e.Y-b*60);cx.stroke()}}},
 impacto(e){imp(e.X,e.Y,'bug',3.5);vfx(e.X,e.Y,'slash','bug');for(let i=0;i<30;i++)zP(e.X,e.Y,R(-300,300),R(-300,300),R(.5,1),i%2?'#f8fafc':'#a3e635',R(3,7),{sh:i%2?'k':'l',r:R(0,6),vr:R(-6,6)})}};
zRegistra('bug');
