// DINAMAX, GIGAMAX y ETERNAMAX · la escena y el aspecto en combate. Va DESPUÉS de tera.js. Reglas en js/combate/ (dinamax.js, gigamax.js, eternamax.js).
// 1) El campo se ve a ras de suelo, el cielo se tiñe y las nubes giran encima del Pokémon. Un rayo de energía le cae encima.
// 2) Crece a golpes (uno, dos, tres): el suelo se agrieta, saltan rocas y la cámara tiene que retroceder para que quepa. En el tercero cambia de forma (Gigamax).
// 3) Plano de los pies a la cabeza, con las nubes pasando por delante.
// 4) El gigante entero sobre los árboles, con su rival diminuto delante. Ruge y sale su nombre.
// Cada mecánica es una paleta de PAL; el Eternamax cambia el campo por un vórtice en el vacío.
// En combate: nubes de tormenta que giran alrededor de su cabeza, relámpagos, llamas de energía, y al plantarse agrieta el suelo.
(()=>{
const{ARCO7,tr,sale,entra,bote,pico,rgba,mez,lienzo,silueta,medidas,cuadro,poke,rayos,sol,lineasVel,ondaC,cinta,part,dibujaPart,rotulo,frase,nombre,escena,tiembla,flash,listo,imgDe}=TRF;
const DUR=5.7,CAMBIO=2.3,GOLPE=[1.42,1.84,CAMBIO],P2=2.86,P3=3.78,RUGE=4.12;
const PAL={   // c = energía · cielo = de arriba al horizonte · nube y polvo = sombra, medio tono y luz · tit = rótulo · suelo = tinte del campo · haz = columna del cielo
 dinamax:{c:['#ff2d42','#ff7a83','#ffd6d6'],cielo:['#0a0205','#2b0410','#74101f','#ff5a3c'],nube:['#16030a','#6b0f22','#ff6f6a'],polvo:['#2b0d12','#7a3038','#ffb3a1'],tit:['#ff2d42','#ffe4e0','#ff2d42'],suelo:'#5c1020',haz:'#ff4a55'},
 gigamax:{c:['#ff2458','#f04bd0','#ffc9ec'],cielo:['#08010e','#270522','#720c44','#ff5566'],nube:['#130219','#650e4a','#ff74ae'],polvo:['#260c22','#7c3058','#ffb0c4'],tit:['#ff3d6e','#ffe0f6','#c65cff'],suelo:'#551038',haz:'#ff3f94'},
 eternamax:{c:['#ff1e6b','#8b3dff','#ffa3d6'],cielo:['#020006','#16022a','#4d0a55','#d81b66'],nube:['#0c0216','#43104f','#ff4f9a'],polvo:['#1a0828','#5a2468','#ff9ad0'],tit:['#ff1e6b','#ffd1ec','#8b3dff'],suelo:'#2a0838',haz:'#ff2f86',cosmos:1}};
const pal=A=>PAL[A.esc]||PAL.dinamax;
// ---- Nubes de tormenta: se calculan una vez con ruido de volutas (como coliflores) e iluminadas desde abajo ----
// nube(paleta de 3 colores, i) → nube suave para la escena · nube(…, i, true) → la misma en pixel art, para la arena
const _nb=new Map(),_vol=[];
function volutas(i){if(_vol[i])return _vol[i];const w=168,h=100,D=new Float32Array(w*h),E=new Float32Array(w*h);let s=71+i*389;const az=()=>{s=(s*16807)%2147483647;return s/2147483647},oct=[[30,.62],[15,.3],[7.5,.16]].map(([c,a])=>{const gw=Math.ceil(w/c)+3,gh=Math.ceil(h/c)+3,P=Array.from({length:gw*gh},()=>[az(),az()]);return{c,a,gw,gh,P}});
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0,v2=0;for(const o of oct){const X=x/o.c+1,Y=y/o.c+1,ix=X|0,iy=Y|0;let m=9;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const gx=ix+a,gy=iy+b;if(gx<0||gy<0||gx>=o.gw||gy>=o.gh)continue;const q=o.P[gx+gy*o.gw],dx=gx+q[0]-X,dy=gy+q[1]-Y,d=dx*dx+dy*dy;if(d<m)m=d}const q=o.a*(1-Math.min(1,Math.sqrt(m)));v+=q;if(o.c>10)v2+=q*1.17}
  const u=(x/w-.5)*2,z=(y/h-.54)*2;const f=.52-Math.pow(u*u*1.02+z*z*1.35,.8)*1.05;D[x+y*w]=v+f;E[x+y*w]=v2+f}   // E: sin el detalle fino, para la versión en píxeles
 return _vol[i]={w,h,D,E}}
