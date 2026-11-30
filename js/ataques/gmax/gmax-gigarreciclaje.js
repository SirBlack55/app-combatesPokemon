// Snorlax · Una lluvia de bayas gigantes sobre el rival (puede recuperar la baya que gastó).
// Movimiento G-Max (g-max-replenish). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-replenish']={t:'normal',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.b=Array.from({length:12},(_,i)=>({x:R(-110,110),t0:.45+i*.05,c:['#dc2626','#2563eb','#f59e0b','#db2777'][i%4]}))},
 draw(e){maxInicio(e,'#a3e635');const t=e.t;for(const b of e.b){const u=(t-b.t0)/.32;if(u<0||u>1)continue;const x=e.X+b.x*(1-u*.5),y=zMez(e.Y-320,e.Y,u*u);
  cx.globalAlpha=1;cx.fillStyle=b.c;cx.beginPath();cx.arc(x,y,16,0,7);cx.fill();cx.fillStyle='#16a34a';cx.beginPath();cx.ellipse(x+4,y-16,8,4,-.5,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.arc(x-5,y-5,4,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#a3e635',220,50);ring(e.X,e.Y+40,'#16a34a',230,.8,10);imp(e.X,e.Y,'normal',4.5)}};
gmaxRegistra('g-max-replenish');
