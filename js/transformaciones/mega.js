// MEGAEVOLUCIÓN · la escena. Va DESPUÉS de _escena.js. Reglas en js/combate/megas.js.
// 1) La megapiedra se enciende en el pecho del Pokémon y desde el lado de su entrenador salen hilos de luz que se trenzan con los suyos.
// 2) Los hilos se vuelven cintas de colores que lo envuelven en espiral (unas pasan por detrás y otras por delante) y se queda en silueta de luz.
// 3) Se cierran en una esfera de energía que late cada vez más deprisa, se agrieta y deja escapar rayos.
// 4) Estalla en trozos que vuelan hacia la cámara y aparece la Mega, con un sol de rayos de colores detrás y su nombre en grande.
// La Regresión Primigenia (primigenia.js) usa esta misma escena con otros materiales (A.mat): magma para Groudon y océano para Kyogre.
(()=>{
const{ARCO7,tr,sale,entra,bote,pico,rgba,mez,silueta,cuadro,poke,rayos,sol,lineasVel,ondaC,cinta,trozos,pasoTrozos,dibujaTrozos,part,dibujaPart,rotulo,frase,nombre,escena,tiembla,flash,listo,medidas}=TRF;
const DUR=5.1,CAMBIO=3.05,CY=-104,RE=118;            // CY = altura del centro del Pokémon · RE = radio de la esfera
// ---- Materiales ----
const ARCO_MAT={cols:ARCO7,fondo:['#2a1055','#0d0626','#030108'],esfera:['#f5e1ff','#c79bff','#6a4be0','#1c1060'],halo:'#c4a5ff',luz:'#ffffff',trozo:i=>ARCO7[i%7],sol:['#ff9ad5','#8fd3ff'],tono:'#e9d5ff'};
const mat=A=>A.mat||ARCO_MAT;
// ---- La piedra: canica de cristal con una llama de dos colores dentro ----
function piedra(x,y,r,t,c1,c2){glow(x,y,r*2.6,c1,.55);cx.save();cx.translate(x,y);const g=cx.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,mez(c1,'#ffffff',.45));g.addColorStop(1,mez(c1,'#000000',.45));cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();
 cx.save();cx.clip();cx.rotate(t*2.2);for(const[s,c]of[[1,c2],[-1,'#ffffff']]){cx.fillStyle=c;cx.globalAlpha=.85;cx.beginPath();cx.moveTo(-r,0);cx.bezierCurveTo(-r*.3,-r*.9*s,r*.3,r*.9*s,r,0);cx.bezierCurveTo(r*.3,r*.35*s,-r*.3,-r*.35*s,-r,0);cx.fill()}cx.restore();
 cx.globalAlpha=.9;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-r*.35,-r*.45,r*.28,r*.16,-.6,0,7);cx.fill();cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.2;cx.beginPath();cx.arc(0,0,r,0,7);cx.stroke();cx.restore()}
// ---- Hilos trenzados del entrenador a la piedra ----
function hilos(A,t,d,h,a){if(h<=d||a<=0)return;const s=A.m.side?1:-1,M=mat(A),x0=s*470,y0=40,cX=s*230,cY=-250,N=34;cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';
 const P=(q,i)=>{const k=1-q,x=k*k*x0+2*k*q*cX,y=k*k*y0+2*k*q*cY+q*q*CY,am=(26*Math.sin(PI*q)+3)*Math.sin(q*9-t*11+i*PI*2/6),nx=.55,ny=.83;return[x+nx*am*s,y+ny*am]};
 for(let i=0;i<6;i++){const c=M.cols[i%M.cols.length],L=[];for(let j=0;j<=N;j++)L.push(P(lerp(d,h,j/N),i));
  for(const[w,col,al]of[[9,c,.28],[3.6,c,.95],[1.2,'#ffffff',.9]]){cx.globalAlpha=al*a;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();L.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()}}
 cx.restore();const c=P(h,0);glow(c[0],c[1],46,'#ffffff',a*.9)}
