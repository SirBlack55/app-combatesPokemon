// Toxtricity · Ondas de choque tóxicas como un riff de guitarra (veneno o parálisis).
// Movimiento G-Max (g-max-stun-shock). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-stun-shock']={t:'elec',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#c084fc');const t=e.t,o=e.o,a=gFase(t,.45,1.4,.1);if(!a)return;cx.lineCap='round';
  for(let i=0;i<5;i++){const k=((t*2.5)+i/5)%1,x=zMez(o.x,e.X,k),y=zMez(o.y-50,e.Y,k);cx.globalAlpha=a*(1-k*.5);cx.strokeStyle=i%2?'#facc15':'#c084fc';cx.lineWidth=5;
   cx.beginPath();for(let j=-3;j<=3;j++){const an=Math.atan2(e.Y-o.y,e.X-o.x)+PI/2;cx.lineTo(x+Math.cos(an)*j*14+(j%2?8:-8),y+Math.sin(an)*j*14)}cx.stroke()}
  cx.globalAlpha=a;cx.strokeStyle='#facc15';cx.lineWidth=3;for(let i=0;i<3;i++)zRayo(e.X+R(-60,60),e.Y-90,e.X+R(-30,30),e.Y+20,5,10)},
 impacto(e){blast(e.X,e.Y,'#a855f7',220,50);ring(e.X,e.Y,'#facc15',220,.8,8);imp(e.X,e.Y,'elec',4);imp(e.X,e.Y,'poison',2.5)}};
gmaxRegistra('g-max-stun-shock');
