// Maxiataque (normal) · Una estrella gigante de energía cae sobre el rival. Efecto: −1 Velocidad al rival.
MAX_A.normal={dur:1.5,golpe:.9,flash:'#fff',
 draw(e){maxInicio(e,'#f5f5f4');const t=e.t;if(t<.55||t>1.25)return;const u=Math.min(1,(t-.55)/.35),y=zMez(e.Y-260,e.Y,u),a=t>1?Math.max(0,(1.25-t)/.25):1;
  cx.globalAlpha=a;cx.fillStyle='#fef9c3';zEstrella(e.X,y,50+20*u,t*4);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=4;cx.stroke();cx.fillStyle='#fff';zEstrella(e.X,y,22,t*4);cx.fill()},
 impacto(e){blast(e.X,e.Y,'#f5f5f4',220,60);ring(e.X,e.Y,'#ef4444',220,.8,10);imp(e.X,e.Y,'normal',4.5)}};
maxRegistra('normal');
