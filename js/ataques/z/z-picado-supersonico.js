// Movimiento Z · VOLADOR · Picado Supersónico: sube hasta perderse de vista y cae en picado
// Tipo flying. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.flying={dur:1.7,golpe:1.22,flash:'#e0f2fe',
 run(m,dt,s){const t=s.t,g=s.tg;
  if(t<.55){m.z=zSuave(t/.55)*700;wind(m.x,m.y-m.z)}
  else if(t<1.02){m.z=700;if(g&&!g.dead){m.x+=(g.x-m.x)*Math.min(1,dt*8);m.y+=(g.y-12-m.y)*Math.min(1,dt*8)}}
  else if(t<1.22){m.z=700*(1-((t-1.02)/.2));m.tilt=.4}
  else{m.z=0;m.tilt=0}},
 up(e,dt){const o=e.o;if(e.t>1.02&&e.t<1.22)for(let i=0;i<4;i++)zP(o.x+R(-14,14),o.y-30-o.z+R(0,60),0,R(-60,-20),.35,'#fff',R(8,14),{sh:'k',r:PI/2,vr:0})},
 draw(e){const t=e.t,o=e.o;if(t>.55&&t<1.25){const u=Math.min(1,(t-.55)/.65);cx.globalAlpha=.35*u;cx.fillStyle='#000';cx.beginPath();cx.ellipse(e.X,e.Y+40,20+u*30,8+u*10,0,0,7);cx.fill()}
  if(t>1.0&&t<1.3){cx.globalAlpha=.7;const g=cx.createLinearGradient(o.x,o.y-30-o.z-200,o.x,o.y-30);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(224,242,254,.95)');
   cx.fillStyle=g;cx.beginPath();cx.moveTo(o.x-6,o.y-30-o.z-220);cx.lineTo(o.x+6,o.y-30-o.z-220);cx.lineTo(o.x+26,o.y-30-o.z);cx.lineTo(o.x-26,o.y-30-o.z);cx.fill()}},
 impacto(e,g){blast(e.X,e.Y+10,'#e0f2fe',170);ring(e.X,e.Y+34,'#fff',220,.8,10);feathers(e.X,e.Y,30,320);imp(e.X,e.Y,'flying',3.5);
  for(let i=0;i<24;i++)zP(e.X+R(-30,30),e.Y+34,R(-260,260),R(-300,-60),R(.6,1),'#a8a29e',R(4,8),{gy:600})}};
zRegistra('flying');
