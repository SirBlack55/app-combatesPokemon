// Maxiflora (planta) · Un árbol gigante de energía crece bajo el rival y florece. Efecto: Campo de hierba.
MAX_A.leaf={dur:1.6,golpe:1.0,flash:'#dcfce7',
 draw(e){maxInicio(e,'#4ade80');const t=e.t;if(t<.5||t>1.45)return;const u=Math.min(1,(t-.5)/.35),a=t>1.2?Math.max(0,(1.45-t)/.25):1;
  cx.globalAlpha=a;cx.strokeStyle='#15803d';cx.lineCap='round';
  for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.35,L=220*u;cx.lineWidth=14-Math.abs(i-2.5)*2;cx.beginPath();cx.moveTo(e.X,e.Y+40);
   cx.quadraticCurveTo(e.X+Math.cos(an)*L*.3+Math.sin(t*4+i)*10,e.Y+40-L*.5,e.X+Math.cos(an)*L*.7,e.Y+40+Math.sin(an)*L);cx.stroke();
   if(u>.7){cx.fillStyle=i%2?'#f9a8d4':'#86efac';cx.beginPath();cx.arc(e.X+Math.cos(an)*L*.7,e.Y+40+Math.sin(an)*L,10+6*(u-.7)/.3*3,0,7);cx.fill()}}},
 up(e){if(e.t>.9&&e.t<1.4&&Math.random()<.7)zP(e.X+R(-120,120),e.Y-180+R(-40,40),R(-60,60),R(30,100),1,['#86efac','#f9a8d4'][Math.floor(R(0,2))],R(4,7),{sh:'h',r:R(0,6),vr:4})},
 impacto(e){blast(e.X,e.Y,'#4ade80',220,50);ring(e.X,e.Y+40,'#15803d',240,.9,10);imp(e.X,e.Y,'leaf',5)}};
maxRegistra('leaf');
