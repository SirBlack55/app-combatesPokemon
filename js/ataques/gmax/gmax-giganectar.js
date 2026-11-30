// Appletun · Una ola de néctar dorado cae sobre el rival (cura los problemas de estado de su equipo).
// Movimiento G-Max (g-max-sweetness). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-sweetness']={t:'leaf',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#fde68a');const t=e.t,a=gFase(t,.5,1.5,.15);if(!a)return;const u=Math.min(1,(t-.5)/.4);
  const g=cx.createLinearGradient(0,e.Y-200,0,e.Y+40);g.addColorStop(0,'rgba(253,230,138,.2)');g.addColorStop(1,'rgba(217,119,6,.85)');cx.globalAlpha=a;cx.fillStyle=g;
  cx.beginPath();cx.moveTo(e.X-170,e.Y+50);for(let k=0;k<=10;k++)cx.lineTo(e.X-170+k*34,e.Y+50-200*u+Math.sin(t*5+k)*14);cx.lineTo(e.X+170,e.Y+50);cx.fill();
  cx.fillStyle='#fffbeb';for(let i=0;i<8;i++){cx.globalAlpha=a*(.5+.5*Math.sin(t*8+i));zEstrella(e.X-140+i*40,e.Y-120+Math.sin(i*2)*30,6,t*3);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#fbbf24',220,50);ring(e.X,e.Y+40,'#fde68a',230,.8,10);imp(e.X,e.Y,'leaf',4.5)}};
gmaxRegistra('g-max-sweetness');
