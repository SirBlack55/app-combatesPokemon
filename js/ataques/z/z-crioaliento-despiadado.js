// Movimiento Z · HIELO · Crioaliento Despiadado: un glaciar encierra al rival y estalla
// Tipo ice. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.ice={dur:1.75,golpe:1.1,flash:'#e0f2fe',
 init(e){e.pi=Array.from({length:9},(_,i)=>({a:i/9*PI*2,h:R(70,130),w:R(16,26),t0:.45+i*.05}))},
 up(e,dt){if(e.t<1.1&&Math.random()<.7){const a=R(0,7),r=R(20,120);zP(e.X+Math.cos(a)*r,e.Y+30+Math.sin(a)*r*.3,0,R(-50,-10),.7,'#f0f9ff',R(2,4),{sh:'s',g:1})}},
 draw(e){const t=e.t,X=e.X,Y=e.Y+38;cx.globalAlpha=.55*Math.min(1,t/.4)*(t>1.3?Math.max(0,(1.75-t)/.45):1);cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(X,Y,120*Math.min(1,t/.4),36*Math.min(1,t/.4),0,0,7);cx.fill();
  if(t<1.12)for(const p of e.pi){const u=zSuave((t-p.t0)/.25);if(u<=0)continue;const bx=X+Math.cos(p.a)*34,by=Y+Math.sin(p.a)*12,h=p.h*u,tx=bx+Math.cos(p.a)*-6,ty=by-h;
   cx.globalAlpha=.88;const g=cx.createLinearGradient(bx,by,tx,ty);g.addColorStop(0,'#7dd3fc');g.addColorStop(1,'#f0f9ff');cx.fillStyle=g;
   cx.beginPath();cx.moveTo(bx-p.w/2,by);cx.lineTo(tx,ty);cx.lineTo(bx+p.w/2,by);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#bae6fd',190);imp(e.X,e.Y,'ice',4);ring(e.X,e.Y+30,'#e0f2fe',220,.8,10);
  for(let i=0;i<44;i++){const a=R(0,7),v=R(180,460);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v-60,R(.6,1.1),['#e0f2fe','#7dd3fc','#fff'][i%3],R(4,9),{sh:'d',r:R(0,6),vr:R(-8,8),gy:500})}}};
zRegistra('ice');
