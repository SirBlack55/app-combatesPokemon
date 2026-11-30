// Maxipuño (lucha) · Un puño gigante de energía golpea desde arriba. Efecto: +1 Ataque propio.
MAX_A.fighting={dur:1.5,golpe:.95,flash:'#fed7aa',
 draw(e){maxInicio(e,'#fb923c');const t=e.t;if(t<.5||t>1.25)return;const u=Math.min(1,((t-.5)/.45)**2),y=zMez(e.Y-300,e.Y-10,u),a=t>1.05?Math.max(0,(1.25-t)/.2):1;
  cx.globalAlpha=a;cx.fillStyle='#ea580c';cx.beginPath();cx.roundRect?cx.roundRect(e.X-55,y-60,110,90,22):cx.rect(e.X-55,y-60,110,90);cx.fill();cx.strokeStyle='#fed7aa';cx.lineWidth=4;cx.stroke();
  for(let k=-1;k<=1;k++){cx.beginPath();cx.moveTo(e.X+k*26,y-60);cx.lineTo(e.X+k*26,y-20);cx.stroke()}
  cx.globalAlpha=.4*a;cx.fillStyle='#fdba74';cx.fillRect(e.X-50,y-200,100,140)},
 impacto(e){blast(e.X,e.Y,'#fb923c',230,60);ring(e.X,e.Y+30,'#ea580c',250,.9,14);imp(e.X,e.Y,'fighting',5)}};
maxRegistra('fighting');
