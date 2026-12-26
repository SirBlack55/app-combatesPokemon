// Trueno (thunder) — como en los juegos y el anime: el cielo se cierra entero con nubarrones que llegan rodando desde los
// lados; el Pokémon descarga su electricidad hacia arriba, la tormenta la recoge y relampaguea por dentro mientras unos
// rayitos bajan a tientas buscando al rival… y entonces cae EL rayo: una columna descomunal con tres descargas seguidas,
// rayos sueltos alrededor y el suelo marcado con el dibujo de la electricidad. No se puede chocar: viene del cielo.
(()=>{
const CIELO=.32,SUBE=.36,BUSCA=.5,FIJA=.78,CAE=.84,DESC=[0,.15,.31],FIN=CAE+.48,DUR=FIN+.85;
// ---- Nubes en pixel art (se pintan una sola vez): lóbulos redondos arriba y abajo, normal e iluminada por dentro ----
const PAL=[['#8b93b8','#626b94','#454c73','#343a60','#2b3054'],['#fff8d6','#fbe58a','#e3b53c','#a87a2c','#8a6428']];
let NUBES=null;
function haceNubes(){NUBES=[0,1,2].map(v=>{const W=64,H=32,m=Array.from({length:W},()=>new Uint8Array(H)),pon=(px,py,r)=>{for(let x=0;x<W;x++)for(let y=0;y<H;y++)if((x-px)**2+(y-py)**2<r*r)m[x][y]=1};
 const n=6+v%2;for(let i=0;i<n;i++){const u=(i+.5)/n,h=Math.sin(u*PI);pon(8+u*48,18-h*(5+(i*5+v*2)%3*1.8),4.6+h*(2.6+(i*7+v*3)%3*1.1))}for(let i=0;i<5;i++){const u=(i+.5)/5,h=Math.sin(u*PI);pon(11+u*42,20,4.6+h*(1.6+(i+v)%2))}
 const g=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&m[x][y];return PAL.map(p=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(!m[x][y])continue;let d=0;while(d<16&&g(x,y-d-1))d++;q.fillStyle=!g(x-1,y)||!g(x+1,y)||!g(x,y-1)||!g(x,y+1)?p[4]:d<3?p[0]:d<8?p[1]:d<13?p[2]:p[3];q.fillRect(x,y,1,1)}return c})})}
