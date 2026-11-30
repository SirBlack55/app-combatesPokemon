// Maxiciclón (volador) · Un tornado gigante envuelve al rival. Efecto: +1 Velocidad propia.
MAX_A.flying={dur:1.6,golpe:1.0,flash:'#e0f2fe',
 draw(e){maxInicio(e,'#bae6fd');const t=e.t;if(t<.5||t>1.45)return;const a=Math.min(1,(t-.5)/.2)*(t>1.2?Math.max(0,(1.45-t)/.25):1);
  for(let i=0;i<14;i++){const h=i/14,y=e.Y+40-h*260,r=20+h*110,ph=t*12+i*.7;cx.globalAlpha=.65*a;cx.strokeStyle=i%2?'#e0f2fe':'#7dd3fc';cx.lineWidth=5-h*2;
   cx.beginPath();cx.ellipse(e.X+Math.sin(t*6+h*3)*12,y,r,r*.28,0,ph,ph+4);cx.stroke()}},
 up(e){if(e.t>.6&&e.t<1.3&&Math.random()<.6)zP(e.X+R(-60,60),e.Y+R(-150,30),R(-200,200),R(-150,-40),.6,'#e0f2fe',R(3,6))},
 impacto(e){blast(e.X,e.Y,'#bae6fd',200,50);ring(e.X,e.Y,'#7dd3fc',240,.8,8);imp(e.X,e.Y,'flying',4.5)}};
maxRegistra('flying');
