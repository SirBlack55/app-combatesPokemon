// EL CAMPAMENTO de Mundo Misterioso: el claro donde vive tu equipo, con la carpa, el gremio, la tienda, el almacén y la hoguera. Es el fondo de la base.
//  · Campamento.vista(lienzo,{equipo:[números],z,cx,pie,junto}) lo pone en marcha. Devuelve {sitios, ajusta(o), equipo(ids), para()}
//    sitios = dónde ha caído cada cosa, en píxeles de la pantalla: {gremio:{x,y,w,h},tienda,almacen,carpa,poste,muneco,e0…e3}, para poner los botones encima
//  · El suelo se pinta con el tileset de la Pradera (tiles.js); los objetos, con img/mazmorras/campamento.png (HOJA dice dónde está cada uno); los Pokémon, con sprites-md.js.
//  · De noche (según el reloj del jugador) se oscurece y la hoguera alumbra. Los compañeros se duermen.
// cx = dónde cae el centro (de 0 a 1) · pie = hasta dónde baja lo que se puede tocar (de 0 a 1) · junto = 1, o menos para apretarlo a lo ancho (solo tumbado)
// Todo se mide en píxeles del dibujo: z = cuántos de la pantalla ocupa cada uno.
const Campamento=(()=>{
const HOJA={almacen:[147,85,60,48],arbol0:[0,85,50,56],arbol1:[51,85,50,56],arbol2:[102,85,44,50],bandera0:[76,185,22,14],bandera1:[99,185,22,14],bandera2:[122,185,22,14],bandera3:[145,185,22,14],carpa:[0,0,92,84],farol:[0,142,18,42],lena:[0,185,40,26],llama0:[60,142,28,36],llama1:[89,142,28,36],llama2:[118,142,28,36],llama3:[147,142,28,36],llama4:[176,142,28,36],llama5:[205,142,28,36],mata:[168,185,14,10],muneco:[208,85,34,44],poste:[19,142,40,40],puesto:[93,0,80,72],tablon:[174,0,62,60],tronco:[41,185,34,18]};
const T=24,VECINOS={tienda:352,almacen:115,gremio:441};   // quién atiende cada sitio: Kecleon, Kangaskhan y Chatot
let IMG;const carga=()=>IMG=IMG||new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=asset('img/mazmorras/campamento.png')});
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const azar=(x,y)=>{let h=(x*374761393+y*668265263)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const ruido=(x,y,t)=>{const a=Math.floor(x/t),b=Math.floor(y/t),u=x/t-a,v=y/t-b,s=k=>k*k*(3-2*k),l=(p,q,k)=>p+(q-p)*k;return l(l(azar(a,b),azar(a+1,b),s(u)),l(azar(a,b+1),azar(a+1,b+1),s(u)),s(v))};
// Hora del jugador → luz: null de día, o el color con el que se multiplica todo
function luz(d=new Date()){const h=d.getHours()+d.getMinutes()/60;if(h>=8&&h<18.5)return null;if(h>=18.5&&h<20.5||h>=6.5&&h<8)return{c:[196,150,176],noche:false};return{c:[86,92,176],noche:true}}

// ---------- Dónde va cada cosa ----------
// Dos repartos: de pie (estrecho) y tumbado (ancho). x,y = el punto del suelo donde se apoya, por el centro
function reparto(W,H,cx,alto,junto=1){
 const L={},pon=(k,h,x,y)=>L[k]={h,x:Math.round(x),y:Math.round(y)};
 if(W<300){   // de pie: el tablón y la carpa arriba, la hoguera en medio, la tienda y el almacén abajo
  const a=Math.max(92,Math.min(124,alto*.35)),b=a+Math.max(50,Math.min(84,(alto-a)*.40)),c=Math.min(alto-4,b+Math.max(58,Math.min(92,(alto-a)*.44)));
  const k=Math.min(1,1-(215-W)*.0042);   // en los móviles estrechos todo se junta un poco para que no se corte
  L.fuego={x:Math.round(cx),y:Math.round(b)};pon('gremio','tablon',cx-65*k,a-4);pon('carpa','carpa',cx+42*k,a+4);pon('tienda','puesto',cx-62*k,c+2);pon('almacen','almacen',cx+66*k,c);pon('muneco','muneco',cx+88*k,b+4);pon('farol','farol',cx-90*k,b-2);if(alto-c>=22)pon('poste','poste',cx+30,Math.min(alto+8,c+50));
 }else{
  const b=Math.min(alto-34,Math.max(150,alto*.74)),a=b-Math.max(40,Math.min(62,alto*.2));
  const k=junto;L.fuego={x:Math.round(cx),y:Math.round(b)};pon('carpa','carpa',cx-2,a);pon('gremio','tablon',cx-92*k,a+8);pon('tienda','puesto',cx+94*k,a+10);pon('almacen','almacen',cx-126*k,b+22);pon('muneco','muneco',cx+122*k,b+16);pon('farol','farol',cx-50*k,a+4);pon('farol2','farol',cx+48*k,a+4);pon('poste','poste',cx+62*k,b+38);
 }
 return L}
// El claro: setos alrededor (0), hierba (1) y un estanque (2)
function claro(W,H,cx,L){
 const w=Math.ceil(W/T)+2,h=Math.ceil(H/T)+2,ox=-Math.round((w*T-W)/2),c=new Uint8Array(w*h).fill(1),x0=v=>Math.floor((v-ox)/T),ancho=W<300?W:Math.min(W,440),li=x0(cx-ancho/2),ld=x0(cx+ancho/2);
 const top=Math.max(1,Math.round((L.carpa.y-84)/T)+1);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const lat=x<=li?li-x:x>=ld?x-ld:-1,r=azar(x*3+1,y*7+2);
  if(y<top||y===top&&(r<.22||lat>=0)||lat>=1||lat===0&&(W>=300||r<.5))c[y*w+x]=0}
 const pinta=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)c[y*w+x]=v};
 if(W<300){const y=Math.floor(L.fuego.y/T)+1;for(const[i,j]of[[0,0],[0,1],[1,0],[1,1],[0,-1]])pinta(i,y+j-1,2)}
 else{const y=Math.floor((L.fuego.y+30)/T);for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(!(i<2&&j===0||i===0&&j===3||i===0&&j===1))pinta(ld-4+i,y+j,2)}
 // la salida, abajo en el centro
 for(let y=Math.floor((L.fuego.y+20)/T);y<h;y++)for(let x=x0(cx-34);x<=x0(cx+34);x++)pinta(x,y,1);
 return{ancho:w,alto:h,c,ox}}
