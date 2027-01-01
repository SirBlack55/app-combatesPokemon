// ESCENAS de Duelo de Torres: lo que se mueve fuera de la partida. Cada una devuelve {para()} y se para sola si su lienzo desaparece.
//  · EscenasTorres.portada(lienzo,{a:4,mazo:[…]}) tu castillo en la arena a, con el rey, los guardias y tu mazo delante · EscenasTorres.postal(lienzo,4) el castillo de una arena, quieto
//  · EscenasTorres.ficha(lienzo,'golem') una carta en el campo, atacando de vez en cuando · EscenasTorres.poke(lienzo,{id:150,z:2}) un Pokémon quieto en su sitio
//  · EscenasTorres.bola(lienzo,{t:'super',r:'e'}) el escenario donde se abre una Poké Ball: .abre() → promesa, .luz('l') cambia el color de los rayos, .chispas(n)
//  · EscenasTorres.PAISAJE[tema] el fondo de cada arena (js/aventura/paisajes.js)
// Va DESPUÉS de js/aventura/paisajes.js y de sprites-torres.js.
const EscenasTorres=(()=>{
const PAISAJE={roca:'monte',agua:'mar',arena:'puerto',flores:'jardin',ciudad:'urbe',lava:'lava',noche:'meseta'};
const SENDA={roca:['#8a7f6c','#c6bdaa','#e2dbcb'],agua:['#a8966c','#efe4c4','#fffaea'],arena:['#a87c48','#dcb880','#f2d8a6'],flores:['#a8793f','#e6c27e','#f6dca0'],ciudad:['#6c6694','#cfcbe6','#ebe8f8'],lava:['#2a181e','#5e4044','#80585a'],noche:['#2a2f66','#8d90cc','#b8bcf0']};
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,RE=TORRES_CFG.rey.id,GU=TORRES_CFG.torre.id,H=PIEZAS_TO;
let IMG=null,PR=null;const carga=()=>PR||(PR=new Promise(ok=>{const i=new Image();i.onload=()=>{IMG=i;ok(i)};i.onerror=()=>{PR=null;ok(null)};i.src=asset('img/torres/piezas.png')}));
// Una pieza de la hoja: x,y es su esquina; con centro=true, el medio de su base
function pieza(g,k,x,y,centro){const q=H[k];if(!IMG||!q)return;if(centro){x-=q[2]/2;y-=q[3]}g.drawImage(IMG,q[0],q[1],q[2],q[3],Math.round(x),Math.round(y),q[2],q[3])}
// Un Pokémon con los pies en x,y (en las hojas de PMD, el suelo está 4 píxeles por debajo de la mitad)
function poke(g,id,anim,dir,t,bucle,x,y){const f=SpritesTorres.fotograma(id,anim,dir,t,bucle);if(f)g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2-4),f.fw,f.fh);return!!f}
const VUELA=new Set(CARTAS.filter(c=>c.vuela).map(c=>c.id)),dura=(id,a)=>{const S=TORRES_SPR[id],A=S&&(S[a]||S.Attack||S.Shoot);return A?A[4].reduce((a,b)=>a+b,0)/60:.6};
// ---------- El castillo ----------
function castillo(g,e,tema,t){const x=Math.round(e.x),y=Math.round(e.y),S=SENDA[tema];
 for(let j=y-1;j<e.H;j++){const k=(j-y)/Math.max(1,e.H-y),m=Math.round(9+k*16),d=Math.round(Math.sin(j*.13)*1.5);g.fillStyle=S[0];g.fillRect(x-m-1+d,j,m*2+2,1);g.fillStyle=S[1];g.fillRect(x-m+d,j,m*2,1);if(j%4===1){g.fillStyle=S[2];g.fillRect(x-m+2+d+(j*7)%9,j,5+(j*3)%7,1)}else if(j%5===3){g.fillStyle=S[0];g.globalAlpha=.35;g.fillRect(x+d+(j*5)%11-2,j,4,1);g.globalAlpha=1}}
 e.elipse(x,y,80,4,'rgba(26,18,48,.28)');const q=quieto();
 poke(g,RE,'Idle',0,q?0:t,true,x,y-65);for(const s of[-1,1])poke(g,GU,'Idle',0,q?0:t+s,true,x+s*61,y-50+(q?0:Math.sin(t*2+s)*1.5));
 pieza(g,'cas-'+tema,x-77,y-117);const f=q?0:Math.floor(t*6)%4;pieza(g,'ban0'+f,x-22,y-20);pieza(g,'ban0'+(f+1)%4,x+16,y-20)}
