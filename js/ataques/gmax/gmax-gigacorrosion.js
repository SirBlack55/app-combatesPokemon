// Flapple · Un chorro de zumo de manzana ácido corroe al rival (−1 Evasión).
// Movimiento G-Max (g-max-tartness). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-tartness']={t:'leaf',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#bef264');const t=e.t,o=e.o,a=gFase(t,.45,1.45,.1);if(!a)return;const u=Math.min(1,(t-.45)/.35);
  cx.globalAlpha=a;cx.strokeStyle='#bef264';cx.lineWidth=26;cx.lineCap='round';cx.beginPath();cx.moveTo(o.x,o.y-60);cx.quadraticCurveTo((o.x+e.X)/2,Math.min(o.y,e.Y)-160,zMez(o.x,e.X,u),zMez(o.y-60,e.Y,u));cx.stroke();
  cx.strokeStyle='#ecfccb';cx.lineWidth=8;cx.stroke();
  if(u>=1){for(let i=0;i<8;i++){cx.fillStyle=i%2?'#a3e635':'#facc15';cx.beginPath();cx.arc(e.X+Math.sin(i*2+t*4)*60,e.Y+20+Math.cos(i*3)*20,8+i%3*4,0,7);cx.fill()}}},
 impacto(e){blast(e.X,e.Y,'#a3e635',210,50);ring(e.X,e.Y,'#facc15',220,.8,8);imp(e.X,e.Y,'leaf',4.5)}};
gmaxRegistra('g-max-tartness');
