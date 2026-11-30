// Kingler · Una avalancha de burbujas de espuma cubre al rival (−2 Velocidad).
// Movimiento G-Max (g-max-foam-burst). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-foam-burst']={t:'water',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.bb=Array.from({length:26},()=>({x:R(-120,120),y:R(-110,50),r:R(10,30),t0:R(.5,.9)}))},
 draw(e){maxInicio(e,'#7dd3fc');const t=e.t,a=gFase(t,.5,1.5,.1);if(!a)return;for(const b of e.bb){const u=Math.min(1,(t-b.t0)/.2);if(u<=0)continue;const x=e.X+b.x,y=e.Y+b.y-Math.sin(t*3+b.x)*6,r=b.r*u;
  cx.globalAlpha=.75*a;cx.fillStyle='rgba(224,242,254,.5)';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x-r*.35,y-r*.35,r*.2,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#7dd3fc',210,50);ring(e.X,e.Y,'#e0f2fe',230,.8,8);imp(e.X,e.Y,'water',4.5)}};
gmaxRegistra('g-max-foam-burst');
