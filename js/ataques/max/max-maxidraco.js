// Maxidraco (dragón) · Un remolino de energía dracónica gira alrededor del rival y lo engulle. Efecto: −1 Ataque al rival.
MAX_A.dragon={dur:1.6,golpe:1.0,flash:'#e9d5ff',
 draw(e){maxInicio(e,'#8b5cf6');const t=e.t;if(t<.5||t>1.45)return;const a=Math.min(1,(t-.5)/.2)*(t>1.2?Math.max(0,(1.45-t)/.25):1),u=Math.min(1,(t-.5)/.5);
  for(let i=0;i<3;i++){cx.globalAlpha=.8*a;cx.strokeStyle=['#6d28d9','#a78bfa','#22d3ee'][i];cx.lineWidth=12-i*3;cx.lineCap='round';cx.beginPath();
   for(let k=0;k<=40;k++){const q=k/40,an=q*PI*4+t*8+i*2,r=(140-q*100)*(1-u*.4),x=e.X+Math.cos(an)*r,y=e.Y+20+Math.sin(an)*r*.4-q*150;k?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#8b5cf6',220,60);ring(e.X,e.Y,'#22d3ee',230,.8,8);imp(e.X,e.Y,'dragon',5)}};
maxRegistra('dragon');
