// Eevee · Un abrazo esponjoso gigante entre corazones (enamora al rival).
// Movimiento G-Max (g-max-cuddle). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-cuddle']={t:'normal',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fcd34d');const t=e.t,a=gFase(t,.5,1.45,.2);if(!a)return;const u=Math.min(1,(t-.5)/.35);
  cx.globalAlpha=.8*a;cx.fillStyle='#fef3c7';for(let i=0;i<10;i++){const an=i/10*PI*2;cx.beginPath();cx.arc(e.X+Math.cos(an)*110*(1.4-u*.6),e.Y+Math.sin(an)*60*(1.4-u*.6),30,0,7);cx.fill()}
  for(let i=0;i<6;i++){const an=t*2+i;cx.globalAlpha=a;cx.fillStyle='#f472b6';zCorazon(e.X+Math.cos(an)*90,e.Y-60+Math.sin(an)*40,14);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#fcd34d',210,50);ring(e.X,e.Y,'#f9a8d4',220,.8,8);imp(e.X,e.Y,'normal',4.5)}};
gmaxRegistra('g-max-cuddle');
