// Movimiento Z exclusivo · Pikachu · Pikavoltio Letal (catastropika): se envuelve en electricidad, salta muy alto y cae con todo el cuerpo
// Usa las ayudas de js/ataques/z/_base.js (ZA, zRegistraX, zP, zMez...).
ZA['catastropika']={t:'elec',dur:1.8,golpe:1.12,flash:'#fef9c3',
 run(m,dt,s){const tg=s.tg;if(s.t<.45){m.sqz=.5*s.t/.45;m.x+=R(-2,2);m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),.2);return}
  if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y}m.sqz=0;
  if(s.t<.95){const u=(s.t-.45)/.5;m.x=zMez(s.x0,tg.x,u*.85);m.y=zMez(s.y0,tg.y,u*.85);m.z=260*Math.sin(u*PI/2);m.tilt=u*6}
  else if(s.t<1.12){const u=(s.t-.95)/.17;m.x=zMez(m.x,tg.x,u);m.y=zMez(m.y,tg.y-6,u);m.z=260*(1-u*u)}else{m.z=0;m.tilt=0}},
 up(e,dt){const o=e.o;for(let i=0;i<3;i++){const a=R(0,7);zP(o.x+Math.cos(a)*26,o.y-30-(o.z||0)+Math.sin(a)*26,R(-40,40),R(-40,40),.25,['#fde047','#fff','#facc15'][i],R(2,4))}},
 draw(e){const t=e.t,o=e.o;if(t>1.2)return;const X=o.x,Y=o.y-30-(o.z||0),r=34+Math.sin(t*40)*4;
  const g=cx.createRadialGradient(X,Y,4,X,Y,r*1.6);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(253,224,71,.6)');g.addColorStop(1,'rgba(250,204,21,0)');
  cx.globalAlpha=Math.min(1,t/.3);cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*1.6,0,7);cx.fill();cx.lineCap='round';
  cx.strokeStyle='#fef08a';cx.lineWidth=2.5;for(let i=0;i<6;i++){const a=R(0,7);zRayo(X,Y,X+Math.cos(a)*r*2.2,Y+Math.sin(a)*r*2.2,5,9)}
  if(t>.95){cx.globalAlpha=.6;cx.strokeStyle='#fde047';cx.lineWidth=10;cx.beginPath();cx.moveTo(X,Y-120);cx.lineTo(X,Y);cx.stroke()}},
 impacto(e){blast(e.X,e.Y+20,'#facc15',240,70);ring(e.X,e.Y+30,'#fff',280,.9,12);imp(e.X,e.Y,'elec',5);
  cx.save();for(let i=0;i<10;i++){const a=i/10*PI*2;zP(e.X,e.Y+30,Math.cos(a)*420,Math.sin(a)*200,.6,'#fde047',R(6,10),{g:1})}cx.restore()}};
zRegistraX('catastropika');
