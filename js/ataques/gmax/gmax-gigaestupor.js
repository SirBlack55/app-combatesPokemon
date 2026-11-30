// Butterfree · Nubes de polvos de colores envuelven al rival (veneno, parálisis o sueño).
// Movimiento G-Max (g-max-befuddle). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-befuddle']={t:'bug',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#c084fc');const t=e.t,a=gFase(t,.45,1.5,.25);if(!a)return;
  for(let i=0;i<14;i++){const an=t*2.2+i*.45,r=40+(i%4)*26,c=['rgba(192,132,252,.5)','rgba(250,204,21,.5)','rgba(74,222,128,.5)'][i%3];
   cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(e.X+Math.cos(an)*r,e.Y+Math.sin(an)*r*.6,26+i%3*8,0,7);cx.fill()}},
 up(e){if(e.t>.5&&e.t<1.4)zP(e.X+R(-90,90),e.Y+R(-70,40),R(-40,40),R(-60,10),.8,['#c084fc','#facc15','#4ade80'][Math.floor(R(0,3))],R(2,4))},
 impacto(e){blast(e.X,e.Y,'#c084fc',200,50);ring(e.X,e.Y,'#facc15',220,.8,8);imp(e.X,e.Y,'bug',4.5)}};
gmaxRegistra('g-max-befuddle');
