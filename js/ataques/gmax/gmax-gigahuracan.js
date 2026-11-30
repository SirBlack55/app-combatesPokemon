// Corviknight · Un vendaval gigante barre el campo (quita pantallas, trampas y terreno del rival).
// Movimiento G-Max (g-max-wind-rage). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-wind-rage']={t:'flying',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#93c5fd');const t=e.t,a=gFase(t,.45,1.5,.15);if(!a)return;
  for(let i=0;i<12;i++){const y=e.Y-150+i*22,k=((t*1.8)+i*.13)%1,x=e.X-300+k*600;cx.globalAlpha=a*.7;cx.strokeStyle=i%3?'#e0f2fe':'#1e3a8a';cx.lineWidth=4;cx.lineCap='round';
   cx.beginPath();cx.moveTo(x-120,y);cx.quadraticCurveTo(x-40,y-18,x,y);cx.stroke()}
  for(let i=0;i<6;i++){const k=((t*1.5)+i/6)%1,x=e.X-260+k*520,y=e.Y-80+Math.sin(t*6+i)*60;cx.save();cx.translate(x,y);cx.rotate(t*8+i);cx.globalAlpha=a;cx.fillStyle='#1e293b';cx.beginPath();cx.ellipse(0,0,14,4,0,0,7);cx.fill();cx.restore()}},
 impacto(e){blast(e.X,e.Y,'#93c5fd',220,50);ring(e.X,e.Y,'#1e3a8a',230,.8,8);imp(e.X,e.Y,'flying',5)}};
gmaxRegistra('g-max-wind-rage');
