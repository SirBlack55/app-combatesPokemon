// ESCENAS DE TRANSFORMACIÓN · base común de todas las mecánicas (Mega, Tera, Dinamax, Gigamax, Poder Z…).
// Va DESPUÉS de js/combate/eternamax.js y ANTES de js/nucleo/espectaculo.js. Aquí solo están las herramientas de dibujo y el "director";
// cada escena tiene su archivo en esta carpeta: mega.js, primigenia.js (Groudon y Kyogre), tera.js + tera-coronas.js, dinamax.js (también
// Gigamax y Eternamax), poder-z.js y cambios-de-forma.js (Greninja Ash, Zygarde Completo, Ultra-Necrozma…).
// Las reglas del combate siguen en js/combate/ (megas.js, teracristal.js, dinamax.js, gigamax.js, eternamax.js).
//
// Cómo funciona una escena:
//   TRF.escena('id',{dur, cambio, inicia(A), paso(A,dt), dibuja(A), rotulo(A), fin(A)})
//   · A = MEGA_ANIM (A.m el Pokémon, A.t los segundos que lleva). En A.cambio se aplica la transformación de verdad.
//   · dibuja(A) pinta en coordenadas de ESCENARIO: x=0 es el centro de la pantalla e y=0 el suelo (hacia arriba, y negativa).
//   · Entrada (la cámara se lanza sobre el Pokémon) y salida (el escenario se abre por donde está en la arena) las pone el director.
// Botón "Saltar" (o la barra espaciadora) para no verla entera.
const TRF_CFG={velocidad:1,brillo:.32,saltar:true,suelo:332};   // velocidad: 1.5 = todas las escenas más rápidas · brillo: resplandor general (0 = sin él) · suelo: altura del suelo en pantalla
const TRF=(()=>{
const ESC={},ARCO7=['#ff4d6d','#ff9f1c','#ffe14d','#3dfc8b','#37d5ff','#7b6dff','#ff5ce1'];
const calma=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;   // si el sistema pide menos movimiento: sin temblores ni destellos fuertes
// ---- Curvas de tiempo ----
const tr=(t,a,b)=>clamp01((t-a)/(b-a));                                                   // tramo: 0 en a, 1 en b
const sale=u=>1-Math.pow(1-clamp01(u),3),entra=u=>Math.pow(clamp01(u),3);                // rápido al principio · rápido al final
const bote=u=>{u=clamp01(u)-1;return 1+2.7*u*u*u+1.7*u*u};                                // se pasa un poco y vuelve
const pico=(t,a,s,b)=>t<=a||t>=b?0:t<s?suave((t-a)/(s-a)):1-suave((t-s)/(b-s));            // sube de a a s y baja hasta b
// ---- Color ----
const _rgb=new Map(),rgb=h=>{let c=_rgb.get(h);if(!c){c=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];_rgb.set(h,c)}return c};
const rgba=(h,a)=>{const c=rgb(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
const mez=(a,b,u,al)=>{const p=rgb(a),q=rgb(b);u=clamp01(u);return`rgba(${p[0]+(q[0]-p[0])*u|0},${p[1]+(q[1]-p[1])*u|0},${p[2]+(q[2]-p[2])*u|0},${al==null?1:al})`};
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
// ---- Medidas del sprite: qué parte del cuadro ocupa el Pokémon y dónde está lo más alto (en fracciones de 0 a 1) ----
// Se leen de una copia de la imagen pedida con permiso de lectura; si el servidor no lo da, se usan unas medidas normales.
const _med=new Map();
function medidas(im){const k=im&&(im.src||im._k);if(!k)return{x0:.12,y0:.08,x1:.88,y1:.94,cx:.5,tx:.5};let M=_med.get(k);if(M)return M;
 M={x0:.12,y0:.08,x1:.88,y1:.94,cx:.5,tx:.5,ok:0};_med.set(k,M);
 try{const q=new Image();q.crossOrigin='anonymous';q.onload=()=>{try{const n=96,c=lienzo(n,n),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(q,0,0,n,n);const d=g.getImageData(0,0,n,n).data;
   let x0=n,x1=0,y0=n,y1=0,sx=0,N=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(x+y*n)*4+3]>60){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);sx+=x;N++}
   if(N<20)return;let tx=0,tn=0;const lim=y0+(y1-y0)*.2;for(let y=y0;y<=lim;y++)for(let x=0;x<n;x++)if(d[(x+y*n)*4+3]>60){tx+=x;tn++}
   Object.assign(M,{x0:x0/n,x1:(x1+1)/n,y0:y0/n,y1:(y1+1)/n,cx:sx/N/n,tx:tn?tx/tn/n:sx/N/n,ok:1})}catch(e){}};q.src=k}catch(e){}
 return M}
