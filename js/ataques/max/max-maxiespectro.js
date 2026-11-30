// Maxiespectro (fantasma) · Manos de sombra gigantes salen del suelo y atrapan al rival. Efecto: −1 Defensa al rival.
MAX_A.ghost={dur:1.6,golpe:1.0,flash:'#ddd6fe',
 draw(e){maxInicio(e,'#a78bfa');const t=e.t;if(t<.5||t>1.45)return;const a=Math.min(1,(t-.5)/.2)*(t>1.2?Math.max(0,(1.45-t)/.25):1);
  const g=cx.createRadialGradient(e.X,e.Y+40,10,e.X,e.Y+40,150);g.addColorStop(0,'rgba(46,16,101,.9)');g.addColorStop(1,'rgba(46,16,101,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.ellipse(e.X,e.Y+40,150,55,0,0,7);cx.fill();
  for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.45,u=Math.min(1,(t-.55-i*.05)/.3);if(u<=0)continue;const L=170*u,x2=e.X+Math.cos(an)*L*.7,y2=e.Y+40+Math.sin(an)*L;
   cx.strokeStyle='#4c1d95';cx.lineWidth=18;cx.lineCap='round';cx.beginPath();cx.moveTo(e.X+(i-2)*30,e.Y+40);cx.quadraticCurveTo(e.X+(i-2)*45,e.Y-30,x2,y2);cx.stroke();
   cx.fillStyle='#7c3aed';for(let f=0;f<3;f++){cx.beginPath();cx.arc(x2+(f-1)*10,y2-8,6,0,7);cx.fill()}}},
 impacto(e){blast(e.X,e.Y,'#7c3aed',210,50);ring(e.X,e.Y,'#c4b5fd',220,.8,10);imp(e.X,e.Y,'ghost',4.5)}};
maxRegistra('ghost');
