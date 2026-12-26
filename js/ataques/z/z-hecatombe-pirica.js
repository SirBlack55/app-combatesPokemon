// Movimiento Z · FUEGO · Hecatombe Pírica: junta un sol de llamas sobre su cabeza, lo lanza arrasando el campo y revienta en un hongo de fuego.
// Usa el motor y las herramientas de js/ataques/z/_cine.js.
zEscena('z-fire',{t:'fire',n:'Hecatombe Pírica',golpe:2.05,dur:3.7,noche:['#4a1206','#0a0201'],luz:.75,tras:.5,camFin:1.1,
 prepara(e){e.T1=zTex('vena',[[0,'#7f1d05',0],[.42,'#d9480f',.25],[.66,'#ff922b',.9],[.85,'#ffe066',1],[1,'#ffffff',1]]);e.T2=zTex('nube',[[0,'#3b0a02',.95],[.38,'#7c1d06',.75],[.55,'#c2410c',.15],[1,'#ff922b',0]]);
  e.G=zGrietas(10,95);e.G2=zGrietas(13,190);e.P0={x:e.A.x+e.s*44,y:e.A.y-124};e.Bc={x:e.B.x,y:e.B.y-34*e.K}},
 bola(e,t){const v=zTr(t,1.4,2.05),w=Math.pow(v,1.75),r=t<1.4?46*zSal(zTr(t,.42,1.2))*(1-.16*zPico(t,1.16,1.36,1.5)):lerp(42,74,w);
  return{x:lerp(e.P0.x,e.Bc.x,w)-e.s*16*zPico(t,1.18,1.36,1.5),y:lerp(e.P0.y,e.Bc.y,w)+Math.sin(t*8)*2-34*Math.sin(w*PI)*.35,r,v,w}},
 paso(e,t,dt,h){const m=e.o,C=['#ff6b1a','#ffb347','#ffe58a','#ffffff'];
  if(e.libre){const u=t-2.05;if(u<.9)zChispa(e,e.Bc.x+R(-60,60),e.B.y-R(0,90),2,['#ff7a1a','#ffd76b'],{v:90,up:150,k:'p',l:1.1,s:3,g:-40});return}
  const b=this.bola(e,t);
  if(h(.38))zCam(e,e.A.x+e.s*14,e.A.y-78,2.05,5);
  if(t>.42&&t<1.3){zChupa(e,b.x,b.y,2,C,{r0:70,r:190});m.x=e.A.x+R(-1,1)*1.6*zTr(t,.5,1.2);if(Math.random()<.5)TRF.part(e,{k:'p',x:e.A.x+R(-60,60),y:e.A.y+R(-6,14),vx:0,vy:-R(60,190),l:R(.5,.9),c:C[1],s:R(1.6,3.4)})}
  if(h(1.2))zTiembla(6);if(h(1.4)){zCam(e,(e.A.x+e.B.x)/2,e.M.y-6,1.3,5);zFlash(e,.35,'#ffd089');zTiembla(13);m.x=e.A.x-e.s*12;zAnillo;for(let i=0;i<14;i++)zChispa(e,e.P0.x,e.P0.y,1,C,{an:e.s>0?PI:0,ab:.7,v:420,s:4})}
  if(b.v>0){const gx=b.x,gy=lerp(e.A.y,e.B.y,b.w);if(e.gx!=null&&b.v<1){Terreno.surco(e.gx,e.gy,gx,gy,'fire',30+26*b.w,.55);humo(gx-e.s*20,gy-6,'#3b1a10',1,16)}e.gx=gx;e.gy=gy;zTiembla(3+7*b.w);
   for(let i=0;i<3;i++)TRF.part(e,{k:i?'p':'r',x:b.x-e.s*b.r*R(.2,1),y:b.y+R(-1,1)*b.r*.8,vx:-e.s*R(80,260),vy:R(-120,30),l:R(.35,.8),c:C[i],s:R(3,6)});zCam(e,lerp(e.M.x,e.B.x-e.s*26,b.w),e.M.y-4,1.3+.16*b.w)}},
 suelo(e,t){const b=t<2.05&&this.bola(e,t);if(t<2.05){zPonGrietas(e.G,e.A.x,e.A.y+7,zTr(t,.55,1.15),['#ff5a00','#ffcf70'],.95*(1-zTr(t,1.6,2)),4);
   if(b.r>2){cx.save();cx.translate(b.x,lerp(e.A.y,e.B.y,b.w)+4);cx.scale(1,.42);glow(0,0,b.r*3.2,'#ff7a1a',.8);cx.restore()}}
  else{const u=t-2.05;zPonGrietas(e.G2,e.B.x,e.B.y+6,zTr(u,0,.3),['#ff5a00','#ffcf70'],1-zTr(u,.6,1.2),6);cx.save();cx.translate(e.B.x,e.B.y+4);cx.scale(1,.45);glow(0,0,300,'#ff6a10',.95*(1-zTr(u,.5,1.4)));cx.restore()}},
 aire(e,t){const X=e.B.x,Y=e.B.y+6;if(t<2.05){const b=this.bola(e,t),c=zTr(t,.4,.7)*(1-zTr(t,1.4,1.6));zAura(e.A.x,e.A.y+12,92,120,t*1.3,['#ff5a10','#ffb84d'],.75*c,11);if(b.r<2)return;
   for(let i=0;i<3;i++){const a=t*6+i*2.1,k=1-((t*1.6+i/3)%1);if(t<1.35){cx.save();cx.translate(b.x,b.y);cx.rotate(a);cx.globalCompositeOperation='lighter';cx.globalAlpha=.8*(1-k)*zTr(t,.5,.8);cx.strokeStyle='#ff9a3c';cx.lineWidth=5*(1-k)+1;cx.beginPath();for(let j=0;j<14;j++){const q=j/13;cx.lineTo(Math.cos(q*2)*(b.r+110*k*(1-q)+4),Math.sin(q*2)*(b.r+110*k*(1-q)+4)*.8)}cx.stroke();cx.restore()}}
   zFlama(b.x,b.y,b.r*1.2,t,['#a81a04','#ee4a08','#ff9a22'],{amp:.62,cola:b.v>0?2.7*Math.min(1,b.v*3):0,ang:e.s>0?PI+.25*(1-b.w):-.25*(1-b.w),al:[.85,.9,.85],w:17});
   zBola(b.x,b.y,b.r,{base:['#ffd257','#ff8f1f','#e0480a'],tex:[[e.T2,1.15,-e.s*46,14,.95,'source-over'],[e.T1,.95,e.s*58,-30,.8]],limbo:'#b52604',luz:'#ffedb0',la:.55,lr:.62,filo:'#ff9a3c',halo:'#ff6a12',ha:.6,hr:2.3},t)}
  else{const u=t-2.05,R0=205*zSal(u/.42);zPilar(X,Y,170*(1-zEnt(zTr(u,.1,.5))),460,['#ff6a10','#ffd27a'],1-zTr(u,.25,.55),t);
   zHongo(X,Y+4,u-.1,1.12,['#1c0a07','#7a2410','#ffab57'],'#ff7a18',1-zTr(u,1.05,1.6));
   zDomo(X,Y,R0,['#fff3c8','#ff9d1f','#d93806'],1-zTr(u,.24,.62),t,{T:e.T1,tk:1.2,filo:'#ffe3a0',k:.92});
   zAnillo(X,Y,330,zTr(u,0,.6),'#ff8a2a',26);zAnillo(X,Y,250,zTr(u,.08,.75),'#ffd37a',14);zPolvo(X,Y,310,zTr(u,.16,1.3),['#1c0a07','#7a2c10','#ff9a4a'],.85,28,128,170)}},
 impacto(e,x,y){zFlash(e,.55,'#ffe9b8');zCam(e,x,y-66,1.06,5);zTiembla(24);zRompe(x,y,'fire',2.6,7,130);rastroFuego(e.o,x,y,x,y,{w:64,dura:8});zTrozos(e,x,y-20,34,['#2a1712','#5b2a16','#ff7a1a','#3b1d13'],{v:460,up:420,s:[4,15],cb:'#ff9a4a'});zChispa(e,x,y-30,60,['#ff7a1a','#ffd76b','#ffffff'],{v:620,s:4,l:1})}});
