// Maxibarrera · Una cúpula roja enorme protege al Pokémon de todo (también de Maxiataques y movimientos Z).
MAX_A.guard={dur:.8,golpe:.05,flash:'#fecaca',
 draw(e){const t=e.t,o=e.o,k=o.dmxK||1,X=o.x,Y=o.y-30*k,u=Math.min(1,t/.3),a=t>.55?Math.max(0,(.8-t)/.25):1,r=(70+20*u)*k*.8;
  cx.globalAlpha=.35*a;cx.fillStyle='#ef4444';cx.beginPath();cx.arc(X,Y,r*u,0,7);cx.fill();cx.globalAlpha=a;cx.strokeStyle='#fecaca';cx.lineWidth=5;cx.stroke();
  cx.strokeStyle='#dc2626';cx.lineWidth=2;for(let i=0;i<6;i++){const an=i/6*PI*2+t*2;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+Math.cos(an)*r*u,Y+Math.sin(an)*r*u);cx.stroke()}},
 impacto(e,g,o){ring(o.x,o.y-30,'#ef4444',120,.6,10)}};
maxRegistra('guard');
