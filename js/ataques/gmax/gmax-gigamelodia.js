// Lapras · Una aurora con notas musicales cubre el campo (pone Velo Aurora en su lado).
// Movimiento G-Max (g-max-resonance). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-resonance']={t:'ice',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#a5f3fc');const t=e.t,a=gFase(t,.45,1.55,.3);if(!a)return;
  for(let i=0;i<3;i++){const g=cx.createLinearGradient(0,e.Y-260,0,e.Y-60);g.addColorStop(0,'rgba(167,243,208,0)');g.addColorStop(.5,['rgba(110,231,183,.5)','rgba(165,243,252,.5)','rgba(196,181,253,.5)'][i]);g.addColorStop(1,'rgba(165,243,252,0)');
   cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.moveTo(e.X-260,e.Y-200+i*25);for(let k=0;k<=12;k++)cx.lineTo(e.X-260+k*43,e.Y-200+i*25+Math.sin(t*3+k*.8+i)*25);cx.lineTo(e.X+260,e.Y-60);cx.lineTo(e.X-260,e.Y-60);cx.fill()}
  cx.fillStyle='#ecfeff';cx.strokeStyle='#ecfeff';cx.lineWidth=2;for(let i=0;i<6;i++){const x=e.X-150+i*60,y=e.Y-120+Math.sin(t*4+i)*20;cx.globalAlpha=a;cx.beginPath();cx.ellipse(x,y,7,5,-.4,0,7);cx.fill();cx.beginPath();cx.moveTo(x+6,y);cx.lineTo(x+6,y-20);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#a5f3fc',220,50);ring(e.X,e.Y,'#6ee7b7',240,.8,8);imp(e.X,e.Y,'ice',5)}};
gmaxRegistra('g-max-resonance');
