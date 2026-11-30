// Movimiento Z · NORMAL · Carrera Arrolladora: carga y arrolla al rival a toda velocidad
// Tipo normal. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.normal={dur:1.5,golpe:.8,flash:'#fef3c7',
 run(m,dt,s){if(s.t<.45){m.sqz=.45*s.t/.45;m.x+=R(-1.5,1.5)}else m.sqz=0;zEmbiste(m,s,.45,.78,40)},
 up(e,dt){const o=e.o,t=e.t;if(t<.45){for(let i=0;i<3;i++)zP(o.x+R(-30,30),o.y+R(0,8),R(-40,40),R(-160,-60),.5,['#fef3c7','#fde68a','#fff'][i],R(2,4),{g:1})}
  else if(t<.8){for(let i=0;i<4;i++)zP(o.x+R(-10,10),o.y-20+R(-20,20),-Math.cos(o.a)*R(200,400),-Math.sin(o.a)*R(200,400),.3,'#fff',R(6,12),{sh:'k',r:o.a,vr:0});
   zP(o.x+R(-20,20),o.y+6,R(-60,60),R(-80,-20),.8,'#d6c7a1',R(5,9),{gy:60})}},
 draw(e){const t=e.t,o=e.o;if(t<.45||t>1)return;const a=Math.min(1,(1-t)*3);cx.globalAlpha=.55*a;cx.strokeStyle='#fff';cx.lineCap='round';
  for(let i=-2;i<=2;i++){cx.lineWidth=6-Math.abs(i)*2;cx.beginPath();cx.moveTo(o.x-Math.cos(o.a)*140+Math.sin(o.a)*i*9,o.y-30-Math.sin(o.a)*140-Math.cos(o.a)*i*9);cx.lineTo(o.x,o.y-30);cx.stroke()}},
 impacto(e,g){blast(e.X,e.Y,'#fef3c7',160);ring(e.X,e.Y+30,'#d6c7a1',200,.8,10);imp(e.X,e.Y,'normal',3.5);vfx(e.X,e.Y,'hit','normal');
  for(let i=0;i<30;i++)zP(e.X+R(-20,20),e.Y+30,R(-300,300),R(-380,-80),R(.6,1.2),['#a8a29e','#d6c7a1'][i%2],R(4,9),{gy:600});g.kx+=Math.cos(e.o.a)*260;g.ky+=Math.sin(e.o.a)*260}};
zRegistra('normal');
