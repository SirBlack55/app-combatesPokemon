// Maxitormenta (eléctrico) · Nubes negras sobre el rival y una lluvia de rayos. Efecto: Campo eléctrico.
MAX_A.elec={dur:1.55,golpe:.95,flash:'#fef9c3',
 draw(e){maxInicio(e,'#facc15');const t=e.t;if(t<.45||t>1.4)return;const a=Math.min(1,(t-.45)/.2)*(t>1.15?Math.max(0,(1.4-t)/.25):1),CY=e.Y-230;
  cx.globalAlpha=.85*a;for(let i=0;i<8;i++){cx.fillStyle=i%2?'#1e293b':'#334155';cx.beginPath();cx.arc(e.X+(i-3.5)*34,CY+Math.sin(i*2+t*3)*10,40,0,7);cx.fill()}
  if(t>.7){cx.lineCap='round';for(let i=0;i<5;i++){const x=e.X+(i-2)*36+R(-6,6);cx.globalAlpha=a;cx.strokeStyle='#fde047';cx.lineWidth=7;zRayo(x,CY+20,e.X+(i-2)*10,e.Y,7,14);cx.strokeStyle='#fff';cx.lineWidth=2.5;zRayo(x,CY+20,e.X+(i-2)*10,e.Y,7,10)}}},
 impacto(e){blast(e.X,e.Y,'#facc15',230,60);ring(e.X,e.Y,'#fef08a',240,.8,10);imp(e.X,e.Y,'elec',5)}};
maxRegistra('elec');