// ---------- La portada ---------- (z: píxeles de pantalla por cada píxel del dibujo)
const SUELO=30;   // filas de suelo que se ven por debajo del castillo
function portada(cv,o){const tema=ARENAS[o.a-1].tema;let L=[],ult=0,an=0;carga();SpritesTorres.cargar(RE);SpritesTorres.cargar(GU);
 const pon=m=>{const ids=m.map(k=>CARTA[k]).filter(c=>c.id).map(c=>c.id);ids.forEach(i=>SpritesTorres.cargar(i));L=ids.map((id,i)=>L.find(p=>p.id===id)||{id,s:(i%2?1:-1),i,t:Math.random()*4,hasta:1+Math.random()*3,modo:'Idle',dir:0,x:null})};pon(o.mazo);
 const sitio=(p,e)=>{const n=p.i>>1,m=e.W/2;p.x=e.x+p.s*(30+((n*29+p.i*7)%Math.max(20,m-40)));p.y=e.y+6+((n*5+(p.i%2)*3)%Math.max(4,e.H-e.y-16))};
 function mueve(p,e,dt){p.t+=dt;if(p.x==null||an!==e.W)sitio(p,e);if(p.modo==='Walk'){const d=p.fx-p.x;if(Math.abs(d)<.6){p.modo='Idle';p.dir=0;p.t=0;p.hasta=1.5+Math.random()*4}else p.x+=Math.sign(d)*Math.min(Math.abs(d),dt*(11+p.i))}
  else if(p.t>p.hasta){p.t=0;const r=Math.random();if(r<.28&&p.modo==='Idle'){p.modo=TORRES_SPR[p.id].Attack?'Attack':'Shoot';p.hasta=dura(p.id,p.modo);p.dir=p.s>0?6:2}else if(p.modo!=='Idle'){p.modo='Idle';p.dir=0;p.hasta=1+Math.random()*3}
   else{const lim=e.W/2-14;let fx=p.x+(Math.random()<.5?-1:1)*(14+Math.random()*34);const d=Math.max(22,Math.min(lim,Math.abs(fx-e.x)));p.fx=e.x+p.s*d;p.modo='Walk';p.dir=p.fx>p.x?2:6}}}
 const v=Paisajes.vista(cv,{z:o.z||2,zona:PAISAJE[tema],sem:'torres'+o.a,base:0,tapa:78,hor:o.hor||.5,alta:false,alPintar(g,e){e={...e,y:e.H-Math.max(14,Math.min(SUELO,e.H-120))};const dt=Math.min(.1,Math.max(0,e.t-ult));ult=e.t;castillo(g,e,tema,e.t);if(!quieto()||!an)for(const p of L)mueve(p,e,dt);an=e.W;
  for(const p of[...L].sort((a,b)=>a.y-b.y)){const u=VUELA.has(p.id)?9+Math.sin(e.t*3+p.i)*2:0;e.elipse(p.x,p.y,9,3,'rgba(26,18,48,.30)');poke(g,p.id,p.modo,p.dir,p.t+(p.modo==='Idle'?p.i*.3:0),p.modo==='Idle'||p.modo==='Walk',p.x,p.y-u)}}});
 return Object.assign(v,{pide:o.z||2,mazo(m){pon(m)}})}
// El castillo de una arena, para la lista. Se dibuja una vez (viva:true lo deja en marcha)
function postal(cv,a,viva){const tema=ARENAS[a-1].tema;let v,n=0;carga();SpritesTorres.cargar(RE);SpritesTorres.cargar(GU);const baja=34;
 v=Paisajes.vista(cv,{zona:PAISAJE[tema],sem:'torres'+a,base:0,tapa:78,hor:.74,pie:[.5,1],alta:false,alPintar(g,e){castillo(g,{...e,y:e.H+baja},tema,e.t)}});
 if(!viva)Promise.all([carga(),Paisajes.carga(),SpritesTorres.cargar(RE),SpritesTorres.cargar(GU)]).then(()=>setTimeout(()=>{v.ahora();setTimeout(()=>v.para(),300)},120));return v}