function nube(C,i,pix){i=((i%5)+5)%5;const k=C.join()+i+(pix?'p':'');let L=_nb.get(k);if(L)return L;const V=volutas(i),e=pix?3:1,w=Math.floor(V.w/e),h=Math.floor(V.h/e),[os,me,lu]=C.map(TRF.rgb);L=lienzo(w,h);const g=L.getContext('2d'),I=g.createImageData(w,h),d=I.data,F=pix?V.E:V.D,at=(x,y)=>F[Math.max(0,Math.min(V.w-1,x|0))+Math.max(0,Math.min(V.h-1,y|0))*V.w];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x*e+(e>>1),Y=y*e+(e>>1),q=at(X,Y),al=pix?(q>.5?1:0):suave((q-.4)/.26);if(al<=0)continue;
  let l=clamp01(.2+(q-at(X+2,Y+7))*1.35+(q-at(X+1,Y+3))*1.25+(Y/V.h-.55)*.5);if(pix)l=Math.round(l*4)/4;const c=[0,1,2].map(n=>l<.5?lerp(os[n],me[n],l*2):lerp(me[n],lu[n],(l-.5)*2)),z=(x+y*w)*4;d[z]=c[0];d[z+1]=c[1];d[z+2]=c[2];d[z+3]=al*255}
 g.putImageData(I,0,0);L._k='nube'+k;_nb.set(k,L);return L}
// Vórtice: brazos de nubes que giran en 3D alrededor de (x,y). lado -1 = lo de detrás, 1 = lo de delante.
// o.hueco = a qué distancia de los lados del centro empiezan las de delante, para que no tapen la cabeza
function vortice(P,lado,x,y,r0,r1,t,o){o=o||{};const n=o.n||34,V=[];for(let i=0;i<n;i++){const u=(i+.5)/n,r=lerp(r0,r1,Math.pow(u,.8)),a=i*2.4+t*(o.v||1)*(1.5-u),z=Math.sin(a);if((z>=0)===(lado>0))V.push([Math.cos(a)*r,z*r*(o.k||.2),r,z,i])}
 V.sort((a,b)=>a[3]-b[3]);cx.save();cx.imageSmoothingEnabled=true;const A=o.a==null?1:o.a;for(const[X,Y,r,z,i]of V){const w=(o.s||1)*(84+r*.6)*(1+z*.16),al=o.hueco?suave((Math.abs(X)-o.hueco)/110):1;if(al<=.02)continue;cx.globalAlpha=A*al;cx.drawImage(nube(P.nube,i),x+X-w/2,y+Y-w*.31,w,w*.6)}cx.restore()}
// ---- El campo visto a ras de suelo: tiras de la imagen del campo en perspectiva, teñidas ----
const _cm=new Map();let _arb=null;
function campoTinte(P){const K=Campos.act.id+P.suelo;let L=_cm.get(K);if(L)return L;if(!(BG.complete&&BG.naturalWidth))return null;const w=400,h=225;L=lienzo(w,h);const g=L.getContext('2d'),q=BG.naturalWidth/800;g.drawImage(BG,70*q,93*q,660*q,293*q,0,0,w,h);   // sin la línea de fondo, que en perspectiva parece un fallo
 
 g.globalCompositeOperation='multiply';g.fillStyle=mez(P.suelo,'#ffffff',.28);g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';g.globalAlpha=.3;g.fillStyle=P.cielo[1];g.fillRect(0,0,w,h);if(_cm.size>24)_cm.clear();_cm.set(K,L);return L}
function arboles(){if(_arb)return _arb;const w=1240,h=90;_arb=lienzo(w,h);const g=_arb.getContext('2d');let s=5;const az=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(const[c,dy,k]of[['#3a0a18',-7,1],['#12030a',0,1]]){g.fillStyle=c;s=5;for(let x=-20;x<w+20;x+=16+az()*20){const r=(13+az()*15)*k,y=h-14-r*.9;for(const[a,b,q]of[[0,0,1],[-.7,.35,.72],[.7,.35,.72],[0,-.55,.62]]){g.beginPath();g.arc(x+a*r,y+b*r+dy,r*q,0,7);g.fill()}g.fillRect(x-3,h-24,6,24)}}
 g.fillStyle='#12030a';g.fillRect(0,h-14,w,14);return _arb}
const HOR=-34,PIE=8;   // horizonte y pies del Pokémon (en el escenario)
function terreno(A,P,Z,t){cx.save();cx.translate(0,PIE);cx.scale(Z,Z);cx.translate(0,-PIE);
 const g=cx.createLinearGradient(0,HOR,0,150);g.addColorStop(0,'#12030a');g.addColorStop(.12,P.suelo);g.addColorStop(1,'#070104');cx.fillStyle=g;cx.fillRect(-640,HOR,1280,240);
 const S=campoTinte(P);if(S){cx.imageSmoothingEnabled=true;const paso=2.6;for(let y=HOR+17;y<132;y+=paso){const z=(PIE-HOR)/(y+paso/2-HOR),v=112-(z-1)*74,dv=Math.max(.6,74*z/(y-HOR)*paso);if(v<0||v>=225)continue;const sw=Math.min(400,1280*z*.5),sx=200-sw/2,dw=sw/(z*.5);cx.drawImage(S,sx,Math.min(224,v),sw,dv,-dw/2,y,dw,paso+.6)}}
 const nb=cx.createLinearGradient(0,HOR+15,0,HOR+44);nb.addColorStop(0,'rgba(18,3,10,.95)');nb.addColorStop(1,'rgba(18,3,10,0)');cx.fillStyle=nb;cx.fillRect(-640,HOR+15,1280,30);
 cx.drawImage(arboles(),-620,HOR+18-90,1240,90);
 const f=cx.createLinearGradient(0,HOR-20,0,HOR+60);f.addColorStop(0,rgba(P.cielo[3],0));f.addColorStop(.42,rgba(P.cielo[3],.34));f.addColorStop(1,rgba(P.cielo[3],0));cx.fillStyle=f;cx.globalCompositeOperation='lighter';cx.fillRect(-640,HOR-20,1280,80);cx.restore()}
function cielo(P,t,luzC){const g=cx.createLinearGradient(0,-330,0,-10);P.cielo.forEach((c,i)=>g.addColorStop([0,.38,.78,1][i],c));cx.fillStyle=g;cx.fillRect(-640,-560,1280,560);if(luzC>0){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=luzC;cx.fillStyle=P.c[2];cx.fillRect(-640,-560,1280,560);cx.restore()}}
// Vacío con un disco de energía que gira (Eternamax)
function vacio(A,P,t,k){const g=cx.createRadialGradient(0,-110,10,0,-110,620);g.addColorStop(0,P.cielo[2]);g.addColorStop(.4,P.cielo[1]);g.addColorStop(1,P.cielo[0]);cx.fillStyle=g;cx.fillRect(-640,-560,1280,900);
 cx.save();cx.globalCompositeOperation='lighter';for(const e of A.est){const u=(e[4]+t*.16*k)%1,r=lerp(640,40,u),a=e[3]+u*2.2;cx.globalAlpha=Math.min(1,u*3)*(1-u)*.95;cx.strokeStyle=e[2]>1.8?P.c[2]:'#ffffff';cx.lineWidth=e[2];cx.beginPath();cx.moveTo(Math.cos(a)*r,-110+Math.sin(a)*r*.62);cx.lineTo(Math.cos(a-.05)*(r+22),-110+Math.sin(a-.05)*(r+22)*.62);cx.stroke()}
 for(let b=0;b<4;b++){const c=P.c[b%3];for(const[w,al]of[[26,.12],[9,.3],[2.5,.7]]){cx.globalAlpha=al*k;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=60;i++){const u=i/60,r=70+u*680,a=b*PI/2+t*1.5+u*6;cx.lineTo(Math.cos(a)*r,30+Math.sin(a)*r*.2)}cx.stroke()}}cx.restore();
 cx.save();cx.scale(1,.24);glow(0,120,330,P.c[0],.5*k);cx.restore()}
