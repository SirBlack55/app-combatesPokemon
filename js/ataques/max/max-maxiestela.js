// Maxiestela (hada) · Una lluvia de estrellas rosas cae sobre el rival. Efecto: Campo de niebla.
MAX_A.fairy={dur:1.6,golpe:1.0,flash:'#fce7f3',
 init(e){e.es=Array.from({length:16},(_,i)=>({x:R(-130,130),t0:.5+i*.03,r:R(8,16)}))},
 draw(e){maxInicio(e,'#f9a8d4');const t=e.t;
  for(const s of e.es){const u=(t-s.t0)/.35;if(u<0||u>1)continue;const x=e.X+s.x*(1-u*.7),y=zMez(e.Y-320,e.Y,u);cx.globalAlpha=1;cx.fillStyle='#fbcfe8';zEstrella(x,y,s.r,t*5);cx.fill();
   cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();cx.globalAlpha=.5;cx.strokeStyle='#f9a8d4';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,y-40);cx.lineTo(x,y);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#f9a8d4',230,60);ring(e.X,e.Y,'#fff',240,.9,10);imp(e.X,e.Y,'fairy',5);
  for(let i=0;i<14;i++){const a=i/14*PI*2;zP(e.X,e.Y,Math.cos(a)*320,Math.sin(a)*320,.8,'#f9a8d4',9,{g:1})}}};
maxRegistra('fairy');
