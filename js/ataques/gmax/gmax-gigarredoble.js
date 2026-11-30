// Rillaboom · Un tronco-tambor gigante retumba y lanza raíces contra el rival (160, ignora habilidades).
// Movimiento G-Max (g-max-drum-solo). Usa las ayudas de js/ataques/max/_base.js (maxInicio, gFase, gmaxRegistra) y de js/ataques/z/_base.js.
MAX_A['g-max-drum-solo']={t:'leaf',dur:1.6,golpe:.95,flash:'#fff',
 draw(e){maxInicio(e,'#4ade80');const t=e.t,o=e.o,a=gFase(t,.35,1.5,.1);if(!a)return;const X=o.x,Y=o.y+20;
  cx.globalAlpha=a;cx.fillStyle='#78350f';cx.beginPath();cx.ellipse(X,Y,70,24,0,0,7);cx.fill();cx.fillStyle='#a16207';cx.beginPath();cx.ellipse(X,Y-6,62,18,0,0,7);cx.fill();
  for(let i=0;i<4;i++){const k=((t*3)+i/4)%1;cx.globalAlpha=a*(1-k);cx.strokeStyle='#4ade80';cx.lineWidth=6*(1-k)+1;cx.beginPath();cx.ellipse(X,Y,70+k*400,24+k*140,0,0,7);cx.stroke()}
  if(t>.7){const u=Math.min(1,(t-.7)/.25);cx.strokeStyle='#166534';cx.lineWidth=12;cx.lineCap='round';for(let i=-1;i<=1;i++){cx.globalAlpha=a;cx.beginPath();cx.moveTo(X,Y);cx.quadraticCurveTo((X+e.X)/2,Y+i*60,zMez(X,e.X,u),zMez(Y,e.Y+20,u));cx.stroke()}}},
 impacto(e){blast(e.X,e.Y,'#4ade80',240,60);ring(e.X,e.Y+40,'#78350f',260,.9,14);imp(e.X,e.Y,'leaf',5);shk=Math.max(shk,22)}};
gmaxRegistra('g-max-drum-solo');