// ---- Grietas encendidas en el suelo ----
function creaGrietas(n,l){return Array.from({length:n},(_,i)=>{let a=i/n*PI*2+R(-.3,.3),x=0,y=0,P=[[0,0]],q=0;const L=l*R(.7,1.25);while(q<L){const d=R(12,26);q+=d;a+=R(-.5,.5);x+=Math.cos(a)*d;y+=Math.sin(a)*d;P.push([x,y*.24])}return P})}
function grietasSuelo(G,u,P,al){if(!G||u<=0)return;cx.save();cx.lineCap='round';for(const[w,c,a,m]of[[17,P.c[0],.2,'lighter'],[7.5,'#0a0205',1,'source-over'],[2.4,P.c[1],.85,'lighter']]){cx.globalCompositeOperation=m;cx.globalAlpha=a*al;cx.strokeStyle=c;
 for(const L of G){const n=Math.min(L.length-1,Math.ceil((L.length-1)*sale(u)));for(let i=0;i<n;i++){cx.lineWidth=w*(1-i/L.length*.82);cx.beginPath();cx.moveTo(L[i][0],PIE+L[i][1]);cx.lineTo(L[i+1][0],PIE+L[i+1][1]);cx.stroke()}}}cx.restore()}
// Polvo que sale despedido por el suelo a los dos lados
function polvo(A,n,v,s){for(let i=0;i<n;i++){const d=i%2?1:-1;A.pol.push({x:d*R(40,90),y:PIE+R(2,16),vx:d*R(.45,1)*v,vy:R(-16,-2),s:s*R(.55,1.05),l:R(.7,1.3),m:1.3,i:Math.floor(R(0,4))})}}
function dibujaPolvo(A,P){cx.save();for(const p of A.pol){const u=p.l/p.m;cx.globalAlpha=.6*Math.min(1,u*1.6);const w=p.s*(2.2-u);cx.drawImage(nube(P.polvo,p.i),p.x-w/2,p.y-w*.36,w,w*.5)}cx.restore()}
// Rocas que se levantan del suelo alrededor
function rocas(A,t,a){if(a<=0)return;for(const q of A.roc){const u=clamp01((t-q.t)/1.1);if(u<=0)continue;const y=PIE+q.z-q.h*sale(u)+Math.sin(t*2+q.f)*5;const S=rocaSpr(q.i%6),z=t*q.v+q.f;if(!S._k)S._k='roca'+q.i%6;roca(q.x,y,q.s,z,q.i,a);cx.save();cx.globalAlpha=.6*a;cx.translate(q.x,y);cx.rotate(z);cx.drawImage(silueta(S,'#4a0a1c'),-q.s,-q.s,q.s*2,q.s*2);cx.restore();glow(q.x,y+q.s*.7,q.s*1.1,pal(A).c[0],.4*a)}}
function rayoCielo(x,y0,x1,y1,P,w,a){relampago(x,y0,x1,y1,{n:11,amp:26,w:w*2.6,c:P.c[0],a:.5*a});relampago(x,y0,x1,y1,{n:11,amp:20,w,c:'#ffffff',a})}
// Llamas de energía que suben por detrás del cuerpo: lenguas que se mecen. dia = sobre el campo a plena luz (color opaco en vez de luz sumada)
function llamas(x,y,w,h,t,P,a,n,dia){if(a<=0)return;const spr=dia?humoSpr:glowSpr;cx.save();cx.globalCompositeOperation=dia?'source-over':'lighter';n=n||11;for(let i=0;i<n;i++){const f=(t*.75+i*.618)%1,k=((i+.5)/n-.5),X=x+k*w,H=h*(.62+.38*Math.abs(Math.sin(i*2.7)))*(1-Math.abs(k)*.7),q=w*(.15+.05*Math.sin(i*5));
  for(let j=0;j<3;j++){const g=f+j*.13;if(g>1)continue;const v=1-g,al=a*Math.sin(Math.min(1,g*1.15)*PI)*[.62,.5,.42][j],yy=y-H*g,xx=X+Math.sin(t*4.2+i*1.9+g*5)*w*.045*(1+g*2),rw=q*(.55+.6*v),rh=H*.34*(.7+.5*v);if(al<=.01)continue;cx.globalAlpha=al;cx.drawImage(spr(P.c[j<2?0:1]),xx-rw,yy-rh,rw*2,rh*2)}}cx.restore()}
