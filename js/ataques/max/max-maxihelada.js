// Maxihelada (hielo) · Cristales de hielo gigantes encierran al rival y se rompen. Efecto: granizo.
MAX_A.ice={dur:1.6,golpe:1.0,flash:'#e0f2fe',
 draw(e){maxInicio(e,'#7dd3fc');const t=e.t;if(t<.5||t>1.4)return;const a=t>1.0?Math.max(0,(1.4-t)/.4):1;
  for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.32,u=Math.min(1,(t-.5-i*.03)/.2);if(u<=0)continue;const L=(110+(i%3)*30)*u,ox=e.X+(i-3.5)*12,oy=e.Y+40,x2=ox+Math.cos(an)*L,y2=oy+Math.sin(an)*L;
   cx.globalAlpha=.85*a;cx.fillStyle=i%2?'rgba(186,230,253,.9)':'rgba(224,242,254,.9)';const nx=Math.cos(an+PI/2)*14,ny=Math.sin(an+PI/2)*14;
   cx.beginPath();cx.moveTo(ox+nx,oy+ny);cx.lineTo(x2,y2);cx.lineTo(ox-nx,oy-ny);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#bae6fd',220,50);ring(e.X,e.Y,'#7dd3fc',240,.9,10);imp(e.X,e.Y,'ice',5);
  for(let i=0;i<30;i++){const a=R(0,7),v=R(150,380);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v-80,R(.6,1.1),['#e0f2fe','#7dd3fc','#fff'][i%3],R(4,9),{gy:500,sh:'k',r:R(0,6),vr:7})}}};
maxRegistra('ice');
