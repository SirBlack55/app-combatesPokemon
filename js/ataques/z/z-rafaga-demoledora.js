// Movimiento Z · LUCHA · Ráfaga Demoledora: lluvia de golpes y gancho final
// Tipo fighting. Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistra, zP, zMez...).
ZA.fighting={dur:1.6,golpe:1.15,flash:'#fed7aa',
 run(m,dt,s){zEmbiste(m,s,.1,.35,52);if(s.t>.35&&s.t<1.15){m.x+=R(-3,3);m.tilt=Math.sin(s.t*60)*.08}else m.tilt=0},
 up(e,dt){const t=e.t;if(t>.35&&t<1.12){e.tk=(e.tk||0)+dt;if(e.tk>.045){e.tk=0;const x=e.X+R(-26,26),y=e.Y+R(-26,22);vfx(x,y,Math.random()<.5?'punch':'kick','fighting');
   for(let i=0;i<5;i++)zP(x,y,R(-160,160),R(-160,160),.3,['#fb923c','#fde68a','#fff'][i%3],R(2,5),{g:1});shk=Math.max(shk,5)}}},
 draw(e){const t=e.t,o=e.o;if(t<.35||t>1.15)return;cx.globalAlpha=.6;   // puños borrosos
  for(let i=0;i<6;i++){const a=o.a+R(-.5,.5),d=R(20,55);cx.fillStyle=i%2?'#fdba74':'#fff7ed';cx.beginPath();cx.arc(o.x+Math.cos(a)*d,o.y-30+Math.sin(a)*d,R(7,12),0,7);cx.fill()}},
 impacto(e,g){blast(e.X,e.Y,'#fb923c',170);ring(e.X,e.Y,'#fff',120,.4,6);imp(e.X,e.Y,'fighting',3.5);vfx(e.X,e.Y,'punch','fighting');g.kx+=Math.cos(e.o.a)*320;g.ky+=Math.sin(e.o.a)*320}};
zRegistra('fighting');