// ---- Escena ----
const rivalDe=m=>mons.find(x=>x.side!==m.side&&!x.dead&&!(x.enter>0)&&TY[x.sprT||x.t]);
const def={dur:DUR,cambio:CAMBIO,fondo:'#160208',tono:A=>pal(A).c[0],brillo:A=>A.t>P2&&A.t<P3?.6:.7,
 inicia(A){A.pol=[];A.gri=[];A.gr1=creaGrietas(7,120);A.gr2=creaGrietas(9,210);A.gr3=creaGrietas(12,360);A.roc=Array.from({length:15},(_,i)=>({x:(i%2?1:-1)*R(70,330),z:R(-6,26),h:R(40,190),s:R(5,15),t:R(1.35,2.4),v:R(-1.6,1.6),f:R(0,7),i:i%6}));
  A.est=Array.from({length:80},()=>[0,0,R(.8,2.6),R(0,7),R(0,1)]);A.cs=Array.from({length:5},(_,i)=>({a:i/5*PI*2,v:R(1.05,1.35),w:R(9,14),dy:R(-6,6)}));A.riv=rivalDe(A.m);const G=A.gmx&&FORMA_OK[A.gmx.f];if(G&&listo(G.fi))medidas(G.fi)},
 paso(A,dt){const t=A.t,C=A.cam,P=pal(A),h=a=>t>=a&&t-dt<a,az=()=>P.c[Math.floor(R(0,3))];
  if((A.pre=(A.pre||0)+1)<=15){const i=A.pre-1;nube(i<5?P.nube:i<10?P.polvo:P.nube,i,i>=10)}   // las nubes se calculan una por fotograma durante la entrada (así no hay tirón)
  for(const p of A.pol){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.12,dt)}A.pol=A.pol.filter(p=>p.l>0);
  if(A.t<P2){C.z=1.02;C.y=0;C.g=0}else if(t<P3){C.z=1;C.g=(A.m.side?1:-1)*.05}else{C.g=0;C.z=1.07-.07*sale(tr(t,P3,P3+.6))+.03*tr(t,P3+.6,DUR)}
  // energía que acude de todas partes
  if(t>.45&&t<2.2&&(t<1.35||Math.random()<.3))for(let i=0;i<(A.lento?1:2);i++){const a=R(0,7),r=R(260,470);part(A,{k:Math.random()<.7?'r':'p',x:Math.cos(a)*r,y:-90+Math.sin(a)*r*.6,vx:-Math.cos(a)*R(90,220)+Math.sin(a)*130,vy:-Math.sin(a)*R(60,140)-Math.cos(a)*80,im:7,ix:0,iy:-60-60*tr(t,1.4,2.3),l:R(.5,.85),c:az(),s:R(2,4.5)})}
  if(t>1&&t<P2||t>P3)if(Math.random()<.8)part(A,{k:'p',x:R(-400,400),y:R(-10,70),vx:R(-14,14),vy:R(-150,-50),l:R(1,1.9),c:az(),s:R(1.4,3.4)});   // ascuas
  if(h(.98)){flash(A,.5,P.c[2],6);tiembla(A,15);polvo(A,8,180,70);for(let i=0;i<26;i++){const a=R(-PI,0);part(A,{k:'r',x:0,y:0,vx:Math.cos(a)*R(120,520),vy:Math.sin(a)*R(120,420),g:500,l:R(.4,.8),c:az(),s:R(2,4.5)})}}
  GOLPE.forEach((g,i)=>{if(h(g)){flash(A,[.22,.28,.85][i],P.c[2],[4,4,4][i]);tiembla(A,[13,17,26][i]);polvo(A,[10,14,22][i],[240,330,520][i],[80,110,150][i]);A.gu=g;for(let k=0;k<[14,20,40][i];k++){const a=R(-PI*.95,-PI*.05),v=R(160,[420,560,820][i]);part(A,{k:k%3?'r':'d',x:R(-40,40),y:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:560,l:R(.6,1.1),c:az(),s:R(2.5,5.5)})}}});
  if(h(P2)){flash(A,.8,P.c[2],5);A.pt=[]}if(h(P3)){flash(A,.8,'#ffffff',5);tiembla(A,9);A.pt=[]}
  if(t>P2&&t<P3)for(let i=0;i<2;i++)part(A,{k:'r',x:R(-430,430),y:R(-360,-200),vx:R(-20,20),vy:R(420,900),l:R(.4,.8),c:az(),s:R(2,4)});
  if(h(P2+.42)||h(P2+.1))A.rel=t;if(t>P3&&t<DUR&&Math.random()<.035)A.rel=t;if(t>1.1&&t<P2&&Math.random()<.04)A.rel=t;
  if(h(RUGE)){tiembla(A,20);A.rug=t;A.rel=t;flash(A,.3,P.c[1],3);polvo(A,16,460,130)}},
 dibuja(A,t){const P=pal(A),rl=A.rel!=null?Math.max(0,1-(t-A.rel)/.2):0;if(t<P2)medio(A,t,P,rl);else if(t<P3)subida(A,t,P,rl);else gigante(A,t,P,rl)},
 textos(A,t){const P=pal(A),n=nombre(A.m),et=A.esc==='eternamax',gm=A.esc==='gigamax';
  frase(et?`¡${n} absorbe toda la energía del campo!`:gm?`¡${n} libera su factor Gigamax!`:`¡${n} absorbe la energía Dinamax!`,t,.42,P2-.1,P.c[2]);
  if(t>RUGE+.02)rotulo(t-RUGE-.02,{grande:(et?`${n} Eternamax`:gm?`${n} Gigamax`:`${n} Dinamax`).toUpperCase(),chico:et?`¡${n} ha alcanzado el Eternamax!`:gm?`¡${n} se ha gigamaxizado!`:`¡${n} se ha dinamaxizado!`,cols:P.tit,claro:.1,fin:1-tr(t,DUR-.42,DUR-.2)})},
 fin(A){const m=A.m;if(m.dead)return;m.dmxCae=1;luz(m.x,m.y+6,pal(A).c[0],190,1)}};
