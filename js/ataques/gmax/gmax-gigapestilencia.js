// Garbodor · Nubes de basura apestosa envuelven al rival (lo envenena).
// Movimiento G-Max (g-max-malodor). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-malodor']={t:'poison',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#a3e635');const t=e.t,a=gFase(t,.45,1.5,.25);if(!a)return;
  for(let i=0;i<16;i++){const an=t*1.4+i*.4,r=30+(i%5)*24;cx.globalAlpha=.55*a;cx.fillStyle=i%2?'#65a30d':'#7e22ce';cx.beginPath();cx.arc(e.X+Math.cos(an)*r,e.Y+10+Math.sin(an)*r*.5,24+i%3*10,0,7);cx.fill()}
  cx.strokeStyle='#bef264';cx.lineWidth=3;for(let i=0;i<4;i++){cx.globalAlpha=a*.8;cx.beginPath();for(let k=0;k<=10;k++){const y=e.Y-30-k*10;cx[k?'lineTo':'moveTo'](e.X-60+i*40+Math.sin(t*8+k+i)*8,y)}cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#7e22ce',210,50);ring(e.X,e.Y,'#a3e635',220,.8,8);imp(e.X,e.Y,'poison',4.5)}};
gmaxRegistra('g-max-malodor');