// ---- Esfera de energía: bandas de luz que giran retorcidas sobre una bola ----
function esfera(A,t,x,y,r,al){const M=mat(A),E=M.esfera;if(al<=0)return;const q=tr(t,2.3,3.02);glow(x,y,r*(1.7+.5*q),M.halo,(.4+.3*q)*al);cx.save();cx.translate(x,y);cx.globalAlpha=al;cx.beginPath();cx.arc(0,0,r,0,7);cx.save();cx.clip();
 const g=cx.createRadialGradient(-r*.28,-r*.34,r*.04,0,0,r*1.02);g.addColorStop(0,E[0]);g.addColorStop(.3,E[1]);g.addColorStop(.72,E[2]);g.addColorStop(1,E[3]);cx.fillStyle=g;cx.fillRect(-r,-r,r*2,r*2);
 const n=M.bandas||9,lim=v=>Math.max(-PI/2,Math.min(PI/2,v)),nor=v=>{v=(v+PI)%(PI*2);return(v<0?v+PI*2:v)-PI};
 for(let i=0;i<n;i++){const l0=i/n*PI*2+t*2.6,an=M.anchoBanda||.34,I=[],D=[],V=[];for(let j=0;j<=18;j++){const la=-PI/2+PI*j/18,l=nor(l0+la*1.5+Math.sin(la*3+t*2+i)*.16),q=Math.cos(la)*r,yy=Math.sin(la)*r;I.push([Math.sin(lim(l))*q,yy]);D.push([Math.sin(lim(l+an))*q,yy]);V.push(Math.abs(l)<PI/2)}
  cx.globalAlpha=al*(M.oscura?.9:.72);cx.fillStyle=M.cols[i%M.cols.length];cx.beginPath();I.forEach(p=>cx.lineTo(p[0],p[1]));for(let j=18;j>=0;j--)cx.lineTo(D[j][0],D[j][1]);cx.closePath();cx.fill();
  cx.globalAlpha=al*(M.oscura?.5:.8);cx.strokeStyle=M.oscura?M.luz:'#ffffff';cx.lineWidth=1.3;cx.beginPath();for(let j=0;j<19;j++)if(V[j])V[j-1]?cx.lineTo(I[j][0],I[j][1]):cx.moveTo(I[j][0],I[j][1]);cx.stroke()}
 // volumen: sombra abajo y luz por dentro, que crece hasta desbordarse
 const som=cx.createRadialGradient(-r*.3,-r*.35,r*.2,0,0,r);som.addColorStop(0,'rgba(0,0,0,0)');som.addColorStop(.7,rgba(E[3],.12));som.addColorStop(1,rgba(E[3],.7));cx.globalAlpha=al*(1-q*.8);cx.fillStyle=som;cx.fillRect(-r,-r,r*2,r*2);
 const den=cx.createRadialGradient(0,0,0,0,0,r);den.addColorStop(0,rgba(M.luz,.95));den.addColorStop(.35+.5*q,rgba(M.luz,.35+.45*q));den.addColorStop(1,rgba(M.luz,0));cx.globalAlpha=al*(.12+.88*q*q);cx.fillStyle=den;cx.fillRect(-r,-r,r*2,r*2);
 // borde encendido y brillo de cristal
 cx.globalCompositeOperation='lighter';const f=cx.createRadialGradient(0,0,r*.62,0,0,r);f.addColorStop(0,'rgba(255,255,255,0)');f.addColorStop(.82,rgba(M.halo,.3));f.addColorStop(1,'rgba(255,255,255,.8)');cx.globalAlpha=al*.8;cx.fillStyle=f;cx.fillRect(-r,-r,r*2,r*2);cx.restore();
 if(!M.oscura){cx.globalAlpha=al*.85;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-r*.4,-r*.52,r*.27,r*.11,-.62,0,7);cx.fill();cx.globalAlpha=al*.5;cx.beginPath();cx.ellipse(r*.42,r*.6,r*.16,r*.05,-.6,0,7);cx.fill()}cx.restore()}
