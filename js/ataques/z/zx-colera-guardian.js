// Movimiento Z exclusivo · Tapus · Cólera del Guardián (guardian-of-alola): un guardián de piedra gigante aplasta al rival con sus puños (quita el 75 % de sus PS actuales)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['guardian-of-alola']={t:'fairy',dur:2,golpe:1.3,flash:'#fef3c7',
 draw(e){const t=e.t,fin=t>1.7?Math.max(0,(2-t)/.3):1,a=Math.min(1,t/.5)*fin,X=e.X,Y=e.Y;
  cx.globalAlpha=.55*a;cx.fillStyle='#78350f';   // la silueta del guardián detrás
  cx.beginPath();cx.moveTo(X-120,Y-60);cx.lineTo(X-80,Y-185);cx.lineTo(X,Y-215);cx.lineTo(X+80,Y-185);cx.lineTo(X+120,Y-60);cx.closePath();cx.fill();
  cx.globalAlpha=a;cx.fillStyle='#fde047';cx.beginPath();cx.arc(X-35,Y-160,11,0,7);cx.arc(X+35,Y-160,12,0,7);cx.fill();   // ojos
  cx.strokeStyle='#f97316';cx.lineWidth=4;cx.beginPath();cx.moveTo(X-60,Y-130);cx.lineTo(X,Y-115);cx.lineTo(X+60,Y-130);cx.stroke();
  const caida=t<.9?0:Math.min(1,((t-.9)/.4)**2);   // los dos puños bajan
  for(const sx of[-1,1]){const fx=X+sx*(70-caida*45),fy=zMez(Y-150,Y-10,caida);cx.globalAlpha=.95*fin;cx.fillStyle='#a16207';cx.beginPath();cx.roundRect?cx.roundRect(fx-34,fy-30,68,60,14):cx.rect(fx-34,fy-30,68,60);cx.fill();
   cx.strokeStyle='#fde68a';cx.lineWidth=3;cx.stroke();for(let k=-1;k<=1;k++){cx.beginPath();cx.moveTo(fx+k*16,fy-30);cx.lineTo(fx+k*16,fy-6);cx.stroke()}}},
 impacto(e){blast(e.X,e.Y,'#fde047',240,60);ring(e.X,e.Y+30,'#a16207',260,.9,14);ring(e.X,e.Y,'#f9a8d4',200,.6,8);imp(e.X,e.Y,'fairy',4.5);imp(e.X,e.Y,'rock',3);
  for(let i=0;i<30;i++)zP(e.X+R(-40,40),e.Y+30,R(-320,320),R(-360,-80),R(.6,1.2),['#a16207','#78350f','#fde68a'][i%3],R(5,10),{gy:600})}};
zRegistraX('guardian-of-alola');
