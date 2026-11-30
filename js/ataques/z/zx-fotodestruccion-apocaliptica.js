// Movimiento Z exclusivo · Ultra-Necrozma · Fotodestrucción Apocalíptica (light-that-burns-the-sky): reúne la luz en un prisma en el cielo y la descarga en un pilar cegador (usa su mejor ataque e ignora habilidades)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['light-that-burns-the-sky']={t:'psychic',dur:2.2,golpe:1.4,flash:'#ffffff',
 run(m,dt,s){m.z=zMez(0,80,s.t/.5);if(s.t>1.8)m.z=zMez(80,0,(s.t-1.8)/.4)},
 up(e,dt){const o=e.o,PX=o.x,PY=Math.max(70,o.y-210);if(e.t<1.1)for(let i=0;i<3;i++){const a=R(0,7),d=R(180,320);zP(PX+Math.cos(a)*d,PY+Math.sin(a)*d*.6,-Math.cos(a)*d*1.3,-Math.sin(a)*d*.8,.75,['#fde047','#fff','#a5f3fc'][i],R(2,4))}},
 draw(e){const t=e.t,o=e.o,PX=o.x,PY=Math.max(70,o.y-210);
  if(t<1.45){const s=zSuave(t/1)*46;cx.globalAlpha=1;cx.save();cx.translate(PX,PY);cx.rotate(t*1.5);   // prisma de luz (diseño propio)
   for(let i=0;i<8;i++){cx.rotate(PI/4);cx.fillStyle=i%2?'#fde047':'#fff';cx.beginPath();cx.moveTo(0,0);cx.lineTo(s*.35,-s*.5);cx.lineTo(0,-s*1.6);cx.lineTo(-s*.35,-s*.5);cx.fill()}cx.restore();
   const g=cx.createRadialGradient(PX,PY,2,PX,PY,s*2.4);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=g;cx.beginPath();cx.arc(PX,PY,s*2.4,0,7);cx.fill()}
  if(t>1.1&&t<1.95){const u=Math.min(1,(t-1.1)/.3),fa=t>1.6?Math.max(0,(1.95-t)/.35):1,w=60+Math.sin(t*40)*6;   // pilar de luz desde el cielo
   const g=cx.createLinearGradient(e.X-w,0,e.X+w,0);g.addColorStop(0,'rgba(253,224,71,0)');g.addColorStop(.3,'rgba(253,224,71,.9)');g.addColorStop(.5,'#fff');g.addColorStop(.7,'rgba(165,243,252,.9)');g.addColorStop(1,'rgba(165,243,252,0)');
   cx.globalAlpha=fa;cx.fillStyle=g;cx.fillRect(e.X-w,-200,w*2,zMez(0,e.Y+260,u));
   if(t>1.4){cx.globalAlpha=.35*fa;cx.fillStyle='#fff';cx.fillRect(-2000,-2000,6000,6000)}}},
 impacto(e){blast(e.X,e.Y,'#fde047',280,80);ring(e.X,e.Y,'#fff',320,1,16);ring(e.X,e.Y,'#a5f3fc',240,.8,10);imp(e.X,e.Y,'psychic',5);shk=Math.max(shk,28)}};
zRegistraX('light-that-burns-the-sky');
