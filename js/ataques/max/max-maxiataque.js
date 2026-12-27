// Maxiataque · NORMAL · Maxiataque: da un pisotón que levanta el suelo; la onda cruza el campo y revienta en columnas de luz bajo el rival. Baja la Velocidad.
// Usa js/ataques/max/_cine-max.js (herramientas mx… y motor de los gigantes) y js/ataques/z/_cine.js (herramientas z…).
maxEscena('max-normal',{t:'normal',c:['#7a4a14','#ffb44d','#fff1cf'],golpe:2.35,dur:3.95,
 prepara(e){e.G=zGrietas(15,240);e.T=zTex('vena',[[0,'#ffb44d',0],[.5,'#ffd48a',.4],[.8,'#ffffff',1],[1,'#ffffff',1]]);const z=zAz(5);e.col=Array.from({length:9},(_,i)=>({a:i/9*PI*2+z(-.2,.2),r:z(70,170),t:z(.02,.34),w:z(26,58)}));e.og=q=>({x:lerp(e.A.x+e.s*40,e.B.x-e.s*20,q),y:lerp(e.Pie,e.B.y+6,q)})},
 paso(e,t,dt,h){const m=e.o;if(e.libre)return;if(h(.98))zCam(e,e.A.x+e.s*70,e.Pie-120,1.25,6);if(t>1&&t<1.42)m.z=95/e.KA*Math.sin(zTr(t,1,1.42)*PI);
  if(h(1.42)){m.z=0;zFlash(e,.45,'#fff1cf');zTiembla(30);zRompe(e.A.x+e.s*30,e.Pie-8,'ground',2,7,120);for(let i=0;i<8;i++)humo(e.A.x+R(-90,90),e.Pie,'#b9a27a',3,28);zTrozos(e,e.A.x+e.s*30,e.Pie-6,18,['#8a6a3c','#5b4020','#ffcf86'],{v:320,up:320,s:[5,14]});zCam(e,e.M.x,e.M.y+20,1.12,4)}
  if(t>1.42&&t<2.12){const q=zTr(t,1.42,2.12),p=e.og(q);zTiembla(8);if(e.px!=null)Terreno.surco(e.px,e.py,p.x,p.y,'ground',34,.6);e.px=p.x;e.py=p.y;escombros(p.x,p.y,'#6b4a28',2,330);TRF.part(e,{k:'r',x:p.x,y:p.y,vx:R(-90,90),vy:-R(160,420),g:700,l:.6,c:'#ffd48a',s:4})}
  if(h(2.12)){zCam(e,e.B.x,e.B.y-50,1.5,9)}if(t>2.12)e.tg.x=e.B.x+R(-2,2)},
 suelo(e,t){const X=e.B.x,Y=e.B.y+6;if(t>1.42&&t<2.35)for(let i=0;i<3;i++)zAnillo(e.A.x+e.s*20,e.Pie,560,zTr(t,1.42+i*.13,2.2+i*.13),i%2?'#fff1cf':'#ffb44d',26,.42);
  zPonGrietas(e.G,X,Y,t<2.35?.35*zTr(t,2.05,2.35):zTr(t,2.35,2.6)*.65+.35,['#ffb44d','#ffffff'],zTr(t,2.05,2.2)*(1-zTr(t,3.1,3.7)),7)},
 aire(e,t){const X=e.B.x,Y=e.B.y+6;if(t>1.42&&t<2.16)for(let i=0;i<8;i++){const q=zTr(t,1.42,2.12)-i*.055;if(q<=0)continue;const p=e.og(q),k=Math.sin(Math.min(1,(1-i/8))*PI*.5);mxLosa(p.x,p.y+i%2*10-5,(74-i*7)*k,34,e.s*(.35+.1*(i%3)),['#4a3216','#a37a45','#ffdf9f'],i+3,1)}
  if(t>=2.35){const u=t-2.35;for(const q of e.col)zPilar(X+Math.cos(q.a)*q.r,Y+Math.sin(q.a)*q.r*.45,q.w*(1-zEnt(zTr(u,q.t+.2,q.t+.6))),420,['#ffb44d','#fff1cf'],zTr(u,q.t,q.t+.05)*(1-zTr(u,q.t+.3,q.t+.65)),t+q.a,{n:6});mxEstalla(e,X,Y,u,this.c,e.T,t,1);zPua(X,Y-50,260*zSal(zTr(u,0,.14)),16,'#ffffff',1-zTr(u,.05,.24),5,.9)}},
 impacto(e,x,y){mxRompe(e,x,y,'normal',this.c,{n:7})}});
