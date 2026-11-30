// Machamp · Una tormenta de puñetazos gigantes desde todos lados (más críticos para él).
// Movimiento G-Max (g-max-chi-strike). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-chi-strike']={t:'fighting',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fb923c');const t=e.t,a=gFase(t,.5,1.4,.05);if(!a)return;
  for(let i=0;i<6;i++){const k=((t-.5)*4+i/6)%1,an=i/6*PI*2+.3,d=170*(1-k)+30,x=e.X+Math.cos(an)*d,y=e.Y+Math.sin(an)*d*.6;
   cx.save();cx.translate(x,y);cx.rotate(an+PI);cx.globalAlpha=a*(.4+.6*k);cx.fillStyle='#ea580c';cx.beginPath();cx.roundRect?cx.roundRect(-26,-20,44,40,10):cx.rect(-26,-20,44,40);cx.fill();
   cx.strokeStyle='#fed7aa';cx.lineWidth=3;cx.stroke();cx.restore()}},
 impacto(e){blast(e.X,e.Y,'#fb923c',230,60);for(let i=0;i<4;i++)ring(e.X+R(-30,30),e.Y+R(-20,20),'#fed7aa',140,.5,6);imp(e.X,e.Y,'fighting',5)}};
gmaxRegistra('g-max-chi-strike');