// Tierra pisada: un claro alrededor de la hoguera y senderos hasta cada sitio
function tierra(g,W,H,L){
 const F=L.fuego,P=Object.entries(L).filter(([k])=>/gremio|carpa|tienda|almacen|muneco/.test(k)).map(([,o])=>[o.x,o.y+3]);P.push([F.x+4,H+20]);
 const d=g.getImageData(0,0,W,H),D=d.data,pon=(i,c)=>{D[i]=c>>16;D[i+1]=c>>8&255;D[i+2]=c&255};
 const seg=(x,y,a,b)=>{const vx=b[0]-a[0],vy=(b[1]-a[1])*1.5,wx=x-a[0],wy=(y-a[1])*1.5,t=Math.max(0,Math.min(1,(wx*vx+wy*vy)/(vx*vx+vy*vy||1)));return Math.hypot(wx-vx*t,wy-vy*t)};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let q=Math.hypot((x-F.x)/54,(y-F.y-3)/30);for(const p of P)q=Math.min(q,seg(x,y,[F.x,F.y],p)/11.5);
  q+=(ruido(x+40,y+90,7)-.5)*.42+(azar(x,y)-.5)*.1;if(q>1.08)continue;
  const i=(y*W+x)*4;if(D[i+2]>120&&D[i+1]<D[i+2])continue;   // el agua no se pisa
  const n=ruido(x,y,5),r=azar(x*5+3,y*3+7);
  pon(i,q>1?0x3c9210:q>.93?0xa37a42:q>.86?0xb88d52:r<.03?0x9c7440:r>.985?0xe8c78e:n>.62?0xd3a86a:n>.34?0xc89c5f:0xbf9256)}
 g.putImageData(d,0,0)}

