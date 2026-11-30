// Movimiento Z exclusivo · Snorlax · Arrojo Intempestivo (pulverizing-pancake): salta altísimo y cae con todo su peso; la sombra crece sobre el rival
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['pulverizing-pancake']={t:'normal',dur:2,golpe:1.35,flash:'#fef3c7',
 run(m,dt,s){const tg=s.tg;if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}
  if(s.t<.4){m.sqz=.6*s.t/.4;return}m.sqz=0;
  if(s.t<1.35){const u=(s.t-.4)/.95;m.x=zMez(s.x0,tg.x,Math.min(1,u*1.3));m.y=zMez(s.y0,tg.y-4,Math.min(1,u*1.3));m.z=u<.55?520*zSuave(u/.55):520*(1-((u-.55)/.45)**2)}
  else{m.z=0;m.sqz=s.t<1.55?-.4:0}},
 up(e,dt){if(e.t<.45)for(let i=0;i<3;i++)zP(e.o.x+R(-40,40),e.o.y+8,R(-100,100),R(-120,-30),.6,'#d6c7a1',R(5,9),{gy:300})},
 draw(e){const t=e.t;if(t<.5||t>1.4)return;const u=Math.min(1,(t-.5)/.85);cx.globalAlpha=.25+.45*u;cx.fillStyle='#000';cx.beginPath();cx.ellipse(e.X,e.Y+40,40+90*u,14+30*u,0,0,7);cx.fill();
  if(t>1.1){cx.globalAlpha=.6;cx.strokeStyle='#fff';cx.lineWidth=3;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(e.X+i*30,e.Y-260);cx.lineTo(e.X+i*30,e.Y-120);cx.stroke()}}},
 impacto(e){blast(e.X,e.Y+30,'#fef3c7',260,70);ring(e.X,e.Y+40,'#a8a29e',320,1,16);ring(e.X,e.Y+40,'#fff',220,.6,8);imp(e.X,e.Y,'normal',5);shk=Math.max(shk,26);
  for(let i=0;i<46;i++)zP(e.X+R(-30,30),e.Y+40,R(-460,460),R(-420,-60),R(.6,1.3),['#a8a29e','#d6c7a1','#78716c'][i%3],R(5,11),{gy:700})}};
zRegistraX('pulverizing-pancake');
