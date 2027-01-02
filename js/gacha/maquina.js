// LA MÁQUINA DE CÁPSULAS del Gacha y el salón donde está, dibujados en un lienzo de píxeles grandes, y las escenas de tirar y de evolucionar.
//  · Maquina.vista(lienzo,{…}) la máquina en la pantalla (inicio y banners): las cápsulas se mueven de verdad y saltan si se toca el cristal
//  · Maquina.salon(lienzo) solo la pared de máquinas, para el fondo de las demás pantallas
//  · await Maquina.tirada(cartas,{…}) la escena de una tirada: gira la manivela, caen las cápsulas y se abren una a una. Se puede saltar
//  · await Maquina.evolucion({…}) la escena de evolucionar una carta
//  · Maquina.icono('SSR',9,2) una cápsula suelta, para los menús
// Los dibujos están en img/gacha: maquina.png (fondo del cristal, mueble, manivela y tapa) y salon.png (las seis máquinas de la pared). Las cápsulas se pintan aquí, del color de su rareza.
// No sabe nada de la partida: recibe lo que ha salido y lo enseña. Estilos: css/gacha.css. Va después de pixel.js.
const Maquina=(()=>{
const{mez}=Pixel,O='#1d1530',V2=Math.PI*2,az=(a,b)=>a+Math.random()*(b-a),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const COL={N:'#9aa3b8',R:'#4fc46a',SR:'#3f9bf0',SSR:'#a35cf0',UR:'#ffb92e',LR:'#ff5fa8',TR:'#efe4ff'},ORD=Object.keys(COL),ARCO=['#ff5fa8','#ffb92e','#5fd96a','#3fb8f0','#a35cf0'];
const PERLA=['#ff8fce','#8fecff','#ffe27a','#b79cff','#ff8fce'];   // TR no es una rareza: es la cápsula de las Cartas Mega, Giga y Tera (cartas-tr.js), nacarada y con una estrella
const suena=(k,n,x)=>{try{if(Snd.activo('efectos'))SFX[k](n==null?.4:n,x)}catch(e){}};
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};

// ---------- Imágenes ----------
let HOJA,PARED;const esperan=[],foto=s=>{const i=new Image();i.onload=()=>{for(const f of esperan)f()};i.src=asset(s);return i},ya=i=>i&&i.complete&&i.naturalWidth>0;
const carga=()=>{HOJA=HOJA||foto('img/gacha/maquina.png');PARED=PARED||foto('img/gacha/salon.png')};
// El mueble de otro color: se cambian sus rojos por los del color pedido
const muebles={};
function mueble(col){if(!col)return HOJA;if(muebles[col])return muebles[col];if(!ya(HOJA))return HOJA;
 try{const[c,g]=tela(HOJA.naturalWidth,HOJA.naturalHeight);g.drawImage(HOJA,0,0);const d=g.getImageData(0,0,c.width,c.height),D=d.data,P={},n=h=>parseInt(h.slice(1),16);
  for(const[a,b]of[['#ff7d9c',mez(col,'#ffffff',.42)],['#e23d6d',col],['#d9366a',mez(col,O,.07)],['#b02a58',mez(col,O,.3)],['#7d1a3f',mez(col,O,.55)],['#ffb3c6',mez(col,'#ffffff',.66)],['#ffd5dd',mez(col,'#ffffff',.82)]])P[n(a)]=n(b);
  for(let i=0;i<D.length;i+=4){const q=P[D[i]<<16|D[i+1]<<8|D[i+2]];if(q!==undefined&&D[i+3]===255){D[i]=q>>16;D[i+1]=q>>8&255;D[i+2]=q&255}}
  g.putImageData(d,0,0);return muebles[col]=c}catch(e){return muebles[col]=HOJA}}   // abierto como archivo suelto, el navegador no deja leer la imagen

// ---------- Cápsulas ----------
const hechas=new Map();
// d = ancho en píxeles · r = rareza · k = giro (0 a 11) · parte: 'a' solo la mitad de arriba, 'b' solo la de abajo
function capsula(d,r,k=0,parte=''){const K=[d,r,k,parte].join();let c=hechas.get(K);if(c)return c;let g;[c,g]=tela(d,d);
 const R=d/2,a=k*V2/12,ca=Math.cos(a),sa=Math.sin(a),n=Math.max(1,Math.round(d/17));
 for(let j=0;j<d;j++)for(let i=0;i<d;i++){const x=i+.5-R,y=j+.5-R,e=Math.hypot(x,y);if(e>R)continue;const v=-x*sa+y*ca;if(parte==='a'&&v>n||parte==='b'&&v<-n)continue;
  const luz=-(x*.55+y*.83)/R,col=r==='LR'?ARCO[Math.min(4,(x*ca+y*sa+R)/d*5|0)]:r==='TR'?PERLA[Math.min(4,(x*ca+y*sa+R)/d*5|0)]:COL[r];
  g.fillStyle=e>R-n?mez(col,O,.62):Math.abs(v)<=n*.75?mez(col,O,.42):v<0?mez(col,'#ffffff',luz>.62?.9:luz>.2?.74:luz>-.3?.6:.46):luz>.25?mez(col,'#ffffff',.22):luz>-.35?col:mez(col,O,luz>-.68?.22:.38);g.fillRect(i,j,1,1)}
 g.fillStyle='#ffffff';const m=d/17;if(parte!=='b')for(const[x,y,w,h]of[[4,3,4,1],[3,4,3,2],[3,6,1,2]])g.fillRect(Math.round(x*m),Math.round(y*m),Math.round(w*m),Math.max(1,Math.round(h*m)));
 if(r==='TR'&&parte!=='b'){const c0=Math.floor(d/2),u=Math.max(1,Math.round(d/15));for(const[t,a]of[[O,1],['#ffffff',0]]){g.fillStyle=t;for(const[w,h]of[[1,7],[3,3],[7,1]])g.fillRect(c0-(w>>1)*u-a*u,c0-(h>>1)*u-a*u,(w+2*a)*u,(h+2*a)*u)}}
 hechas.set(K,c);return c}
const urls={};const icono=(r,d=11,z=2)=>{const u=urls[r+d]=urls[r+d]||capsula(d,r,0).toDataURL();return`<img class="gc-px" alt="" src="${u}" width="${d*z}" height="${d*z}">`};

// ---------- La máquina ----------
const AN=128,AL=176,VX=15,VY=44,VW=98,VH=69,RB=8.5,BOMB=[];
for(let x=27;x<=99;x+=8)BOMB.push([x,4],[x,28]);for(const y of[10,16,22])BOMB.push([23,y],[104,y]);
BOMB.sort((a,b)=>Math.atan2(a[1]-16,(a[0]-64)/3)-Math.atan2(b[1]-16,(b[0]-64)/3));
// mezcla = {N:40,R:38…}: de qué colores están llenas · color = el del mueble (nada = rojo) · lineas = lo que pone el cartel
function crea({mezcla,color,lineas,n=20,vacia}={}){
 const T=Object.entries(mezcla||{N:30,R:40,SR:20,SSR:6,UR:3,LR:1}).filter(e=>e[1]>0),tot=T.reduce((s,e)=>s+e[1],0),una=()=>{let q=Math.random()*tot;for(const[r,p]of T)if((q-=p)<=0)return r;return T[0][0]};
 const B=[];if(!vacia)for(let i=0;i<n;i++)B.push({x:VX+RB+(i%5)*(VW-2*RB)/4+az(-2,2),y:VY+VH-RB-(i/5|0)*16-az(0,3),px:0,py:0,vx:0,vy:0,a:az(0,V2),r:una()});
 // Alguna de las buenas, siempre a la vista
 const top=T.map(e=>e[0]).filter(r=>ORD.indexOf(r)>2);if(top.length&&B.length&&!B.some(b=>top.includes(b.r)))B[B.length-3].r=top[top.length-1];
 if(top.includes('TR')&&B.length&&!B.some(b=>b.r==='TR'))B[B.length-4].r='TR';
 let calma=0;
 const M={B,giro:0,tapa:0,ritmo:.5,lineas:lineas||['',''],color,luz:null,tiembla:0,apagada:!!vacia,
  get viva(){return calma<20},
  paso(dt){if(calma>=20||!B.length)return;const h=Math.min(dt,.034)/3;let mueve=0;
   for(let s=0;s<3;s++){for(const b of B){b.vy+=430*h;b.px=b.x;b.py=b.y;b.x+=b.vx*h;b.y+=b.vy*h}
    for(let q=0;q<4;q++){for(let i=0;i<B.length;i++){const b=B[i];for(let j=i+1;j<B.length;j++){const c=B[j],x=c.x-b.x,y=c.y-b.y,d=Math.hypot(x,y)||.01,o=2*RB-.6-d;if(o>0){const ux=x/d*o/2,uy=y/d*o/2;b.x-=ux;b.y-=uy;c.x+=ux;c.y+=uy}}
      b.x=lim(b.x,VX+RB,VX+VW-RB);b.y=lim(b.y,VY+RB-1,VY+VH-RB)}}
    for(const b of B){b.vx=(b.x-b.px)/h*.992;b.vy=(b.y-b.py)/h*.992;const v=Math.hypot(b.vx,b.vy);if(v<9){b.vx*=.8;b.vy*=.8}b.a+=b.vx*h/RB;mueve=Math.max(mueve,v)}}
   calma=mueve<11?calma+1:0},
  agita(f=1){calma=0;for(const b of B){const p=(b.y-VY)/VH;b.vy-=az(110,215)*f*(.35+p*.75);b.vx+=az(-120,120)*f}},
  pinta(g,x,y,t){const H=mueble(color);if(!ya(HOJA))return;if(M.tiembla)x+=Math.sin(t*90)>0?1:-1;
   g.drawImage(H,0,0,AN,AL,x,y,AN,AL);if(M.apagada){g.fillStyle='rgba(29,21,48,.62)';g.fillRect(x+VX,y+VY,VW,VH)}
   for(const b of B)g.drawImage(capsula(17,b.r,((Math.round(b.a/V2*12)%12)+12)%12),x+Math.round(b.x-8.5),y+Math.round(b.y-8.5));
   g.drawImage(H,AN,0,AN,AL,x,y,AN,AL);
   const k=((Math.floor(M.giro/(Math.PI/8))%8)+8)%8;g.drawImage(H,256+27*(k%4),27*(k>>2),27,27,x+18,y+130,27,27);
   const s=Math.round(M.tapa*17);g.drawImage(H,256,54+s,28,20-s,x+82,y+131,28,20-s);
   const p=Math.floor(t/M.ritmo);BOMB.forEach(([u,v],i)=>{const on=!M.apagada&&(M.ritmo<.2?(i+p)%4<2:(i+p)%2);g.fillStyle=on?'#ffffff':'#b8701c';g.fillRect(x+u,y+v,2,2);if(on){g.fillStyle='rgba(255,250,200,.55)';g.fillRect(x+u-1,y+v,1,2);g.fillRect(x+u+2,y+v,1,2);g.fillRect(x+u,y+v-1,2,1);g.fillRect(x+u,y+v+2,2,1)}});
   if(M.luz){g.globalAlpha=.55;g.fillStyle=M.luz;g.fillRect(x+28,y+8,72,18);g.globalAlpha=.16;g.fillRect(x+VX,y+VY,VW,VH);g.globalAlpha=1}
   letras(g,M.lineas,x+28,y+8,t,M.apagada)}};
 for(let i=0;i<420&&M.viva;i++)M.paso(.033);
 return M}
// La letra del cartel, sin suavizar. A 18,67 píxeles cada punto de la letra Jersey 10 es un píxel del dibujo
const rotulos=new Map(),LETRA='18.6667px "Jersey 10"',hayLetra=()=>!document.fonts||document.fonts.check(LETRA);
function rotulo(t,col){const K=t+col;let c=rotulos.get(K);if(c)return c;let g;[c,g]=tela(1,1);g.font=LETRA;const w=Math.ceil(g.measureText(t).width);[c,g]=tela(w,18);g.font=LETRA;g.textBaseline='alphabetic';g.fillStyle='#ffffff';g.fillText(t,0,14);
 try{const d=g.getImageData(0,0,c.width,18),D=d.data,n=parseInt(col.slice(1),16);for(let i=0;i<D.length;i+=4){const on=D[i+3]>120;D[i]=n>>16;D[i+1]=n>>8&255;D[i+2]=n&255;D[i+3]=on?255:0}g.putImageData(d,0,0)}catch(e){}
 if(hayLetra())rotulos.set(K,c);return c}
// Los textos del cartel se turnan; el que no cabe, corre
function letras(g,L,x,y,t,flojo){L=L.filter(Boolean);if(!L.length)return;const i=Math.floor(t/2.4)%L.length,c=rotulo(L[i],flojo?'#8d7cc4':i?'#7fe8ff':'#ffdf6b'),w=c.width;if(w<=72){g.drawImage(c,x+Math.round((72-w)/2),y);return}
 const d=Math.round(lim(t/2.4%1*1.5-.25,0,1)*(w-72)),n=72;g.drawImage(c,d,0,n,18,x,y,n,18)}

// ---------- El salón ----------
const PASO=46*6;
// La pared: filas de máquinas pequeñas. Se pinta más ancha para poder moverla de lado
function pared(w,s){const[c,g]=tela(w+PASO,s);g.fillStyle='#150c2e';g.fillRect(0,0,c.width,s);
 for(let f=0,y=s-76;y>-62;f++,y-=67){if(ya(PARED))for(let i=0;i*46<c.width+46;i++)g.drawImage(PARED,((i*5+f*2)%6)*44,0,44,60,i*46-(f%2?23:0),y,44,60);
  g.fillStyle='#3d2b80';g.fillRect(0,y+60,c.width,1);g.fillStyle='#281a58';g.fillRect(0,y+61,c.width,4);g.fillStyle='#0f0822';g.fillRect(0,y+65,c.width,2);
  if(f){g.fillStyle=`rgba(17,9,40,${Math.min(.8,.16*f+.04)})`;g.fillRect(0,y-1,c.width,68)}}
 // zócalo con su tubo de neón
 g.fillStyle='#241650';g.fillRect(0,s-9,c.width,9);g.fillStyle='#120a28';g.fillRect(0,s-2,c.width,2);
 g.fillStyle='#ffd3e8';g.fillRect(0,s-7,c.width,1);g.fillStyle='#ff5fa8';g.fillRect(0,s-8,c.width,1);g.fillRect(0,s-6,c.width,1);
 [.3,.2,.13,.08,.05].forEach((a,i)=>{g.fillStyle=`rgba(255,95,168,${a})`;g.fillRect(0,s-10-i*2,c.width,2);if(i<2)g.fillRect(0,s-5+i*2,c.width,2)});return c}
// El suelo: baldosas en perspectiva, con el reflejo del neón
function suelo(w,h){const[c,g]=tela(w,h),d=g.createImageData(w,h),D=d.data,n=x=>[x>>16,x>>8&255,x&255],A=n(0x3c2980),B=n(0x2b1b5f),N=n(0xff5fa8);
 for(let y=0;y<h;y++){const p=1/(y+11),zy=Math.floor(560*p),neon=Math.max(0,.42-y/26),osc=lim(.62+y/70,0,1);
  for(let x=0;x<w;x++){const C=(Math.floor((x-w/2)*p*1.15+50)+zy)&1?A:B,i=(y*w+x)*4;for(let k=0;k<3;k++){const v=C[k]*osc;D[i+k]=v+(N[k]-v)*neon}D[i+3]=255}}
 g.putImageData(d,0,0);return c}
// La luz de arriba, en tres escalones: el cono y su mancha en el suelo
function foco(g,cx,s,an){for(const[k,a]of[[1,.05],[.78,.055],[.56,.06]]){g.fillStyle=`rgba(226,205,255,${a})`;for(let y=0;y<s;y++){const m=Math.round((10+(an/2-10)*y/s)*k);g.fillRect(cx-m,y,2*m,1)}
 const R=Math.round(an/2*k),r=Math.round(an*.11*k);for(let y=-r;y<=r;y++){const m=Math.round(R*Math.sqrt(1-y*y/(r*r+.01)));g.fillRect(cx-m,s+y,2*m,1)}}}
function sombra(g,cx,y,an){g.fillStyle='rgba(12,6,30,.5)';for(let j=-4;j<=4;j++){const m=Math.round(an/2*Math.sqrt(1-j*j/20));g.fillRect(cx-m,y+j,2*m,1)}}
// Solo la pared, para el fondo de las demás pantallas
function salon(cv,z=2){carga();const pon=()=>{const w=Math.ceil(cv.clientWidth/z),h=Math.ceil(cv.clientHeight/z);if(!w||!h)return;cv.width=w;cv.height=h;const g=cv.getContext('2d'),s=Math.round(h*.86);g.drawImage(pared(w,s),0,0);g.drawImage(suelo(w,h-s),0,s)};
 pon();if(!ya(PARED))esperan.push(pon);return pon}

// ---------- La máquina en la pantalla ----------
// Todo se mide en píxeles del dibujo: z = cuántos de la pantalla ocupa cada uno. pie = a qué altura (de 0 a 1) se apoya la máquina; cx = dónde está, a lo ancho
function vista(cv,{z=2,pie=.9,cx=.5,maquina}){carga();
 const g=cv.getContext('2d');let M=maquina,W=0,H=0,S=0,PA,SU,vivo=true,raf=0,ant=0,t=0,cam=0,otra=null,dir=1,ult=0;
 const mide=()=>{const w=Math.ceil(cv.clientWidth/z),h=Math.ceil(cv.clientHeight/z);if(!w||!h)return false;if(w!==W||h!==H||!PA||PA._f!==ya(PARED)){W=cv.width=w;H=cv.height=h;g.imageSmoothingEnabled=false;S=Math.round(h*pie)-10;PA=pared(W,S);PA._f=ya(PARED);SU=suelo(W,H-S)}return true};
 function dibuja(){if(!mide())return;const X=Math.round(W*cx),ease=cam*cam*(3-2*cam),d=Math.round(ease*W*1.1)*dir,b=((Math.round(vista.des+d*.5)%PASO)+PASO)%PASO;
  g.drawImage(PA,-b,0);g.drawImage(SU,0,S);foco(g,X,S+8,Math.min(W*.94,190));
  const una=(m,x)=>{sombra(g,x,S+9,136);m.pinta(g,x-64,S+10-AL,t)};if(M)una(M,X-d);if(otra)una(otra,X-d+Math.round(W*1.1)*dir)}
 function cuadro(ms){raf=0;if(!vivo)return;const dt=Math.min(.05,(ms-ant)/1000||.016);ant=ms;t=ms/1000;if(!cv.isConnected||!cv.clientWidth){ult=setTimeout(pide,600);return}
  if(M)M.paso(dt);if(otra){otra.paso(dt);cam+=dt/.42;if(cam>=1){vista.des+=Math.round(W*1.1)*dir*.5;M=otra;otra=null;cam=0}}
  dibuja();if(otra||M&&M.viva||(M&&M.ritmo<.2))pide();else ult=setTimeout(pide,500)}   // parada, solo parpadean las bombillas
 const pide=()=>{clearTimeout(ult);if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};
 const toca=e=>{if(!M||M.apagada||otra)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/z-W*cx+64,y=(e.clientY-r.top)/z-(S+10-AL);if(x>VX&&x<VX+VW&&y>VY&&y<VY+VH){M.agita(.8);suena('tic',.4);suena('clac',.2);pide()}};
 cv.addEventListener('pointerdown',toca);if(!ya(HOJA)||!ya(PARED))esperan.push(()=>vivo&&pide());const obs=new ResizeObserver(pide);obs.observe(cv);pide();if(document.fonts&&document.fonts.load)document.fonts.load(LETRA).then(pide,()=>{});
 return{get M(){return M},cambia(m,d=1){if(quieto()||!W){M=m;pide();return}if(otra)M=otra;otra=m;dir=d;cam=0;pide()},repinta:pide,ajusta(o){z=o.z;pie=o.pie;cx=o.cx||.5;W=0;pide()},para(){vivo=false;clearTimeout(ult);cancelAnimationFrame(raf);obs.disconnect();cv.removeEventListener('pointerdown',toca)}}}
vista.des=0;

// ---------- Sprites de los Pokémon para las escenas ----------
const sprites=new Map();
// Devuelve {c: lienzo con el sprite recortado, b: su silueta blanca, caja: dónde empieza y acaba el dibujo dentro de la imagen}. Si no se puede bajar, usa su cara
function sprite(id){if(sprites.has(id))return sprites.get(id);const p=(async()=>{let caja=null;const i=new Image();i.crossOrigin='anonymous';const ok=await new Promise(r=>{i.onload=()=>r(true);i.onerror=()=>r(false);setTimeout(()=>r(false),6000);i.src=SPR+id+'.png'});let c,g;
  if(ok){[c,g]=tela(i.naturalWidth,i.naturalHeight);g.drawImage(i,0,0);try{const D=g.getImageData(0,0,c.width,c.height).data;let a=c.width,b=0,d=c.height,e=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(D[(y*c.width+x)*4+3]>40){a=Math.min(a,x);b=Math.max(b,x);d=Math.min(d,y);e=Math.max(e,y)}
    if(b>=a){caja=[a,d,b,e,c.width,c.height];const[c2,g2]=tela(b-a+1,e-d+1);g2.drawImage(c,-a,-d);c=c2}}catch(x){}}
  else{const h=new Image(),[u,v]=[(id-GEN[DEX[id].g][0])%16,(id-GEN[DEX[id].g][0])>>4];await new Promise(r=>{h.onload=h.onerror=r;h.src=asset(`img/caras/${DEX[id].g+1}.webp`)});[c,g]=tela(80,80);if(ya(h))g.drawImage(h,u*40,v*40,40,40,0,0,80,80);sprites.delete(id)}
  const[b,q]=tela(c.width,c.height);q.drawImage(c,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#ffffff';q.fillRect(0,0,b.width,b.height);return{c,b,caja}})();sprites.set(id,p);return p}

// ---------- Una escena a toda la pantalla ----------
function abreEscena(nombre){const D=document.createElement('div');D.className='gc-tira';D.setAttribute('role','dialog');D.setAttribute('aria-modal','true');D.setAttribute('aria-label',nombre);
 D.innerHTML='<canvas></canvas><div class="gt-t" aria-live="polite"></div><p class="gt-p"></p><button class="rel azul gt-s">Saltar</button>';(document.getElementById('mm-gacha')||document.body).append(D);
 const cv=D.firstChild,g=cv.getContext('2d'),E={D,g,W:0,H:0,z:2,t:0,salta:false,fin:false,chispas:[],pinta:()=>{},texto:D.children[1],pista:D.children[2],blanco:0};let raf=0,ant=0;const tw=[],esp=[];
 const dpr=Math.max(1,devicePixelRatio||1);
 const mide=()=>{const w=D.clientWidth,h=D.clientHeight,z=Math.max(1,Math.floor(Math.min(w/150,h/268)*dpr)/dpr);if(E.w0===w&&E.h0===h)return;E.w0=w;E.h0=h;E.z=z;E.W=cv.width=Math.ceil(w/z);E.H=cv.height=Math.ceil(h/z);cv.style.width=E.W*z+'px';cv.style.height=E.H*z+'px';D.style.setProperty('--z',z);g.imageSmoothingEnabled=false;E.mide&&E.mide()};
 function cuadro(ms){if(E.fin)return;raf=requestAnimationFrame(cuadro);const dt=Math.min(.05,(ms-ant)/1000||.016);ant=ms;E.t+=dt;mide();
  for(let i=tw.length;i--;){const q=tw[i];q.t+=dt*1000;const p=E.salta?1:Math.min(1,q.t/q.d);q.f(p);if(p>=1){tw.splice(i,1);q.r()}}
  E.pinta(g,dt);for(let i=E.chispas.length;i--;){const c=E.chispas[i];c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=(c.g||0)*dt;c.vx*=1-1.6*dt;if((c.v-=dt)<=0){E.chispas.splice(i,1);continue}g.fillStyle=c.c;const n=c.v>.25?c.n:1;g.fillRect(Math.round(c.x),Math.round(c.y),n,n)}
  if(E.blanco>0){g.globalAlpha=Math.min(1,E.blanco);g.fillStyle='#ffffff';g.fillRect(0,0,E.W,E.H);g.globalAlpha=1;E.blanco-=dt*5}}
 E.anima=(d,f)=>new Promise(r=>tw.push({t:0,d,f,r}));
 // Espera un rato, o hasta que se toque la pantalla
 E.espera=(d,toque=true)=>E.salta?Promise.resolve():new Promise(r=>{const q={r:()=>{clearTimeout(q.t);const i=esp.indexOf(q);if(i>=0)esp.splice(i,1);r()},toque};q.t=d<Infinity?setTimeout(q.r,d):0;esp.push(q)});
 const avanza=()=>{for(const q of[...esp])if(q.toque)q.r()};E.saltar=()=>{if(E.salta)return;E.salta=true;for(const q of[...esp])q.r()};
 D.addEventListener('click',e=>{if(e.target.closest('.gt-s'))E.saltar();else avanza()});
 const tecla=e=>{e.stopImmediatePropagation();if(e.key==='Escape')E.saltar();else if(e.key===' '||e.key==='Enter'){e.preventDefault();if(document.activeElement&&document.activeElement.matches('.gt-s')&&e.key==='Enter')E.saltar();else avanza()}};addEventListener('keydown',tecla,true);
 E.estalla=(x,y,cs,n=26,f=1)=>{for(let i=0;i<n;i++){const a=az(0,V2),v=az(30,150)*f;E.chispas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,g:110,v:az(.35,.95),n:Math.random()<.4?3:2,c:cs[Math.random()*cs.length|0]})}};
 // Rayos que giran detrás, sin suavizar
 E.rayos=(cx,cy,c1,c2,vel=.25)=>{const R=Math.hypot(E.W,E.H),n=12;g.fillStyle=c1;g.fillRect(0,0,E.W,E.H);g.fillStyle=c2;for(let i=0;i<n;i++){const a=i*V2/n+E.t*vel,b=a+V2/n/2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);g.lineTo(cx+Math.cos(b)*R,cy+Math.sin(b)*R);g.fill()}};
 E.cierra=()=>{E.fin=true;cancelAnimationFrame(raf);removeEventListener('keydown',tecla,true);D.remove()};
 mide();raf=requestAnimationFrame(cuadro);return E}
const aro=(g,cx,cy,r,c,n=2)=>{g.fillStyle=c;const k=Math.max(12,r*5|0);for(let i=0;i<k;i++){const a=i*V2/k;g.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),n,n)}};