// ---- Sprites ----
const imgDe=m=>{const o=TY[m.sprT||m.t];return o&&o.fi&&(o.fi.naturalWidth||o.fi.width)?o.fi:null};
const listo=im=>!!(im&&(im.naturalWidth||im.width));
const _sil=new Map();
function silueta(im,c){const k=(im.src||im._k||'')+'|'+c;let s=_sil.get(k);if(s)return s;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;s=lienzo(w,h);const g=s.getContext('2d');
 g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,w,h);s._k=k;if(im.src||im._k){if(_sil.size>120)_sil.clear();_sil.set(k,s)}return s}
// Silueta de luz con los colores corriendo por dentro
let _viva=null;
function siluetaViva(im,cols,t){if(!_viva)_viva=lienzo(160,160);const g=_viva.getContext('2d');g.globalCompositeOperation='copy';g.imageSmoothingEnabled=false;g.drawImage(im,0,0,160,160);g.globalCompositeOperation='source-in';
 const G=g.createLinearGradient(0,160,60,0),n=cols.length;for(let i=0;i<=n;i++)G.addColorStop(i/n,cols[(i+Math.floor(t*9))%n]);g.fillStyle=G;g.fillRect(0,0,160,160);return _viva}
// Tamaño del cuadro para que el Pokémon (no el cuadro) mida como mucho alto × ancho; tope = ampliación máxima de los sprites pequeños
function cuadro(im,alto,ancho,tope){const M=medidas(im);return Math.min(alto/(M.y1-M.y0),(ancho||1e4)/(M.x1-M.x0),96*(tope||3.4))}
// Dibuja el Pokémon con los pies en (x,y). D = tamaño del cuadro. o: {a, luz:[color,alfa], viva:[colores,t,alfa], borde:[color,grosor,alfa], ex, ey (estirar), med}
function poke(im,x,y,D,o){if(!listo(im))return;o=o||{};const M=medidas(o.med||im),px=x-D*M.cx,py=y-D*M.y1,gr=(im.naturalWidth||im.width)>200;cx.save();
 if(o.ex||o.ey){cx.translate(x,y);cx.scale(o.ex||1,o.ey||1);cx.translate(-x,-y)}
 cx.imageSmoothingEnabled=gr;const a0=o.a==null?1:o.a;
 if(o.borde){const[c,w,a]=o.borde,s=silueta(im,c);cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=a0*a*.42;for(let i=0;i<8;i++){const q=i*PI/4;cx.drawImage(s,px+Math.cos(q)*w,py+Math.sin(q)*w,D,D)}cx.restore()}
 cx.globalAlpha=a0;if(!o.soloLuz)cx.drawImage(im,px,py,D,D);
 if(o.viva&&o.viva[2]>0){cx.globalAlpha=a0*clamp01(o.viva[2]);cx.imageSmoothingEnabled=false;cx.drawImage(siluetaViva(im,o.viva[0],o.viva[1]),px,py,D,D)}
 if(o.luz&&o.luz[1]>0){cx.globalAlpha=a0*clamp01(o.luz[1]);cx.drawImage(silueta(im,o.luz[0]),px,py,D,D)}
 cx.restore()}
// ---- Luz ----
// Rayos que salen de un punto, todos igual de largos (un solo trazado: barato). L = [[ángulo, medio ancho], …]
// r0 = hasta dónde van a plena luz · hueco = radio del centro sin luz (para que no se queme lo que hay delante)
function rayos(x,y,L,l,c,a,r0,hueco){if(a<=0||!L.length)return;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=clamp01(a);
 const g=cx.createRadialGradient(x,y,hueco||r0||0,x,y,l);if(hueco){g.addColorStop(0,rgba(c,0));g.addColorStop(.12,rgba(c,.95))}else g.addColorStop(0,rgba(c,1));g.addColorStop(.42,rgba(c,.42));g.addColorStop(1,rgba(c,0));cx.fillStyle=g;cx.beginPath();
 for(const[an,w]of L){cx.moveTo(x,y);cx.lineTo(x+Math.cos(an-w)*l,y+Math.sin(an-w)*l);cx.lineTo(x+Math.cos(an+w)*l,y+Math.sin(an+w)*l);cx.closePath()}cx.fill();cx.restore()}
