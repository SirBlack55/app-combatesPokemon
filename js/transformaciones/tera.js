// TERACRISTALIZACIÓN · la escena y el aspecto en combate. Va DESPUÉS de tera-coronas.js. Reglas en js/combate/teracristal.js.
// 1) Un orbe de cristal vuela desde el lado del entrenador, se carga encima del Pokémon y descarga una columna de luz.
// 2) Del suelo brotan cristales del color del teratipo en cuatro oleadas (unos por detrás y otros por delante) hasta encerrarlo.
// 3) La luz recorre el cristal, que estalla en esquirlas con reflejos de arcoíris.
// 4) Aparece el Pokémon tallado en cristal y la corona de su teratipo se monta pieza a pieza sobre él.
// En combate: spriteTera(imagen, tipo) da el sprite de cristal (con un brillo que lo recorre) y la corona flota sobre su cabeza.
(()=>{
const{ARCO7,tr,sale,entra,bote,pico,rgb,rgba,mez,lienzo,silueta,medidas,cuadro,poke,rayos,sol,lineasVel,ondaC,trozos,pasoTrozos,dibujaTrozos,part,dibujaPart,rotulo,frase,nombre,escena,tiembla,flash,listo,imgDe}=TRF,mx=TeraCorona.mx;
const DUR=5.4,CAMBIO=2.95,CY=-104,OLA=[1.08,1.34,1.6,1.88];
const colT=t=>t==='stellar'?'#7dd3fc':mx(TRF.colorTipo(t),TRF.oscuroTipo(t),t==='normal'?.05:.22);
// ---- Cristales: prisma de tres caras con la punta tallada. Se pintan una vez por color ----
const _cr=new Map();
function cristal(c,i){const k=c+'|'+i;let L=_cr.get(k);if(L)return L;const w=130,h=380;L=lienzo(w,h);const g=L.getContext('2d'),D=mx(c,'#0a0f2e',.62),q=[.3,.36,.26,.4,.33][i],r=[.7,.76,.66,.8,.62][i],p=[.44,.56,.38,.6,.5][i],s=[96,62,104,70,88][i],b=9,
  X=[b,w*q,w*r,w-b],Y=[s,s*.72,s*.8,s*1.1],T0=[w*p,7],pol=(P,f)=>{g.fillStyle=f;g.beginPath();P.forEach(v=>g.lineTo(v[0],v[1]));g.closePath();g.fill()},
  v=(a,z)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,a);G.addColorStop(1,z);return G};
 g.lineJoin='round';g.lineWidth=9;g.strokeStyle='rgba(8,12,40,.5)';g.beginPath();[[X[0]+6,h],[X[0],Y[0]],T0,[X[3],Y[3]],[X[3]-6,h]].forEach(v=>g.lineTo(v[0],v[1]));g.closePath();g.stroke();
 pol([[X[0],Y[0]],[X[1],Y[1]],[X[1],h],[X[0]+6,h]],v(mx(c,'#ffffff',.5),mx(c,D,.3)));pol([[X[1],Y[1]],[X[2],Y[2]],[X[2],h],[X[1],h]],v(mx(c,'#ffffff',.12),mx(c,D,.6)));pol([[X[2],Y[2]],[X[3],Y[3]],[X[3]-6,h],[X[2],h]],v(mx(c,D,.38),mx(c,D,.95)));
 pol([[X[0],Y[0]],T0,[X[1],Y[1]]],mx(c,'#ffffff',.82));pol([[X[1],Y[1]],T0,[X[2],Y[2]]],mx(c,'#ffffff',.4));pol([[X[2],Y[2]],T0,[X[3],Y[3]]],mx(c,D,.12));
 // reflejos de dentro
 g.save();g.beginPath();[[X[0]+6,h],[X[0],Y[0]],T0,[X[3],Y[3]],[X[3]-6,h]].forEach(v=>g.lineTo(v[0],v[1]));g.closePath();g.clip();
 for(const[y0,al,a]of[[130,.26,40],[205,.14,22],[250,.18,52],[330,.09,30]]){pol([[X[1],y0+i*7],[X[2],y0-34+i*7],[X[2],y0-34+a+i*7],[X[1],y0+a+i*7]],`rgba(255,255,255,${al})`);pol([[X[0],y0-22],[X[1],y0+i*7],[X[1],y0+a*.6+i*7],[X[0],y0-22+a*.6]],`rgba(255,255,255,${al*.8})`)}g.restore();
 g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2.4;g.beginPath();for(const j of[1,2]){g.moveTo(T0[0],T0[1]);g.lineTo(X[j],Y[j]);g.lineTo(X[j],h)}g.moveTo(X[0],Y[0]);for(let j=1;j<4;j++)g.lineTo(X[j],Y[j]);g.stroke();
 g.lineWidth=3.4;g.beginPath();[[X[0]+6,h],[X[0],Y[0]],T0,[X[3],Y[3]],[X[3]-6,h]].forEach(v=>g.lineTo(v[0],v[1]));g.stroke();
 L._k='cristal-'+k;_cr.set(k,L);return L}
