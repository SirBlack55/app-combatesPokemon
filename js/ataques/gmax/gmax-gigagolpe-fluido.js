// Urshifu Estilo Fluido · Una ráfaga de puñetazos de agua que atraviesa cualquier protección.
// Movimiento G-Max (g-max-rapid-flow). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-rapid-flow']={t:'water',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#38bdf8');const t=e.t,o=e.o,a=gFase(t,.45,1.3,.05);if(!a)return;
  for(let i=0;i<10;i++){const k=((t-.45)*5+i/10)%1,off=(i-4.5)*12,an=Math.atan2(e.Y-o.y,e.X-o.x),px=Math.cos(an+PI/2)*off,py=Math.sin(an+PI/2)*off,x=zMez(o.x+px,e.X+px*.3,k),y=zMez(o.y-50+py,e.Y+py*.3,k);
   cx.globalAlpha=a*(1-k*.4);cx.fillStyle='#0ea5e9';cx.beginPath();cx.arc(x,y,14,0,7);cx.fill();cx.strokeStyle='#e0f2fe';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-Math.cos(an)*30,y-Math.sin(an)*30);cx.lineTo(x,y);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#38bdf8',240,60);for(let i=0;i<5;i++)ring(e.X+R(-30,30),e.Y+R(-20,20),'#e0f2fe',130,.5,6);imp(e.X,e.Y,'water',5)}};
gmaxRegistra('g-max-rapid-flow');
