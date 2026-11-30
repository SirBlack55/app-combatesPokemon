// Alcremie · Una espiral gigante de nata con virutas de colores cubre al rival (cura 1/6 de sus PS).
// Movimiento G-Max (g-max-finale). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-finale']={t:'fairy',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fbcfe8');const t=e.t,a=gFase(t,.45,1.5,.2);if(!a)return;const u=Math.min(1,(t-.45)/.45);
  for(let i=0;i<5;i++){const r=(110-i*20)*u,y=e.Y+40-i*30*u;cx.globalAlpha=a;cx.fillStyle=i%2?'#fdf2f8':'#fbcfe8';cx.beginPath();cx.ellipse(e.X,y,r,r*.35+6,0,0,7);cx.fill();cx.strokeStyle='#f9a8d4';cx.lineWidth=2;cx.stroke()}
  for(let i=0;i<18;i++){cx.globalAlpha=a;cx.fillStyle=['#ef4444','#facc15','#22c55e','#3b82f6','#a855f7'][i%5];cx.save();cx.translate(e.X+Math.sin(i*3.7)*90*u,e.Y-20+Math.cos(i*2.3)*50*u);cx.rotate(i);cx.fillRect(-5,-1.5,10,3);cx.restore()}
  cx.globalAlpha=a;cx.fillStyle='#ef4444';cx.beginPath();cx.arc(e.X,e.Y+40-150*u,10*u,0,7);cx.fill()},
 impacto(e){blast(e.X,e.Y,'#f9a8d4',220,50);ring(e.X,e.Y,'#fdf2f8',230,.8,10);imp(e.X,e.Y,'fairy',4.5)}};
gmaxRegistra('g-max-finale');
