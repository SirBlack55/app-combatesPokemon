// Maxisombra (siniestro) · Un vórtice de oscuridad se abre bajo el rival y lo traga. Efecto: −1 Def. Esp. al rival.
MAX_A.dark={dur:1.6,golpe:1.0,flash:'#a8a29e',
 draw(e){maxInicio(e,'#78716c');const t=e.t;if(t<.5||t>1.45)return;const a=Math.min(1,(t-.5)/.2)*(t>1.2?Math.max(0,(1.45-t)/.25):1),u=Math.min(1,(t-.5)/.35);
  const g=cx.createRadialGradient(e.X,e.Y+20,5,e.X,e.Y+20,160*u);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.6,'rgba(28,25,23,.7)');g.addColorStop(1,'rgba(68,64,60,0)');
  cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.ellipse(e.X,e.Y+20,160*u,90*u,0,0,7);cx.fill();
  for(let i=0;i<6;i++){cx.strokeStyle=i%2?'#57534e':'#dc2626';cx.lineWidth=3;const an=t*6+i;cx.beginPath();cx.ellipse(e.X,e.Y+20,(40+i*20)*u,(20+i*11)*u,0,an,an+2);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#44403c',220,60);ring(e.X,e.Y,'#dc2626',220,.8,8);imp(e.X,e.Y,'dark',5)}};
maxRegistra('dark');