// ---------- Un lienzo pequeño con su propio reloj ----------
function bucle(cv,z,pinta,fps=30){const g=cv.getContext('2d'),D=window.devicePixelRatio||1,e=Math.max(1,Math.round(z*D)),zz=e/D;let vivo=true,raf=0,ant=0,t=0,W=0,Hh=0;
 const cuadro=ms=>{raf=0;if(!vivo)return;if(!cv.isConnected){vivo=false;return}raf=requestAnimationFrame(cuadro);if(ms-ant<1000/fps-3)return;const dt=Math.min(.1,(ms-ant)/1000);ant=ms;const w=Math.ceil(cv.clientWidth/zz),h=Math.ceil(cv.clientHeight/zz);if(!w||!h)return;if(w!==W||h!==Hh){W=cv.width=w;Hh=cv.height=h}t+=dt;g.imageSmoothingEnabled=false;g.clearRect(0,0,W,Hh);pinta(g,W,Hh,t,dt)};
 raf=requestAnimationFrame(cuadro);return{para(){vivo=false;cancelAnimationFrame(raf)}}}
function unPoke(cv,o){SpritesTorres.cargar(o.id);return bucle(cv,o.z||2,(g,W,h,t)=>{Paisajes.elipse(g,W/2,h-6,13,4,'rgba(20,12,30,.35)');poke(g,o.id,o.anim||'Idle',o.dir||0,quieto()?0:t,true,W/2,h-6-(VUELA.has(o.id)?4:0))},20)}
// ---------- La carta en el campo ----------
function ficha(cv,k){const c=CARTA[k],tema=ARENAS[Math.min(7,c.ar)-1].tema;SpritesTorres.cargar(c.id);const at=c.lejos?'Shoot':'Attack',d=dura(c.id,at),P=[];for(let j=0;j<c.num;j++){const a=j/c.num*6.283-1.57;P.push(c.num>1?[Math.cos(a)*19,Math.sin(a)*8]:[0,0])}P.sort((a,b)=>a[1]-b[1]);
 return Paisajes.vista(cv,{zona:PAISAJE[tema],sem:k,hor:.46,pie:[.5,.74],base:c.num>1?44:34,alta:false,alPintar(g,e){const u=c.vuela?15+(quieto()?0:Math.sin(e.t*4)*2):0,q=quieto()?0:e.t%(2.2+d),ya=q>2.2;
  P.forEach(([x,y],i)=>{e.elipse(e.x+x,e.y+y,Math.round(c.r*13),Math.round(c.r*5),'rgba(26,18,48,.34)');poke(g,c.id,ya?at:'Idle',ya?1:0,ya?q-2.2:e.t+i*.37,!ya,e.x+x,e.y+y-u)})}})}
