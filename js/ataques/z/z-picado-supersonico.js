// Movimiento Z · VOLADOR · Picado Supersónico: sube por encima de las nubes y cae en picado más rápido que el sonido.
// Usa el motor y las herramientas de js/ataques/z/_cine.js.
zEscena('z-flying',{t:'flying',n:'Picado Supersónico',cat:'phy',golpe:2.55,dur:3.8,noche:['#174a78','#030a18'],luz:.45,sep:240,
 prepara(e){const z=zAz(11);e.N=Array.from({length:26},(_,i)=>({x:z(-460,460),y:z(-300,300),w:z(150,420),v:z(.5,1.6),i}));e.M2=Array.from({length:22},(_,i)=>({a:z(0,7),f:z(0,1),w:z(120,300),i}));e.pl=Array.from({length:30},()=>({a:R(0,7),v:R(90,340),r:R(0,7),y:R(-1,1)}))},
 final:e=>({x:e.B.x-e.s*66,y:e.B.y+6}),
 paso(e,t,dt,h){const m=e.o;if(e.libre)return;if(h(.38))zCam(e,e.A.x,e.A.y-46,2.2,6);if(t>.4&&t<.66)m.sqz=.7*zTr(t,.4,.58);
  if(h(.66)){m.sqz=0;zTiembla(11);zFlash(e,.3,'#dff1ff');zCam(e,e.A.x,e.A.y-120,1.7,8);zChispa(e,e.A.x,e.A.y,30,['#dff1ff','#ffffff','#93c5fd'],{v:420,ky:.45,s:3.5})}
  if(t>.66){m.z=Math.pow(zTr(t,.66,1),1.6)*560;if(t<1)for(let i=0;i<2;i++)TRF.part(e,{k:'r',x:e.A.x+R(-26,26),y:e.A.y-R(0,120),vx:0,vy:-R(300,700),l:.35,c:'#dff1ff',s:R(2,4)})}
  if(h(2.44)){m.z=0;m._zoc=1;zCorte(e,e.B.x,e.B.y-40,1.5)}},
 suelo(e,t){if(t>.66&&t<1.2)zAnillo(e.A.x,e.A.y+6,150,zTr(t,.66,1.05),'#dff1ff',14);if(t>=2.55){const u=t-2.55,a=1-zTr(u,.3,1);cx.save();cx.translate(e.B.x,e.B.y+6);cx.scale(1,.45);cx.globalCompositeOperation='lighter';for(let i=0;i<54;i++){const b=i/54*PI*2+Math.sin(i*5)*.05,r0=40+i%5*9,r1=lerp(r0,170+i%7*26,zSal(u/.3));cx.globalAlpha=a*.5;cx.strokeStyle=i%3?'#bfe3ff':'#ffffff';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(Math.cos(b)*r0,Math.sin(b)*r0);cx.lineTo(Math.cos(b+.12)*r1,Math.sin(b+.12)*r1);cx.stroke()}cx.restore()}},
 aire(e,t){const X=e.B.x,Y=e.B.y+6;if(t>.62&&t<1.05){const u=zTr(t,.66,1.05);zPilar(e.A.x,e.A.y+6,90*(1-u*.6),470,['#7cc4ff','#e8f5ff'],1-u,t)}
  if(t>2.44&&t<2.55){const w=t<2.495;zFrame(e,X,Y-40,w?['#04101f','#dff1ff','#ffffff','#0b3a66']:['#eef8ff','#0b3a66','#0b3a66','#0b3a66'],w?4:7)}
  if(t>=2.55){const u=t-2.55;zPilar(X,Y,150*(1-zEnt(zTr(u,.05,.4))),470,['#7cc4ff','#e8f5ff'],1-zTr(u,.18,.45),t,{n:26});zDomo(X,Y,190*zSal(u/.3),['#ffffff','#bfe3ff','#3f8fd6'],.85*(1-zTr(u,.1,.42)),t,{filo:'#ffffff',k:.7});
   // cuchillas de aire que salen girando
   for(let i=0;i<8;i++){const b=i/8*PI*2+u*2.6,r=60+330*zSal(u/.75),a=1-zTr(u,.35,.8);if(a>0)mediaLuna(X+Math.cos(b)*r,Y-26+Math.sin(b)*r*.45,b,34+u*34,16,i%2?'#dff1ff':'#8fceff',a*.9)}
   zAnillo(X,Y,380,zTr(u,0,.55),'#bfe3ff',30);zAnillo(X,Y,290,zTr(u,.09,.7),'#ffffff',14);TRF.ondaC(X,Y-40,260,zTr(u,0,.4),'#8fceff',14,1,20);zPolvo(X,Y,320,zTr(u,.04,1),['#3f5a4a','#9db8a8','#ffffff'],.7,28,104,90);
   for(const p of e.pl){const q=1-Math.pow(.1,u),x=X+Math.cos(p.a)*p.v*q,y=Y-30+Math.sin(p.a)*p.v*.5*q+u*u*26-40*Math.sin(Math.min(1,u)*PI)*p.y;cx.save();cx.globalAlpha=1-zTr(u,.7,1.25);cx.translate(x,y);cx.rotate(p.r+Math.sin(u*5+p.a)*.7);cx.fillStyle='#ffffff';cx.beginPath();cx.ellipse(0,0,11,3.4,0,0,7);cx.fill();cx.strokeStyle='#8fb4d8';cx.lineWidth=1;cx.beginPath();cx.moveTo(-11,0);cx.lineTo(11,0);cx.stroke();cx.restore()}}},
 pant(e,t){if(t<.98||t>=2.44)return;const m=e.o,s=e.s,CN=['#6f93b8','#c9dff2','#ffffff'];
  if(t<1.62){const u=zTr(t,.98,1.62),v=zSal(u);zFondoP(['#04122e','#0d4a94','#5fb4f2','#d8f0ff'],-230-300*(1-v),230+500*(1-v));   // subida
   const sy=-128;glow(150*s,sy,210,'#fff3c4',.9);TRF.rayos(150*s,sy,TRF.sol(14,t*.3,.03,.5),520,'#fff3c4',.35,0,30);cx.fillStyle='#ffffff';cx.globalAlpha=1;cx.beginPath();cx.arc(150*s,sy,27,0,7);cx.fill();
   for(const n of e.N)zNube(n.x,((n.y+ (1-Math.pow(1-u,2))*2100*n.v+3000)%760)-380,n.w,n.i,CN,.92);
   const y=lerp(330,-10,zSal(zTr(t,.98,1.42)))-8*Math.sin(zTr(t,1.42,1.62)*PI),H0=150;zVeloc(PI/2,'#ffffff',14,.5*(1-zTr(t,1.35,1.5)));cx.globalCompositeOperation='lighter';cx.globalAlpha=.55*(1-zTr(t,1.4,1.6));const g=cx.createLinearGradient(0,y,0,y+330);g.addColorStop(0,'#ffffff');g.addColorStop(1,'rgba(143,206,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(-26,y+20);cx.lineTo(26,y+20);cx.lineTo(9,y+330);cx.lineTo(-9,y+330);cx.fill();cx.globalCompositeOperation='source-over';
   zSpr(m,0,y,H0,{mira:s,borde:['#dff1ff',4,.8],rot:-s*.5*(1-zTr(t,1.4,1.55))});if(t>1.45)estrella4(20*s,y-26,150*zPico(t,1.45,1.53,1.62),'#ffffff',zPico(t,1.45,1.53,1.62),.4);return.25}
  // caída: el campo se acerca a toda velocidad
  const u=zTr(t,1.62,2.44),q=Math.pow(u,2.3),z=lerp(.42,3.4,q);zCampo(e.B.x,e.B.y-20,z,-s*.55*(1-u));cx.globalAlpha=.75*(1-q);cx.fillStyle='#0d4a94';cx.fillRect(-460,-260,920,520);cx.globalAlpha=1;
  cx.save();cx.rotate(-s*.55*(1-u));zSpr(e.tg,0,-14*z,86*z*.8,{mira:-s});cx.restore();
  for(const n of e.M2){const f=(n.f+t*1.7)%1,r=30+Math.pow(f,2.4)*620;zNube(Math.cos(n.a)*r,Math.sin(n.a)*r*.75,n.w*(.15+1.5*f*f),n.i,CN,.8*Math.sin(f*PI)*(1-zTr(t,2.2,2.44)))}
  TRF.lineasVel(0,0,130+120*(1-u),44,'rgba(255,255,255,.85)',.5+.5*u);
  // cono de vapor y anillos supersónicos
  const H0=lerp(330,150,zSal(u)),yy=lerp(60,-6,u);cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=(t*3.4+i/5)%1;cx.globalAlpha=.75*(1-f)*zTr(t,1.72,1.95);cx.strokeStyle=i%2?'#bfe3ff':'#ffffff';cx.lineWidth=16*(1-f)+2;cx.beginPath();cx.ellipse(0,yy,H0*(.28+f*1.35),H0*(.24+f*1.15),0,0,7);cx.stroke()}cx.restore();
  glow(0,yy,H0*.95,'#8fceff',.8*zTr(t,1.75,2.1));const o=TY[m.sprT||m.t],b=o&&o.bi&&o.bi.naturalWidth?o.bi:null;
  cx.save();cx.translate(R(-2,2)*u*2,yy+R(-2,2)*u*2);cx.rotate(PI+Math.sin(t*30)*.03);if(b){cx.imageSmoothingEnabled=false;const S=TRF.silueta(b,'#dff1ff');cx.globalCompositeOperation='lighter';cx.globalAlpha=.4;for(let i=0;i<8;i++)cx.drawImage(S,-H0/2+Math.cos(i*PI/4)*5,-H0/2+Math.sin(i*PI/4)*5,H0,H0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.drawImage(b,-H0/2,-H0/2,H0,H0)}else zSpr(m,0,0,H0,{mira:s});cx.restore();
  if(t>2.3){cx.globalAlpha=zEnt(zTr(t,2.3,2.44));cx.fillStyle='#ffffff';cx.fillRect(-460,-260,920,520)}return.3},
 impacto(e,x,y){zFlash(e,.5,'#ffffff');zCam(e,x,y-46,1.08,5);zTiembla(26);zRompe(x,y,'flying',2.6,8,130);zTrozos(e,x,y-10,24,['#6b4529','#5fae4a','#93623a'],{v:460,up:380,s:[4,12]});zChispa(e,x,y-30,40,['#dff1ff','#ffffff'],{v:720,ky:.5,s:3.5});feathers(x,y-30,14,260)}});
