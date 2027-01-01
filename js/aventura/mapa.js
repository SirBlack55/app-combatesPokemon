// EL MAPA DE LA AVENTURA: la región vista desde arriba, con el primero de tu equipo andando de un lugar a otro. Solo dibuja: las reglas están en aventura.js.
//   const V=MapaAventura.vista(caja,{region,en,lider,estado,cosas,util,alMover});   caja = el hueco donde va (dentro pone el lienzo y los nombres)
//    · en = lugar donde estás · lider = número de Pokédex del que anda · estado(id) → 'aqui' | 'si' (visitado) | 'nuevo' | 'no' (cerrado) | 'pronto'
//    · cosas(id) → true si allí queda algo por hacer · util() → {x,y,w,h} en píxeles de pantalla: lo que no tapan otras cosas (ahí se centra)
//   V.anda(['paleta','ruta1',…]) → promesa: va andando · V.centra() · V.mira(id) lleva la vista a un lugar · V.refresca() si cambia algún estado · V.lider(id) · V.para()
// Los nombres son botones de verdad (data-k="ve:lugar"), así que se tocan, se leen y se recorren con el teclado.
// El dibujo sale de docs/dibujos/kanto.py (MAPAS, en mapa-kanto.js). Lo que aún no se puede visitar lo tapan las nubes solas, según lo que haya en regiones.js.
// Un lugar nuevo que no esté dibujado se coloca al lado de su vecino, o donde diga su pos:[x,y].
const MapaAventura=(()=>{
const HOJA=COSAS_AV;
const cargas={},carga=s=>cargas[s]=cargas[s]||new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete cargas[s];ok(null)};i.src=asset(s)});
const quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,azar=(x,y)=>{let h=(x*374761393+y*668265263)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const lienzo=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),tope=(v,a,b)=>Math.max(a,Math.min(b,v));

// ---------- Dónde está cada lugar ----------
function sitio(R,M,id,n=0){const N=M.nodos[id],p=R.nodos[id];if(N)return N;if(p&&p.pos)return p.pos;
 const v=n<4&&Object.keys(R.nodos).find(k=>k!==id&&((p&&p.con||[]).includes(k)||(R.nodos[k].con||[]).includes(id)));
 if(!v)return[M.w/2,M.h/2];const[a,b]=sitio(R,M,v,n+1);return[a+44,b+18]}
function camino(R,M,a,b){const c=M.caminos[a+'-'+b],d=M.caminos[b+'-'+a];return c?c:d?[...d].reverse():[sitio(R,M,a),sitio(R,M,b)]}

// ---------- Dónde hay mar (para sus brillos y para no taparlo con nubes) ----------
const hechos={};
function estudia(M){
 const F=M.mar||[],agua=(x,y)=>{if(x<0||y<0||x>=M.w||y>=M.h)return true;const f=F[y>>3],c=x>>3;return!!f&&(parseInt(f[c>>2],16)>>(3-(c&3))&1)===1},mar=[];
 for(let i=0;i<900&&mar.length<260;i++){const x=azar(i,3)*(M.w-8)|0,y=azar(i,9)*(M.h-2)|0;if(agua(x,y)&&agua(x+7,y))mar.push([x,y,azar(i,5)*6,3+(azar(i,7)*4|0)])}
 return{mar,tierra:(x,y)=>!agua(x|0,y|0)}}
// Las nubes tapan la tierra que queda lejos de los lugares abiertos y de sus caminos
function nublado(R,M,E,pronto){
 const A=[],ids=Object.keys(R.nodos).filter(k=>!pronto(k));for(const k of ids){const[x,y]=sitio(R,M,k);A.push([x,y,84,64]);for(const v of R.nodos[k].con||[])if(ids.includes(v))for(const p of camino(R,M,k,v))A.push([p[0],p[1],62,48])}
 const lejos=(x,y)=>A.every(([a,b,p,q])=>((x-a)/p)**2+((y-b)/q)**2>1),cerr=Object.entries(M.nodos).filter(([k])=>!ids.includes(k)).map(([,p])=>p),L=[];
 for(let f=0,y=2;y<M.h+16;y+=15,f++)for(let i=-1;i<M.w/29+1;i++){const x=i*29+(f%2)*15+(azar(i,f)-.5)*10,b=y+(azar(f,i+40)-.5)*8;
  if(lejos(x,b)&&(E.tierra(x,b)||E.tierra(x+12,b)||E.tierra(x-12,b)||cerr.some(([p,q])=>Math.hypot(x-p,(y-q)*1.2)<34)))L.push([x,b,'nube'+[0,1,2,1,0,3][azar(i*3,f*5)*6|0],azar(i,f*7)*6])}
 for(const[f,y]of[[0,-5],[1,-23]])for(let i=-1;i<M.w/27+1;i++)L.unshift([i*27+f*14+(azar(i,f+80)-.5)*9,y+(azar(f,i+90)-.5)*5,'nube'+[1,0,1,2,0][azar(i,f+70)*5|0],azar(i,f+60)*6]);   // y una hilera en lo alto del mapa, que se ve por detrás de tu equipo
 return L.reverse()}   // de abajo arriba: así se ve la sombra de cada una sobre la siguiente