// ---------- La tirada ----------
// cartas: [{id, r (rareza, o 'TR' si se transforma), rz (su rareza, si r no lo es), col (color de sus rayos), nombre, sub, nueva, destacado, tr (su chapa, ya en HTML)}] · o: {mezcla, color, monedas, rapida}
async function tirada(cartas,o={}){carga();if(!cartas.length)return;const E=abreEscena('Tirada'),{g}=E,L=cartas.map((c,i)=>({...c,i})).sort((a,b)=>ORD.indexOf(a.r)-ORD.indexOf(b.r)||(a.destacado?1:0)-(b.destacado?1:0));
 const M=crea({mezcla:o.mezcla,color:o.color,lineas:['¡Suerte!']}),mejor=L[L.length-1].r,buena=ORD.indexOf(mejor)>2;let PA,SU,S,mx,my,caidas=[],monedas=[],cual=-1,zoom=0;
 const sp=L.map(c=>sprite(c.id));E.mide=()=>{S=Math.round(E.H*.79);PA=pared(E.W,S);SU=suelo(E.W,E.H-S);mx=Math.round(E.W/2-64);my=S+6-AL};E.mide();const mon=new Image();mon.src=asset(POKECOIN_IMG);
 const F={b:null};   // la cápsula que se está abriendo
 const sala=()=>{if(!ya(PARED)||!PA._f){PA=pared(E.W,S);PA._f=ya(PARED)}g.drawImage(PA,-20,0);g.drawImage(SU,0,S);g.fillStyle='rgba(16,8,38,.5)';g.fillRect(0,0,E.W,E.H);foco(g,E.W>>1,S+4,Math.min(E.W*.96,200));sombra(g,E.W>>1,S+6,136)};
 E.pinta=(g,dt)=>{if(!F.b){sala();M.paso(dt);M.pinta(g,mx,my,E.t);for(const c of monedas)if(ya(mon)&&c.p>0&&c.p<1)g.drawImage(mon,0,0,50,50,Math.round(c.x-6),Math.round(c.y-6),13,13);
   for(const c of caidas)if(c.p>0){if(c.p>=1){g.fillStyle='rgba(12,6,30,.45)';g.fillRect(Math.round(c.x-7),Math.round(c.y+7),14,2)}g.drawImage(capsula(17,c.r,c.k),Math.round(c.x-8.5),Math.round(c.y-8.5))}
   return}
  const f=F.b,cx=E.W/2,cy=Math.round(E.H*.42),C=f.luz&&f.c.col||COL[f.c.r],n=ORD.indexOf(f.c.r);
  const base=mez(C,'#160c30',f.luz?.55:.86),rayo=mez(C,'#160c30',f.luz?.3:.8);if(n>1||f.luz)E.rayos(cx,cy,base,rayo,n>2?.5:.2);else{g.fillStyle=base;g.fillRect(0,0,E.W,E.H)}
  if(n>4&&f.luz)for(let i=0;i<5;i++)aro(g,cx,cy,(E.t*60+i*24)%130,(n>5?PERLA:ARCO)[i],2);
  // el círculo de luz donde se apoya
  g.fillStyle='rgba(12,6,30,.35)';for(let j=-6;j<=6;j++){const m=Math.round(46*Math.sqrt(1-j*j/40));g.fillRect(Math.round(cx-m),cy+48+j,2*m,1)}
  if(f.cap!=null){const d=61,k=((f.giro|0)%12+12)%12;g.drawImage(capsula(d,f.c.r,k),Math.round(cx-d/2+f.dx),Math.round(cy-d/2+14+f.cap))}
  if(f.abre>0&&f.abre<1){const d=61,q=f.abre;g.drawImage(capsula(d,f.c.r,0,'a'),Math.round(cx-d/2-q*30),Math.round(cy-d/2+14-q*150));g.drawImage(capsula(d,f.c.r,0,'b'),Math.round(cx-d/2+q*24),Math.round(cy-d/2+14+q*170))}
  if(f.s&&f.sale>0){const s=f.sale,w=Math.round(f.s.c.width*s),h=Math.round(f.s.c.height*s),x=Math.round(cx-w/2),y=cy+50-h;g.drawImage(f.s.c,x,y,w,h);if(f.bl>0){g.globalAlpha=f.bl;g.drawImage(f.s.b,x,y,w,h);g.globalAlpha=1}}
  // las que quedan
  if(L.length>1)L.forEach((c,i)=>{const x=Math.round(cx+(i-(L.length-1)/2)*12),y=E.H-16;if(i<cual){g.fillStyle=mez(COL[c.r],O,.45);g.fillRect(x-2,y-2,4,4)}else{g.drawImage(capsula(9,c.r,0),x-4,y-4);if(i===cual){g.fillStyle='#ffffff';g.fillRect(x-1,y-9,3,2)}}})};
 // 1) Las monedas entran y se gira la manivela
 M.ritmo=.09;const nm=o.monedas?Math.min(5,L.length>1?5:o.monedas):0;for(let i=0;i<nm&&!E.salta;i++){const c={p:0,x:0,y:0};monedas.push(c);const x0=E.W/2+az(-30,30),y0=E.H+10,x1=mx+62,y1=my+134;E.anima(330,p=>{c.p=p;c.x=x0+(x1-x0)*p;c.y=y0+(y1-y0)*p-Math.sin(p*Math.PI)*46}).then(()=>{if(!E.salta)suena('moneda')});await E.espera(90,false)}
 if(nm)await E.espera(320,false);
 let cl=0;M.agita(1);await E.anima(o.rapida?620:1080,p=>{const a=(1-Math.pow(1-p,1.8))*Math.PI*2.5;M.giro=a;const k=a/(Math.PI/4)|0;if(k>cl&&!E.salta){cl=k;suena('raspa',.5);suena('clac',.45);if(k%2)M.agita(.7)}M.tiembla=p<.92?1:0});M.tiembla=0;suena('clac',.9);
 // 2) Caen las cápsulas, la mejor la última
 const dos=L.length>5,sitio=i=>dos?[E.W/2+(i%5-2)*23,S+18+(i/5|0)*19]:[E.W/2+(i-(L.length-1)/2)*23,S+26];
 for(let i=0;i<L.length;i++){if(E.salta)break;const c={p:0,x:0,y:0,k:0,r:L[i].r},x0=mx+96,y0=my+144,[x1,y1]=sitio(i),ult=i===L.length-1&&buena;caidas.push(c);
  if(ult){M.luz=COL[mejor];M.agita(1.1);M.tiembla=1;suena('carga',.3);await E.espera(620,false);M.tiembla=0}
  M.tapa=1;suena('pop',ult?.9:.3);E.anima(440,p=>{c.p=p;c.x=x0+(x1-x0)*Math.min(1,p*1.15);const q=p<.62?p/.62:(p-.62)/.38;c.y=p<.62?y0+(y1-y0)*q*q-Math.sin(q*Math.PI)*26:y1-Math.sin(q*Math.PI)*7;c.k=(p*14|0)%12;if(p>=1){c.k=0;c.y=y1;c.x=x1;if(!E.salta)suena('tic',.4);if(ult){E.estalla(x1,y1,[COL[mejor],'#ffffff'],18,.7);suena('brillo',.6)}}});await E.espera(o.rapida?45:ult?460:95,false);M.tapa=0}
 await E.espera(420,false);
 if(!E.salta&&!o.rapida){E.pista.textContent=L.length>1?'Toca para abrirlas':'Toca para abrirla';await E.espera(2000);E.pista.textContent=''}
 // 3) Se abren
 if(!o.rapida)for(cual=0;cual<L.length&&!E.salta;cual++){const c=L[cual],n=ORD.indexOf(c.r),gorda=n>2,cx=E.W/2,cy=Math.round(E.H*.42),f=F.b={c,cap:-E.H*.6,dx:0,giro:0,abre:0,sale:0,bl:1,luz:false,s:null};E.texto.innerHTML='';E.texto.className='gt-t';
  suena('silbido',.2);await E.anima(210,p=>{f.cap=-E.H*.6*(1-p*p)});suena('clac',.6);
  for(let k=0;k<(gorda?3:1)&&!E.salta;k++){if(gorda)suena('tic',.6);await E.anima(gorda?230:130,p=>{f.dx=Math.round(Math.sin(p*V2)*(gorda?5:3));f.giro=Math.sin(p*V2)>.4?1:Math.sin(p*V2)<-.4?11:0})}f.dx=0;
  if(gorda){suena('carga',.15);await E.anima(420,p=>{f.dx=Math.random()<.5?1:-1;if(p>.5)f.luz=true})}
  f.s=await Promise.race([sp[cual],E.espera(1500,false).then(()=>null)])||f.s;if(E.salta)break;
  f.cap=null;f.luz=true;E.blanco=gorda?1.5:.75;E.estalla(cx,cy+14,n>5?PERLA:n>4?ARCO:[COL[c.r],mez(COL[c.r],'#ffffff',.5),'#ffffff'],gorda?60:18,gorda?1.5:.8);
  suena('pop',.8);if(gorda){suena('boom',n>3?.7:.35);suena('brillo',1);suena('tachan',0)}else if(n===2)suena('campana',.2);else suena('brillo',.1);
  E.anima(520,p=>{f.abre=p});E.anima(190,p=>{f.sale=.55+.45*p});E.anima(gorda?520:260,p=>{f.bl=1-p});
  E.texto.innerHTML=`<b class="gt-r gc-${c.rz||c.r}">${c.rz||c.r}</b><h3>${c.nombre}</h3><p>${c.sub||''}</p>${c.destacado||c.nueva||c.tr?`<div>${c.tr||(c.destacado?'<i class="gc-et oro">Destacado</i>':'')}${c.nueva?'<i class="gc-et ver">¡Nuevo!</i>':''}</div>`:''}`;E.texto.className='gt-t on'+(gorda?' gorda':'');
  if(n>3)for(let k=0;k<5&&!E.salta;k++){await E.espera(260);E.estalla(az(.15,.85)*E.W,az(.1,.5)*E.H,n>5?PERLA:ARCO,22,.8)}
  await E.espera(gorda?2100:L.length>1?760:1300)}
 E.cierra()}

