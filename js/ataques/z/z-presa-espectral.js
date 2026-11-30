// Movimiento Z · FANTASMA · Presa Espectral: manos de sombra salen del suelo y lo arrastran
// Tipo ghost. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.ghost={dur:1.8,golpe:1.15,flash:'#ddd6fe',
 init(e){e.ma=Array.from({length:7},(_,i)=>({a:i/7*PI*2+R(-.2,.2),d:R(40,70),t0:.25+i*.07}))},
 up(e,dt){if(e.t>.3&&e.t<1.1){e.tg.kx+=R(-30,30);if(Math.random()<.6)zP(e.X+R(-50,50),e.Y+40,0,R(-70,-30),.8,'#4c1d95',R(6,12))}},
 draw(e){const t=e.t,fin=t>1.5?Math.max(0,(1.8-t)/.3):1;cx.globalAlpha=.75*fin;cx.fillStyle='#1e1b4b';cx.beginPath();cx.ellipse(e.X,e.Y+40,90*Math.min(1,t/.3),30*Math.min(1,t/.3),0,0,7);cx.fill();
  if(t<1.2)for(const h of e.ma){const u=Math.max(0,Math.min(1,(t-h.t0)/.4));if(!u)continue;const bx=e.X+Math.cos(h.a)*h.d,by=e.Y+40+Math.sin(h.a)*h.d*.3,tx=zMez(bx,e.X+Math.cos(h.a)*14,u),ty=by-120*u;
   cx.globalAlpha=.85*fin;cx.strokeStyle='#6d28d9';cx.lineWidth=14;cx.lineCap='round';cx.beginPath();cx.moveTo(bx,by);cx.quadraticCurveTo(bx+Math.cos(h.a)*40,by-70*u,tx,ty);cx.stroke();
   cx.strokeStyle='#a78bfa';cx.lineWidth=4;for(let f=-1;f<=1;f++){cx.beginPath();cx.moveTo(tx,ty);cx.lineTo(tx+f*10+Math.cos(h.a)*-6,ty+12);cx.stroke()}}
  if(t>1.0&&t<1.2){const u=(t-1)/.2;cx.globalAlpha=1;cx.fillStyle='#0f0a1f';cx.beginPath();cx.arc(e.X,e.Y,60*(1-u)+4,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#7c3aed',170);imp(e.X,e.Y,'ghost',3.5);ring(e.X,e.Y,'#c4b5fd',200,.8,8)}};
zRegistra('ghost');
