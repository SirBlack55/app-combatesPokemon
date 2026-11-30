// Blastoise · Una andanada de cañonazos de agua cae sobre el rival (daño continuo a los que no son Agua).
// Movimiento G-Max (g-max-cannonade). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-cannonade']={t:'water',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.b=Array.from({length:8},(_,i)=>({x:R(-90,90),t0:.5+i*.06}))},
 draw(e){maxInicio(e,'#38bdf8');const t=e.t;for(const b of e.b){const u=(t-b.t0)/.3;if(u<0||u>1)continue;const x=e.X+b.x*(1-u*.5),y=zMez(e.Y-330,e.Y,u)-Math.sin(u*PI)*40;
  const g=cx.createRadialGradient(x-6,y-6,2,x,y,22);g.addColorStop(0,'#fff');g.addColorStop(1,'#0284c7');cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,20,0,7);cx.fill();
  cx.globalAlpha=.5;cx.strokeStyle='#7dd3fc';cx.lineWidth=8;cx.beginPath();cx.moveTo(x,y-50);cx.lineTo(x,y-18);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#38bdf8',240,60);ring(e.X,e.Y+40,'#0284c7',260,.9,12);imp(e.X,e.Y,'water',5)}};
gmaxRegistra('g-max-cannonade');