// Grietas: caminos en zigzag desde el centro, con ramas; se guardan en fracciones del radio
function creaGrietas(){const L=[];const camino=(x,y,a,l,p)=>{const P=[[x,y]];let r=0;while(r<l){const d=R(.09,.17);r+=d;a+=R(-.55,.55);x+=Math.cos(a)*d;y+=Math.sin(a)*d;if(Math.hypot(x,y)>.98)break;P.push([x,y]);if(p&&Math.random()<.35)camino(x,y,a+(Math.random()<.5?1:-1)*R(.6,1.1),l*.4,0)}L.push({P,p,a})};
 const ox=R(-.12,.12),oy=R(-.1,.15);for(let i=0;i<9;i++)camino(ox,oy,i/9*PI*2+R(-.25,.25),1.1,1);return L}
function grietasLuz(A,x,y,r,u,al){if(u<=0||al<=0)return;const M=mat(A),G=[];cx.save();cx.lineCap='round';cx.lineJoin='round';
 for(const q of A.gr){const n=Math.max(2,Math.ceil(q.P.length*u*(q.p?1:.8)));if(q.p){const f=q.P[Math.min(n,q.P.length)-1];G.push([f[0],f[1]])}
  for(const[w,c,a,md]of[[9,M.halo,.5,'lighter'],[4.5,'#ffffff',1,'lighter']]){cx.globalCompositeOperation=md;cx.globalAlpha=a*al;cx.strokeStyle=c;cx.lineWidth=w*(q.p?1:.6)*(.5+.5*u);cx.beginPath();for(let i=0;i<Math.min(n,q.P.length);i++)cx.lineTo(x+q.P[i][0]*r,y+q.P[i][1]*r);cx.stroke()}}
 cx.restore();
 const an=G.map(g=>Math.atan2(g[1],g[0]));rayos(x,y,an.map((b,i)=>[b,.018+.022*u+.012*Math.sin(A.t*20+i*2)]),r*1.3+330*u,M.luz,.8*u*al,r*.6);rayos(x,y,an.map((b,i)=>[b+.13*Math.sin(i*4+A.t*3),.05+.03*u]),r*1.2+230*u,M.halo,.45*u*al,r*.6)}
