// Movimiento Z exclusivo · Solgaleo / Necrozma Melena Crepuscular · Embestida Solar (searing-sunraze-smash): se convierte en un sol y embiste como un cometa (ignora habilidades)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['searing-sunraze-smash']={t:'steel',dur:2,golpe:1.2,flash:'#fef3c7',
 run(m,dt,s){if(s.t<.8){m.z=zMez(0,90,s.t/.6);s.tg&&(m.a=turn(m.a,Math.atan2(s.tg.y-m.y,s.tg.x-m.x),.2));return}
  if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}const u=Math.min(1,((s.t-.8)/.4)**2);m.x=zMez(s.x0,s.tg.x-Math.cos(m.a)*30,u);m.y=zMez(s.y0,s.tg.y-Math.sin(m.a)*30,u);m.z=90*(1-u)},
 draw(e){const t=e.t,o=e.o;if(t>1.3)return;const X=o.x,Y=o.y-34-(o.z||0),r=t<.8?20+50*zSuave(t/.7):70,a=Math.min(1,t/.3);
  if(t>.8){cx.globalAlpha=.6;const an=o.a;for(let i=0;i<4;i++){cx.strokeStyle=i%2?'#fde047':'#f97316';cx.lineWidth=40-i*8;cx.beginPath();cx.moveTo(X-Math.cos(an)*(120+i*20),Y-Math.sin(an)*(120+i*20));cx.lineTo(X,Y);cx.stroke()}}   // estela de cometa
  cx.globalAlpha=a;cx.save();cx.translate(X,Y);cx.rotate(t*2);cx.fillStyle='#fbbf24';for(let i=0;i<12;i++){cx.rotate(PI/6);cx.beginPath();cx.moveTo(-9,-r*.8);cx.lineTo(0,-r*1.35);cx.lineTo(9,-r*.8);cx.fill()}cx.restore();   // rayos del sol
  const g=cx.createRadialGradient(X,Y,r*.1,X,Y,r);g.addColorStop(0,'#fffbeb');g.addColorStop(.5,'rgba(253,224,71,.8)');g.addColorStop(1,'rgba(249,115,22,.3)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill()},
 impacto(e){blast(e.X,e.Y,'#fbbf24',250,70);ring(e.X,e.Y,'#fff',260,.9,12);ring(e.X,e.Y,'#f97316',210,.7,10);imp(e.X,e.Y,'steel',4);imp(e.X,e.Y,'fire',3)}};
zRegistraX('searing-sunraze-smash');
