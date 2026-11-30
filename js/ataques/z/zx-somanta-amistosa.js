// Movimiento Z exclusivo · Mimikyu · Somanta Amistosa (lets-snuggle-forever): arrastra al rival bajo su disfraz y le da una paliza "cariñosa" en una nube de polvo
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['lets-snuggle-forever']={t:'fairy',dur:2,golpe:1.45,flash:'#fce7f3',
 run(m,dt,s){zEmbiste(m,s,.2,.45,20)},
 draw(e){const t=e.t,X=e.X,Y=e.Y;if(t<.45||t>1.75)return;const a=t>1.5?Math.max(0,(1.75-t)/.25):Math.min(1,(t-.45)/.15);
  cx.globalAlpha=.95*a;for(let i=0;i<11;i++){const an=i/11*PI*2+t*3,r=48+Math.sin(t*20+i)*8;cx.fillStyle=i%2?'#f5f5f4':'#e7e5e4';cx.beginPath();cx.arc(X+Math.cos(an)*r*.9,Y+Math.sin(an)*r*.6,32,0,7);cx.fill()}   // nube de pelea
  cx.fillStyle='#fafaf9';cx.beginPath();cx.arc(X,Y,48,0,7);cx.fill();
  cx.fillStyle='#1c1917';cx.beginPath();cx.arc(X-14,Y-6,5,0,7);cx.arc(X+14,Y-6,5,0,7);cx.fill();   // la cara pintada del disfraz
  cx.strokeStyle='#1c1917';cx.lineWidth=3;cx.beginPath();cx.arc(X,Y+4,12,.2,PI-.2);cx.stroke();
  cx.strokeStyle='#44403c';cx.lineWidth=5;cx.lineCap='round';for(let i=0;i<3;i++){const an=t*9+i*2.1,r=60;cx.beginPath();cx.moveTo(X+Math.cos(an)*r*.6,Y+Math.sin(an)*r*.4);cx.lineTo(X+Math.cos(an)*r*1.2,Y+Math.sin(an)*r*.8);cx.stroke()}   // bracitos de sombra
  cx.fillStyle='#fde047';for(let i=0;i<4;i++){const an=t*6+i*PI/2;zEstrella(X+Math.cos(an)*80,Y-30+Math.sin(an)*40,9,t*5);cx.fill()}},
 up(e,dt){if(e.t>.5&&e.t<1.45){e.tg.kx+=R(-50,50);if(Math.random()<.4)zP(e.X+R(-60,60),e.Y+R(-40,40),R(-200,200),R(-200,0),.5,['#f9a8d4','#fff'][Math.floor(R(0,2))],R(4,7),{sh:'s',g:1,r:0,vr:5})}},
 impacto(e){blast(e.X,e.Y,'#f9a8d4',210,50);ring(e.X,e.Y,'#fff',200,.7,8);imp(e.X,e.Y,'fairy',4.5);
  for(let i=0;i<10;i++){const a=i/10*PI*2;zP(e.X,e.Y,Math.cos(a)*300,Math.sin(a)*300,.8,'#f472b6',9,{g:1})}}};
zRegistraX('lets-snuggle-forever');
