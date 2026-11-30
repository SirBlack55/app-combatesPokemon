// Cinderace · Chuta una bola de fuego gigante que cruza el campo (160, ignora habilidades).
// Movimiento G-Max (g-max-fireball). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-fireball']={t:'fire',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fb923c');const t=e.t,o=e.o;if(t<.45||t>1.1)return;const u=t<.65?0:Math.min(1,(t-.65)/.35),X=zMez(o.x,e.X,u),Y=zMez(o.y-40,e.Y,u)-Math.sin(u*PI)*120,r=t<.65?20+(t-.45)*200:60;
  cx.globalAlpha=.6;cx.strokeStyle='#f97316';cx.lineWidth=r;cx.lineCap='round';if(u>0){cx.beginPath();cx.moveTo(zMez(o.x,e.X,u-.15),zMez(o.y-40,e.Y,u-.15)-Math.sin(Math.max(0,u-.15)*PI)*120);cx.lineTo(X,Y);cx.stroke()}
  const g=cx.createRadialGradient(X,Y,4,X,Y,r);g.addColorStop(0,'#fffbeb');g.addColorStop(.5,'#fb923c');g.addColorStop(1,'rgba(220,38,38,.3)');cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill();
  cx.strokeStyle='rgba(120,53,15,.6)';cx.lineWidth=3;cx.save();cx.translate(X,Y);cx.rotate(t*12);poligono(5,r*.45,0,0);cx.stroke();cx.restore()},
 impacto(e){blast(e.X,e.Y,'#f97316',260,70);ring(e.X,e.Y,'#fde047',260,.9,12);imp(e.X,e.Y,'fire',5)}};
gmaxRegistra('g-max-fireball');
