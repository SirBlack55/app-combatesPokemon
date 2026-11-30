// Movimiento Z · ACERO · Hélice Trepanadora: se convierte en un taladro gigante
// Tipo steel. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.steel={dur:1.5,golpe:.9,flash:'#e2e8f0',
 run(m,dt,s){zEmbiste(m,s,.5,.88,36)},
 up(e,dt){const t=e.t,o=e.o;if(t<.9)for(let i=0;i<2;i++)zP(o.x+Math.cos(o.a)*50+R(-8,8),o.y-30+Math.sin(o.a)*50+R(-8,8),R(-120,120),R(-120,120),.3,['#f8fafc','#fde68a'][i],R(2,4),{g:1})},
 draw(e){const t=e.t,o=e.o;if(t>.95)return;const a=o.a,L=80,W=34,x=o.x+Math.cos(a)*16,y=o.y-30+Math.sin(a)*16,ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux;
  cx.globalAlpha=Math.min(1,t/.2);const g=cx.createLinearGradient(x+nx*W,y+ny*W,x-nx*W,y-ny*W);g.addColorStop(0,'#475569');g.addColorStop(.5,'#e2e8f0');g.addColorStop(1,'#334155');
  cx.fillStyle=g;cx.beginPath();cx.moveTo(x+nx*W,y+ny*W);cx.lineTo(x+ux*L*1.6,y+uy*L*1.6);cx.lineTo(x-nx*W,y-ny*W);cx.fill();
  cx.strokeStyle='#1e293b';cx.lineWidth=3;for(let i=0;i<5;i++){const k=((i/5+T*4)%1),w=W*(1-k),px=x+ux*L*1.6*k,py=y+uy*L*1.6*k;cx.beginPath();cx.moveTo(px+nx*w,py+ny*w);cx.lineTo(px+ux*12-nx*w,py+uy*12-ny*w);cx.stroke()}},
 impacto(e,g){blast(e.X,e.Y,'#e2e8f0',150);imp(e.X,e.Y,'steel',3.5);for(let i=0;i<44;i++){const a=R(0,7),v=R(200,520);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v,R(.3,.7),['#fde68a','#fff','#94a3b8'][i%3],R(2,5),{g:1})}
  g.kx+=Math.cos(e.o.a)*240;g.ky+=Math.sin(e.o.a)*240}};
zRegistra('steel');
