// Duraludon · Pilares de energía dracónica le drenan las fuerzas al rival (su último ataque tarda más en volver).
// Movimiento G-Max (g-max-depletion). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-depletion']={t:'dragon',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#818cf8');const t=e.t,a=gFase(t,.45,1.5,.15);if(!a)return;
  for(let i=0;i<5;i++){const x=e.X-120+i*60,h=200;cx.globalAlpha=.6*a;const g=cx.createLinearGradient(0,e.Y-h,0,e.Y+40);g.addColorStop(0,'rgba(165,180,252,0)');g.addColorStop(1,'#4f46e5');cx.fillStyle=g;cx.fillRect(x-12,e.Y-h,24,h+40);
   cx.globalAlpha=a;cx.strokeStyle='#e0e7ff';cx.lineWidth=3;const yy=e.Y-150+((t*160+i*40)%180);cx.beginPath();cx.moveTo(x-9,yy-9);cx.lineTo(x,yy);cx.lineTo(x+9,yy-9);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#6366f1',220,50);ring(e.X,e.Y,'#a5b4fc',230,.8,10);imp(e.X,e.Y,'dragon',5)}};
gmaxRegistra('g-max-depletion');
