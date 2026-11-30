// Urshifu Estilo Brusco · Un único puñetazo gigante y oscuro que atraviesa cualquier protección.
// Movimiento G-Max (g-max-one-blow). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-one-blow']={t:'dark',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#57534e');const t=e.t,o=e.o;if(t<.5||t>1.15)return;const u=Math.min(1,((t-.5)/.45)**3),x=zMez(o.x,e.X,u),y=zMez(o.y-50,e.Y,u),an=Math.atan2(e.Y-o.y+50,e.X-o.x);
  cx.globalAlpha=.5;cx.strokeStyle='#1c1917';cx.lineWidth=60;cx.lineCap='round';cx.beginPath();cx.moveTo(o.x,o.y-50);cx.lineTo(x,y);cx.stroke();
  cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=1;cx.fillStyle='#292524';cx.beginPath();cx.roundRect?cx.roundRect(-50,-42,90,84,20):cx.rect(-50,-42,90,84);cx.fill();cx.strokeStyle='#dc2626';cx.lineWidth=4;cx.stroke();cx.restore()},
 impacto(e){blast(e.X,e.Y,'#1c1917',260,70);ring(e.X,e.Y,'#dc2626',280,1,14);imp(e.X,e.Y,'dark',5);shk=Math.max(shk,26)}};
gmaxRegistra('g-max-one-blow');
