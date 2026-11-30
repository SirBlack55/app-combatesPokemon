// Inteleon · Apunta con una mira y dispara un chorro de agua finísimo y letal (160, ignora habilidades).
// Movimiento G-Max (g-max-hydrosnipe). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-hydrosnipe']={t:'water',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#38bdf8');const t=e.t,o=e.o;
  if(t>.4&&t<.95){const a=gFase(t,.4,.95,.1),r=70-(t-.4)*90;cx.globalAlpha=a;cx.strokeStyle='#ef4444';cx.lineWidth=3;cx.beginPath();cx.arc(e.X,e.Y,r,0,7);cx.moveTo(e.X-r-20,e.Y);cx.lineTo(e.X+r+20,e.Y);cx.moveTo(e.X,e.Y-r-20);cx.lineTo(e.X,e.Y+r+20);cx.stroke()}
  if(t>.9&&t<1.2){const a=gFase(t,.9,1.2,.02);cx.globalAlpha=a;cx.strokeStyle='#38bdf8';cx.lineWidth=12;cx.lineCap='round';cx.beginPath();cx.moveTo(o.x,o.y-50);cx.lineTo(e.X,e.Y);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=4;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#38bdf8',200,40);ring(e.X,e.Y,'#fff',200,.6,6);imp(e.X,e.Y,'water',5)}};
gmaxRegistra('g-max-hydrosnipe');
