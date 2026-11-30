// Movimiento Z · FUEGO · Hecatombe Pírica: una bola de fuego gigantesca
// Tipo fire. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.fire={dur:1.75,golpe:1.18,flash:'#fed7aa',
 up(e,dt){const t=e.t,o=e.o,X=t<.9?o.x:zMez(o.x,e.X,(t-.9)/.28),Y=t<.9?o.y-160:zMez(o.y-160,e.Y,(t-.9)/.28),r=t<.9?70*zSuave(t/.8):70;
  if(t<1.18)for(let i=0;i<5;i++){const a=R(0,7);zP(X+Math.cos(a)*r*.8,Y+Math.sin(a)*r*.8,R(-30,30),R(-160,-60),R(.3,.6),['#fde047','#fb923c','#ef4444'][i%3],R(4,9),{g:1})}},
 draw(e){const t=e.t,o=e.o;if(t>1.18)return;const X=t<.9?o.x:zMez(o.x,e.X,(t-.9)/.28),Y=t<.9?o.y-160+Math.sin(t*9)*3:zMez(o.y-160,e.Y,(t-.9)/.28),r=t<.9?70*zSuave(t/.8):70;
  if(r<2)return;const g=cx.createRadialGradient(X,Y,r*.1,X,Y,r*1.25);g.addColorStop(0,'#fffbeb');g.addColorStop(.35,'#fde047');g.addColorStop(.7,'#f97316');g.addColorStop(1,'rgba(220,38,38,0)');
  cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*1.25,0,7);cx.fill();
  if(t<.9){cx.globalAlpha=.5;cx.strokeStyle='#fb923c';cx.lineWidth=3;cx.beginPath();cx.moveTo(o.x,o.y-34);cx.lineTo(X,Y+r);cx.stroke()}},
 impacto(e){blast(e.X,e.Y,'#fb923c',220,60);ring(e.X,e.Y,'#fde047',260,.9,12);ring(e.X,e.Y,'#ef4444',180,.6,8);imp(e.X,e.Y,'fire',4.5);
  for(let i=0;i<40;i++){const a=R(0,7),v=R(150,450);zP(e.X,e.Y,Math.cos(a)*v,Math.sin(a)*v-80,R(.6,1.2),['#fde047','#fb923c','#ef4444','#fff'][i%4],R(3,8),{g:1,gy:200})}}};
zRegistra('fire');
