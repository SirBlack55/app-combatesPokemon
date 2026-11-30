// Orbeetle · Una bóveda de galaxia aplasta el campo (activa la Gravedad).
// Movimiento G-Max (g-max-gravitas). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-gravitas']={t:'psychic',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#c4b5fd');const t=e.t,a=gFase(t,.45,1.55,.25);if(!a)return;const u=Math.min(1,(t-.45)/.5),Y=e.Y-260+u*120;
  const g=cx.createRadialGradient(e.X,Y,10,e.X,Y,260);g.addColorStop(0,'rgba(76,29,149,.9)');g.addColorStop(.6,'rgba(30,27,75,.7)');g.addColorStop(1,'rgba(30,27,75,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.ellipse(e.X,Y,260,110,0,PI,0);cx.fill();
  cx.fillStyle='#fff';for(let i=0;i<20;i++){const x=e.X+Math.sin(i*7.3)*230,y=Y-Math.abs(Math.cos(i*3.1))*90;cx.globalAlpha=a*(.5+.5*Math.sin(t*6+i));cx.beginPath();cx.arc(x,y,1.5+i%3,0,7);cx.fill()}
  cx.globalAlpha=a*.6;cx.strokeStyle='#c4b5fd';cx.lineWidth=3;for(let i=0;i<5;i++){const x=e.X-120+i*60;cx.beginPath();cx.moveTo(x,Y+10);cx.lineTo(x,e.Y-20);cx.stroke();cx.beginPath();cx.moveTo(x-8,e.Y-32);cx.lineTo(x,e.Y-20);cx.lineTo(x+8,e.Y-32);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#7c3aed',230,60);ring(e.X,e.Y+40,'#c4b5fd',250,.9,12);imp(e.X,e.Y,'psychic',5)}};
gmaxRegistra('g-max-gravitas');
