// Maximetal (acero) · Pinchos de acero gigantes brotan alrededor del rival. Efecto: +1 Defensa propia.
MAX_A.steel={dur:1.5,golpe:.92,flash:'#f1f5f9',
 draw(e){maxInicio(e,'#cbd5e1');const t=e.t;if(t<.5||t>1.35)return;const a=t>1.1?Math.max(0,(1.35-t)/.25):1;
  for(let i=0;i<9;i++){const an=i/9*PI*2,u=Math.min(1,(t-.5-i*.03)/.18);if(u<=0)continue;const x=e.X+Math.cos(an)*80,y=e.Y+40+Math.sin(an)*30,h=130*u;
   cx.globalAlpha=a;const g=cx.createLinearGradient(x-12,0,x+12,0);g.addColorStop(0,'#64748b');g.addColorStop(.5,'#f8fafc');g.addColorStop(1,'#475569');cx.fillStyle=g;
   cx.beginPath();cx.moveTo(x-13,y);cx.lineTo(x+Math.cos(an)*-30*u,y-h);cx.lineTo(x+13,y);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#cbd5e1',210,50);ring(e.X,e.Y+30,'#94a3b8',240,.8,10);imp(e.X,e.Y,'steel',4.5)}};
maxRegistra('steel');