// El bosque: copas de árbol sobre los setos que no tocan el claro
function bosque(M,H,spr){
 const{ancho:w,alto:h,c,ox}=M,seto=(x,y)=>x<0||y<0||x>=w||y>=h||c[y*w+x]===0;
 for(let f=0,y=6;y<H+70;y+=17,f++)for(let i=-1;i<w*T/30+1;i++){
  const X=ox+i*30+(f%2)*15+Math.round((azar(i,f)-.5)*9),Y=y+Math.round((azar(f,i+50)-.5)*7),a=Math.floor((X-ox)/T),b=Math.floor((Y-10)/T);let ok=true;
  for(let v=-1;v<=1&&ok;v++)for(let u=-1;u<=1&&ok;u++)if(!seto(a+u,b+v))ok=false;
  if(ok&&seto(a,b+2)&&seto(a-1,b+2)&&seto(a+1,b+2)||ok&&Y>H+10)spr('arbol'+Math.floor(azar(i*3,f*5)*3),X,Y)}}

const sombra=(g,x,y,rx,ry,a=.28)=>{g.fillStyle=`rgba(16,10,40,${a})`;for(let j=-ry;j<=ry;j++){const m=Math.round(rx*Math.sqrt(1-j*j/(ry*ry+.6)));g.fillRect(x-m,y+j,2*m,1)}};