// ---------- Evolucionar ----------
async function evolucion({de,a,antes,nombre,r}){carga();if(quieto())return;const E=abreEscena('Evolución'),{g}=E,[A,B]=await Promise.all([sprite(de),sprite(a)]);let k=0,q=0,fin=0,osc=1;const C=COL[r]||COL.SR;
 E.pinta=()=>{const cx=E.W/2,cy=Math.round(E.H*.44);if(fin)E.rayos(cx,cy,mez(C,'#160c30',.5),mez(C,'#160c30',.25),.5);else{g.fillStyle='#120a28';g.fillRect(0,0,E.W,E.H);for(let i=0;i<5;i++)aro(g,cx,cy+8,140-((E.t*70+i*28)%140),mez('#7fe8ff','#120a28',.55),2)}
  const s=k?B:A,m=fin?1:1-.0*q;g.fillStyle='rgba(12,6,30,.4)';for(let j=-6;j<=6;j++){const n=Math.round(46*Math.sqrt(1-j*j/40));g.fillRect(Math.round(cx-n),cy+48+j,2*n,1)}
  const w=Math.round(s.c.width*m),h=Math.round(s.c.height*m),x=Math.round(cx-w/2),y=cy+50-h;if(osc<1||fin)g.drawImage(s.c,x,y,w,h);if(osc>0){g.globalAlpha=osc;g.drawImage(s.b,x,y,w,h);g.globalAlpha=1}};
 osc=0;E.texto.innerHTML=`<h3>¡${antes} está evolucionando!</h3>`;E.texto.className='gt-t on';suena('psique',.4);await E.espera(700);suena('carga',.9);await E.anima(500,p=>{osc=p});
 for(let d=300;d>38&&!E.salta;d*=.83){k^=1;suena('tic',.3);await E.espera(d,false)}
 k=1;if(!E.salta){E.blanco=1.7;fin=1;E.estalla(E.W/2,E.H*.44,[C,'#ffffff','#7fe8ff'],70,1.5);suena('boom',.5);suena('tachan',0);suena('brillo',1);E.anima(600,p=>{osc=1-p});E.texto.innerHTML=`<b class="gt-r gc-${r}">${r}</b><h3>${nombre}</h3><p>¡${antes} ha evolucionado!</p>`;E.texto.className='gt-t on gorda';D_(E);await E.espera(2600)}
 E.cierra()}
const D_=E=>{const b=E.D.querySelector('.gt-s');if(b)b.textContent='Seguir'};
return{COL,ORD,carga,crea,vista,salon,capsula,icono,tirada,evolucion,sprite};
})();