// Tamaño del Pokémon en el plano medio: tres estirones
const altura=t=>{let h=112;const H=[164,222,276];GOLPE.forEach((g,i)=>{h=lerp(h,H[i],bote(tr(t,g,g+.32)))});return h};
function medio(A,t,P,rl){const Z=2.1-.55*bote(tr(t,GOLPE[0],GOLPE[0]+.4))-.3*bote(tr(t,GOLPE[1],GOLPE[1]+.4))-.25*bote(tr(t,GOLPE[2],GOLPE[2]+.45)),k=tr(t,.4,1.2),H=altura(t),des=t>=CAMBIO;
 if(P.cosmos)vacio(A,P,t,.5+.5*k);else{cielo(P,t,rl*.22);vortice(P,-1,0,-262+10*k,60,470,t,{n:40,v:.9+k,k:.2,s:1.1,a:k});glow(0,-250,240,P.c[0],.5*k+.3*rl);terreno(A,P,Z,t)}
 // haz de energía que baja del cielo
 const hz=tr(t,.95,1.05)*(1-tr(t,2.35,2.8));if(hz>0){const w=(58+16*Math.sin(t*22))*(1+.5*tr(t,1.4,2.3));cx.save();cx.globalCompositeOperation='lighter';for(const[q,c,a]of[[2.1,P.haz,.3],[1,P.c[0],.42],[.2,'#ffffff',.7]]){const G=cx.createLinearGradient(-w*q,0,w*q,0);G.addColorStop(0,rgba(c,0));G.addColorStop(.5,rgba(c,a));G.addColorStop(1,rgba(c,0));cx.globalAlpha=hz;cx.fillStyle=G;cx.fillRect(-w*q,-420,w*q*2,428)}cx.restore()}
 if(t<1.16&&t>.94)rayoCielo(R(-20,20),-330,0,-50,P,7,1-tr(t,1.02,1.16));if(rl>0&&t>1.16)rayoCielo(R(-300,300),-330,R(-340,340),-60,P,3,rl);
 // suelo: luz, ondas y grietas
 cx.save();cx.scale(1,.2);glow(0,PIE*5,130+H*.8,P.c[0],.35+.45*k);cx.restore();grietasSuelo(A.gr1,tr(t,GOLPE[0],GOLPE[0]+.3),P,1);grietasSuelo(A.gr2,tr(t,GOLPE[1],GOLPE[1]+.35),P,1);grietasSuelo(A.gr3,tr(t,GOLPE[2],GOLPE[2]+.4),P,1);
 if(t>.5&&t<1.42)for(let i=0;i<3;i++)ondaC(0,PIE,300*(1-(t*1.3+i/3)%1)+1,.5,P.c[i%3],4,.2);
 for(const g of[.98,...GOLPE])ondaC(0,PIE,260+H*1.2,tr(t,g,g+.55),P.c[1],20,.2,30);
 cx.save();cx.globalAlpha=.55;cx.fillStyle='#000';cx.beginPath();cx.ellipse(0,PIE,H*.42,H*.07,0,0,7);cx.fill();cx.restore();
 // cintas de energía alrededor
 const cu=l=>{if(t<.5||t>2.6)return;const al=tr(t,.5,.9)*(1-tr(t,2.3,2.6)),r=H*.62+90*(1-tr(t,.5,1.4));A.cs.forEach((c,i)=>cinta(l,{a:c.a-t*(4+tr(t,1,2.3)*5),v:c.v,r0:r*1.15,r1:r*.55,y0:PIE+c.dy,y1:-H*1.12+c.dy,w:c.w*(H/150),c:P.c[i%2],h:sale(tr(t,.5+i*.04,1.1+i*.04)),al:al*(l>0?.62:.8)}))};
 cu(-1);llamas(0,PIE+6,H*1.05,H*1.35,t,P,.75*tr(t,1,1.4));
 const im=des?A.im1||A.im0:A.im0,g=A.gu!=null?t-A.gu:9,sq=pico(t,GOLPE[0]-.14,GOLPE[0]-.02,GOLPE[0])+pico(t,GOLPE[1]-.14,GOLPE[1]-.02,GOLPE[1])+pico(t,GOLPE[2]-.16,GOLPE[2]-.02,GOLPE[2]),D=cuadro(im,H,H*1.5,96),lz=des?1-tr(t,CAMBIO+.12,CAMBIO+.5):tr(t,.98,1.12);
 poke(im,0,PIE,D,{viva:[[P.c[0],P.c[0],P.c[1],P.c[2],P.c[1]],t,des?0:lz*.96],luz:[des?'#ffffff':P.c[2],des?lz:Math.max(0,.8*(1-g/.22))],borde:[des?P.c[1]:'#ffffff',3+H*.012,des?.5:.35+.3*lz],ex:1+sq*.09-(g<.3?.05*Math.sin(g*30)*(1-g/.3):0),ey:1-sq*.12+(g<.3?.07*Math.sin(g*30)*(1-g/.3):0)});
 cu(1);rocas(A,t,1);dibujaPolvo(A,P);if(!P.cosmos)vortice(P,1,0,-292+10*k,120,470,t,{n:36,v:.9+k,k:.1,s:.95,a:k*.95,hueco:90+H*.42});dibujaPart(A);
 if(g<.16&&A.gu===CAMBIO)lineasVel(0,-120,200,40,'rgba(255,255,255,.6)',1-g/.16)}