// ---- Escena ----
const def={dur:DUR,cambio:CAMBIO,brillo:A=>A.t<CAMBIO?1:.35+.65*tr(A.t,CAMBIO+.3,CAMBIO+.8),fondo:'#0b0420',tono:A=>mat(A).tono,
 inicia(A){const M=mat(A),m=A.m;A.gr=creaGrietas();A.cs=Array.from({length:7},(_,i)=>({a:i/7*PI*2+R(-.2,.2),dy:R(-8,8),w:R(17,27),v:R(1.05,1.35),t0:.03*i}));
  A.est=Array.from({length:60},()=>[R(-440,440),R(-330,110),R(1,2.6),R(0,7),R(.2,1)]);A.im1p=FORMA_OK[A.f]&&listo(FORMA_OK[A.f].fi)?FORMA_OK[A.f].fi:null;if(A.im1p)medidas(A.im1p);A.tc=TCOL[(FORMA_OK[A.f]&&FORMA_OK[A.f].types||m.types)[0]]||'#ffffff'},
 paso(A,dt){const t=A.t,M=mat(A),C=A.cam,h=(a)=>t>=a&&t-dt<a;
  C.z=t<CAMBIO?1.02+.2*suave(tr(t,.4,2.9))-.1*entra(tr(t,2.9,CAMBIO)):1.34-.3*sale(tr(t,CAMBIO,CAMBIO+.5))+.05*tr(t,CAMBIO+.5,DUR);C.g=t<CAMBIO?Math.sin(t*1.7)*.012:-.02*(1-sale(tr(t,CAMBIO,CAMBIO+.7)));
  if(h(.42)||h(.98))tiembla(A,5);
  // chispas que suben con las cintas y luz que entra en la esfera
  if(t>1&&t<2.95&&!A.lento)for(let i=0;i<2;i++){const a=R(0,7),r=R(150,330);part(A,{k:'r',x:Math.cos(a)*r,y:CY+Math.sin(a)*r*.75,vx:-Math.cos(a)*R(260,460),vy:-Math.sin(a)*R(200,340),l:R(.35,.6),c:M.cols[Math.floor(R(0,M.cols.length))],s:R(2,4)})}
  if(t>1&&t<2.6&&Math.random()<.7)part(A,{k:'p',x:R(-120,120),y:R(-4,12),vx:R(-12,12),vy:R(-190,-70),l:R(.6,1.1),c:M.cols[Math.floor(R(0,M.cols.length))],s:R(1.6,3.6)});
  for(const l of[2.24,2.5,2.71,2.87])if(h(l)){tiembla(A,4+(l-2.2)*9);A.lat=t}
  if(t>2.3&&t<CAMBIO)A.cam.s=Math.max(A.cam.s,TRF.calma?0:(t-2.3)*5);
  if(h(CAMBIO)){flash(A,1,'#ffffff',5.5);tiembla(A,20);
   A.tz=trozos(A.lento?46:84,i=>{const a=R(0,PI*2),q=Math.sqrt(R(0,1)),x=Math.cos(a)*q,y=Math.sin(a)*q,z=Math.sqrt(Math.max(0,1-x*x-y*y))*(Math.random()<.75?1:-1),v=R(170,560);return{x:x*RE,y:CY+y*RE,z:z*RE*.6,vx:x*v+R(-40,40),vy:y*v-R(0,70),vz:z*v*R(.5,1.5),s:R(6,i%7==0?34:19),c:M.trozo(i),l:R(.9,1.9),cb:M.filoTrozo}});
   for(let i=0;i<70;i++){const a=R(0,7),v=R(180,760);part(A,{k:i%3?'r':'e',x:Math.cos(a)*110,y:CY+Math.sin(a)*110,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fr:.2,l:R(.5,1.2),c:i%4?M.cols[i%M.cols.length]:'#ffffff',s:R(2.5,6)})}}
  if(A.tz)pasoTrozos(A.tz,dt,M.gravedad||60);
  if(h(CAMBIO+.62)){tiembla(A,11);A.rug=t;for(let i=0;i<26;i++){const a=R(0,7);part(A,{k:'r',x:Math.cos(a)*70,y:CY+Math.sin(a)*70,vx:Math.cos(a)*R(300,620),vy:Math.sin(a)*R(300,620),fr:.3,l:R(.3,.6),c:i%2?A.tc:'#ffffff',s:R(2,4)})}}   // rugido
  if(t>CAMBIO+.2&&Math.random()<.5)part(A,{k:Math.random()<.5?'e':'p',x:R(-210,210),y:R(-10,20),vx:R(-10,10),vy:R(-120,-40),l:R(.9,1.6),c:Math.random()<.4?A.tc:M.cols[Math.floor(R(0,M.cols.length))],s:R(2,5)})},
 dibuja(A,t){const M=mat(A),F=M.fondo,des=t>=CAMBIO,u=t-CAMBIO;
  // fondo
  const g=cx.createRadialGradient(0,CY,20,0,CY,560);g.addColorStop(0,F[0]);g.addColorStop(.45,F[1]);g.addColorStop(1,F[2]);cx.fillStyle=g;cx.fillRect(-620,-520,1240,900);
  if(M.detras)M.detras(A,t);
  cx.save();cx.globalCompositeOperation='lighter';for(const e of A.est){const v=des?1+u*.35:1,x=e[0]*v,y=CY+(e[1]-CY)*v;cx.globalAlpha=e[4]*(.35+.65*Math.abs(Math.sin(t*2.2+e[3])));cx.fillStyle='#fff';cx.fillRect(x,y,e[2],e[2])}cx.restore();
  if(!des){const a=tr(t,1,2.6);rayos(0,CY,sol(14,t*.5,.05,.35),470,M.sol[0],.16*a);rayos(0,CY,sol(10,-t*.4,.04,.4),470,M.sol[1],.16*a);glow(0,CY,300,M.halo,.35*a+.12);const ap=entra(tr(t,2.86,CAMBIO));if(ap>0){cx.save();cx.globalAlpha=.8*ap;cx.fillStyle='#000';cx.fillRect(-620,-520,1240,900);cx.restore()}}
  else{const a=sale(tr(u,0,.35));   // sol de rayos de colores que gira detrás de la Mega
   const n=M.cols.length;for(let i=0;i<n;i++)rayos(0,CY,sol(4,t*.28+i/n*PI/2,.075,.2),580,M.cols[i],.62*a,0,70);rayos(0,CY,sol(18,-t*.22,.018,.3),580,'#ffffff',.42*a,0,90);glow(0,CY,260,M.halo,.5*a);glow(0,CY,170,A.tc,.3*a*tr(u,.3,.7))}
  // luz en el suelo
  cx.save();cx.scale(1,.22);glow(0,0,150+130*tr(t,.9,2.4),M.halo,des?.42:.3+.35*tr(t,.8,2));cx.restore();
  if(t>.9&&!des)for(let i=0;i<3;i++)ondaC(0,4,210,(t*1.1+i/3)%1,M.cols[(i*2+Math.floor(t*3))%M.cols.length],5,.24);
  if(M.antes&&!des)M.antes(A,t);if(des)M.emblema?M.emblema(A,t,u):anillo(A,t,u);
  if(A.rug){const v=t-A.rug;for(let i=0;i<3;i++)ondaC(0,CY,430,.12+.88*tr(v,i*.08,.5+i*.08),i%2?A.tc:'#ffffff',12)}
  // cintas de detrás
  const cu=tr(t,1,2.15),rr=lerp(168,104,suave(cu)),pinC=lado=>{if(t<1||t>2.45)return;const al=1-tr(t,2.15,2.45);A.cs.forEach((c,i)=>{const h=sale(tr(t,1+c.t0,1.55+c.t0)),d=entra(tr(t,1.9,2.45))*.5;cinta(lado,{a:c.a+t*(5+cu*5),v:c.v,r0:rr*(.8+.25*Math.sin(i*1.3)),r1:rr*(1.02-.16*Math.sin(i)),y0:12+c.dy,y1:-226+c.dy*2,w:c.w*(1-.25*cu),c:M.cols[i%M.cols.length],d,h,al})})};
  pinC(-1);
  // el Pokémon: normal → silueta con los colores corriendo → luz
  const lat=A.lat?Math.max(0,1-(t-A.lat)/.16):0;
  if(!des){const D=cuadro(A.im0,205,270,3.1),lz=tr(t,1.25,2),bl=tr(t,1.9,2.3),en=pico(t,.36,.5,.9);
   if(t<2.2)poke(A.im0,0,0,D,{viva:[M.cols,t,lz*.95],luz:['#ffffff',Math.max(bl*.85,en*.35)],borde:[M.cols[Math.floor(t*8)%M.cols.length],3+3*lz,.35+.65*lz],ey:1+lat*.03})}
  // piedra e hilos
  if(!M.sinPiedra&&t>.36&&t<1.3){const a=tr(t,.36,.48)*(1-tr(t,1.05,1.3)),r=14*bote(tr(t,.36,.56));rayos(0,CY+6,sol(7,t*1.4,.03,.5),170+40*Math.sin(t*9),'#ffffff',.34*a,10);M.cols.forEach((c,i)=>rayos(0,CY+6,[[t*.9+i/M.cols.length*PI*2,.06]],140,c,.6*a,10));if(r>0)piedra(0,CY+6,r,t,A.pc1||'#7b6dff',A.pc2||'#ff9f1c');const br=pico(t,.36,.46,.66);if(br>0)estrella4(0,CY+6,80*br,'#ffffff',a*br,t*1.5);estrella4(-r*.5,CY+6-r*.5,9+4*Math.sin(t*14),'#ffffff',a,0)}
  if(!M.sinHilos)hilos(A,t,entra(tr(t,1.02,1.38)),sale(tr(t,.46,.98)),1-tr(t,1.3,1.42));ondaC(0,CY,170,tr(t,.98,1.4),M.cols[4%M.cols.length],12);
  pinC(1);
  // esfera
  if(t>1.8&&!des){const a=tr(t,1.85,2.2),k=(.5+.5*bote(tr(t,1.85,2.3)))*(1+lat*.09)*(1-.2*entra(tr(t,2.93,CAMBIO)));esfera(A,t,0,CY,RE*k,a);
   const im=t>2.55&&A.im1p?A.im1p:A.im0;if(listo(im)){const D=cuadro(im,150,170,2.3)*k,s=silueta(im,M.oscura?'#ffd9a0':'#ffffff');cx.save();cx.globalAlpha=.55*a*(M.oscura?1:.8);const M2=medidas(im);cx.imageSmoothingEnabled=false;cx.drawImage(s,-D*M2.cx,CY+72*k-D*M2.y1,D,D);cx.restore()}   // la silueta de dentro cambia de forma
   grietasLuz(A,0,CY,RE*k,tr(t,2.3,3),a);if(lat>0)ondaC(0,CY,290,1-lat,M.halo,10)}
  // estallido
  if(des){ondaC(0,CY,660,tr(u,0,.55),'#ffffff',24,1,150);ondaC(0,CY,540,tr(u,.05,.75),M.cols[1%M.cols.length],20,1,140);ondaC(0,CY,440,tr(u,.1,.9),M.cols[4%M.cols.length],15,1,130);ondaC(0,6,560,tr(u,.03,.8),M.halo,16,.25,120);
   if(A.im1){const D=cuadro(A.im1,246,330,3.4)*(1+.3*(1-sale(tr(u,0,.32)))),r=A.rug?pico(t,A.rug,A.rug+.07,A.rug+.4):0,lz=1-tr(u,.16,.6);poke(A.im1,0,0,D,{luz:['#ffffff',lz],borde:[M.cols[Math.floor(t*6)%M.cols.length],4+2*lz,.5-.25*lz],ex:1+r*.05,ey:1+r*.06});
    const k=(M.contraste==null?.3:M.contraste)*(1-lz);if(k>0){cx.save();cx.globalCompositeOperation='multiply';poke(A.im1,0,0,D,{a:k,ex:1+r*.05,ey:1+r*.06});cx.restore()}}   // más color: el resplandor lo aclara
   if(A.tz)dibujaTrozos(A.tz,{cy:CY,opaco:M.opaco});if(u<.3)lineasVel(0,CY,150,44,'rgba(255,255,255,.75)',1-u/.3);if(A.rug&&t-A.rug<.28)lineasVel(0,CY,210,26,'rgba(255,255,255,.55)',1-(t-A.rug)/.28)}
  dibujaPart(A);if(M.delante)M.delante(A,t)},
 textos(A,t){const M=mat(A),m=A.m,n=nombre(m),suf=/-x$/.test(A.f)?' X':/-y$/.test(A.f)?' Y':/-z$/.test(A.f)?' Z':'';
  frase(M.frase?M.frase(A,n):A.piedra==='Megapiedra'?`¡${n} despierta todo su poder!`:`¡${n} reacciona a la ${A.piedra}!`,t,.42,CAMBIO-.05,M.colFrase);
  if(t>CAMBIO+.3)rotulo(t-CAMBIO-.3,{grande:(M.titulo?M.titulo(A,n):`Mega ${n}${suf}`).toUpperCase(),chico:M.sub?M.sub(A,n):`¡${n} ha megaevolucionado!`,cols:M.colTitulo||M.cols,fin:1-tr(t,DUR-.42,DUR-.2)})},
 fin(A){const m=A.m;if(m.dead)return;const M=mat(A);onda(m.x,m.y-34,M.halo,190);luz(m.x,m.y+6,M.halo,150,.8);shk=Math.max(shk,TRF.calma?2:8);for(let i=0;i<16;i++)chispas(m.x,m.y-34,M.cols[i%M.cols.length],2,360)}
};
// Aro prismático que gira detrás de la Mega (diseño propio): dos anillos y unas cuentas de luz
function anillo(A,t,u){const M=mat(A),a=sale(tr(u,.1,.55)),r=60+92*bote(tr(u,.08,.55)),n=M.cols.length;if(a<=0)return;cx.save();cx.translate(0,CY);cx.globalCompositeOperation='lighter';cx.lineCap='butt';
 for(let i=0;i<n;i++){const b=t*.9+i/n*PI*2;for(const[w,al]of[[17,.28],[7,.95]]){cx.globalAlpha=al*a;cx.strokeStyle=M.cols[i];cx.lineWidth=w;cx.beginPath();cx.arc(0,0,r,b,b+PI*2/n-.05);cx.stroke()}}
 cx.globalAlpha=.9*a;cx.strokeStyle='#fff';cx.lineWidth=1.8;cx.beginPath();cx.arc(0,0,r+13,0,7);cx.stroke();cx.setLineDash([5,11]);cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r+22,-t*.7,-t*.7+PI*2);cx.stroke();cx.setLineDash([]);
 cx.restore();for(let i=0;i<6;i++){const b=-t*1.3+i*PI/3;estrella4(Math.cos(b)*(r+13),CY+Math.sin(b)*(r+13),15,M.cols[i%n],a,t*2)}}