function vista(caja,o){
 const R=o.region,M=MAPAS[R.id]||{img:'',w:400,h:300,nodos:{},caminos:{}},DPR=()=>window.devicePixelRatio||1;
 const cv=document.createElement('canvas'),S=document.createElement('div');cv.className='av-cv';S.className='av-sit';caja.prepend(cv,S);
 const g=cv.getContext('2d');let e=2,z=2,W=0,H=0,cw=0,ch=0,im=null,cosas=null,E=null,NB=[],VT=[],LZ=Campamento.luz(),MB=null,MV=null,vivo=true,raf=0,ant=0,t=0,ult=0,sp=null,libre=false,arr=null,vel=[0,0],mueve=0,fuera=null;
 const p0=sitio(R,M,o.en),yo={x:p0[0],y:p0[1],d:0,a:'Idle',at:0,ruta:null},cam={x:0,y:0},meta={x:0,y:0};let puesta=false;
 const pronto=id=>o.estado(id)==='pronto';

 // ----- Nombres -----
 function nombres(){S.textContent='';for(const id of Object.keys(R.nodos)){const n=R.nodos[id],b=document.createElement('button'),s=document.createElement('span');b.dataset.k='ve:'+id;b.dataset.id=id;s.textContent=n.nombre;b.append(s);S.append(b)}refresca()}
 function refresca(){for(const b of S.children){const id=b.dataset.id,q=o.estado(id),c=o.cosas&&q==='si'&&o.cosas(id)||q==='aqui'&&o.cosas&&o.cosas(id);b.dataset.e=q;b.classList.toggle('cosas',!!c);b.setAttribute('aria-label',R.nodos[id].nombre+({aqui:', estás aquí',nuevo:', sin visitar',no:', cerrado',pronto:', próximamente'}[q]||''))}
  if(E){NB=nublado(R,M,E,pronto);MB=null}coloca();pide()}
 function coloca(){for(const b of S.children){const[x,y]=sitio(R,M,b.dataset.id);b.style.left=x*z+'px';b.style.top=y*z+'px'}}

 // ----- Tamaño: cada píxel del dibujo ocupa un número entero de píxeles de la pantalla -----
 function mide(){const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return false;if(w===cw&&h===ch)return true;cw=w;ch=h;
  const d=DPR(),u=o.util(),k=Math.max(2,Math.ceil(Math.max(u.w/M.w,h/M.h)-.02),w>=1700&&h>=800?3:2);e=Math.max(1,Math.round(k*d));z=e/d;W=cv.width=Math.ceil(w/z)+1;H=cv.height=Math.ceil(h/z)+1;cv.style.width=W*z+'px';cv.style.height=H*z+'px';g.imageSmoothingEnabled=false;MB=null;
  coloca();if(!libre)centra(true);else limita(cam);return true}
 // La vista no se sale del mapa: lo que tapan los paneles no cuenta
 function limita(c){const u=o.util(),x0=-u.x/z,y0=-u.y/z,x1=M.w-(u.x+u.w)/z,y1=M.h-(u.y+u.h)/z;c.x=x1<x0?(x0+x1)/2:tope(c.x,x0,x1);c.y=y1<y0?(y0+y1)/2:tope(c.y,y0,y1);return c}
 function hacia(x,y,ya){const u=o.util();meta.x=x-(u.x+u.w/2)/z;meta.y=y-6-(u.y+u.h/2)/z;limita(meta);if(ya||!puesta||quieto()){cam.x=meta.x;cam.y=meta.y;puesta=true}pide()}
 const centra=ya=>{libre=false;vel=[0,0];hacia(yo.x,yo.y,ya)};
 function mira(id){libre=true;vel=[0,0];const[x,y]=sitio(R,M,id);hacia(x,y);mueve=1}
 function avisaFuera(){const u=o.util(),dx=Math.abs((yo.x-cam.x)*z-u.x-u.w/2),dy=Math.abs((yo.y-cam.y)*z-u.y-u.h/2),f=libre&&(dx>u.w*.34||dy>u.h*.34);if(f!==fuera){fuera=f;if(o.alMover)o.alMover(f)}}

 // ----- Arrastrar -----
 const abajo=ev=>{if(ev.button||ev.pointerType==='touch'&&!ev.isPrimary)return;arr={id:ev.pointerId,x:ev.clientX,y:ev.clientY,cx:cam.x,cy:cam.y,ya:false,t:ev.timeStamp};vel=[0,0]},
  sigue=ev=>{if(!arr||ev.pointerId!==arr.id)return;const dx=ev.clientX-arr.x,dy=ev.clientY-arr.y;if(!arr.ya){if(Math.hypot(dx,dy)<7)return;arr.ya=true;libre=true;mueve=0;caja.classList.add('arrastra');try{caja.setPointerCapture(ev.pointerId)}catch(_){}}
   const x=cam.x,y=cam.y,dt=Math.max(8,ev.timeStamp-arr.t);cam.x=arr.cx-dx/z;cam.y=arr.cy-dy/z;limita(cam);vel=[vel[0]*.6+(cam.x-x)/dt*400,vel[1]*.6+(cam.y-y)/dt*400];arr.t=ev.timeStamp;pide()},
  arriba=ev=>{if(!arr||ev.pointerId!==arr.id)return;if(arr.ya){caja.classList.remove('arrastra');mueve=0;if(ev.timeStamp-arr.t>90)vel=[0,0];noClic=performance.now()}arr=null;pide()};
 let noClic=0;caja.addEventListener('pointerdown',abajo);caja.addEventListener('pointermove',sigue);caja.addEventListener('pointerup',arriba);caja.addEventListener('pointercancel',arriba);
 caja.addEventListener('click',ev=>{if(performance.now()-noClic<350){ev.stopPropagation();ev.preventDefault()}},true);   // al soltar después de arrastrar no se pulsa nada
 const rueda=ev=>{if(ev.ctrlKey)return;ev.preventDefault();libre=true;mueve=0;cam.x+=(ev.shiftKey?ev.deltaY:ev.deltaX)/z*.8;cam.y+=(ev.shiftKey?0:ev.deltaY)/z*.8;limita(cam);pide()};caja.addEventListener('wheel',rueda,{passive:false});
 S.addEventListener('focusin',ev=>{const b=ev.target.closest('button');if(!b||!b.matches(':focus-visible'))return;caja.scrollLeft=caja.scrollTop=0;const[x,y]=sitio(R,M,b.dataset.id),u=o.util(),a=(x-cam.x)*z-u.x,c=(y-cam.y)*z-u.y;if(a<50||c<50||a>u.w-50||c>u.h-50)mira(b.dataset.id)});

 // ----- Andar -----
 function anda(ids){return new Promise(ok=>{const P=[];ids.slice(1).forEach((b,i)=>{const c=camino(R,M,ids[i],b);P.push(...(i?c.slice(1):c))});const L=P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
  const fin=()=>{caja.classList.remove('anda');const q=P[P.length-1]||sitio(R,M,ids[ids.length-1]);yo.x=q[0];yo.y=q[1];yo.ruta=null;yo.a='Idle';yo.at=0;yo.d=0;centra();ok()};
  if(P.length<2||quieto())return fin();yo.ruta={P,i:0,v:Math.max(92,L/1.5),fin};yo.a='Walk';libre=false;caja.classList.add('anda');pide()})}
 function paso(dt){const r=yo.ruta;let m=r.v*dt;while(m>0){const b=r.P[r.i+1];if(!b)return r.fin();const dx=b[0]-yo.x,dy=b[1]-yo.y,d=Math.hypot(dx,dy);if(d>.6)yo.d=(Math.round(Math.atan2(dx,dy)/(Math.PI/4))+8)%8;if(d<=m){yo.x=b[0];yo.y=b[1];r.i++;m-=d}else{yo.x+=dx/d*m;yo.y+=dy/d*m;m=0}}hacia(yo.x,yo.y)}

 // ----- La luz: de noche, todo más oscuro menos las ventanas y lo que rodea a tu Pokémon -----
 function luces(){if(!LZ)return;const c=LZ.c,mix=(a,k)=>`rgb(${c.map((v,i)=>Math.round(v+(a[i]-v)*k)).join()})`,f=LZ.noche?1:.45;MB=lienzo(M.w,M.h);const q=MB.getContext('2d');q.fillStyle=mix([0,0,0],0);q.fillRect(0,0,M.w,M.h);
  const disco=(q,x,y,r,k)=>{q.fillStyle=mix([255,222,160],k);for(let j=-Math.round(r*.8);j<=r*.8;j++){const m=Math.round(r*Math.sqrt(1-(j/(r*.8+.5))**2));q.fillRect(Math.round(x-m),Math.round(y+j),2*m,1)}};
  VT=(M.ventanas||[]).filter(([x,y])=>!NB.some(([a,b,k])=>Math.abs(x-a)<HOJA[k][2]/2+3&&Math.abs(y-b)<HOJA[k][3]/2+2));
  if(LZ.noche)for(const[r,k]of[[20,.12],[16,.24],[12,.38],[8,.52]])for(const v of VT)disco(q,v[0]+v[2]/2|0,v[1]+3,r,k*f);
  MV=lienzo(120,96);const h=MV.getContext('2d');for(const[r,k]of[[58,.08],[52,.18],[46,.3],[40,.43],[34,.56],[28,.7],[22,.84],[16,.96]])disco(h,60,48,r,k*f)}
 let vel0=null;function velo(cx,cy){if(!MB)luces();if(!vel0||vel0.width!==W||vel0.height!==H)vel0=lienzo(W,H);const q=vel0.getContext('2d'),c=`rgb(${LZ.c.join()})`;q.globalCompositeOperation='source-over';q.fillStyle=c;q.fillRect(0,0,W,H);q.drawImage(MB,-cx,-cy);
  q.globalCompositeOperation='lighten';q.drawImage(MV,Math.round(yo.x)-60-cx,Math.round(yo.y)-52-cy);g.globalCompositeOperation='multiply';g.drawImage(vel0,0,0);g.globalCompositeOperation='source-over';if(LZ.noche){g.fillStyle='#ffe28a';for(const[a,b,w,h]of VT)g.fillRect(a-cx,b-cy,w,h)}}

 // ----- Dibujar -----
 const elipse=(x,y,rx,ry,c)=>{g.fillStyle=c;for(let j=-ry;j<=ry;j++){const m=Math.round(rx*Math.sqrt(1-j*j/(ry*ry+.6)));g.fillRect(x-m,y+j,2*m,1)}};
 function aro(x,y,rx,ry,c){g.fillStyle=c;for(let j=-ry;j<=ry;j++){const m=Math.round(rx*Math.sqrt(1-j*j/(ry*ry+1))),n=Math.abs(j)<ry?Math.round(rx*Math.sqrt(Math.max(0,1-(Math.abs(j)+1)**2/(ry*ry+1)))):0,a=Math.max(1,m-n);g.fillRect(x-m,y+j,a,1);g.fillRect(x+m-a,y+j,a,1)}}
 // La marca de cada lugar: blanca si ya has estado, amarilla y con un latido si es nueva, y con candado si está cerrada
 function marca(x,y,q){const C={si:['#fff6de','#c98f4a'],nuevo:['#ffd23f','#c4741a'],no:['#a9a3ba','#5b5468']}[q];if(!C)return;
  if(q==='nuevo'&&!quieto()){const k=(t*.8)%1;g.globalAlpha=1-k;aro(x,y,6+Math.round(k*9),4+Math.round(k*6),'#fff3a8');g.globalAlpha=1}
  elipse(x,y+1,6,4,'#2a2140');elipse(x,y,5,3,C[1]);elipse(x,y-1,4,2,C[0]);
  if(q==='no'){const a=x-4,b=y-15;g.fillStyle='#2a2140';g.fillRect(a+1,b,7,4);g.fillRect(a,b+3,9,8);g.fillStyle='#d5dbea';g.fillRect(a+2,b+1,5,1);g.fillRect(a+2,b+2,1,2);g.fillRect(a+6,b+2,1,2);g.fillStyle='#ffc53d';g.fillRect(a+1,b+4,7,6);g.fillStyle='#fff3b8';g.fillRect(a+1,b+4,7,1);g.fillStyle='#2a2140';g.fillRect(a+4,b+6,1,2)}}
 function dibuja(){
  const cx=Math.floor(cam.x),cy=Math.floor(cam.y),pz=quieto();cv.style.transform=`translate(${((cx-cam.x)*z).toFixed(2)}px,${((cy-cam.y)*z).toFixed(2)}px)`;S.style.transform=`translate(${(-cam.x*z).toFixed(2)}px,${(-cam.y*z).toFixed(2)}px)`;
  g.fillStyle='#3a9ddf';g.fillRect(0,0,W,H);if(!im)return;g.drawImage(im,-cx,-cy);
  g.fillStyle='#c4eefb';for(const[x,y,f,l]of E.mar){const a=x-cx,b=y-cy;if(a<-8||b<0||a>W||b>H)continue;const k=pz?.5:(t*.5+f)%3;if(k<1){const n=Math.round(l*Math.sin(Math.PI*k));g.fillRect(a+((l-n)>>1),b,n,1)}}
  for(const id of Object.keys(R.nodos)){const q=o.estado(id);if(q==='aqui'||q==='pronto')continue;const[x,y]=sitio(R,M,id),a=Math.round(x-cx),b=Math.round(y-cy);if(a>-16&&b>-16&&a<W+16&&b<H+16)marca(a,b,q)}
  const x=Math.round(yo.x)-cx,y=Math.round(yo.y)-cy;elipse(x,y+1,8,4,'rgba(26,18,48,.34)');aro(x,y+1,10,5,'#fff6de');aro(x,y+1,11,6,'#2a2140');
  const F=sp&&SpritesMD.fotograma(sp,yo.a,yo.d,yo.at,true),pj=()=>{if(F)g.drawImage(F.im,F.sx,F.sy,F.fw,F.fh,x-(F.fw>>1),y-6-(F.fh>>1),F.fw,F.fh)};pj();
  if(cosas)for(const[a,b,k,f]of NB){const h=HOJA[k],m=a-h[2]/2+(pz?0:Math.sin(t*.35+f)*4)-cx,n=b-h[3]/2-cy;if(m>-h[2]&&n>-h[3]&&m<W&&n<H)g.drawImage(cosas,h[0],h[1],h[2],h[3],Math.round(m),Math.round(n),h[2],h[3])}
  if(LZ){velo(cx,cy);g.globalAlpha=.55;pj();g.globalAlpha=1}}   // tu Pokémon se ve bien también de noche
 function cuadro(ms){raf=0;if(!vivo)return;if(!caja.isConnected||!caja.clientWidth){ult=setTimeout(pide,500);return}
  const activo=arr&&arr.ya||yo.ruta||mueve||Math.abs(vel[0])+Math.abs(vel[1])>3||!libre&&Math.hypot(meta.x-cam.x,meta.y-cam.y)>.4;
  if(!activo&&ms-ant<38){pide();return}const dt=Math.min(.1,(ms-ant)/1000);ant=ms;t+=dt;yo.at+=dt;if(!mide()){pide();return}
  if(yo.ruta)paso(dt);
  if(!(arr&&arr.ya)){if(!libre||mueve){const k=1-Math.exp(-dt*(yo.ruta?9:7));cam.x+=(meta.x-cam.x)*k;cam.y+=(meta.y-cam.y)*k;if(mueve&&Math.hypot(meta.x-cam.x,meta.y-cam.y)<.5)mueve=0}
   else if(vel[0]||vel[1]){cam.x+=vel[0]*dt*2.4;cam.y+=vel[1]*dt*2.4;limita(cam);const k=Math.exp(-dt*5);vel=[vel[0]*k,vel[1]*k];if(Math.hypot(...vel)<2)vel=[0,0]}}
  dibuja();avisaFuera();if(!quieto()||activo||!im)pide()}
 const pide=()=>{clearTimeout(ult);if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};
 function lider(id){SpritesMD.cargar(id).then(s=>{if(vivo){sp=s;pide()}})}

 Promise.all([M.img?carga(M.img):null,carga('img/aventura/cosas.png')]).then(([a,b])=>{if(!vivo)return;im=a;cosas=b;if(im){E=hechos[R.id]=hechos[R.id]||estudia(M);NB=nublado(R,M,E,pronto)}pide()});
 const reloj=setInterval(()=>{const n=Campamento.luz();if((n&&n.c.join())!==(LZ&&LZ.c.join())){LZ=n;MB=null;pide()}},30000),obs=new ResizeObserver(()=>{if(mide())pide()});obs.observe(caja);
 nombres();if(o.lider)lider(o.lider);mide();pide();
 return{anda,centra:()=>centra(),mira,refresca,lider,ajusta(){cw=0;if(mide())pide()},get andando(){return!!yo.ruta},apura(){if(yo.ruta)yo.ruta.v*=4},luz(l){LZ=l;MB=null;pide()},
  para(){vivo=false;clearTimeout(ult);clearInterval(reloj);cancelAnimationFrame(raf);obs.disconnect();cv.remove();S.remove()}}}
return{vista,sitio,camino,carga};
})();
