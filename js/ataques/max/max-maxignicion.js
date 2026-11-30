// Maxignición (fuego) · Una columna de fuego enorme estalla bajo el rival. Efecto: día soleado.
MAX_A.fire={dur:1.55,golpe:.95,flash:'#fed7aa',
 draw(e){maxInicio(e,'#fb923c');const t=e.t;if(t<.55||t>1.4)return;const u=Math.min(1,(t-.55)/.25),a=t>1.15?Math.max(0,(1.4-t)/.25):1,H=300*u;
  for(let i=0;i<3;i++){const w=[90,60,30][i],c=['rgba(220,38,38,.75)','rgba(249,115,22,.85)','rgba(254,240,138,.95)'][i];cx.globalAlpha=a;cx.fillStyle=c;
   cx.beginPath();cx.moveTo(e.X-w,e.Y+40);for(let k=0;k<=8;k++){const q=k/8;cx.lineTo(e.X-w*(1-q*.7)+Math.sin(t*25+k+i)*8,e.Y+40-H*q)}for(let k=8;k>=0;k--){const q=k/8;cx.lineTo(e.X+w*(1-q*.7)+Math.sin(t*22+k+i)*8,e.Y+40-H*q)}cx.fill()}},
 up(e){if(e.t>.6&&e.t<1.3)for(let i=0;i<3;i++)zP(e.X+R(-50,50),e.Y+R(-200,20),R(-80,80),R(-260,-120),.6,['#fde047','#f97316','#dc2626'][i],R(4,8))},
 impacto(e){blast(e.X,e.Y,'#f97316',240,60);ring(e.X,e.Y+40,'#dc2626',250,.9,12);imp(e.X,e.Y,'fire',5)}};
maxRegistra('fire');