// ---------- Abrir una Poké Ball ----------
const LUZ={c:['#fff6dc','#9fb4e0','#5f78b8'],r:['#fff3c8','#ffb45a','#d9701f'],e:['#ffe6ff','#d08cff','#8a46d8'],l:['#ffffff','#7ff0dc','#e0a8ff']};
function bola(cv,o){carga();let col=LUZ.c,fase=0,t0=0,ok=null,tt=0,fuerza=0,CH=[],sacude=0;const R=Math.random;
 const chispa=(x,y,n,C)=>{for(let i=0;i<n;i++){const a=R()*6.283,v=20+R()*90;CH.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-35,t:0,d:.5+R()*.8,c:C[R()*C.length|0],s:R()<.3?2:1})}};
 let baja=0;   // al abrirse, el pedestal baja para dejar sitio a las cartas
 const b=bucle(cv,o.z||3,(g,W,h,t,dt)=>{tt=t;if(fase===2)baja=Math.min(1,baja+dt*4);const cx=W>>1,sy=Math.round(h*((o.alto||.56)+.13*baja*(2-baja))),k=t-t0;
  // Cortinas a los lados y foco en el centro
  g.fillStyle='#3a1020';g.fillRect(0,0,W,h);for(let x=0;x<W;x++){const d=Math.abs(x-cx)/(W/2),f=Math.sin(x*.55)+.5*Math.sin(x*.21);g.fillStyle=d<.34?'#2a0b18':f>.7?'#8e2138':f>-.3?'#74182c':'#5a1122';g.fillRect(x,0,1,h)}
  const ca=d=>Math.round(W/2*(.34+.05*Math.sin(d*.045)));for(let y=0;y<h;y++){const m=ca(y);g.fillStyle='#22090f';g.fillRect(cx-m-1,y,1,1);g.fillRect(cx+m,y,1,1);g.fillStyle='#e0a030';if(y%3){g.fillRect(cx-m-3,y,1,1);g.fillRect(cx+m+2,y,1,1)}}
  // Suelo
  const fy=sy+20;for(let y=fy;y<h;y++){g.fillStyle=(y-fy)%9<1?'#2c1a30':y-fy<10?'#4c3452':'#402b46';g.fillRect(0,y,W,1)}
  // Rayos
  if(fuerza>.01){g.save();g.globalAlpha=Math.min(.85,fuerza);const n=10,LL=Math.hypot(W,h);for(let i=0;i<n*2;i++){const a=i*Math.PI/n+(quieto()?0:t*.25),w=Math.PI/n*.52;g.fillStyle=i%2?col[2]:col[1];g.beginPath();g.moveTo(cx,sy-22);g.lineTo(cx+Math.cos(a)*LL,sy-22+Math.sin(a)*LL);g.lineTo(cx+Math.cos(a+w)*LL,sy-22+Math.sin(a+w)*LL);g.fill()}g.restore();
   const r=18+fuerza*26+Math.sin(t*7)*2;g.globalAlpha=.5*fuerza;Paisajes.elipse(g,cx,sy-22,r*1.5,r*1.3,col[1]);g.globalAlpha=.8*fuerza;Paisajes.elipse(g,cx,sy-22,r,r*.9,col[0]);g.globalAlpha=1}
  Paisajes.elipse(g,cx,sy+19,46,7,'rgba(10,4,14,.45)');pieza(g,'pedestal',cx,sy+20,true);
  // La bola: se mueve sola, tiembla y se abre
  const p='bola',T='-'+o.t,bx=cx-25,by=sy-52;
  if(fase===0){const c=quieto()?9:t%2.6,i=c<.14?'I':c<.28?'':c<.42?'D':c<.56?'':c<.7?'I':'';pieza(g,p+i+T,bx,by-(c<.7?1:0))}
  else if(fase===1){const q=k/.85;fuerza=Math.min(1,q*q);sacude=q*2.6;const s=Math.floor(k*26)%4,i=['I','','D',''][s];pieza(g,p+i+T,bx+Math.round((R()-.5)*sacude),by-Math.round(Math.abs(Math.sin(k*22))*3*q));if(R()<.5)chispa(cx+(R()-.5)*40,sy-28,1,col);if(k>=.85){fase=2;t0=t;chispa(cx,sy-28,46,col);if(ok)ok()}}
  else{fuerza=Math.max(.72,fuerza-dt*.6);pieza(g,'bolaB',bx,by+2);if(k<.7){g.globalAlpha=Math.min(1,(.7-k)/.3);pieza(g,'bolaA'+T,bx-Math.round(k*34),by-Math.round(k*190-k*k*60));g.globalAlpha=1}if(k<.16){g.globalAlpha=1-k/.16;g.fillStyle='#ffffff';g.fillRect(0,0,W,h);g.globalAlpha=1}}
  CH=CH.filter(c=>(c.t+=dt)<c.d);for(const c of CH){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=120*dt;g.fillStyle=c.c;g.fillRect(Math.round(c.x),Math.round(c.y),c.s,c.s)}},30);
 return Object.assign(b,{abre(r){col=LUZ[r]||LUZ.c;fase=1;t0=tt;return new Promise(f=>ok=f)},luz(r){col=LUZ[r]||LUZ.c;fuerza=1},chispas(n=30,y=.3){const r=cv.width,h=cv.height;chispa(r/2,h*y,n,col)}})}
return{PAISAJE,carga,pieza,poke,castillo,portada,postal,ficha,unPoke,bola,LUZ,get hoja(){return IMG}};
})();