const sol=(n,rot,w,v)=>Array.from({length:n},(_,i)=>[rot+i/n*PI*2+(v||0)*.25*Math.sin(i*3.7),w*(1+(v||0)*Math.sin(i*2.4+rot*4))]);   // n rayos repartidos en círculo; v = irregularidad
// Líneas de velocidad (de los bordes hacia el centro), distintas en cada fotograma
function lineasVel(x,y,r0,n,c,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();for(let i=0;i<n;i++){const an=R(0,PI*2),w=R(.004,.016),r=r0*R(1,1.7);
 cx.moveTo(x+Math.cos(an)*r,y+Math.sin(an)*r*.8);cx.lineTo(x+Math.cos(an-w)*620,y+Math.sin(an-w)*620);cx.lineTo(x+Math.cos(an+w)*620,y+Math.sin(an+w)*620);cx.closePath()}cx.fill();cx.restore()}
// Onda de choque: anillo grueso que se afina. u de 0 a 1. k = aplastado (1 círculo, .3 en el suelo) · r0 = radio con el que nace
function ondaC(x,y,r,u,c,w,k,r0){if(u<=0||u>=1)return;const q=lerp(r0||0,r,sale(u));cx.save();cx.globalCompositeOperation='lighter';for(const[lw,col,a]of[[w*2.2,c,.35],[w,c,.9],[w*.35,'#ffffff',1]]){cx.globalAlpha=a*(1-u);cx.strokeStyle=col;cx.lineWidth=Math.max(.5,lw*(1-u));cx.beginPath();cx.ellipse(x,y,q,q*(k||1),0,0,7);cx.stroke()}cx.restore()}
// ---- Cinta de energía en espiral alrededor del Pokémon (3D). lado: -1 = la parte de detrás, 1 = la de delante ----
// o: {a ángulo, v vueltas, r0,r1 radio abajo/arriba, y0,y1 altura abajo/arriba, w ancho, c color, d,h cola y cabeza (0-1), al alfa}
function cinta(lado,o){const N=40,d=clamp01(o.d||0),h=clamp01(o.h==null?1:o.h);if(h-d<.02)return;const T1=[],B1=[],runs=[];let rm=0;
 for(let i=0;i<=N;i++){const s=d+(h-d)*i/N,an=o.a+s*o.v*PI*2,z=Math.sin(an),r=lerp(o.r0,o.r1,s);rm=Math.max(rm,r);const x=Math.cos(an)*r,y=lerp(o.y0,o.y1,s)+z*r*.24,w=o.w*Math.pow(Math.sin(PI*clamp01(i/N*.96+.02)),.6)*(.8+.35*z)/2;
  if((z>=0)===(lado>0)){T1.push([x,y-w]);B1.push([x,y+w])}
  else if(T1.length){runs.push([T1.splice(0),B1.splice(0)])}}
 if(T1.length)runs.push([T1,B1]);if(!runs.length)return;
 const g=cx.createLinearGradient(-rm,0,rm,0),A=(o.al==null?1:o.al)*(lado>0?1:.5);g.addColorStop(0,rgba(o.c,.15));g.addColorStop(.28,rgba(o.c,.85));g.addColorStop(.5,mez(o.c,'#ffffff',lado>0?.3:.05,.92));g.addColorStop(.72,rgba(o.c,.85));g.addColorStop(1,rgba(o.c,.15));
 cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=A;cx.fillStyle=g;
 for(const[P,Q]of runs){if(P.length<2)continue;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=Q.length-1;i>=0;i--)cx.lineTo(Q[i][0],Q[i][1]);cx.closePath();cx.fill();
  if(lado>0){cx.globalAlpha=A*.75;cx.strokeStyle='#fff';cx.lineWidth=1.4;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();cx.globalAlpha=A}}
 cx.restore()}
// ---- Trozos que saltan en 3D hacia la cámara (cristal, energía, roca) ----
// f(i) → {x,y,z,vx,vy,vz,s tamaño,c color, l vida}. Los que se acercan a la cámara crecen; brillan cuando su cara mira a la luz.
function trozos(n,f,lados){return Array.from({length:n},(_,i)=>{const k=3+Math.floor(R(0,(lados||2)+1)),P=[];for(let j=0;j<k;j++){const a=j/k*PI*2+R(-.35,.35);P.push([Math.cos(a)*R(.65,1.15),Math.sin(a)*R(.45,1.15)])}
 return Object.assign({z:0,vz:0,l:1.6,P,a:R(0,7),b:R(0,7),va:R(-7,7),vb:R(-7,7)},f(i))})}
