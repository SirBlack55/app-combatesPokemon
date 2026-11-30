// Movimiento Z exclusivo · Raichu de Alola · Surfeo Galvánico (stoked-sparksurfer): surfea sobre una ola eléctrica y arrolla al rival (lo paraliza)
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['stoked-sparksurfer']={t:'elec',dur:1.8,golpe:1.1,flash:'#e0f2fe',
 run(m,dt,s){const tg=s.tg;if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}
  if(s.t<.35){m.z=40*s.t/.35;return}const u=Math.min(1,(s.t-.35)/.75);m.x=zMez(s.x0,tg.x,u*.9);m.y=zMez(s.y0,tg.y,u*.9);m.z=40+Math.sin(s.t*14)*8;m.tilt=Math.sin(s.t*7)*.25;
  if(s.t>1.1){m.z=zMez(m.z,0,.2);m.tilt=0}},
 up(e,dt){const o=e.o;if(e.t<1.15)for(let i=0;i<4;i++)zP(o.x+R(-40,40),o.y+R(-6,6),R(-80,80),R(-140,-40),R(.4,.7),['#7dd3fc','#fde047','#fff','#a78bfa'][i],R(3,6),{gy:300})},
 draw(e){const t=e.t,o=e.o;if(t>1.25)return;const fa=t>1.05?Math.max(0,1-(t-1.05)/.2):Math.min(1,t/.3);
  cx.save();cx.translate(o.x,o.y);cx.rotate(o.a);cx.globalAlpha=.8*fa;   // la ola bajo sus pies
  const g=cx.createLinearGradient(-90,0,60,0);g.addColorStop(0,'rgba(56,189,248,0)');g.addColorStop(.6,'rgba(56,189,248,.8)');g.addColorStop(1,'#e0f2fe');
  cx.fillStyle=g;cx.beginPath();cx.moveTo(-110,18);cx.quadraticCurveTo(-30,22,30,4);cx.quadraticCurveTo(60,-50,10,-48);cx.quadraticCurveTo(40,-20,-10,0);cx.quadraticCurveTo(-60,6,-110,18);cx.fill();
  cx.strokeStyle='#fde047';cx.lineWidth=2.5;for(let i=0;i<3;i++)zRayo(-80+i*30,10,-50+i*30,-30,4,6);
  cx.fillStyle='#a78bfa';cx.globalAlpha=fa;cx.beginPath();cx.ellipse(0,-(o.z||0)+30,26,7,0,0,7);cx.fill();cx.restore()},   // la tabla (su cola)
 impacto(e){blast(e.X,e.Y,'#38bdf8',210,50);ring(e.X,e.Y,'#fde047',200,.7,8);imp(e.X,e.Y,'elec',4.5);imp(e.X,e.Y,'water',2.5)}};
zRegistraX('stoked-sparksurfer');