// Lo que se ve del campo ahora mismo (en coordenadas del mundo), para que la tormenta tape siempre el cielo entero
function vista(){const M=cx.getTransform(),a=M.a||1,d=M.d||1;return{x:-M.e/a,y:-M.f/d,w:cx.canvas.width/a,h:cx.canvas.height/d}}
function zig(x0,y0,x1,y1,am,n){let P=[[x0,y0],[x1,y1]];while(n--){const Q=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];Q.push([(a[0]+b[0])/2+R(-am,am),(a[1]+b[1])/2+R(-am,am)*.35],b)}P=Q;am*=.55}return P}
function traza(P,w,a,capas){if(a<=0||P.length<2)return;cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [k,c,q] of capas){cx.globalAlpha=clamp01(q*a);cx.strokeStyle=c;cx.lineWidth=Math.max(.5,w*k);cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()}cx.restore()}
const GORDO=[[3.4,'#7c5a10',.3],[2.1,'#eab308',.6],[1.25,'#fde047',1],[.55,'#fffef2',1]],FINO=[[2.6,'#a16207',.4],[1.4,'#fde047',1],[.5,'#fffef2',1]];
// Rayo grande + ramas que se abren hacia abajo
function rayoCielo(x0,y0,x,y,am){const P=zig(x0,y0,x,y,am,5),L=y-y0,B=[];for(let i=0;i<7;i++){const q=P[Math.floor(R(4,P.length*.8))],s=i%2?1:-1,l=L*R(.14,.3),A=zig(q[0],q[1],q[0]+s*l*R(.7,1.1),q[1]+l*R(.5,.9),12,3),z=A[4];B.push([A,.34]);B.push([zig(z[0],z[1],z[0]+s*l*R(.1,.3),z[1]+l*R(.4,.6),7,2),.2])}return{P,B}}
CUSTOM['thunder']={
 mv:{cu:'thunder',r:420,tk:0,est:'distancia'},
 fallback:()=>({n:'Trueno',key:'thunder',p:110,cd:8.4,c:1,r:420,u:0,t:'elec',cat:'spe',acc:70,sty:'hit',cu:'thunder'}),
 start(m,tg,p){if(!NUBES)haceNubes();m.sc={id:'thunder',t:0};bn={s:p.n,c:'#fde047',l:1.6};
  // Nubes: dos filas; u = sitio a lo ancho del cielo, f = altura en la franja
  const N=[];for(let c=0;c<2;c++)for(let i=0;i<9;i++)N.push({u:(i+(c?.5:0))/8.5+R(-.03,.03),f:c?R(.34,.66):R(.0,.22),v:(i*2+c)%3,e:R(.8,1.3)*(c?1:1.25),s:i%2?1:-1,d:R(0,.12),q:R(0,7),l:0,c});
  nuevaFx('thunder',m,tg,{life:DUR,p,dm:p.p,N,x:tg.x,y:tg.y,np:0,G:[]})},
 run(m,dt,s){const t=s.t,tg=m.tg;if(tg&&!tg.dead)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);if(t<SUBE)m.x+=Math.sin(t*110)*.8;m.sqz=t<SUBE?.3*t/SUBE:t<SUBE+.16?-.3:0;m.z=t>SUBE&&t<SUBE+.34?Math.sin((t-SUBE)/.34*PI)*16:0;const f=t>=CAE+.25||m.dead;if(f){m.sqz=0;m.z=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.ok&&(o.dead||!t||t.dead)){e.salida=(e.salida||.3)-dt;e.life=e.salida;if(e.salida<=.02)e.life=0;return}
  if(!e.fi&&t){e.x=t.x;e.y=t.y;if(e.t>=FIJA)e.fi=1}
  if(e.t<SUBE){const C=cen(o),a=R(0,7),r=R(40,72);for(let i=0;i<2;i++)pt({x:C.x+Math.cos(a+i*3)*r,y:C.y+Math.sin(a+i*3)*r,vx:-Math.cos(a+i*3)*r*4.4,vy:-Math.sin(a+i*3)*r*4.4,l:.22,c:i?'#fff':'#fde047',s:3,sh:'v',g:1})}
  else if(!e.su){e.su=1;const C=cen(o);e.sx=C.x;e.sy=C.y-14;shk=Math.max(shk,7);destello(C.x,C.y-10,'#fef9c3',46);luz(o.x,o.y,'#facc15',150,.4);chispas(C.x,C.y,'#fde047',14,300)}
  // la tormenta se carga: relámpagos dentro de las nubes, cada vez más seguidos
  for(const n of e.N)n.l=Math.max(0,n.l-dt*5);if(e.t>SUBE+.1&&e.t<FIN+.45&&(e.nl=(e.nl||0)-dt)<=0){e.nl=e.t<CAE?lerp(.09,.035,(e.t-SUBE)/(CAE-SUBE)):.14;e.N[Math.floor(R(0,e.N.length))].l=e.t<FIN?1:.6}
  if(e.t>BUSCA&&e.t<CAE){shk=Math.max(shk,2.5);pt({x:e.x+R(-46,46),y:e.y+R(-8,16),vx:R(-12,12),vy:-R(90,210),l:.35,c:Math.random()<.4?'#fff':'#fde047',s:2.6,sh:'v',g:1})}
  if(e.t>=CAE&&!e.ok){e.ok=1;for(let i=0;i<11;i++){const b=i/11*PI*2+R(-.2,.2),l=R(62,112),A=zig(0,0,Math.cos(b)*l,Math.sin(b)*l,13,4),z=A[8],s=i%2?.55:-.55;e.G.push([A,1]);e.G.push([zig(z[0],z[1],z[0]+Math.cos(b+s)*l*.42,z[1]+Math.sin(b+s)*l*.42,6,2),.55])}
   golpe(t,o,e.p,e.dm);t.flash=.14;shk=Math.max(shk,22);sfl=.2;sfc='#fffbe0';hs=Math.max(hs||0,.05);luz(e.x,e.y,'#fde047',300,.9);escombros(e.x,e.y,'#57534e',16,340);for(let i=0;i<34;i++){const a=R(-PI,0),v=R(140,480);pt({x:e.x,y:e.y-4,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,gy:460,l:R(.35,.8),c:i%3?'#fde047':'#fff',s:R(3,5),sh:i%2?'v':'c',g:1})}}
  // las tres descargas (la primera, la buena; las otras dos sacuden y sueltan rayos alrededor)
  while(e.np<3&&e.t>=CAE+DESC[e.np]){const i=e.np++;e.tp=e.t;for(const n of e.N)n.l=1;e.ray=null;e.lat=[];for(let j=0;j<(i?3:2);j++){const b=R(0,7),r=R(76,150);e.lat.push({x:e.x+Math.cos(b)*r,y:e.y+4+Math.sin(b)*r*.42})}for(const l of e.lat){chispas(l.x,l.y,'#fde047',5,190);pt({x:l.x,y:l.y,vx:R(-30,30),vy:-R(30,70),l:.5,c:'#78716c',s:5})}if(i){shk=Math.max(shk,13);if(!t.dead)t.flash=.08;chispas(e.x,e.y-34,'#fef08a',12,380)}}
  if(e.ok&&e.t<FIN&&!t.dead){t.x+=Math.sin(T*110)*1.1;t.kx*=.8;t.ky*=.8}
  if(e.t>=FIN&&!e.hu){e.hu=1;humo(e.x,e.y,'#44403c',7,20)}
  if(e.t>FIN&&e.t<DUR-.25&&!t.dead&&Math.random()<.4){const C=cen(t),a=R(0,7);pt({x:C.x+Math.cos(a)*26,y:C.y+Math.sin(a)*32,vx:Math.cos(a)*70,vy:Math.sin(a)*70,l:.2,c:'#fde047',s:2.6,sh:'v',g:1})}},
 k(e){return suave(e.t/CIELO)*clamp01((DUR-e.t)/.5)*(e.salida!=null?clamp01(e.salida/.3):1)},
 esuelo(e){const V=vista(),k=this.k(e),f=e.ok?clamp01(1-(e.t-e.tp)/.12):0;cx.save();cx.globalAlpha=.66*k*(1-f*.55);cx.fillStyle='#070a20';cx.fillRect(V.x-40,V.y-40,V.w+80,V.h+80);cx.restore();
  if(e.t<SUBE&&!e.o.dead){const q=e.t/SUBE;aura(e.o.x,e.o.y+6,66*q,28*q,'#ca8a04',.7)}
  // marca en el suelo: anillos que se cierran sobre el rival
  if(e.t>BUSCA&&!e.ok&&e.salida==null){const u=(e.t-BUSCA)/(CAE-BUSCA);aura(e.x,e.y+6,62*u,26*u,'#ca8a04',.7*u);for(let i=0;i<2;i++)elipse(e.x,e.y+6,Math.max(4,lerp(104-i*24,30,suave(u))),i?'#fffbeb':'#facc15',.35+.6*u,3,.42)}
  if(e.ok){const d=e.t-CAE,a=clamp01((DUR-e.t)/.5),q=clamp01(1-d/.75);aura(e.x,e.y+6,92*suave(d/.1),39*suave(d/.1),'#1c1917',.75*a);aura(e.x,e.y+6,112,47,'#eab308',.65*q);
   cx.save();cx.translate(e.x,e.y+6);cx.scale(1,.42);for(const [P,w] of e.G){const n=Math.max(2,Math.ceil(P.length*suave(d/.12))),Q=P.slice(0,n);traza(Q,7*w,a*.85,[[1,'#1c1917',1]]);if(q>0)traza(Q,4.4*w,q*(.75+.25*Math.random()),[[1.7,'#ca8a04',.6],[1,'#fde047',1],[.4,'#fff',1]])}cx.restore();
   for(let i=0;i<3;i++){const u=clamp01((d-i*.13)/.5);if(u>0&&u<1)elipse(e.x,e.y+6,20+suave(u)*(170-i*18),['#fffbeb','#fde047','#a78bfa'][i],1-u,11*(1-u)+1,.42)}
   for(const l of e.lat||[])if(e.t-e.tp<.3)aura(l.x,l.y,24,10,'#facc15',.8*(1-(e.t-e.tp)/.3))}},
 edraw(e){const o=e.o,t=e.tg,V=vista(),k=this.k(e),x=e.x,yi=e.y-(e.ok?-2:30),alto=Math.min(V.h*.3,Math.max(56,(e.y-60-V.y)*.8)),y0=V.y+alto*.62;
  // el Pokémon se carga y suelta la descarga hacia arriba
  if(e.t<SUBE&&!o.dead){const C=cen(o),q=e.t/SUBE;aura(C.x,C.y,50*q,54*q,'#eab308',.5);for(let i=0;i<3;i++){const a=R(0,7);relampago(C.x+Math.cos(a)*22,C.y+Math.sin(a)*28,C.x+Math.cos(a+.8)*(34+18*q),C.y+Math.sin(a+.8)*(38+18*q),{n:5,amp:8,w:1.9,c:'#facc15',a:q})}}
  if(e.su&&e.t<SUBE+.2){const q=1-(e.t-SUBE)/.2;traza(zig(e.sx,e.sy,e.sx+(x-e.sx)*.12,y0,20,5),7*q+1.5,clamp01(q*1.6),GORDO);aura(e.sx,e.sy,40*q,40*q,'#facc15',.7*q)}
  // rayitos que bajan a tientas, a saltos
  if(e.t>BUSCA&&!e.ok&&e.salida==null){const u=(e.t-BUSCA)/(CAE-BUSCA),paso=Math.floor(u*7);if(e.pa!==paso){e.pa=paso;e.guias=[0,1,2,3].map(i=>{const q=(paso+1)/7*(i?R(.45,.8):.86);return zig(x+(i?R(-120,120):0),y0,x+(i?R(-70,70):R(-14,14)),lerp(y0,yi,q),15,4)})}for(const g of e.guias){traza(g,1.7,.45+.5*Math.random(),FINO);const z=g[g.length-1];aura(z[0],z[1],7,7,'#fde047',.6)}}
  // EL rayo
  if(e.ok&&e.t<FIN){const d=e.t-e.tp,dur=e.np<3?DESC[e.np]-DESC[e.np-1]:FIN-CAE-DESC[2],q=clamp01(1-d/dur),g=[1,.72,.9][e.np-1];
   if(!e.ray||T-e.tr>.05){e.tr=T;e.ray=rayoCielo(x+R(-26,26),y0,x,e.y+4,34);e.lr=e.lat.map(l=>zig(l.x+R(-50,50),y0,l.x,l.y,20,4))}
   const w=(5+14*q)*g,cg=cx.createLinearGradient(x-90,0,x+90,0);cg.addColorStop(0,'rgba(250,204,21,0)');cg.addColorStop(.5,`rgba(253,224,71,${.5*q*g})`);cg.addColorStop(1,'rgba(250,204,21,0)');cx.save();cx.fillStyle=cg;cx.fillRect(x-90,y0,180,e.y+6-y0);cx.restore();
   if(d<.22)for(const l of e.lr)traza(l,3.2*(1-d/.3),clamp01(1-d/.22),FINO);
   for(const [B,z] of e.ray.B)traza(B,w*z,.35+.65*q,GORDO);traza(e.ray.P,w,.45+.55*q,GORDO);
   // el rival, a contraluz
   if(!t.dead&&!t.hide)copiaSprite(t,t.x,t.y,.85*q,'brightness(0)');for(let i=0;i<3;i++){const a=R(0,7),C=cen(t);relampago(C.x+Math.cos(a)*30,C.y+Math.sin(a)*36,C.x-Math.cos(a+R(-.8,.8))*32,C.y-Math.sin(a)*38,{n:6,amp:12,w:2.3,c:'#facc15',a:.35+.65*q})}
   const s=.8+.4*q;for(let i=0;i<10;i++){const b=lerp(-PI+.12,-.12,i/9),h=(44+(i%3)*26)*s*q;if(h<4)continue;cx.save();cx.translate(x,e.y+6);cx.rotate(b);cx.globalAlpha=.85*q;cx.fillStyle=i%2?'#fde047':'#fffbeb';cx.beginPath();cx.moveTo(8,-5);cx.lineTo(8+h,0);cx.lineTo(8,5);cx.closePath();cx.fill();cx.restore()}}
  // electricidad que se queda por el cuerpo
  if(e.t>=FIN&&!t.dead&&e.t<DUR-.25&&Math.sin(e.t*31)>0){const C=cen(t),a=R(0,7);relampago(C.x+Math.cos(a)*28,C.y+Math.sin(a)*34,C.x+Math.cos(a+1.6)*28,C.y+Math.sin(a+1.6)*34,{n:5,amp:9,w:1.7,c:'#facc15',a:.9})}
  // el techo de nubes, por encima de todo: entran rodando desde los lados y se abren al acabar
  if(k>.01){const sm=cx.imageSmoothingEnabled;cx.save();cx.imageSmoothingEnabled=false;const ap=1-clamp01((DUR-e.t)/.5),es=Math.max(V.w/260,alto/38);for(const n of e.N){const q=1-Math.pow(1-clamp01((e.t-n.d)/CIELO),3),w=64*es*n.e,h=32*es*n.e,cxn=V.x+V.w*n.u+n.s*((1-q)*V.w*.7+ap*V.w*.2)+Math.sin(T*.9+n.q)*5,cyn=V.y+alto*n.f+Math.sin(T*1.6+n.q)*2-(1-q)*alto*.4;cx.globalAlpha=(n.c?.55:.72)*k;cx.drawImage(NUBES[n.v][0],cxn-w/2,cyn-h/2,w,h);if(n.l>0){cx.globalAlpha=.8*k*n.l;cx.drawImage(NUBES[n.v][1],cxn-w/2,cyn-h/2,w,h)}}cx.restore();cx.imageSmoothingEnabled=sm;
   if(e.t>BUSCA&&e.t<FIN&&e.salida==null)aura(x,y0,95,34,'#fde047',e.ok?.55:.4*(e.t-BUSCA)/(CAE-BUSCA))}}
};
})();
