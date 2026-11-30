// Movimiento Z exclusivo · Kommo-o · Estruendo Implacable (clangorous-soulblaze): hace chocar sus escamas y lanza ondas de sonido doradas (+1 a todas sus estadísticas)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['clangorous-soulblaze']={t:'dragon',dur:2,golpe:1.25,flash:'#fef3c7',
 run(m,dt,s){if(s.t<1)m.sqz=Math.sin(s.t*30)*.15;else m.sqz=0},
 up(e,dt){const o=e.o;if(e.t<1.1&&Math.random()<.6)zP(o.x+R(-30,30),o.y-30+R(-30,30),R(-160,160),R(-260,-80),R(.6,1),['#fde047','#f59e0b','#fff','#fb7185'][Math.floor(R(0,4))],R(2,4),{g:1,gy:200})},
 draw(e){const t=e.t,o=e.o,X=o.x,Y=o.y-34;
  if(t<1.05){for(let i=0;i<4;i++){const k=((t*2.4+i/4)%1);cx.globalAlpha=(1-k)*.8;cx.strokeStyle=i%2?'#fde047':'#f59e0b';cx.lineWidth=6*(1-k)+1;cx.beginPath();cx.arc(X,Y,20+k*120,0,7);cx.stroke()}
   cx.globalAlpha=.9;cx.fillStyle='#fde68a';for(let i=0;i<6;i++){const a=t*4+i*PI/3;cx.save();cx.translate(X+Math.cos(a)*44,Y+Math.sin(a)*30);cx.rotate(a);cx.beginPath();cx.moveTo(0,-10);cx.lineTo(8,6);cx.lineTo(-8,6);cx.fill();cx.restore()}}   // escamas
  if(t>.95&&t<1.4){const u=(t-.95)/.45,an=Math.atan2(e.Y-Y,e.X-X),d=Math.hypot(e.X-X,e.Y-Y);
   for(let i=0;i<5;i++){const q=Math.min(1,u*1.4-i*.08);if(q<=0)continue;const x=X+Math.cos(an)*d*q,y=Y+Math.sin(an)*d*q;cx.globalAlpha=.85*(1-u*.6);cx.strokeStyle=i%2?'#fff':'#fbbf24';cx.lineWidth=7;
    cx.beginPath();cx.arc(x,y,30+i*8,an-.9,an+.9);cx.stroke()}}},
 impacto(e){blast(e.X,e.Y,'#fbbf24',230,60);ring(e.X,e.Y,'#fff',220,.7,10);ring(e.X,e.Y,'#f59e0b',280,.9,6);imp(e.X,e.Y,'dragon',4.5)}};
zRegistraX('clangorous-soulblaze');
