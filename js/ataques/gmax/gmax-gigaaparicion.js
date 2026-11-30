// Gengar · Una sombra gigante con sonrisa engulle al rival (no puede huir).
// Movimiento G-Max (g-max-terror). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-terror']={t:'ghost',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#a78bfa');const t=e.t,a=gFase(t,.45,1.5,.25);if(!a)return;const u=Math.min(1,(t-.45)/.4);
  const g=cx.createRadialGradient(e.X,e.Y-20,10,e.X,e.Y-20,190*u);g.addColorStop(0,'rgba(30,10,60,.95)');g.addColorStop(1,'rgba(30,10,60,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(e.X,e.Y-20,190*u,0,7);cx.fill();
  cx.fillStyle='#f43f5e';for(const s of[-1,1]){cx.beginPath();cx.ellipse(e.X+s*55*u,e.Y-90*u,18*u,10*u,s*.4,0,7);cx.fill()}
  cx.fillStyle='#fff';cx.beginPath();cx.moveTo(e.X-90*u,e.Y-10);for(let i=0;i<=8;i++)cx.lineTo(e.X-90*u+i*22.5*u,e.Y-10+(i%2?22:0)*u+Math.sin(i/8*PI)*30*u);cx.closePath();cx.fill()},
 impacto(e){blast(e.X,e.Y,'#6d28d9',220,60);ring(e.X,e.Y,'#a78bfa',230,.9,10);imp(e.X,e.Y,'ghost',5)}};
gmaxRegistra('g-max-terror');