function siembra(cs){const L=[],mete=(o,n,x0,x1,l0,l1,a0,a1,z0,z1)=>{for(let i=0;i<n;i++){const s=i%2?1:-1,x=s*lerp(x0,x1,(Math.floor(i/2)+R(.1,.9))/Math.ceil(n/2)),l=R(l0,l1);L.push({o,x,z:R(z0,z1),l,w:l*R(.24,.3),an:s*R(a0,a1),t:OLA[o]+R(0,.14),v:L.length%5,c:cs[L.length%cs.length]})}};
 mete(0,12,130,250,58,112,.35,.8,-1,1);mete(1,10,80,165,110,170,.2,.42,-1.2,.9);mete(2,8,34,112,170,232,.06,.2,-1.4,-.4);mete(2,6,66,120,120,170,.1,.24,.5,1.2);
 for(const[x,l,a,z,w]of[[-66,206,-.13,.9,74],[66,196,.14,1,72],[-26,262,-.05,1.15,92],[32,244,.07,1.3,88],[2,176,.01,1.7,84]])L.push({o:3,x,z,l,w,an:a,t:OLA[3]+R(0,.12),v:L.length%5,c:cs[L.length%cs.length]});
 return L.sort((a,b)=>a.z-b.z)}
const crece=(q,t)=>bote(tr(t,q.t,q.t+.3));
function ponCristal(q,g,al,luzB){if(g<=0||al<=0)return;const S=cristal(q.c,q.v),v=Math.min(1,g),L=q.l*g;cx.save();cx.globalAlpha=al;cx.translate(q.x,q.z*22);cx.rotate(q.an);cx.imageSmoothingEnabled=true;cx.drawImage(S,0,0,130,380*v,-q.w/2,-L,q.w,L);
 if(luzB>0){cx.globalCompositeOperation='lighter';cx.globalAlpha=al*luzB;cx.drawImage(silueta(S,'#ffffff'),0,0,130,380*v,-q.w/2,-L,q.w,L)}cx.restore()}
function reflejo(q,g){if(g<=0)return;const S=cristal(q.c,q.v),v=Math.min(1,g),L=q.l*g*.42;cx.save();cx.globalAlpha=.2;cx.translate(q.x,q.z*22);cx.scale(1,-1);cx.rotate(q.an);cx.drawImage(S,0,0,130,380*v,-q.w/2,-L,q.w,L);cx.restore()}
// ---- Orbe de cristal que gira ----
function orbe(x,y,r,t,cs){glow(x,y,r*4.2,cs[0],.8);glow(x,y,r*2.2,'#ffffff',.7);cx.save();cx.translate(x,y);cx.rotate(t*2.4);const n=8,P=Array.from({length:n},(_,i)=>[Math.cos(i/n*PI*2)*r,Math.sin(i/n*PI*2)*r]);
 for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];cx.fillStyle=mez(cs[i%cs.length],'#ffffff',.35+.4*Math.abs(Math.sin(i*1.9+t*7)));cx.beginPath();cx.moveTo(0,0);cx.lineTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.closePath();cx.fill()}
 cx.strokeStyle='#fff';cx.lineWidth=1.4;cx.beginPath();P.forEach(p=>{cx.moveTo(0,0);cx.lineTo(p[0],p[1])});P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke();cx.restore()}
