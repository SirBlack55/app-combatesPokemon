// Maxionda (psíquico) · Una esfera psíquica enorme aplasta al rival entre ondas rosas. Efecto: Campo psíquico.
MAX_A.psychic={dur:1.55,golpe:.95,flash:'#fbcfe8',
 draw(e){maxInicio(e,'#f472b6');const t=e.t;if(t<.5||t>1.4)return;const u=Math.min(1,(t-.5)/.4),a=t>1.15?Math.max(0,(1.4-t)/.25):1,y=zMez(e.Y-200,e.Y,u*u),r=40+50*u;
  const g=cx.createRadialGradient(e.X,y,4,e.X,y,r);g.addColorStop(0,'#fff');g.addColorStop(.5,'rgba(244,114,182,.8)');g.addColorStop(1,'rgba(192,38,211,.1)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(e.X,y,r,0,7);cx.fill();
  for(let i=0;i<3;i++){const k=(t*2+i/3)%1;cx.globalAlpha=a*(1-k)*.8;cx.strokeStyle='#f0abfc';cx.lineWidth=4;cx.beginPath();cx.ellipse(e.X,y,r+k*120,(r+k*120)*.4,0,0,7);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#f472b6',220,60);ring(e.X,e.Y,'#f0abfc',240,.9,10);imp(e.X,e.Y,'psychic',5)}};
maxRegistra('psychic');
