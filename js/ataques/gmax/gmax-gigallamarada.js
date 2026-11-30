// Charizard · Un anillo de fuego enorme rodea al rival y estalla (daño continuo a los que no son Fuego).
// Movimiento G-Max (g-max-wildfire). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-wildfire']={t:'fire',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fb923c');const t=e.t,a=gFase(t,.5,1.45);if(!a)return;const u=Math.min(1,(t-.5)/.4);
  for(let i=0;i<24;i++){const an=i/24*PI*2,x=e.X+Math.cos(an)*150*u,y=e.Y+40+Math.sin(an)*55*u,h=40+Math.sin(t*20+i)*14;
   cx.globalAlpha=a;cx.fillStyle=i%2?'#f97316':'#fde047';cx.beginPath();cx.moveTo(x-12,y);cx.quadraticCurveTo(x,y-h*1.6,x+12,y);cx.fill()}
  if(t>.85){const g=cx.createRadialGradient(e.X,e.Y,5,e.X,e.Y,120);g.addColorStop(0,'rgba(254,240,138,.9)');g.addColorStop(1,'rgba(234,88,12,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(e.X,e.Y,120,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#f97316',250,70);ring(e.X,e.Y+40,'#dc2626',280,1,14);imp(e.X,e.Y,'fire',5)}};
gmaxRegistra('g-max-wildfire');