// ---------- En marcha ----------
function vista(cv,o){
 const g=cv.getContext('2d');let z=o.z,W=0,H=0,L=null,FO=null,H1=null,vivo=true,raf=0,ant=0,t=0,ult=0,LZ=luz(),MA=null,pj=[],bichos=[];const V={sitios:{}};
 const spr=(k,x,y,q=g)=>{const h=HOJA[k];if(H1&&h)q.drawImage(H1,h[0],h[1],h[2],h[3],Math.round(x-h[2]/2),Math.round(y-h[3]),h[2],h[3])};
 function mide(){const w=Math.ceil(cv.clientWidth/z),h=Math.ceil(cv.clientHeight/z);if(!w||!h)return false;if(w!==W||h!==H){W=cv.width=w;H=cv.height=h;g.imageSmoothingEnabled=false;monta()}return true}
 async function monta(){
  const w=W,h=H,cx=Math.round(W*(o.cx||.5)),alto=Math.round(H*(o.pie||1));L=reparto(W,H,cx,alto,o.junto);
  const M=claro(W,H,cx,L);H1=H1||await carga();const S=await TilesMD.pintarPiso(M,'pradera-celebi');if(!vivo||w!==W||h!==H)return;
  const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(S,M.ox,0);tierra(q,W,H,L);
  bosque(M,H,(k,x,y)=>spr(k,x,y,q));
  for(let i=0;i<W*H/900;i++){const x=azar(i,3)*W,y=azar(i,9)*H,p=q.getImageData(Math.min(W-1,x|0),Math.min(H-1,Math.max(0,(y|0)-2)),1,1).data;if(p[1]>150&&p[0]<130&&p[2]<60&&azar(i,5)<.4)spr('mata',x,y,q)}
  for(const k in L)if(L[k].h){const s=HOJA[L[k].h];sombra(q,L[k].x+3,L[k].y-1,Math.round(s[2]*.5),Math.max(3,Math.round(s[2]*.09)))}
  FO=c;coloca();sitios();pide()}
 // Botones: el rectángulo de cada cosa
 function sitios(){const S=V.sitios={};for(const k in L)if(L[k].h){const s=HOJA[L[k].h];S[k]={x:(L[k].x-s[2]/2)*z,y:(L[k].y-s[3])*z,w:s[2]*z,h:s[3]*z}}
  pj.filter(p=>p.e>=0).forEach(p=>S['e'+p.e]={x:(p.cx-15)*z,y:(p.cy-20)*z,w:30*z,h:32*z});if(o.alMedir)o.alMedir(S)}
 // Pokémon: tu equipo alrededor de la hoguera y quien atiende cada sitio
 const HUECOS=[[-33,3,2],[34,5,6],[-19,24,3],[21,25,5]];
 function coloca(){
  const F=L.fuego;pj=[];o.equipo.slice(0,4).forEach((id,i)=>{const[dx,dy,d]=HUECOS[i];pj.push({id,e:i,cx:F.x+dx,cy:F.y+dy,x:F.x+dx,y:F.y+dy,d,d0:d,a:'Idle',at:i*.7,esp:4+i*3+Math.random()*6})});
  const al=W<300?{tienda:[52,-2,0],almacen:[-40,1,0],gremio:[Math.round((L.carpa.x-12-L.gremio.x)/2),6,1]}:{tienda:[49,4,7],almacen:[40,2,0],gremio:[-40,4,1]};
  for(const k in VECINOS){const[dx,dy,d]=al[k];pj.push({id:VECINOS[k],e:-1,cx:L[k].x+dx,cy:L[k].y+dy-4,x:L[k].x+dx,y:L[k].y+dy-4,d,d0:d,a:'Idle',at:dx*.1,esp:1e9})}
  for(const p of pj)SpritesMD.cargar(p.id).then(s=>{p.s=s;pide()});
  bichos=[...Array(LZ&&LZ.noche?12:5)].map((_,i)=>({x:azar(i,21)*W,y:H*.25+azar(i,22)*H*.6,f:azar(i,23)*9}))}
 function mueve(p,dt){p.at+=dt;if(p.e<0||quieto())return;
  if(LZ&&LZ.noche&&p.e>0){p.a='Sleep';return}
  if(p.va){const dx=p.va[0]-p.x,dy=p.va[1]-p.y,d=Math.hypot(dx,dy),v=20*dt;if(d<=v){p.x=p.va[0];p.y=p.va[1];p.va=p.cola&&p.cola.shift()||null;if(!p.va){p.a='Idle';p.at=0;p.d=p.d0;p.esp=6+Math.random()*9}}else{p.x+=dx/d*v;p.y+=dy/d*v;p.d=(Math.round(Math.atan2(dx,dy)/(Math.PI/4))+8)%8;p.a='Walk'}return}
  p.esp-=dt;if(p.esp<=0){const s=p.cx<L.fuego.x?-1:1,a=[p.cx+s*(8+Math.random()*13),p.cy+(Math.random()-.35)*12];p.va=a;p.cola=[[p.cx,p.cy]]}}
 function pokemon(p){const x=Math.round(p.x),y=Math.round(p.y);sombra(g,x,y+5,7,3,.3);if(p.e>=0)aro(x,y+5,p.e?'#5fd6ff':'#ffd23f');
  const f=p.s&&SpritesMD.fotograma(p.s,p.a,p.d,p.at,true);if(f)g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,x-(f.fw>>1),y-(f.fh>>1),f.fw,f.fh)}
 function aro(x,y,c){g.fillStyle=c;for(let j=-4;j<=4;j++){const m=Math.round(9*Math.sqrt(1-j*j/17)),n=Math.abs(j)<4?Math.round(9*Math.sqrt(Math.max(0,1-(Math.abs(j)+1)**2/17))):0;g.fillRect(x-m,y+j,Math.max(1,m-n),1);g.fillRect(x+m-Math.max(1,m-n),y+j,Math.max(1,m-n),1)}}
 // La noche: un velo que se multiplica, más claro cuanto más cerca del fuego
 function velo(){
  if(!MA||MA.width!==W||MA.height!==H){MA=document.createElement('canvas');MA.width=W;MA.height=H}
  const q=MA.getContext('2d'),C=LZ.c,mix=(a,k)=>`rgb(${C.map((v,i)=>Math.round(v+(a[i]-v)*k)).join()})`,pul=Math.round(Math.sin(t*7)*1.4+Math.sin(t*11.3));q.fillStyle=mix([0,0,0],0);q.fillRect(0,0,W,H);
  const disco=(x,y,r,c)=>{q.fillStyle=c;for(let j=-Math.round(r*.72);j<=r*.72;j++){const m=Math.round(r*Math.sqrt(1-(j/(r*.72+.5))**2));q.fillRect(Math.round(x-m),Math.round(y+j),2*m,1)}},F=L.fuego,n=LZ.noche?1:.55;
  const focos=[[F.x,F.y-6,104]];for(const k in L)if(L[k].h==='farol')focos.push([L[k].x,L[k].y-32,44]);
  [[1,.1],[.91,.2],[.82,.31],[.73,.42],[.64,.53],[.55,.64],[.46,.76],[.37,.88],[.28,1]].forEach(([r,k])=>{for(const[x,y,R]of focos)disco(x,y,R*r+pul,mix([255,k>.8?226:206,k>.8?176:150],k*n))});
  g.globalCompositeOperation='multiply';g.drawImage(MA,0,0);g.globalCompositeOperation='source-over'}
 function dibuja(){
  if(!FO)return;g.drawImage(FO,0,0);
  const D=pj.map(p=>[p.y+6,()=>pokemon(p)]);for(const k in L)if(L[k].h)D.push([L[k].y-(L[k].h==='carpa'?8:2),()=>{const o=L[k];spr(o.h,o.x,o.y);if(k==='carpa'){const b=HOJA.bandera0;g.drawImage(H1,...HOJA['bandera'+(quieto()?0:Math.floor(t*6)%4)],o.x+1,o.y-84,b[2],b[3])}}]);
  const F=L.fuego;D.push([F.y+4,()=>{spr('lena',F.x,F.y+11);spr('llama'+(quieto()?0:Math.floor(t*9)%6),F.x,F.y+4)}]);
  for(const x of D.sort((a,b)=>a[0]-b[0]))x[1]();
  if(LZ)velo();
  // chispas de la hoguera, y luciérnagas (de noche) o mariposas
  for(let i=0;i<7;i++){const p=(t*.45+i/7)%1,x=F.x+Math.sin(i*2.4+t*1.6+p*5)*(3+p*9),y=F.y-18-p*46;g.globalAlpha=1-p;g.fillStyle=i%2?'#ffc23a':'#ff8a3a';g.fillRect(Math.round(x),Math.round(y),p<.5?2:1,p<.5?2:1)}g.globalAlpha=1;
  bichos.forEach((b,i)=>{const x=Math.round(b.x+Math.sin(t*.5+b.f)*22+Math.sin(t*1.3+i)*6),y=Math.round(b.y+Math.cos(t*.4+b.f*2)*14);
   if(LZ&&LZ.noche){const k=Math.sin(t*2+b.f*3);if(k>-.2){g.globalAlpha=.35;g.fillStyle='#d8ff7a';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);g.globalAlpha=1;g.fillStyle='#fbffd0';g.fillRect(x,y,1,1)}}
   else{const a=Math.floor(t*8+i)%2;g.fillStyle=['#ffffff','#ffe27a','#ff9ec0'][i%3];g.fillRect(x-1-a,y-1,1+a,2);g.fillRect(x+1,y-1,1+a,2);g.fillStyle='#2a1c3c';g.fillRect(x,y-1,1,2)}})}
 function cuadro(ms){raf=0;if(!vivo)return;if(!cv.isConnected||!cv.clientWidth){ult=setTimeout(pide,600);return}
  if(ms-ant<38){pide();return}const dt=Math.min(.1,(ms-ant)/1000);ant=ms;t+=dt;if(!mide()){pide();return}for(const p of pj)mueve(p,dt);dibuja();if(!quieto())pide()}   // unos 25 por segundo: de sobra para esto
 const pide=()=>{clearTimeout(ult);if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};
 const reloj=setInterval(()=>{const n=luz();if((n&&n.c.join())!==(LZ&&LZ.c.join())){LZ=n;if(L)coloca()}},30000);
 const obs=new ResizeObserver(()=>{if(mide())pide()});obs.observe(cv);mide();pide();
 return Object.assign(V,{ajusta(n){Object.assign(o,n);z=o.z;W=0;if(mide())pide()},equipo(ids){o.equipo=ids;if(L)coloca();pide()},luz(l){LZ=l;if(L)coloca();pide()},para(){vivo=false;clearTimeout(ult);clearInterval(reloj);cancelAnimationFrame(raf);obs.disconnect()}})}
return{vista,carga,luz,HOJA};
})();
