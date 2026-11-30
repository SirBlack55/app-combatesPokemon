// Drednaw · Un torrente de agua estalla y deja rocas afiladas flotando en el campo rival (Trampa Rocas).
// Movimiento G-Max (g-max-stonesurge). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-stonesurge']={t:'water',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.r=Array.from({length:9},()=>({x:R(-150,150),y:R(-40,60),s:R(10,20)}))},
 draw(e){maxInicio(e,'#38bdf8');const t=e.t,a=gFase(t,.5,1.55,.1);if(!a)return;const u=Math.min(1,(t-.5)/.3);
  cx.globalAlpha=a*(1-Math.max(0,(t-.9)/.3));cx.fillStyle='rgba(56,189,248,.7)';cx.beginPath();cx.ellipse(e.X,e.Y+30,150*u,50*u,0,0,7);cx.fill();
  for(const r of e.r){cx.globalAlpha=a;cx.save();cx.translate(e.X+r.x*u,e.Y+r.y-Math.sin(t*4+r.x)*8);cx.rotate(r.x);cx.fillStyle='#a8a29e';cx.beginPath();cx.moveTo(0,-r.s);cx.lineTo(r.s*.8,r.s*.4);cx.lineTo(-r.s*.8,r.s*.6);cx.fill();cx.strokeStyle='#78716c';cx.lineWidth=2;cx.stroke();cx.restore()}},
 impacto(e){blast(e.X,e.Y,'#38bdf8',220,60);ring(e.X,e.Y+40,'#a8a29e',240,.8,10);imp(e.X,e.Y,'water',4);imp(e.X,e.Y,'rock',3)}};
gmaxRegistra('g-max-stonesurge');