const viaje=(A,u)=>{const s=A.m.side?1:-1,k=1-u;return[k*k*s*460+2*k*u*s*250,k*k*-10+2*k*u*-400+u*u*-238]};
// ---- Sprite de cristal ----
// Base (una vez por sprite y tipo): el Pokémon conserva sus colores y encima lleva facetas talladas, unas del color del teratipo y otras de luz y
// sombra, más un filo iluminado. Luego, en cada fotograma, un brillo que lo recorre.
let _malla=null;
function malla(){if(_malla)return _malla;const n=192,luz=lienzo(n,n),tin=lienzo(n,n),lin=lienzo(n,n),g=luz.getContext('2d'),q=tin.getContext('2d'),e=lin.getContext('2d'),N=8,P=[];let s=11;const az=()=>{s=(s*16807)%2147483647;return s/2147483647};   // azar fijo: siempre las mismas facetas
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)P.push([(i+(j%2?.5:0)+(az()-.5)*.6)*n/N-8,(j+(az()-.5)*.6)*n/N]);
 const tri=(c,t)=>{c.beginPath();t.forEach(p=>c.lineTo(p[0],p[1]));c.closePath()};e.strokeStyle='#ffffff';e.lineWidth=1.3;e.lineJoin='round';
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=P[j*(N+1)+i],b=P[j*(N+1)+i+1],d=P[(j+1)*(N+1)+i],f=P[(j+1)*(N+1)+i+1];for(const t of j%2?[[a,b,f],[a,f,d]]:[[a,b,d],[b,f,d]]){
   const x=(t[0][0]+t[1][0]+t[2][0])/3/n-.5,y=(t[0][1]+t[1][1]+t[2][1])/3/n-.5,v=clamp01(.5-x*.4-y*.5+(az()-.5)*.95),w=v*255|0;
   g.fillStyle=`rgb(${w},${w},${w})`;tri(g,t);g.fill();q.fillStyle=`rgba(255,255,255,${(.12+.8*Math.pow(az(),1.6)).toFixed(2)})`;tri(q,t);q.fill();tri(e,t);e.stroke()}}
 return _malla={luz,tin,lin}}
const _base=new Map();
function baseCristal(im,t){const k=(im.src||im._k||'')+'|'+t;let B=_base.get(k);if(B)return B;const w=im.naturalWidth||im.width,n=192,M=malla(),as=t==='stellar',c=as?'#7dd3fc':mx(TRF.colorTipo(t),TRF.oscuroTipo(t),t==='normal'?0:.12),B0=lienzo(n,n),g=B0.getContext('2d');
 const pin=(h,a)=>{if(as){const G=h.createLinearGradient(0,0,n,n);ARCO7.forEach((x,i)=>G.addColorStop(i/6,x));h.fillStyle=G}else h.fillStyle=a||c;h.fillRect(0,0,n,n)};
 g.imageSmoothingEnabled=w>200;g.drawImage(im,0,0,n,n);
 const T1=lienzo(n,n),h=T1.getContext('2d');h.drawImage(M.tin,0,0);h.globalCompositeOperation='source-in';pin(h);   // facetas del color del teratipo
 g.globalAlpha=.62;g.drawImage(T1,0,0);
 g.globalCompositeOperation='overlay';g.globalAlpha=.8;g.drawImage(M.luz,0,0);
 g.globalCompositeOperation='screen';g.globalAlpha=.16;pin(g);
 const L1=lienzo(n,n),l=L1.getContext('2d');l.drawImage(M.lin,0,0);l.globalCompositeOperation='source-in';l.fillStyle=as?'#ffffff':mx(c,'#ffffff',.6);l.fillRect(0,0,n,n);g.globalAlpha=.42;g.drawImage(L1,0,0);
 const filo=(col,dx,dy,a)=>{const q=lienzo(n,n),z=q.getContext('2d');z.imageSmoothingEnabled=w>200;z.drawImage(silueta(im,col),0,0,n,n);z.globalCompositeOperation='destination-out';z.drawImage(silueta(im,'#000000'),dx,dy,n,n);g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(q,0,0)};
 filo('#ffffff',3,3,.85);filo(as?'#f0abfc':c,-4,-4,.9);
 g.globalCompositeOperation='destination-in';g.globalAlpha=1;g.drawImage(im,0,0,n,n);
 B0.naturalWidth=n;B0.naturalHeight=n;B0._k='tera-'+k;if(_base.size>40)_base.clear();if(im.src||im._k)_base.set(k,B0);return B0}
