// Meowth · Una lluvia de monedas de oro aplasta al rival (lo confunde).
// Movimiento G-Max (g-max-gold-rush). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-gold-rush']={t:'normal',dur:1.6,golpe:.95,flash:'#fff',
 init(e){e.c=Array.from({length:30},(_,i)=>({x:R(-130,130),t0:.45+i*.025,vr:R(4,10)}))},
 draw(e){maxInicio(e,'#fde047');const t=e.t;for(const c of e.c){const u=(t-c.t0)/.35;if(u<0||u>1.15)continue;const x=e.X+c.x*(1-u*.6),y=zMez(e.Y-320,e.Y+20,u),w=Math.abs(Math.cos(t*c.vr))*12+2;
  cx.globalAlpha=1;cx.fillStyle='#facc15';cx.beginPath();cx.ellipse(x,y,w,12,0,0,7);cx.fill();cx.strokeStyle='#a16207';cx.lineWidth=2;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#facc15',220,50);ring(e.X,e.Y,'#fef08a',230,.8,10);imp(e.X,e.Y,'normal',4.5);
  for(let i=0;i<20;i++)zP(e.X,e.Y,R(-300,300),R(-380,-80),R(.6,1.1),'#facc15',R(5,8),{gy:700})}};
gmaxRegistra('g-max-gold-rush');
