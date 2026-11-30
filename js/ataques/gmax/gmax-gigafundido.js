// Melmetal · Metal fundido cae a chorros sobre el rival (lo atormenta).
// Movimiento G-Max (g-max-meltdown). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-meltdown']={t:'steel',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#cbd5e1');const t=e.t,a=gFase(t,.5,1.45,.1);if(!a)return;const u=Math.min(1,(t-.5)/.35);
  for(let i=0;i<7;i++){const x=e.X-90+i*30,L=(140+i%3*40)*u;const g=cx.createLinearGradient(0,e.Y-300,0,e.Y-300+L);g.addColorStop(0,'#94a3b8');g.addColorStop(.7,'#f1f5f9');g.addColorStop(1,'#fb923c');
   cx.globalAlpha=a;cx.fillStyle=g;cx.fillRect(x-8,e.Y-300,16,L);cx.beginPath();cx.arc(x,e.Y-300+L,10,0,7);cx.fill()}
  if(u>=1){cx.globalAlpha=.8*a;cx.fillStyle='#e2e8f0';cx.beginPath();cx.ellipse(e.X,e.Y+40,130,30,0,0,7);cx.fill();cx.strokeStyle='#fb923c';cx.lineWidth=3;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#e2e8f0',220,50);ring(e.X,e.Y+40,'#fb923c',230,.8,10);imp(e.X,e.Y,'steel',5)}};
gmaxRegistra('g-max-meltdown');