function pasoTrozos(L,dt,g,fr){if(L)for(const q of L){if((q.l-=dt)<=0)continue;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.vy+=(g||0)*dt;const f=Math.pow(fr==null?.35:fr,dt);q.vx*=f;q.vy*=f;q.vz*=f;q.a+=q.va*dt;q.b+=q.vb*dt}}
function dibujaTrozos(L,o){if(!L)return;o=o||{};const F=520;cx.save();cx.lineJoin='round';const V=L.filter(q=>q.l>0&&q.z<F-70&&q.z>-F).sort((a,b)=>a.z-b.z);
 for(const q of V){const ca=Math.cos(q.a),sa=Math.sin(q.a),cb=Math.cos(q.b),sb=Math.sin(q.b),k=F/(F-q.z),nx=sa*cb,ny=-sb,nz=ca*cb,luz=Math.pow(Math.abs(nx*-.45+ny*-.6+nz*.66),3);
  cx.beginPath();for(const p of q.P){const X=p[0]*q.s,Y=p[1]*q.s,x1=X*ca,z1=-X*sa,y1=Y*cb-z1*sb;cx.lineTo(q.x*k+x1*k,q.y*k+(o.cy||0)*(1-k)+y1*k)}cx.closePath();
  const al=clamp01(q.l*2.2)*(q.z>200?clamp01((F-70-q.z)/200):1)*(o.a==null?1:o.a);cx.globalAlpha=al*(o.opaco||.82);cx.fillStyle=mez(q.c,'#ffffff',luz*1.15);cx.fill();
  if(o.borde!==0){cx.globalAlpha=al*.8;cx.strokeStyle=q.cb||'#ffffff';cx.lineWidth=q.s>16?1.5:.9;cx.stroke()}}
 cx.restore()}
// ---- Partículas de la escena (van en A.pt): k = 'p' punto de luz · 'r' raya en su dirección · 'e' estrellita que parpadea · 'd' rombo ----
function part(A,o){if(A.pt.length<(A.lento?160:340)){o.m=o.l;A.pt.push(o)}}
function pasoPart(A,dt){for(const p of A.pt){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=p.g*dt;if(p.fr){const f=Math.pow(p.fr,dt);p.vx*=f;p.vy*=f}
  if(p.im){const k=p.im*dt;p.vx+=(p.ix-p.x)*k;p.vy+=(p.iy-p.y)*k}}   // im: la atrae el punto ix,iy
 A.pt=A.pt.filter(p=>p.l>0)}
function dibujaPart(A,f){cx.save();cx.globalCompositeOperation='lighter';for(const p of A.pt){if(f&&!f(p))continue;const u=clamp01(p.l/p.m),a=Math.min(1,u*2.5)*Math.min(1,(1-u)*12+.2)*(p.a==null?1:p.a);cx.globalAlpha=a;
  if(p.k==='r'){const v=Math.hypot(p.vx,p.vy)||1,L=Math.min(46,v*.055)*(p.s/3);cx.strokeStyle=p.c;cx.lineWidth=p.s*.75;cx.lineCap='round';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx/v*L,p.y-p.vy/v*L);cx.stroke();cx.globalAlpha=a*.9;cx.strokeStyle='#fff';cx.lineWidth=p.s*.3;cx.stroke()}
  else if(p.k==='e'){const q=p.s*(.45+.55*Math.abs(Math.sin(p.l*9+p.x)));cx.globalAlpha=a*q/p.s;cx.fillStyle=p.c;cx.beginPath();for(let i=0;i<8;i++){const r=i%2?q*.16:q,b=i*PI/4;cx.lineTo(p.x+Math.cos(b)*r,p.y+Math.sin(b)*r)}cx.fill();cx.drawImage(glowSpr(p.c),p.x-q*.8,p.y-q*.8,q*1.6,q*1.6)}
  else if(p.k==='d'){cx.fillStyle=p.c;cx.beginPath();cx.moveTo(p.x,p.y-p.s*1.5);cx.lineTo(p.x+p.s*.7,p.y);cx.lineTo(p.x,p.y+p.s*1.5);cx.lineTo(p.x-p.s*.7,p.y);cx.fill()}
  else cx.drawImage(glowSpr(p.c),p.x-p.s*2,p.y-p.s*2,p.s*4,p.s*4)}cx.restore()}