escena('mega',def);TRF.escenaMega=def;
// ---- Enganche: megaEvoluciona() y la Regresión Primigenia usan las escenas nuevas ----
const PIEDRA_COL=[['#7b6dff','#ff9f1c'],['#37d5ff','#ff4d6d'],['#3dfc8b','#ffe14d'],['#ff5ce1','#37d5ff'],['#ff9f1c','#7b6dff'],['#ff4d6d','#e0f2fe']];
{const e0=megaEvoluciona;megaEvoluciona=function(m){const r=e0(m),A=MEGA_ANIM;if(r&&A&&A.tipo==='mega'&&A.m===m){A.esc='mega';const c=TCOL[m.types[0]]||'#7b6dff',q=PIEDRA_COL[especieDe(m)%6];A.pc1=c;A.pc2=q[1]===c?q[0]:q[1]}return r}}
// ---- En combate: aro de colores que gira a sus pies y chispas que suben (los primigenios, de lava o de agua) ----
{const d0=drawApi;drawApi=function(m){const f=m.megaF;if(!f||m.dead||m.enter>0||m.dmxK>1.01||m.hide)return d0(m);const M=TRF.MAT&&TRF.MAT[f]||ARCO_MAT,z=m.z||0,n=M.cols.length;
 if(z<60){cx.save();cx.translate(0,5);cx.scale(1,.7);cx.lineCap='round';for(let i=0;i<n;i++){const b=T*1.15+i/n*PI*2,w=PI*2/n*.68;for(const[lw,al]of[[6,.28],[2.6,.95]]){cx.globalAlpha=al;cx.strokeStyle=M.cols[i];cx.lineWidth=lw;cx.beginPath();cx.arc(0,0,29.5,b,b+w);cx.stroke()}}cx.restore();cx.globalAlpha=1}
 if(m.invA!=null)cx.globalAlpha=m.invA;aura(0,-18-z,42,48,M.halo,.2+.07*Math.sin(T*3));d0(m);
 for(let i=0;i<7;i++){const v=T*.6+i*.143,u=v%1,j=Math.floor(v),x=Math.sin(j*3.1+i*2.3)*27,s=Math.sin(u*PI);if(s>.15)estrella4(x,10-z-u*76,8.5*s,M.cols[(i+j)%n],s,u*1.5)}cx.globalAlpha=1}}
})();