// De los pies a la cabeza
function subida(A,t,P,rl){const u=tr(t,P2,P3),v=suave(u),im=A.im1||A.im0,D=cuadro(im,640,1000,18),M=medidas(im),alto=D*(M.y1-M.y0),s=A.m.side?-1:1;
 const g=cx.createLinearGradient(0,-330,0,130);g.addColorStop(0,P.cielo[0]);g.addColorStop(.55,mez(P.cielo[1],P.cielo[2],.5));g.addColorStop(1,P.cielo[2]);cx.fillStyle=g;cx.fillRect(-660,-560,1320,900);if(rl>0){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=rl*.3;cx.fillStyle=P.c[2];cx.fillRect(-660,-560,1320,900);cx.restore()}
 glow(0,-120,430,P.c[0],.55);rayos(0,-100,sol(13,t*.25,.06,.4),620,P.c[0],.35);
 const base=118+Math.max(0,alto-300)*v+20*v;   // la cámara sube: los pies se van por abajo
 cx.save();for(let i=0;i<7;i++){const f=(i*.37+t*.55)%1,w=300+i*30;cx.globalAlpha=.8;cx.drawImage(nube(P.nube,i),-520+((i*271)%900),-420+f*700,w,w*.6)}cx.restore();
 if(rl>0)rayoCielo(s*R(150,320),-340,s*R(120,380),130,P,6,rl);
 llamas(0,base+30,D*.8,520,t,P,.6,13);
 poke(im,0,base,D,{borde:[P.c[0],7,.75]});cx.save();cx.globalCompositeOperation='lighter';poke(im,0,base,D,{a:.16+.4*rl,soloLuz:1,luz:[P.c[0],1]});cx.restore();
 cx.save();for(let i=0;i<6;i++){const f=(i*.41+t*1.35)%1,w=420+i*40;cx.globalAlpha=.72;cx.drawImage(nube(P.nube,i+1),(i%2?120:-640)+((i*83)%130),-480+f*820,w,w*.6)}cx.restore();   // nubes que pasan por delante
 dibujaPart(A);lineasVel(0,-100,330,16,rgba(P.c[2],.35),.8)}