// ---- Resplandor de toda la escena: lo más claro se difumina a su alrededor (solo copias pequeñas del lienzo: barato y vale en todos los navegadores) ----
const _bl=[];
function brilloGeneral(k){if(!(k>0))return;const W4=cv.width>>2,H4=cv.height>>2;if(W4<16)return;
 for(let i=0;i<4;i++){const w=Math.max(4,W4>>i),h=Math.max(4,H4>>i);if(!_bl[i])_bl[i]=lienzo(w,h);if(_bl[i].width!==w||_bl[i].height!==h){_bl[i].width=w;_bl[i].height=h}}
 const g=_bl[0].getContext('2d');g.globalCompositeOperation='copy';g.drawImage(cv,0,0,_bl[0].width,_bl[0].height);g.globalCompositeOperation='multiply';g.drawImage(_bl[0],0,0);g.drawImage(_bl[0],0,0);
 for(let i=1;i<4;i++){const q=_bl[i].getContext('2d');q.globalCompositeOperation='copy';q.drawImage(_bl[i-1],0,0,_bl[i].width,_bl[i].height)}
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='lighter';cx.imageSmoothingEnabled=true;for(let i=1;i<4;i++){cx.globalAlpha=k*[0,.55,.6,.65][i];cx.drawImage(_bl[i],0,0,cv.width,cv.height)}cx.restore()}
// ---- Rótulo grande (nombre de la transformación) ----
const DOS=/^(mr\.?|mime|código|tapu|type|ho|porygon|jangmo|hakamo|kommo|nidoran|great|scream|brute|flutter|slither|sandy|iron|wo|chien|ting|chi|roaring|walking|gouging|raging)$/i;
function nombre(m){const y=TY[m.t]||{n:''},p=String(y.n).split(/[ ~]/),n=DOS.test(p[0])&&p[1]&&!(p[0].toLowerCase()==='porygon'&&p[1]!=='z')?2:1;return p.slice(0,n).map(s=>s.replace(/^./,c=>c.toUpperCase())).join(' ')}
const LETRA='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
function rotulo(t,o){const u=sale(t/.32);if(u<=0)return;const f=o.fin==null?1:o.fin,y=o.y||400;cx.save();cx.globalAlpha=f;cx.textAlign='center';cx.textBaseline='alphabetic';cx.lineJoin='round';
 // franja inclinada detrás, con filos del color de la transformación
 const x1=-60+u*(W+120),g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(2,6,23,0)');g.addColorStop(.22,'rgba(2,6,23,.82)');g.addColorStop(.78,'rgba(2,6,23,.82)');g.addColorStop(1,'rgba(2,6,23,0)');cx.fillStyle=g;
 cx.beginPath();cx.moveTo(-60,y-44);cx.lineTo(x1,y-52);cx.lineTo(x1-26,y+18);cx.lineTo(-60,y+26);cx.fill();
 const G=cx.createLinearGradient(80,0,W-80,0);G.addColorStop(0,rgba(o.cols[0],0));o.cols.forEach((c,i)=>G.addColorStop(.12+.76*(o.cols.length>1?i/(o.cols.length-1):.5),c));G.addColorStop(1,rgba(o.cols[o.cols.length-1],0));
 cx.strokeStyle=G;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(-60,y-44);cx.lineTo(x1,y-52);cx.moveTo(-60,y+26);cx.lineTo(x1-26,y+18);cx.stroke();
 // nombre: letras grandes inclinadas con un brillo que las recorre
 const k=1+.55*Math.pow(1-sale(t/.24),2),a=tr(t,.04,.16);cx.save();cx.translate(W/2+(1-u)*-90,y);cx.transform(1,0,-.14,1,0,0);cx.scale(k,k);cx.globalAlpha=f*a;let sz=46;cx.font=`900 ${sz}px ${LETRA}`;const tw=cx.measureText(o.grande).width;if(tw>640){sz=sz*640/tw;cx.font=`900 ${sz}px ${LETRA}`}
 const w=Math.min(tw,640)/2+20;cx.lineWidth=11;cx.strokeStyle='#050816';cx.strokeText(o.grande,0,0);cx.lineWidth=5;cx.strokeStyle=o.filo||'#ffffff';cx.strokeText(o.grande,0,0);cx.lineWidth=2.6;cx.strokeStyle='#0b1022';cx.strokeText(o.grande,0,0);
 const F=cx.createLinearGradient(-w,0,w,0),n=o.cols.length,b=(t*.9-.35)%1.8;o.cols.forEach((c,i)=>F.addColorStop(n>1?i/(n-1):0,mez(c,'#ffffff',o.claro==null?.25:o.claro)));cx.fillStyle=F;cx.fillText(o.grande,0,0);
 if(b>0&&b<1){const S=cx.createLinearGradient(-w,-12,w,12);S.addColorStop(clamp01(b-.12),'rgba(255,255,255,0)');S.addColorStop(clamp01(b),'rgba(255,255,255,.95)');S.addColorStop(clamp01(b+.12),'rgba(255,255,255,0)');cx.fillStyle=S;cx.fillText(o.grande,0,0)}
 const V=cx.createLinearGradient(0,-sz*.8,0,6);V.addColorStop(0,'rgba(255,255,255,.6)');V.addColorStop(.48,'rgba(255,255,255,.08)');V.addColorStop(.5,'rgba(0,0,0,.18)');V.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=V;cx.fillText(o.grande,0,0);cx.restore();
 if(o.chico){cx.globalAlpha=f*tr(t,.28,.5);cx.font=`700 14px ${LETRA}`;cx.lineWidth=4;cx.strokeStyle='#050816';cx.strokeText(o.chico,W/2,y+41);cx.fillStyle='#f8fafc';cx.fillText(o.chico,W/2,y+41)}
 cx.restore()}
