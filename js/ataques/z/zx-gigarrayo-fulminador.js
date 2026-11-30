// Movimiento Z exclusivo · Pikachu con gorra · Gigarrayo Fulminador (10-000-000-volt-thunderbolt): siete rayos de colores que se juntan en uno gigante
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['10-000-000-volt-thunderbolt']={t:'elec',dur:1.9,golpe:1.15,flash:'#fef9c3',
 init(e){e.col=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#8b5cf6','#ec4899']},
 run(m,dt,s){if(s.t<.9){m.sqz=.3;m.x+=R(-1,1)}else m.sqz=0},
 draw(e){const t=e.t,o=e.o,X=o.x,Y=o.y-34;cx.lineCap='round';
  if(t<.85){const u=zSuave(t/.6);for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.32,L=170*u,x2=X+Math.cos(a)*L,y2=Y+Math.sin(a)*L;
    cx.globalAlpha=.9;cx.strokeStyle=e.col[i];cx.lineWidth=6;zRayo(X,Y,x2,y2,6,7);cx.strokeStyle='#fff';cx.lineWidth=2;zRayo(X,Y,x2,y2,6,4);
    cx.fillStyle=e.col[i];cx.beginPath();cx.arc(x2,y2,7*u,0,7);cx.fill()}}
  else if(t<1.45){const u=Math.min(1,(t-.85)/.3),hx=zMez(X,e.X,u),hy=zMez(Y-170,e.Y,u),fa=t>1.2?Math.max(0,1-(t-1.2)/.25):1;
   for(let i=0;i<7;i++){cx.globalAlpha=.8*fa;cx.strokeStyle=e.col[i];cx.lineWidth=26-i*3;zRayo(X,Y-170,hx,hy,10,6)}
   cx.globalAlpha=fa;cx.strokeStyle='#fff';cx.lineWidth=6;zRayo(X,Y-170,hx,hy,10,8);
   const g=cx.createRadialGradient(X,Y-170,4,X,Y-170,60);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(250,204,21,0)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y-170,60,0,7);cx.fill()}},
 impacto(e){blast(e.X,e.Y,'#facc15',230,60);for(let i=0;i<7;i++)ring(e.X,e.Y,e.col[i],120+i*24,.7,6);imp(e.X,e.Y,'elec',5)}};
zRegistraX('10-000-000-volt-thunderbolt');
