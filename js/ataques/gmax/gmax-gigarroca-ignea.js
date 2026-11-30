// Coalossal · Un volcán de rocas al rojo vivo estalla bajo el rival (daño continuo a los que no son Roca).
// Movimiento G-Max (g-max-volcalith). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-volcalith']={t:'rock',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#f97316');const t=e.t,a=gFase(t,.5,1.45,.1);if(!a)return;const u=Math.min(1,(t-.5)/.3);
  cx.globalAlpha=a;cx.fillStyle='#44403c';cx.beginPath();cx.moveTo(e.X-130,e.Y+50);cx.lineTo(e.X-40,e.Y+50-90*u);cx.lineTo(e.X+40,e.Y+50-90*u);cx.lineTo(e.X+130,e.Y+50);cx.fill();
  const g=cx.createLinearGradient(0,e.Y-260,0,e.Y+50-90*u);g.addColorStop(0,'rgba(220,38,38,0)');g.addColorStop(1,'#f97316');cx.fillStyle=g;cx.fillRect(e.X-35,e.Y-260*u,70,260*u-40*u)},
 up(e){if(e.t>.6&&e.t<1.3)zP(e.X+R(-20,20),e.Y-60,R(-260,260),R(-420,-160),R(.7,1.1),['#57534e','#f97316','#dc2626'][Math.floor(R(0,3))],R(5,11),{gy:700,sh:'k',r:R(0,6),vr:6})},
 impacto(e){blast(e.X,e.Y,'#f97316',250,70);ring(e.X,e.Y+40,'#44403c',270,1,14);imp(e.X,e.Y,'rock',5);imp(e.X,e.Y,'fire',2)}};
gmaxRegistra('g-max-volcalith');