function frase(s,t,t0,t1,c){const a=Math.min(tr(t,t0,t0+.18),1-tr(t,t1-.2,t1));if(a<=0)return;cx.save();cx.globalAlpha=a;cx.textAlign='center';cx.lineJoin='round';cx.font=`800 19px ${LETRA}`;cx.lineWidth=5;cx.strokeStyle='#050816';cx.strokeText(s,W/2,31);cx.fillStyle=c||'#fde68a';cx.fillText(s,W/2,31);cx.restore()}
// ---- Director: entrada, escenario, brillo, textos, salida ----
const ENTRA=.34,SALE=.42;
let foto=null,_pt=0,_med1=0;
function posPant(m){const z=CAM.z*(1+(cz>0?cz:0));return{x:(m.x-CAM.x)*z+W/2,y:(m.y-34*(m.dmxK||1)-CAM.y)*z+H/2}}   // dónde se ve el Pokémon en la pantalla
function escena(id,o){ESC[id]=o}
const de=A=>{const e=A&&(A.esc||A.temaObj&&A.temaObj.esc);return e&&ESC[e]||null};
function empieza(A){const E=de(A),m=A.m;A.on=1;A.pt=[];A.dur=E.dur;A.cambio=E.cambio;A.im0=imgDe(m);A.cam={x:0,y:0,z:1,g:0,s:0};A.fl=0;A.flc='#ffffff';A.P0=posPant(m);if(A.im0)medidas(A.im0);if(E.inicia)E.inicia(A)}
function paso(dt){const A=MEGA_ANIM,E=de(A),m=A.m;dt*=TRF_CFG.velocidad;if(!A.on)empieza(A);A.t+=dt;
 if(!A.hecho&&A.t>=A.cambio){A.hecho=true;A.aplica?A.aplica():aplicaMega(m,A.f,true);A.im1=imgDe(m);if(A.im1)medidas(A.im1);if(E.alCambiar)E.alCambiar(A)}
 else if(A.hecho){const q=imgDe(m);if(q&&q!==A.im1){A.im1=q;medidas(q)}}   // la forma nueva puede llegar un poco tarde de la PokéAPI
 if(E.paso)E.paso(A,dt);pasoPart(A,dt);A.cam.s=Math.max(0,A.cam.s-dt*(A.cam.s>10?46:22));A.fl=Math.max(0,A.fl-dt*(A.flv||3.2));
 if(A.t>=A.dur){MEGA_ANIM=null;if(A.tipo!=='forma'&&!m.megaF)aplicaMega(m,A.f,true);if(E.fin)E.fin(A);if(typeof ui==='function')ui();if(A.alFinal)A.alFinal()}}
