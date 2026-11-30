// Hatterene · Mechones de pelo de energía rosa golpean al rival desde arriba (lo confunde).
// Movimiento G-Max (g-max-smite). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-smite']={t:'fairy',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#f9a8d4');const t=e.t,a=gFase(t,.5,1.45,.1);if(!a)return;cx.lineCap='round';
  for(let i=0;i<7;i++){const u=Math.min(1,Math.max(0,(t-.5-i*.04)/.3)),x0=e.X-180+i*60,x1=e.X+(i-3)*12;cx.globalAlpha=a;cx.strokeStyle=i%2?'#f472b6':'#fbcfe8';cx.lineWidth=16-Math.abs(i-3)*2;
   cx.beginPath();cx.moveTo(x0,e.Y-320);cx.bezierCurveTo(x0+40,e.Y-200,x1-40,e.Y-120,zMez(x0,x1,u),zMez(e.Y-320,e.Y-10,u));cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#f472b6',230,60);ring(e.X,e.Y,'#fbcfe8',240,.9,10);imp(e.X,e.Y,'fairy',5)}};
gmaxRegistra('g-max-smite');