const _viv=[];let _nv=0;
function conBrillo(B,b){const n=192;_nv=(_nv+1)%6;let c=_viv[_nv];if(!c){c=_viv[_nv]=lienzo(n,n);c.naturalWidth=n;c.naturalHeight=n}const g=c.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(B,0,0);if(b>0&&b<1){g.globalCompositeOperation='source-atop';const p=-60+b*330,G=g.createLinearGradient(p-46,0,p+46,44);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.42,'rgba(255,255,255,.18)');G.addColorStop(.5,'rgba(255,255,255,.92)');G.addColorStop(.58,'rgba(255,255,255,.18)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,n,n)}return c}
spriteTera=function(im,t,b){if(!listo(im))return null;try{return conBrillo(baseCristal(im,t),b==null?(T*.42)%1.7:b)}catch(e){return null}};
// Dónde va la corona: encima de lo más alto del sprite. D = tamaño del cuadro, pies en (0,0)
const cabeza=(im,D)=>{const M=medidas(im);return{x:D*(M.tx*.55+M.cx*.45-M.cx),y:-D*(M.y1-M.y0)}};
// ---- Escena ----
const cols=A=>A.cs;
escena('tera',{dur:DUR,cambio:CAMBIO,fondo:'#020617',tono:A=>A.c,brillo:A=>A.t<CAMBIO?.75-.45*tr(A.t,1.8,2.2)+.6*tr(A.t,2.7,CAMBIO):.3+.14*pico(A.t,CAMBIO+.3,CAMBIO+.9,4.3),
 inicia(A){const t=A.tt,as=t==='stellar',c=colT(t);A.c=as?'#7dd3fc':TRF.colorTipo(t);A.cs=as?ARCO7:[c,mx(c,'#ffffff',.25),TRF.acentoTipo(t)||mx(c,TRF.oscuroTipo(t),.4)];A.cr=siembra(as?ARCO7:A.cs);A.sem=A.m.x;A.est=Array.from({length:70},()=>[R(-430,430),R(-320,-44),R(.8,2.4),R(0,7),R(.2,1)]);
  A.ac=TRF.acentoTipo(t);A.os=mx(as?'#1e1b4b':c,'#030617',A.ac?.82:.72)},
 paso(A,dt){const t=A.t,C=A.cam,h=a=>t>=a&&t-dt<a;
  C.z=t<CAMBIO?1.03+.03*suave(tr(t,.9,2.1))+.07*suave(tr(t,2.1,2.9)):1.22-.18*sale(tr(t,CAMBIO,CAMBIO+.55))+.05*tr(t,CAMBIO+.55,DUR);C.y=t<CAMBIO?-6*suave(tr(t,1,2.2)):6*suave(tr(t,CAMBIO+.4,CAMBIO+.9));
  const az=()=>A.cs[Math.floor(R(0,A.cs.length))];
  if(t>.36&&t<.98){const p=viaje(A,sale(tr(t,.36,.86)));for(let i=0;i<2;i++)part(A,{k:i?'e':'p',x:p[0]+R(-6,6),y:p[1]+R(-6,6),vx:R(-30,30),vy:R(10,70),l:R(.4,.8),c:i?'#ffffff':az(),s:R(2,5)})}
  if(h(.98)){flash(A,.45,A.c,4);tiembla(A,7);for(let i=0;i<34;i++){const a=R(0,7),v=R(120,420);part(A,{k:i%2?'d':'e',x:0,y:-238,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fr:.25,g:90,l:R(.5,1),c:i%3?az():'#ffffff',s:R(2.5,5)})}}
  OLA.forEach((o,i)=>{if(h(o)){tiembla(A,6+i*3);const r=[230,160,120,80][i];for(let k=0;k<22;k++){const s=Math.random()<.5?-1:1;part(A,{k:k%3?'d':'e',x:s*R(r*.4,r),y:R(-6,10),vx:s*R(20,190),vy:-R(120,420),g:620,l:R(.5,1),c:k%4?az():'#ffffff',s:R(2,4.5)})}}});
  for(const l of[2.32,2.58,2.78,2.9])if(h(l)){A.lat=t;tiembla(A,4+(l-2.2)*7)}
  if(t>2.4&&t<CAMBIO)C.s=Math.max(C.s,TRF.calma?0:(t-2.4)*7);
  if(h(CAMBIO)){flash(A,1,'#ffffff',5);tiembla(A,20);const L=A.cr,n=A.lento?52:104;
   A.tz=trozos(n,i=>{const q=L[(i*7)%L.length],u=R(.1,1),x=q.x+Math.sin(q.an)*q.l*u,y=q.z*22-Math.cos(q.an)*q.l*u,a=Math.atan2(y-CY,x)+R(-.3,.3),v=R(150,620);return{x,y,z:q.z*40,vx:Math.cos(a)*v,vy:Math.sin(a)*v-R(20,120),vz:R(-160,560),s:R(8,i%6==0?40:22),c:i%4==0?ARCO7[i%7]:A.cs[i%A.cs.length],l:R(1,2)}})}
  if(A.tz)pasoTrozos(A.tz,dt,130);
  if(t>CAMBIO+.1&&Math.random()<.75)part(A,{k:'e',x:R(-330,330),y:R(-330,-60),vx:R(-14,14),vy:R(14,46),l:R(1,1.9),c:Math.random()<.35?ARCO7[Math.floor(R(0,7))]:'#ffffff',s:R(2.5,6)});   // purpurina que cae
  if(h(4.02)){flash(A,.32,'#ffffff',3);tiembla(A,5);const k=A.cab||{x:0,y:-220};for(let i=0;i<30;i++){const a=R(0,7),v=R(90,360);part(A,{k:i%2?'e':'r',x:k.x,y:k.y-30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fr:.2,l:R(.4,.9),c:i%3?az():'#ffffff',s:R(2.5,5)})}}},
 dibuja(A,t){const des=t>=CAMBIO,u=t-CAMBIO,c=A.c,as=A.tt==='stellar';
  // noche con cortinas de luz del color del teratipo y suelo de cristal
  const g=cx.createLinearGradient(0,-380,0,-30);g.addColorStop(0,'#02040f');g.addColorStop(.6,A.os);g.addColorStop(1,mx(A.os,A.cs[0],.35));cx.fillStyle=g;cx.fillRect(-620,-520,1240,492);
  cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=-420+i*140+Math.sin(t*.5+i*1.7)*46,w=120+40*Math.sin(i*2.2+t*.7),a=.1+.07*Math.sin(t*1.1+i*2);cx.globalAlpha=a*(des?1.5:1);cx.drawImage(glowSpr(as?ARCO7[i%7]:A.ac&&i%2?A.ac:c),x-w/2,-430+30*Math.sin(i+t*.4),w,520)}
  for(const e of A.est){cx.globalAlpha=e[4]*(.3+.7*Math.abs(Math.sin(t*2+e[3])));cx.fillStyle='#fff';cx.fillRect(e[0],e[1],e[2],e[2])}cx.restore();
  const f=cx.createLinearGradient(0,-30,0,120);f.addColorStop(0,mx(A.os,A.cs[0],.5));f.addColorStop(.35,mx(A.os,'#02040f',.35));f.addColorStop(1,'#01020a');cx.fillStyle=f;cx.fillRect(-620,-30,1240,300);
  cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.16;cx.strokeStyle=c;cx.lineWidth=1.2;cx.beginPath();for(let i=-9;i<=9;i++){cx.moveTo(i*46,-30);cx.lineTo(i*150,130)}for(const y of[-18,4,38,88]){cx.moveTo(-600,y);cx.lineTo(600,y)}cx.stroke();cx.restore();
  if(des){const a=sale(tr(u,.05,.5));rayos(0,CY,sol(12,t*.2,.06,.4),560,c,.42*a,0,80);rayos(0,CY,sol(9,-t*.16,A.ac?.045:.03,.4),560,A.ac||'#ffffff',(A.ac?.5:.26)*a,0,110);for(let i=0;i<7;i++)rayos(0,CY,[[t*.2+i*.9,.045],[t*.2+i*.9+PI,.045]],560,ARCO7[i],.3*a,0,90);glow(0,CY,260,c,.24*a)}
  cx.save();cx.scale(1,.2);glow(0,0,260,c,.35+.4*tr(t,1,2));cx.restore();
  // columna de luz del orbe
  const co=tr(t,.98,1.08)*(1-tr(t,1.25,1.7));if(co>0){cx.save();cx.globalCompositeOperation='lighter';for(const[w,q,a]of[[120,c,.35],[64,c,.6],[26,'#ffffff',.9]]){const G=cx.createLinearGradient(-w/2,0,w/2,0);G.addColorStop(0,rgba(q,0));G.addColorStop(.5,rgba(q,a));G.addColorStop(1,rgba(q,0));cx.globalAlpha=co;cx.fillStyle=G;cx.fillRect(-w/2,-520,w,526)}cx.restore();ondaC(0,2,300,tr(t,1.05,1.6),c,16,.22)}
  if(!des){for(const q of A.cr)reflejo(q,crece(q,t));
   const lat=A.lat?Math.max(0,1-(t-A.lat)/.2):0,b1=tr(t,2.12,2.5)*1000-500,b2=tr(t,2.52,2.85)*1000-500,lu=q=>clamp01(.55*Math.exp(-Math.pow((q.x-b1)/42,2))*(t>2.12&&t<2.5?1:0)+.6*Math.exp(-Math.pow((q.x-b2)/50,2))*(t>2.52&&t<2.85?1:0)+lat*.16+entra(tr(t,2.62,CAMBIO))*.9+.45*pico(t,q.t,q.t+.05,q.t+.24));
   for(const q of A.cr)if(q.z<0)ponCristal(q,crece(q,t),1,lu(q));
   const D=cuadro(A.im0,184,250,3),lz=tr(t,.98,1.9);poke(A.im0,0,0,D,{luz:[mx(A.cs[0],'#ffffff',.35),lz*.85],borde:['#ffffff',3,.25+.5*lz]});
   if(t<.99)orbeEn(A,t);
   for(const q of A.cr)if(q.z>=0)ponCristal(q,crece(q,t),q.o===3?.93:1,lu(q));
   if(t>2){const a=tr(t,2,2.4);cx.save();cx.globalCompositeOperation='lighter';poke(A.im0,0,0,D,{a:.3*a+lat*.3,soloLuz:1,luz:[mx(A.cs[0],'#ffffff',.5),1]});cx.restore();glow(0,CY,110+lat*80,mx(A.cs[0],'#ffffff',.4),.14*a+.4*lat)}   // su silueta late dentro del cristal
   if(t>2)for(let i=0;i<9;i++){const q=A.cr[(i*4+3)%A.cr.length],s=Math.sin(t*5+i*2.1);if(s>0)estrella4(q.x+Math.sin(q.an)*q.l,q.z*22-Math.cos(q.an)*q.l,26*s,'#ffffff',s,t+i)}
   if(t>2.55){const a=entra(tr(t,2.55,CAMBIO));rayos(0,CY,sol(16,t*.8,.03,.6),470,'#ffffff',.85*a,40);rayos(0,CY,sol(11,-t*.6,.05,.5),430,c,.7*a,40)}
   if(lat>0)ondaC(0,CY,320,1-lat,c,9)}
  else{ondaC(0,CY,660,tr(u,0,.55),'#ffffff',24,1,150);ondaC(0,CY,540,tr(u,.05,.75),c,20,1,140);ondaC(0,4,600,tr(u,.03,.85),c,16,.22,130);
   const im=A.im1||A.im0,D=cuadro(im,192,320,3)*(1+.26*(1-sale(tr(u,0,.32)))),lz=1-tr(u,.16,.55),b=u<.45?-1:(u-.45)/.75,S=spriteTera(im,A.tt,b<1?b:(b-1.3)*.62%1.6)||im;A.D=D;
   cx.save();cx.globalAlpha=.26;cx.scale(1,-.42);poke(S,0,0,D,{med:im});cx.restore();   // reflejo en el suelo
   poke(S,0,0,D,{med:im,luz:['#ffffff',lz],borde:[as?ARCO7[Math.floor(t*5)%7]:mx(c,'#ffffff',.35),3+2*lz,.42-.15*lz]});
   if(lz<1){cx.save();cx.globalCompositeOperation='multiply';poke(S,0,0,D,{med:im,a:.5*(1-lz)});cx.restore()}   // más color: el resplandor lo aclara
   // corona: sus piezas llegan volando y encajan
   const K=cabeza(im,D),w=88,x=K.x,y=K.y+9+Math.sin(t*2.6)*3;A.cab={x,y};
   if(u>.5&&t<4.02){const S2=TeraCorona.spr(A.tt),k=tr(t,CAMBIO+.5,4.02),n=9;for(let i=0;i<n;i++){const a0=i/n*PI*2,q=sale(clamp01(k*1.5-i*.05)),d=(1-q)*230,an=a0+PI/n,gx=x+Math.cos(an)*d,gy=y-w*.45+Math.sin(an)*d*.8;cx.save();cx.translate(gx,gy);cx.rotate((1-q)*3*(i%2?1:-1));cx.globalAlpha=clamp01(q*1.6);cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a0)*w,Math.sin(a0)*w);cx.lineTo(Math.cos(a0+PI*2/n)*w,Math.sin(a0+PI*2/n)*w);cx.closePath();cx.clip();cx.drawImage(S2,-w/2,-w*.45,w,w);cx.globalCompositeOperation='multiply';cx.globalAlpha*=.75;cx.drawImage(S2,-w/2,-w*.45,w,w);cx.restore()}
    glow(x,y-w*.45,60+30*k,c,.4*k)}
   else if(t>=4.02){const q=t-4.02,z=w*(1+.35*(1-sale(tr(q,0,.25))));rayos(x,y-w*.45,sol(14,t*.7,.03,.5),230,'#ffffff',.5*(1-.8*tr(q,.1,.6)),0,66);rayos(x,y-w*.45,sol(7,-t*.5,.05,.4),210,c,.4,0,62);TeraCorona.pon(A.tt,x,y,z,t,1,1);ondaC(x,y-w*.45,240,tr(q,0,.5),c,10,1,30);if(q<.34)estrella4(x,y-w*.5,120*pico(q,0,.06,.34),'#ffffff',pico(q,0,.06,.34),q*2)}
   dibujaTrozos(A.tz,{cy:CY,opaco:.74});if(u<.3)lineasVel(0,CY,150,44,'rgba(255,255,255,.75)',1-u/.3)}
  dibujaPart(A)},
 textos(A,t){const n=nombre(A.m);frase(`¡${n} se cubre de cristal!`,t,.42,CAMBIO-.05,'#e0f2fe');
  if(t>CAMBIO+.35)rotulo(t-CAMBIO-.35,{grande:('Teratipo '+NT[A.tt]).toUpperCase(),chico:`¡${n} se ha teracristalizado!`,cols:A.tt==='stellar'?ARCO7:[A.c,'#ffffff',A.c],claro:.12,fin:1-tr(t,DUR-.42,DUR-.2)})},
 fin(A){const m=A.m;if(m.dead)return;onda(m.x,m.y-34,A.c,200);luz(m.x,m.y+6,A.c,150,.9);shk=Math.max(shk,TRF.calma?2:7);for(let i=0;i<10;i++)destello(m.x+R(-46,46),m.y-34+R(-46,40),'#ffffff',R(14,30));
  for(let i=0;i<26;i++){const a=R(0,7),v=R(70,300);pt({x:m.x,y:m.y-34,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,gy:240,l:R(.5,1),c:i%3?A.cs[i%A.cs.length]:'#ffffff',s:R(3,6),sh:'d',r:a,vr:R(-9,9)})}}
});
function orbeEn(A,t){const p=viaje(A,sale(tr(t,.36,.86))),r=13*(1+.5*entra(tr(t,.84,.98)));if(t>.36)orbe(p[0],p[1],r,t,A.cs);if(t>.82){const a=tr(t,.82,.97);rayos(p[0],p[1],sol(10,t*2,.05,.5),150*a+20,'#ffffff',.8*a,8)}}
// ---- En combate: sprite de cristal, luz en el suelo, corona flotando y destellos ----
{const d0=drawApi;drawApi=function(m){const t=m.teraOn;if(!t)return d0(m);const o=TY[m.sprT||m.t],fi=o&&o.fi,bi=o&&o.bi,im=Math.sin(m.a)<-.6&&listo(bi)?bi:fi,S=listo(im)?spriteTera(im,t,((T*.42+(m.side?.8:0))%1.7)):null,as=t==='stellar',c=as?ARCO7[Math.floor(T*2)%7]:TRF.colorTipo(t),z=m.z||0,viv=!(m.enter>0||m.dead);
 if(viv&&z<40){cx.save();cx.scale(1,.42);glow(0,14,46,c,.34+.08*Math.sin(T*3));cx.restore()}
 if(S){o.fi=o.bi=S;try{d0(m)}finally{o.fi=fi;o.bi=bi}}else d0(m);
 if(!viv||!im)return;
 // el sprite mide 86 de alto y sus pies quedan en y = 26 (dibujo.js); la corona va sobre su parte más alta
 const M=medidas(im),sx=m.sx==null?1:m.sx,x=(M.tx*.55+M.cx*.45-.5)*86*sx,y=26-86+M.y0*86-z+3+Math.sin(T*2.6)*1.6;
 for(let i=0;i<2;i++){const f=(T*.7+i*.5+(m.side?.3:0))%1,n=Math.floor(T*.7+i*.5+(m.side?.3:0)),s=Math.sin(f*PI);if(s>.5)estrella4(((n*37+i*53)%44)-22,-z-6-((n*29+i*31)%44),13*s,'#ffffff',s,f)}
 cx.save();cx.translate(x,y);cx.scale(.3+.7*Math.min(1,Math.abs(sx)),1);TeraCorona.pon(t,0,0,32,T,m.invA!=null?m.invA:1);cx.restore();cx.globalAlpha=1}}
TRF.tera={cristal,baseCristal,cabeza,colT};
})();