const tiembla=(A,k)=>{A.cam.s=Math.max(A.cam.s,calma?k*.2:k)},flash=(A,k,c,v)=>{A.fl=Math.max(A.fl,calma?k*.35:k);A.flc=c||'#ffffff';A.flv=v||3.2};
function pinta(mundo){const A=MEGA_ANIM,E=de(A);if(!A.on)empieza(A);const t=A.t,n=performance.now(),md=n-_pt;_pt=n;if(md<200){_med1=_med1*.9+md*.1;A.lento=_med1>30}   // si el móvil va justo, menos partículas y sin resplandor
 const sal=t>A.dur-SALE?(t-(A.dur-SALE))/SALE:0;
 // el mundo: una foto al empezar (está parado) y de verdad otra vez al salir
 if(t<ENTRA||sal>0){if(sal>0||!A.foto){mundo();if(!A.foto){if(!foto)foto=lienzo(cv.width,cv.height);if(foto.width!==cv.width||foto.height!==cv.height){foto.width=cv.width;foto.height=cv.height}const g=foto.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(cv,0,0);A.foto=1}}
  if(t<ENTRA){const u=entra(t/ENTRA),z=1+u*3.2,P=A.P0;cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1;cx.fillStyle='#000';cx.fillRect(0,0,W,H);cx.save();cx.translate(P.x,P.y);cx.scale(z,z);cx.translate(-P.x,-P.y);cx.drawImage(foto,0,0,W,H);
   cx.restore();const a=t/ENTRA;cx.globalAlpha=a*.75;cx.fillStyle=E.fondo||'#030712';cx.fillRect(0,0,W,H);cx.globalAlpha=1;const c=E.tono?E.tono(A):'#ffffff';lineasVel(P.x,P.y,90+260*(1-a),26,rgba(c,.55),a);glow(P.x,P.y,60+u*520,c,u*.9)}}
 const vis=t<ENTRA?tr(t,ENTRA*.72,ENTRA):1;
 if(vis>0){cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.filter='none';
  if(sal>0){const P=posPant(A.m),r=entra(sal)*980+sal*30;cx.beginPath();cx.rect(0,0,W,H);cx.arc(P.x,P.y,r,0,PI*2,true);cx.clip()}
  if(vis<1)cx.globalAlpha=vis;
  const C=A.cam,s=C.s;cx.save();cx.translate(W/2+(s?R(-s,s):0),TRF_CFG.suelo+(s?R(-s,s)*.8:0));cx.translate(0,-105);if(C.g)cx.rotate(C.g);cx.scale(C.z,C.z);cx.translate(C.x,105+C.y);
  E.dibuja(A,t);cx.restore();
  if(!A.lento)brilloGeneral(TRF_CFG.brillo*(E.brillo==null?1:typeof E.brillo==='function'?E.brillo(A):E.brillo));
  pxPlano(A.esc==='z'||A.temaObj&&A.temaObj.esc==='z'?'z':'transf');   // estilo píxel (js/nucleo/estilo-pixel.js); los textos van después, nítidos
  cx.setTransform(sc,0,0,sc,0,0);if(A.fl>0){cx.globalAlpha=Math.min(1,A.fl);cx.fillStyle=A.flc;cx.fillRect(0,0,W,H);cx.globalAlpha=1}
  const bh=38*sale(tr(t,ENTRA*.7,ENTRA+.2));cx.fillStyle='#000';cx.fillRect(0,0,W,bh);if(!E.sinBarraAbajo)cx.fillRect(0,H-bh,W,bh);
  if(E.textos)E.textos(A,t);cx.restore()}
 if(sal>0){const P=posPant(A.m),r=entra(sal)*980+sal*30,c=E.tono?E.tono(A):'#ffffff';cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.globalCompositeOperation='lighter';for(const[w,q,a]of[[34,c,.35],[13,c,.9],[4,'#ffffff',1]]){cx.globalAlpha=a*(1-sal*.6);cx.strokeStyle=q;cx.lineWidth=w;cx.beginPath();cx.arc(P.x,P.y,r,0,7);cx.stroke()}cx.restore()}
 cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
function salta(){const A=MEGA_ANIM,E=de(A);if(!E||!A.on||A.t<ENTRA||A.t>A.dur-SALE)return;if(!A.hecho){A.hecho=true;A.aplica?A.aplica():aplicaMega(A.m,A.f,true);A.im1=imgDe(A.m);if(E.alCambiar)E.alCambiar(A)}A.t=A.dur-SALE;A.fl=0;A.saltada=1}
// Si una escena fallara, no puede parar el juego: se aplica la transformación, se quita y el combate sigue
function falla(A,e){console.error('Escena '+(A.esc||(A.temaObj||{}).esc)+':',e);for(let i=0;i<40;i++)cx.restore();cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';if(MEGA_ANIM!==A)return;MEGA_ANIM=null;
 try{if(!A.hecho){A.hecho=true;A.aplica?A.aplica():aplicaMega(A.m,A.f,true)}}catch(x){console.error(x)}if(typeof ui==='function')ui();if(A.alFinal)A.alFinal()}
const seguro=f=>(...a)=>{const A=MEGA_ANIM;try{return f(...a)}catch(e){falla(A,e)}};
// Color de cada tipo en las escenas: el del juego (TCOL claro, TC oscuro), menos en los tipos grises, que aquí llevan un tono propio para distinguirse
const COLOR={normal:['#e6d8bf','#8a7a60'],rock:['#c9ab7c','#6b5436'],steel:['#a9c4de','#4a6684'],dark:['#8d6ce6','#2b1656','#ff4568']};   // [claro, oscuro, acento]
const colorTipo=t=>COLOR[t]?COLOR[t][0]:TCOL[t]||'#e5e7eb',oscuroTipo=t=>COLOR[t]?COLOR[t][1]:TC[t]||'#64748b',acentoTipo=t=>COLOR[t]&&COLOR[t][2]||null;
return{ESC,ARCO7,calma,COLOR,colorTipo,oscuroTipo,acentoTipo,tr,sale,entra,bote,pico,rgb,rgba,mez,lienzo,medidas,imgDe,listo,silueta,siluetaViva,cuadro,poke,rayos,sol,lineasVel,ondaC,cinta,trozos,pasoTrozos,dibujaTrozos,part,pasoPart,dibujaPart,rotulo,frase,nombre,brilloGeneral,escena,de,paso:seguro(paso),pinta:seguro(pinta),salta:seguro(salta),tiembla,flash,posPant}
})();

