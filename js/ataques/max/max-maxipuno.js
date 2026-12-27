// Maxiataque · LUCHA · Maxipuño: su aura toma la forma de tres puños colosales que machacan al rival. Sube el Ataque.
// Usa js/ataques/max/_cine-max.js (herramientas mx… y motor de los gigantes) y js/ataques/z/_cine.js (herramientas z…).
maxEscena('max-fighting',{t:'fighting',c:['#8a1606','#ff6a2b','#ffd9a0'],golpe:2.7,dur:4.2,
 prepara(e){e.C=['#7a1204','#ff6a2b','#ffd9a0'];e.T=zTex('vena',[[0,'#ff6a2b',0],[.5,'#ff9a4d',.4],[.8,'#ffe2b0',1],[1,'#ffffff',1]]);e.G=zGrietas(16,240)},
 paso(e,t,dt,h){const g=e.tg,s=e.s,X=e.B.x,Y=e.B.y;if(e.libre)return;if(h(1.72)){zCorte(e,X,Y-40,1.35);zFlash(e,.4,'#ffd9a0')}
  if(t>1.72){g.x=X;g.y=Y;for(const[q,d]of[[1.94,s],[2.2,-s]]){const v=t-q;if(v>0&&v<.24){g.x=X+d*46*zSal(v/.12)*(1-zTr(v,.14,.24));g.tilt=d*.5*(1-zTr(v,.1,.24))}if(h(q)){zFlash(e,.35,'#ffffff');zTiembla(22);zRompe(X,Y+6,'fighting',1.2,4,70);zChispa(e,X,e.Bc.y,34,['#ff6a2b','#ffd9a0','#ffffff'],{v:520,s:4,an:d>0?0:PI,ab:1})}}}
  if(h(2.3)){zCam(e,X,Y-120,1.02,7)}if(t>2.44)zTiembla(6+14*zTr(t,2.44,2.7))},
 suelo(e,t){const X=e.B.x,Y=e.B.y+6;if(t>2.32&&t<2.7){const u=zTr(t,2.32,2.7);cx.fillStyle=`rgba(0,0,0,${.3+.5*u})`;cx.beginPath();cx.ellipse(X,Y,60+110*u,26+48*u,0,0,7);cx.fill()}if(t>=2.7)zPonGrietas(e.G,X,Y,zTr(t,2.7,2.92),['#ff6a2b','#ffe2b0'],1-zTr(t,3.4,4),8)},
 aire(e,t){const X=e.B.x,Y=e.B.y+6,cy=e.Bc.y,s=e.s;for(const[q,d]of[[1.94,s],[2.2,-s]]){const v=zTr(t,q-.2,q),w=t-q;if(v>0&&w<.3){const x=X-d*(lerp(430,62,v*v)+(w>0?50*w:0));mxPuno(x,cy,62,d>0?0:PI,e.C,w>0?1-zTr(w,.1,.3):1);if(w>0){zPua(X,cy,170*zSal(w/.1),13,'#ffffff',1-zTr(w,.04,.2),q*10|0,.9);TRF.ondaC(X,cy,230,zTr(w,0,.3),'#ff6a2b',16,1,30)}}}
  if(t>2.3&&t<3.05){const v=zEnt(zTr(t,2.36,2.7)),y=lerp(-260,Y-96,v);if(t<2.7)for(let i=0;i<8;i++){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.5*v;cx.fillStyle='#ffb27a';cx.fillRect(X+(i-3.5)*30,y-520,2+i%3*2,420);cx.restore()}mxPuno(X,y,122,PI/2,e.C,1-zTr(t,2.82,3.05))}
  if(t>=2.7){const u=t-2.7;mxEstalla(e,X,Y,u,this.c,e.T,t,1.12,{sinPilar:1});zPua(X,Y-30,320*zSal(zTr(u,0,.12)),18,'#ffffff',1-zTr(u,.04,.2),8,.7)}},
 pant(e,t){if(t<1||t>=1.72)return 0;const u=zTr(t,1,1.72),s=e.s;const P=mxPlano(e,t,this.c,{gx:150,h:400});const k=zSal(zTr(u,0,.35)),v=zEnt(zTr(u,.45,1));   // el puño viene hacia la cámara
  for(let i=0;i<3;i++){const a=t*5+i*2.1;mxPuno(P.x+Math.cos(a)*150*(1-v),P.y+60+Math.sin(a)*70*(1-v),34*k,a+PI/2,e.C,.85*(1-v))}
  if(v>0){const r=lerp(46,330,v);zVeloc(s>0?.18:PI-.18,'#ffe2b0',22,.8*v,{w:2});mxPuno(lerp(P.x,s*40,v),lerp(P.y+40,10,v),r,s>0?.12:PI-.12,e.C,1)}if(u>.9){cx.globalAlpha=zTr(u,.9,1);cx.fillStyle='#fff3dc';cx.fillRect(-460,-260,920,520)}return.22},
 impacto(e,x,y){e.tg.tilt=0;mxRompe(e,x,y,'fighting',this.c,{k:36,n:6})}});
