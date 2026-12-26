// Movimiento Z · NORMAL · Carrera Arrolladora: coge impulso, rompe la barrera del sonido corriendo y se lo lleva todo por delante.
// Usa el motor y las herramientas de js/ataques/z/_cine.js.
zEscena('z-normal',{t:'normal',n:'Carrera Arrolladora',cat:'phy',golpe:2.1,dur:3.4,noche:['#4d3b1a','#090602'],luz:.5,sep:300,
 prepara(e){e.G=zGrietas(8,70);e.G2=zGrietas(12,170)},
 final:e=>({x:e.B.x+e.s*78,y:e.B.y+4}),
 paso(e,t,dt,h){const m=e.o,C=['#ffd66b','#fff3c4','#ffffff'];if(e.libre)return;
  if(h(.38))zCam(e,e.A.x+e.s*10,e.A.y-38,2.35,6);
  if(t>.4&&t<1){m.sqz=.55*zTr(t,.4,.6);m.x=e.A.x-e.s*16*zSal(zTr(t,.4,.7))+R(-1,1)*2*zTr(t,.5,1);for(let i=0;i<2;i++)zChispa(e,e.A.x-e.s*14,e.A.y+6,1,['#e8c98a','#fff3c4'],{an:e.s>0?PI+.35:-.35,ab:.35,v:330,s:4,l:.6});}
  for(const q of[.5,.68,.84])if(h(q)){zTiembla(6);ring(m.x,m.y+6,'#ffe9b0',46,.35,4)}
  if(h(1)){zTiembla(12);zFlash(e,.5,'#fff6da')}
  if(h(1.97))zCorte(e,e.B.x-e.s*10,e.B.y-36,1.75);
  if(t>1.97){m.x=e.B.x-e.s*56;m.sqz=0;zTiembla(9)}},
 suelo(e,t){if(t<1){zPonGrietas(e.G,e.A.x-e.s*14,e.A.y+7,zTr(t,.5,.8),['#ffcf5c','#fff0b8'],.8,2.6)}else if(t>=2.1){const u=t-2.1;zPonGrietas(e.G2,e.B.x,e.B.y+6,zTr(u,0,.25),['#ffb84d','#fff0c2'],1-zTr(u,.4,.95),5);
   const a=1-zTr(u,.1,.9);cx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){cx.globalAlpha=a*.7;cx.fillStyle=i%3?'#ffd98a':'#ffffff';const y=e.B.y+(i-4)*7,x0=e.A.x+e.s*(10+i%4*30);cx.beginPath();cx.moveTo(x0,y+Math.abs(i-4)*3);cx.lineTo(e.B.x+e.s*90,y-1.6);cx.lineTo(e.B.x+e.s*90,y+1.6);cx.fill()}}},
 aire(e,t){const X=e.B.x,Y=e.B.y+6;if(t<1){const a=zTr(t,.42,.7);zAura(e.o.x,e.A.y+12,84,118,t*1.8,['#ffb52e','#fff1b8'],.7*a,11);TRF.rayos(e.o.x,e.A.y-34,TRF.sol(11,t*1.2,.05,.4),190*a,'#ffe08a',.35*a,0,40);return}
  if(t>1.97&&t<2.1){const w=t<2.02;zFrame(e,X,Y-40,w?['#120a02','#ffffff','#120a02','#ff9d1f']:['#fff8e6','#1a0f04','#fff8e6','#ff7a1a'],w?4:9);return}
  if(t>=2.1){const u=t-2.1;zPua(X+e.s*20,Y-40,210*zSal(u/.2),17,'#ffffff',1-zTr(u,.06,.3),6,.85);zPua(X+e.s*20,Y-40,170*zSal(u/.22),15,'#ffb52e',.95*(1-zTr(u,.1,.36)),11,.85);
   zPolvo(X,Y,270,zTr(u,.03,1),['#4a3820','#9c8154','#fff0c8'],.85,28,112,60);zAnillo(X,Y,330,zTr(u,0,.55),'#ffd98a',24);zAnillo(X,Y,220,zTr(u,.06,.6),'#ffffff',12);TRF.ondaC(X,Y-36,250,zTr(u,0,.42),'#ffe9b0',16,1,20)}},
 pant(e,t){if(t<1||t>=1.97)return;const m=e.o,g=e.tg,s=e.s,u=zTr(t,1,1.97),v=1+u*1.6,X=lerp(e.A.x,e.B.x,u*.9);zCarrera(e,X,e.A.y-10,3.1-.5*u,'#2a1c06',.52);
  // el suelo corre: franjas de hierba y polvo
  for(let i=0;i<26;i++){const y=70+i%9*18,q=((i*173+t*1900*(.7+i%9*.09))%1100)-550;cx.globalAlpha=.35;cx.fillStyle=i%3?'#e9d29a':'#7a6234';cx.fillRect(-s*q-60,y,120+i%4*40,2+i%3)}
  zVeloc(s>0?PI:0,'#fff6dc',26,.55+.3*u,{hueco:30});
  const x=lerp(-150,40,zSal(zTr(t,1,1.5)))*s,y=26+Math.abs(Math.sin(t*26))*-12,H0=250+40*u;
  // onda de choque por delante
  cx.save();cx.translate(x+s*(96+Math.sin(t*50)*3),y-6);cx.scale(s,1);cx.globalCompositeOperation='lighter';for(const[k,c,a]of[[1.25,'#ff9d1f',.35],[1,'#ffd66b',.6],[.72,'#ffffff',.85]]){cx.globalAlpha=a*zTr(t,1.02,1.25);cx.fillStyle=c;cx.beginPath();cx.moveTo(64*k,0);cx.quadraticCurveTo(20,-120*k,-250*k,-172*k);cx.quadraticCurveTo(-60,-96*k,10,0);cx.quadraticCurveTo(-60,96*k,-250*k,172*k);cx.quadraticCurveTo(20,120*k,64*k,0);cx.fill()}cx.restore();
  for(let i=0;i<3;i++){const q=((t*3.2+i/3)%1);cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.8*(1-q);cx.strokeStyle=i?'#ffe08a':'#ffffff';cx.lineWidth=7*(1-q)+1;cx.beginPath();cx.ellipse(x-s*(q*430-60),y,24+q*34,90+q*110,0,0,7);cx.stroke();cx.restore()}
  for(let i=5;i>0;i--)zSil(m,x-s*i*34*v*.6,y+Math.sin(i+t*20)*4,H0,i%2?'#ffb52e':'#fff1b8',.34*(1-i/6),s,s*.12);
  zSpr(m,x,y,H0,{mira:s,rot:s*.13,borde:['#ffd66b',5,.75],luz:['#fff3c4',.18+.14*Math.sin(t*40)]});
  for(let i=0;i<9;i++){const q=(t*2.6+i*.37)%1;zNube(x-s*(60+q*420),y+96-q*30+Math.sin(i*3)*14,70+q*130,i,['#4a3820','#a88a58','#fff0c8'],.75*(1-q))}
  if(t>1.62){const w=zTr(t,1.62,1.97),bx=s*lerp(620,x*s+150,w*w);zSpr(g,bx,34,H0*.94,{mira:-s,luz:['#ffffff',.5*w]});TRF.lineasVel(bx,20,150,18,'rgba(255,255,255,.55)',w)}
  return.3},
 impacto(e,x,y){zFlash(e,.5,'#fff3d0');zCam(e,x+e.s*20,y-44,1.14,5);zTiembla(24);Terreno.surco(e.A.x,e.A.y,x,y,'normal',34,.95);zRompe(x,y,'normal',2.5,8,120);zTrozos(e,x,y-16,30,['#7a5a34','#a88a58','#4a3820','#5fae4a'],{v:480,up:360,s:[4,13]});zChispa(e,x,y-34,46,['#ffd66b','#ffffff'],{v:640,s:4})}});