// ---- Enganches: las escenas de esta carpeta sustituyen a la cinemática general de megas.js (que queda de reserva por si falta alguna) ----
// Si se sale del combate a mitad de una escena, no puede seguir en el siguiente: se quita si su Pokémon ya no está en el campo
const trfActual=()=>{if(MEGA_ANIM&&!mons.includes(MEGA_ANIM.m))MEGA_ANIM=null;return MEGA_ANIM};
{const a0=animaMega;animaMega=function(dt){const A=trfActual();if(A)return A.propia?A.propia(dt):TRF.de(A)?TRF.paso(dt):a0(dt)}}
const trfDraw0=draw;
function trfMundo(){const A=MEGA_ANIM;MEGA_ANIM=null;try{trfDraw0()}finally{MEGA_ANIM=A}}   // el mundo sin la cinemática encima (megas.js la dibuja dentro de draw)
draw=function(){const A=trfActual();return A&&A.propia?trfMundo():TRF.de(A)?TRF.pinta(trfMundo):trfDraw0()};
if(typeof zMotor==='function')zMotor();   // escenas de los movimientos Z (js/ataques/z/_cine.js): van sobre el propio campo
const trfSalta=()=>{const A=trfActual();if(A&&A.propia)A.salta();else TRF.salta()};
// ---- Botón "Saltar" (arriba a la derecha mientras dura la escena) y barra espaciadora ----
{let b=null;const v0=mvui;mvui=function(){v0();if(!TRF_CFG.saltar)return;
 if(!b){const c=$('.cw');if(!c)return;const st=document.createElement('style');st.textContent='#trfSaltar{display:none;position:absolute;right:10px;top:8px;margin:0;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(2,6,23,.6);color:#fff;font:700 13px system-ui;touch-action:pan-x pan-y;z-index:5}#trfSaltar.on{display:block}@media(max-width:560px){#trfSaltar{right:5px;top:4px;padding:5px 9px;font-size:11px}}';
  document.head.appendChild(st);b=document.createElement('button');b.id='trfSaltar';b.textContent='Saltar ▸▸';b.title='Saltar la escena (barra espaciadora)';b.addEventListener('pointerdown',e=>{e.preventDefault();trfSalta()});c.appendChild(b)}
 const A=MEGA_ANIM;b.classList.toggle('on',!!(inGame&&A&&(A.propia||TRF.de(A))&&A.t>(A.propia?.05:.4)&&A.t<A.dur-(A.propia?.3:.6)))}}
for(const ev of['keydown','keyup'])addEventListener(ev,e=>{if(e.code!=='Space'||!TRF_CFG.saltar||!inGame||!MEGA_ANIM||!(MEGA_ANIM.propia||TRF.de(MEGA_ANIM))||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;e.preventDefault();if(ev==='keydown')trfSalta()});