// Plano general
function gigante(A,t,P,rl){const s=A.m.side?-1:1,q=t-P3,im=A.im1||A.im0,r=A.rug?t-A.rug:-1,X=-s*46,ab=r>0?1+.16*pico(r,0,.12,.9):1,D=cuadro(im,258,400,11);
 if(P.cosmos){vacio(A,P,t,1);glow(X,-150,300,P.c[0],.5)}else{cielo(P,t,rl*.3);const y=-238;vortice(P,-1,X,y,70*ab,520*ab,t,{n:44,v:.75,k:.19,s:1.15});glow(X,y+12,250,P.c[0],.62+.3*rl);if(rl>0)rayoCielo(X+R(-330,330),-320,X+R(-360,360),-40,P,4,rl);terreno(A,P,1,t)}
 rayos(X,-150,sol(16,t*.16,.045,.5),560,P.c[0],.42*tr(q,.1,.6),0,90);
 cx.save();cx.scale(1,.2);glow(X,PIE*5,300,P.c[0],.7);cx.restore();cx.save();cx.translate(X,0);grietasSuelo(A.gr3,1,P,.9);cx.restore();
 cx.save();cx.globalAlpha=.6;cx.fillStyle='#000';cx.beginPath();cx.ellipse(X,PIE+2,140,20,0,0,7);cx.fill();cx.restore();
 if(r>0)for(let i=0;i<4;i++)ondaC(X,-190,620,tr(r,i*.09,.62+i*.09),i%2?P.c[1]:'#ffffff',16,1,90);
 llamas(X,PIE+8,D*.86,330,t,P,.85,13);
 const lat=r>0?pico(r,0,.09,.7):0;poke(im,X,PIE,D,{borde:[P.c[0],5+3*lat,.7],ex:1+.045*lat,ey:1+.055*lat});cx.save();cx.globalCompositeOperation='lighter';poke(im,X,PIE,D,{a:.1+.35*rl,soloLuz:1,luz:[P.c[1],1]});cx.restore();
 cx.save();cx.translate(X,0);rocas(A,t,1);dibujaPolvo(A,P);cx.restore();
 if(!P.cosmos)vortice(P,1,X,-286,150*ab,560*ab,t,{n:40,v:.75,k:.12,s:1.02,a:.96,hueco:175});
 // su rival, diminuto y de espaldas, mirando hacia arriba
 const o=A.riv&&TY[A.riv.sprT||A.riv.t],b=o&&(listo(o.bi)?o.bi:o.fi);if(listo(b)){const x=s*262,y=30,D2=cuadro(b,64,84,1.1),tem=r>0?R(-1.6,1.6)*Math.max(0,1-r):0;cx.save();cx.globalAlpha=.5;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,26,5,0,0,7);cx.fill();cx.restore();poke(b,x+tem,y,D2,{borde:[P.c[1],2,.6],luz:['#12030a',.42]})}
 dibujaPart(A);if(r>0&&r<.34)lineasVel(X,-190,190,46,'rgba(255,255,255,.6)',1-r/.34)}
escena('dinamax',def);escena('gigamax',def);escena('eternamax',def);
// ---- En combate ----
const palM=m=>PAL[m.etx?'eternamax':m.gmaxOn?'gigamax':'dinamax'];
// Sprite del gigante: el mismo, con un filo de luz roja por dentro del contorno y la cabeza iluminada por la tormenta. Se hace una vez.
const _gg=new Map();
function spriteDmx(im,P){const k=(im.src||im._k||'')+P.c[0];let L=_gg.get(k);if(L)return L;const n=im.naturalWidth||im.width,q=Math.max(1,n/96);L=lienzo(n,n);const g=L.getContext('2d');g.drawImage(im,0,0,n,n);
 const G=g.createLinearGradient(0,0,0,n);G.addColorStop(0,rgba(P.c[0],.42));G.addColorStop(.5,rgba(P.c[0],.06));G.addColorStop(1,rgba(P.c[0],.2));g.globalCompositeOperation='screen';g.fillStyle=G;g.fillRect(0,0,n,n);
 for(const[c,dx,dy,a]of[[P.c[0],2,2,.95],[P.c[1],-2,-1,.8]]){const f=lienzo(n,n),h=f.getContext('2d');h.drawImage(silueta(im,c),0,0,n,n);h.globalCompositeOperation='destination-out';h.drawImage(silueta(im,'#000000'),dx*q,dy*q,n,n);g.globalAlpha=a;g.drawImage(f,0,0)}
 g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(im,0,0,n,n);L.naturalWidth=n;L.naturalHeight=im.naturalHeight||n;L._k='dmx-'+k;if(_gg.size>30)_gg.clear();if(im.src||im._k)_gg.set(k,L);return L}
