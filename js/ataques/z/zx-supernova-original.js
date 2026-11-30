// Movimiento Z exclusivo · Mew · Supernova Original (genesis-supernova): una estrella rosa nace sobre el rival y estalla en una supernova (deja Campo Psíquico)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['genesis-supernova']={t:'psychic',dur:2.1,golpe:1.3,flash:'#fbcfe8',
 up(e,dt){if(e.t<1.2)for(let i=0;i<3;i++){const a=R(0,7),d=R(150,250);zP(e.X+Math.cos(a)*d,e.Y-80+Math.sin(a)*d,-Math.cos(a)*d*1.4,-Math.sin(a)*d*1.4,.65,['#f9a8d4','#fff','#e879f9'][i],R(2,4))}},
 draw(e){const t=e.t,X=e.X,Y=e.Y-80;
  if(t<1.3){const r=10+60*zSuave(t/1.1),p=1+Math.sin(t*30)*.06;const g=cx.createRadialGradient(X,Y,1,X,Y,r*2*p);g.addColorStop(0,'#fff');g.addColorStop(.3,'#f9a8d4');g.addColorStop(.7,'rgba(217,70,239,.5)');g.addColorStop(1,'rgba(217,70,239,0)');
   cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*2*p,0,7);cx.fill();cx.strokeStyle='#fdf4ff';cx.lineWidth=2;for(let i=0;i<3;i++){cx.globalAlpha=.5;cx.beginPath();cx.ellipse(X,Y,r*1.6,r*.5,t*2+i,0,7);cx.stroke()}}
  else if(t<2){const u=(t-1.3)/.7,R2=60+u*520;const g=cx.createRadialGradient(X,Y+40,R2*.2,X,Y+40,R2);g.addColorStop(0,'rgba(255,255,255,'+(1-u)+')');g.addColorStop(.5,'rgba(244,114,182,'+.7*(1-u)+')');g.addColorStop(1,'rgba(192,38,211,0)');
   cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(X,Y+40,R2,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#f472b6',260,70);ring(e.X,e.Y,'#fff',300,1,14);ring(e.X,e.Y,'#e879f9',220,.8,10);imp(e.X,e.Y,'psychic',5)}};
zRegistraX('genesis-supernova');