// Nubes de la tormenta alrededor de la cabeza, en pixel art como el campo. lado -1 = las de detrás, 1 = las de delante
function nubesArena(P,lado,y,k,a){const n=10,V=[];for(let i=0;i<n;i++){const b=i/n*PI*2+T*.55+(i%2)*.18,z=Math.sin(b),r=(i%2?27:37)*k;if((z>=0)===(lado>0))V.push([Math.cos(b)*r,z*r*.24+Math.sin(T*1.7+i*2)*1.2*k,z,i])}
 V.sort((p,q)=>p[2]-q[2]);cx.save();cx.globalAlpha*=a;cx.imageSmoothingEnabled=false;for(const[x,yy,z,i]of V){const w=(i%2?26:33)*k*(1+z*.14);cx.drawImage(nube(P.nube,i,true),x-w/2,y+yy-w*.3,w,w*.59)}cx.restore()}
{const d0=drawApi;drawApi=function(m){const k=m.dmxK||1;if(k<=1.001&&!m.dmx)return d0(m);
 const P=palM(m),o=TY[m.sprT||m.t],fi=o&&o.fi,bi=o&&o.bi,im=Math.sin(m.a)<-.6&&listo(bi)?bi:fi,ok=listo(im),M=medidas(ok?im:null),viv=m.dmx&&!m.dead,a=viv?clamp01((k-1)/1.4):0,Y=y=>16+(y-16)*k,cab=Y(-60+86*M.y0),pie=Y(-60+86*M.y1),an=86*(M.x1-M.x0)*k,al=pie-cab,rl=viv?Math.max(0,Math.sin(T*1.15+(m.side?2:0))-.93)/.07*(Math.sin(T*47)>0?1:.35):0;
 cx.save();cx.globalAlpha*=.34*clamp01(k-1);cx.fillStyle='#000';cx.beginPath();cx.ellipse(0,pie-2*k,an*.46,an*.15,0,0,7);cx.fill();cx.restore();
 if(viv){cx.save();cx.translate(0,pie);cx.scale(1,.34);aura(0,0,an*.8,an*.8,P.c[0],(.3+.08*Math.sin(T*4))*a);cx.restore();nubesArena(P,-1,cab-15*k,k,a);aura(0,pie-al*.45,an*.62,al*.66,P.c[0],(.2+.05*Math.sin(T*3))*a);llamas(0,pie,an*1.02,al*1.1,T,P,.46*a,9,true)}
 const S=ok&&m.dmx?spriteDmx(im,P):null;if(S)o.fi=o.bi=S;
 cx.save();cx.translate(0,16);cx.scale(k,k);cx.translate(0,-16);try{d0(m)}finally{cx.restore();if(S){o.fi=fi;o.bi=bi}}
 if(!viv)return;
 nubesArena(P,1,cab-17*k,k,a);
 if(rl>0){const x=an*.42*Math.sin(Math.floor(T*1.15/(PI*2)*3)*2.4+m.side);relampago(x,cab-8*k,x*.5+R(-14,14),cab+al*R(.3,.55),{n:7,amp:9,w:2.6,c:'#ffffff',a:.95*rl});glow(x,cab-10*k,24*k,P.c[2],.7*rl)}   // relámpago entre las nubes
 cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const f=(T*.34+i*.391)%1,x=Math.sin(i*4.7+Math.floor(T*.34+i*.391)*1.9)*an*.56+Math.sin(T*2+i)*4,s=1.6+i%3;cx.globalAlpha=Math.sin(f*PI)*.95*a;cx.drawImage(glowSpr(P.c[i%2]),x-s*2.4,pie-f*al*.95-s*2.4,s*4.8,s*4.8)}cx.restore();cx.globalAlpha=1}}
// Al volver del todo a la arena se planta: temblor, polvo, onda y el suelo se agrieta bajo sus pies
function pisada(m){const P=palM(m),y=m.y+16;shk=Math.max(shk,TRF.calma?3:17);cz=Math.max(cz,.08);onda(m.x,y,P.c[0],230);onda(m.x,y,'#ffffff',150);luz(m.x,y,P.c[0],210,.9);humo(m.x-55,y+4,'#8a7a5c',7,26);humo(m.x+55,y+4,'#8a7a5c',7,26);escombros(m.x,y,'#6b4529',18,330);chispas(m.x,y,P.c[1],22,420);
 if(typeof Terreno!=='undefined'){Terreno.impacto(m.x,y,'ground',1.5);for(let i=0;i<7;i++)Terreno.grieta(m.x,y,i/7*PI*2+R(-.3,.3),R(60,120))}}
// La energía se escapa de golpe: al acabarse (k = .8) o al caer derrotado (k = 1.5)
function estalla(m,P,k){const y=m.y-70;shk=Math.max(shk,TRF.calma?3:13*k);sfl=Math.max(sfl,TRF.calma?0:.22*k);sfc=P.c[0];for(let i=0;i<3;i++)onda(m.x+R(-12,12),y+R(-30,20),i===1?'#ffffff':P.c[i],(170+i*70)*k);destello(m.x,y,'#ffffff',130*k);luz(m.x,m.y+10,P.c[0],230*k,1);
 for(let i=0;i<4;i++)humo(m.x+R(-40,40),y+R(-60,60),i%2?P.nube[1]:P.nube[0],5,30*k);for(let i=0;i<70*k;i++){const a=R(0,7),v=R(80,520)*k;pt({x:m.x+R(-24,24),y:y+R(-60,60),vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:R(.5,1.2),c:P.c[i%3],s:R(3,8),g:1,sh:i%4?'v':'d',r:a,vr:R(-6,6)})}
 if(k>1&&typeof Terreno!=='undefined'){Terreno.impacto(m.x,m.y+14,'fire',2.2);escombros(m.x,m.y+10,'#6b4529',22,380)}}
{const f0=finDinamax;finDinamax=function(m,s){const P=m&&m.dmx&&!m.etx?palM(m):null;f0(m,s);if(P&&!m.dmx&&!s&&!m.dead)estalla(m,P,.8)}}
{const u0=upM;upM=function(m,dt){u0(m,dt);if(!m.dmx)return;if(m.dead){if(!m.dmxBum&&m.hp<=0){m.dmxBum=1;estalla(m,palM(m),1.5)}}else if(m.dmxCae&&m.dmxK>=DMX_CFG.escala-.02&&!MEGA_ANIM){m.dmxCae=0;pisada(m)}}}
TRF.dmx={PAL,nube,vortice,llamas,spriteDmx,estalla,pisada};
})();
