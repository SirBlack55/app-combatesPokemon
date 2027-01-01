// DUELO DE TORRES · Dibujo de la partida: el campo, las torres, los Pokémon y los ataques, en pixel art. El campo mide 288 x 448 (16 por casilla).
//  · await DibujoTorres.carga(tema) trae el campo (img/torres/campo-<tema>.webp) y las torres (img/torres/piezas.png).
//  · DibujoTorres.crea(lienzo,{tema,fondo,caja,margen}) → {evento(e), avanza(dt), pinta(E,extra), limpia(), mide(), sitio(x,y), lento()}. Solo mira la partida: nunca la cambia.
//    Van dos lienzos dentro de caja: fondo (el paisaje, que llena toda la pantalla y se dibuja una vez) y el de encima, con lo que se mueve. margen() = {t,r,b,l}, lo que tapan los mandos.
//  · Los Pokémon son los de Mundo Misterioso, guardados en img/torres (SpritesTorres). Ataque de cada carta: campo fx de cartas.js → PROY (los que vuelan) o GOLPE (los de cerca).
// Va después de ia-torres.js. Una arena nueva: su campo en docs/dibujos/arenas.py y el color de su río en AGUA.
const DibujoTorres=(()=>{
const Q=16,W=TORRES_CFG.ancho*Q,H=TORRES_CFG.alto*Q,AZ='#3b82f6',RO='#ef4444',BANDO=[AZ,RO],OSC=['#1e3a8a','#7f1d1d'],az=(a,b)=>a+Math.random()*(b-a);
const PAL={normal:['#fff','#e7e5e4','#a8a29e'],fire:['#fef08a','#fb923c','#dc2626'],water:['#e0f2fe','#38bdf8','#1d4ed8'],elec:['#fff','#fde047','#ca8a04'],leaf:['#d9f99d','#4ade80','#15803d'],ice:['#fff','#a5f3fc','#0891b2'],fighting:['#fff','#fb923c','#b91c1c'],poison:['#f5d0fe','#c084fc','#7e22ce'],ground:['#fde68a','#d6a550','#78350f'],flying:['#fff','#bfdbfe','#6366f1'],psychic:['#fff','#f472b6','#be185d'],bug:['#f7fee7','#a3e635','#4d7c0f'],rock:['#e7e5e4','#a8a29e','#57534e'],ghost:['#ddd6fe','#818cf8','#312e81'],dark:['#cbd5e1','#64748b','#0f172a'],steel:['#fff','#cbd5e1','#475569'],fairy:['#fff','#f9a8d4','#db2777'],dragon:['#f0abfc','#a78bfa','#5b21b6']};
// ---- El paisaje ----
const AGUA={roca:['#96cdf4','#e4f6ff'],agua:['#a8ecff','#f2fdff'],arena:['#9ce4fa','#f0fcff'],flores:['#9adcff','#e6f9ff'],ciudad:['#a4d0f4','#e8f6ff'],lava:['#ffc84a','#fff0a0'],noche:['#6c8cec','#d4e2ff']};
const X0=356,Y0=90,AN=1000,AL=600,ARR=28,SOL=12;   // dónde empieza el campo dentro de su imagen y lo que mide · sitio para la cabeza del rey rival · lo que pueden pisar los mandos por abajo
let menos=0;const IM={},carga=t=>Promise.all([EscenasTorres.carga(),IM[t]||new Promise(ok=>{const i=new Image();i.onload=()=>{IM[t]=i;ok(i)};i.onerror=()=>ok(null);i.src=asset('img/torres/campo-'+t+'.webp')})]);
function crea(cv,o){const tema=AGUA[o.tema]?o.tema:'flores',RI=AGUA[tema],g=cv.getContext('2d');let S=2,z=1,ox=0,oy=0,mx=0,mt=0,mide_='',vez=0,T=0,fx=[],pt=[],ruina=[],tiembla=0,num=true,ult='';
 const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 // Píxeles de pantalla por cada píxel del dibujo, como mucho: los de Ajustes → Calidad gráfica; en Automática, lento() baja uno si el aparato va justo
 const tope=()=>{const m=typeof CALIDAD==='undefined'?'auto':CALIDAD.modo;return m==='auto'?4-menos:{alta:4,media:3,baja:2}[m]||4};
 // Reparte la pantalla: el campo, tan grande como quepa; el paisaje, hasta los bordes. Se dibuja a un tamaño entero y el navegador lo ajusta
 function mide(){const c=o.caja,w=c.clientWidth,h=c.clientHeight,D=window.devicePixelRatio||1;if(!w||!h)return false;const m=o.margen(),k=[w,h,D,m.t,m.r,m.b,m.l,!!IM[tema],tope()].join();if(k===mide_)return true;mide_=k;
  z=Math.min((w-m.l-m.r)/W,(h-m.t-m.b)/(H+ARR-SOL));S=Math.max(2,Math.min(tope(),Math.ceil(z*D-.06)));const q=z/S,sobra=h-m.t-m.b-(H+ARR-SOL)*z;ox=Math.round((m.l+(w-m.l-m.r-W*z)/2)/q);oy=Math.round((m.t+ARR*z+sobra*.45)/q);
  const f=o.fondo,F=f.getContext('2d'),bw=Math.ceil(w/q),bh=Math.ceil(h/q),liso=Math.abs(S-z*D)<.02?'pixelated':'auto';f.width=bw;f.height=bh;f.style.width=bw*q+'px';f.style.height=bh*q+'px';f.style.imageRendering=cv.style.imageRendering=liso;
  F.imageSmoothingEnabled=false;const I=IM[tema],x=ox-X0*S,y=oy-Y0*S;if(I){const pon=(a,b,c,d,X,Y)=>F.drawImage(I,a,b,c,d,X,Y,c*S,d*S);pon(0,0,AN,AL,x,y);
   for(let X=x;X>0;){X-=160*S;pon(0,0,160,AL,X,y)}for(let X=x+AN*S;X<bw;X+=160*S)pon(AN-160,0,160,AL,X,y);for(let Y=y;Y>0;){Y-=70*S;F.drawImage(f,0,y,bw,70*S,0,Y,bw,70*S)}for(let Y=y+AL*S;Y<bh;Y+=50*S)F.drawImage(f,0,y+(AL-50)*S,bw,50*S,0,Y,bw,50*S)}
  const a=Math.max(0,Math.min(44,ox/S|0)),b=Math.max(0,Math.min(44,(bw-ox-W*S)/S|0)),t=Math.max(0,Math.min(60,oy/S|0)),e=Math.max(0,Math.min(24,(bh-oy-H*S)/S|0));mx=a;mt=t;cv.width=(W+a+b)*S;cv.height=(H+t+e)*S;Object.assign(cv.style,{left:(ox-a*S)*q+'px',top:(oy-t*S)*q+'px',width:cv.width*q+'px',height:cv.height*q+'px'});return true}
 // De un punto de la pantalla a casillas del campo
 const sitio=(X,Y)=>{const r=o.caja.getBoundingClientRect(),q=z/S,x=(X-r.left-ox*q)/z/Q,y=(Y-r.top-oy*q)/z/Q;return{x,y,den:x>=-.6&&x<=TORRES_CFG.ancho+.6&&y>=-.6&&y<=TORRES_CFG.alto+.2}};
 const echa=(x,y,t,n,o={})=>{if(pt.length>420)return;const C=PAL[t]||PAL.normal;for(let i=0;i<n;i++){const a=az(0,6.28),v=az(15,o.v||60);pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-(o.sube||12),g:o.g==null?110:o.g,t:0,d:az(.25,o.d||.55),s:az(0,1)<.35?3:2,c:C[i%3]})}};
 // Elipse a escalones
 const elipse=(x,y,a,b,c)=>{g.fillStyle=c;for(let j=-b;j<=b;j++){const w=Math.round(a*Math.sqrt(1-j*j/(b*b+.5)));g.fillRect(Math.round(x-w),Math.round(y+j),w*2,1)}};
 const aro=(x,y,r,c,gr=2,ap=.62)=>{const n=Math.max(12,r*2|0);for(let i=0;i<n;i++){const a=i/n*6.283;P(x+Math.cos(a)*r-gr/2,y+Math.sin(a)*r*ap-gr/2,gr,gr,c)}};
 const linea=(x,y,x2,y2,c,gr=2)=>{const n=Math.max(1,Math.hypot(x2-x,y2-y)/gr|0);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(x+(x2-x)*i/n-gr/2),Math.round(y+(y2-y)*i/n-gr/2),gr,gr)};
 const zigzag=(x,y,x2,y2,C,gr)=>{const d=Math.hypot(x2-x,y2-y),n=Math.max(2,d/9|0),nx=-(y2-y)/(d||1),ny=(x2-x)/(d||1),L=[[x,y]];for(let i=1;i<n;i++){const o=az(-5,5);L.push([x+(x2-x)*i/n+nx*o,y+(y2-y)*i/n+ny*o])}L.push([x2,y2]);for(const[c,w]of[[C[2],gr+2],[C[1],gr],[C[0],1]])for(let i=1;i<L.length;i++)linea(...L[i-1],...L[i],c,w)};
 // Ataques que viajan: x,y = dónde van; a = ángulo
 const PROY={
  rayo(p,x,y,x0,y0){zigzag(x0,y0,x,y,PAL.elec,p.area?3:2)},
  psi(p,x,y,x0,y0,a){const C=PAL.psychic;for(let i=0;i<4;i++){const q=i*7;aro(x-Math.cos(a)*q,y-Math.sin(a)*q,7-i+Math.sin(T*20+i)*1.5,C[i%3],2,.8)}},
  hielo(p,x,y,x0,y0,a){for(let i=0;i<4;i++){const q=i*6,X=x-Math.cos(a)*q,Y=y-Math.sin(a)*q,r=5-i;P(X-1,Y-r,2,r*2,'#cffafe');P(X-r,Y-1,r*2,2,'#fff');P(X-2,Y-2,4,4,i%2?'#67d3e6':'#a5f3fc')}if(Math.random()<.4)echa(x,y,'ice',1,{v:14,g:20,sube:0,d:.4})},
  hoja(p,x,y){for(let i=0;i<3;i++){const a=T*18+i*2.1,q=x+Math.cos(a)*4,w=y+Math.sin(a)*4;P(q-2,w-1,5,2,'#15803d');P(q-1,w-2,3,3,'#4ade80');P(q,w-1,1,1,'#d9f99d')}},
  bola(p,x,y){const C=PAL[p.t]||PAL.ghost;elipse(x,y,7,6,C[2]);elipse(x,y,5,4,p.t==='ghost'?'#4c1d95':C[1]);elipse(x-1,y-1,3,2,p.t==='ghost'?C[1]:C[0]);P(x-2,y-3,2,2,C[0]);if(Math.random()<.5)echa(x,y,p.t,1,{v:14,g:0,sube:0,d:.4})},
  gota(p,x,y,x0,y0,a){for(let i=0;i<5;i++){const q=i*4;elipse(x-Math.cos(a)*q,y-Math.sin(a)*q,4-i*.6|0||1,3-i*.5|0||1,i<1?'#e0f2fe':i<3?'#38bdf8':'#1d4ed8')}},
  fuego(p,x,y,x0,y0,a){for(let i=4;i>=0;i--){const q=i*5,j=Math.sin(T*30+i*2)*2;elipse(x-Math.cos(a)*q+j,y-Math.sin(a)*q,6-i|0,5-i|0||1,['#fef9c3','#fde047','#fb923c','#ea580c','#991b1b'][i])}if(Math.random()<.5)echa(x,y,'fire',1,{v:16,g:-40,d:.4})},
  torre(p,x,y){const C=PAL[p.t];elipse(x,y,4,4,C[2]);elipse(x,y,3,3,C[1]);P(x-1,y-1,2,2,C[0]);if(p.t==='elec')for(let i=0;i<2;i++){const a=az(0,6.28);linea(x,y,x+Math.cos(a)*8,y+Math.sin(a)*8,C[0],1)}}};
 // Golpes de cerca: k de 0 a 1
 const GOLPE={
  tajo(f,k,C){const L=k*26-13,a=f.a+.9;for(const d of[-4,0,4]){const x=f.x+Math.cos(a+1.57)*d,y=f.y+Math.sin(a+1.57)*d,q=Math.max(-12,L-10),w=Math.min(12,L+6);if(q<w){linea(x+Math.cos(a)*q,y+Math.sin(a)*q,x+Math.cos(a)*w,y+Math.sin(a)*w,C[2],3);linea(x+Math.cos(a)*q,y+Math.sin(a)*q,x+Math.cos(a)*w,y+Math.sin(a)*w,C[0],1)}}},
  mordisco(f,k,C){const o=Math.max(0,8-k*20);for(let i=-2;i<=2;i++){P(f.x+i*3-1,f.y-o-5,2,4,'#fff');P(f.x+i*3-1,f.y+o+1,2,4,'#fff')}P(f.x-8,f.y-o-7,16,2,'#a8a29e');P(f.x-8,f.y+o+5,16,2,'#a8a29e')},
  puno(f,k,C){const r=4+k*10;for(let i=0;i<8;i++){const a=i*.785,q=i%2?r*.65:r;linea(f.x+Math.cos(a)*q*.4,f.y+Math.sin(a)*q*.4,f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,i%2?C[1]:C[0],2)}if(k<.4)elipse(f.x,f.y,5,4,'#fff')},
  roca(f,k,C){for(let i=0;i<5;i++){const a=i*1.256+.3,r=3+k*13,y=f.y+Math.sin(a)*r*.5-Math.sin(k*3.14)*12;P(f.x+Math.cos(a)*r-3,y-3,6,6,C[2]);P(f.x+Math.cos(a)*r-2,y-3,4,3,C[1]);P(f.x+Math.cos(a)*r-2,y-3,2,1,C[0])}}};
 function hechizo(f,k){const x=f.x,y=f.y,r=CARTA[f.c].r*Q;
  if(f.c==='terremoto'){const n=11;for(let i=0;i<n;i++){const a=i/n*6.283+.2,q=r*Math.min(1,k*2.4);let px=x,py=y;for(let j=1;j<=4;j++){const w=q*j/4,b=a+Math.sin(i*7+j*3)*.22,nx=x+Math.cos(b)*w,ny=y+Math.sin(b)*w*.8;linea(px,py,nx,ny,'#3f2410',k>.75?1:3);px=nx;py=ny}if(k<.75){const s=Math.sin(Math.min(1,k/.75)*3.14)*(12+i%3*6),w=r*(.35+i%4*.18);const rx=x+Math.cos(a*2.1)*w,ry=y+Math.sin(a*2.1)*w*.8;P(rx-4,ry-s,8,s+2,'#78350f');P(rx-3,ry-s,4,s,'#b98d4f');P(rx-2,ry-s-2,4,2,'#fde68a')}}}
  else if(f.c==='trueno'){const q=.4/f.d;if(k<q*.6)aro(x,y,r*(1-k/q),'#fde047',2,.8);else{g.globalAlpha=k<q*1.15?1:.6;for(const d of[-12,0,13])zigzag(x+d*2.2,y-190,x+d,y,PAL.elec,3);g.globalAlpha=1;aro(x,y,r*Math.min(1,(k-q*.6)*2.4),'#fff',2,.8)}}
  else if(f.c==='deseo'){for(let i=0;i<16;i++){const a=i*2.4,w=r*((i*41%100)/100),h=((T*34+i*17)%46)*Math.min(1,k*4);const X=x+Math.cos(a)*w,Y=y+Math.sin(a)*w*.8-h;P(X-1,Y-3,2,6,i%2?'#f9a8d4':'#86efac');P(X-3,Y-1,6,2,i%2?'#f9a8d4':'#86efac')}aro(x,y,r*Math.min(1,k*2),'#fbcfe8',2,.8)}
  else if(f.c==='cometa-draco'){const q=1.3/f.d;aro(x,y,r,'#c4b5fd',2,.8);for(let i=0;i<9;i++){const a=i*2.4,w=i?r*.8*((i*37%100)/100):0,X=x+Math.cos(a)*w,Y=y+Math.sin(a)*w*.8,ll=q*(.55+i%5*.11),z=(ll-k)/ (q*.5);if(z>0&&z<1){const X2=X+z*70,Y2=Y-z*210;for(let j=5;j>=0;j--)elipse(X2+j*3,Y2-j*9,7-j|0||1,7-j|0||1,['#fff','#f0abfc','#fb923c','#a78bfa','#7c3aed','#4c1d95'][j])}else if(z<=0&&z>-.35){const m=-z/.35;aro(X,Y,4+m*17,m<.5?'#fff':'#a78bfa',3,.7);if(m<.2&&Math.random()<.5)echa(X,Y,'dragon',4,{v:90,d:.6})}}}
  else{for(let i=0;i<34;i++){const a=i*2.4+T*5,w=r*((i*37%100)/100),h=(i*53%40)-T*50%40;const q=x+Math.cos(a)*w,z=y+Math.sin(a)*w*.8+h*.3-6;P(q,z,i%3?2:3,i%3?2:3,i%4?'#fff':'#a5f3fc')}for(let i=0;i<3;i++){const a=T*6+i*2.1;for(let j=0;j<9;j++)P(x+Math.cos(a+j*.16)*r*(.95-i*.2),y+Math.sin(a+j*.16)*r*(.76-i*.16),3,2,'#cffafe')}}}
 function evento(e){const x=e.x*Q,y=e.y*Q;
  if(e.k==='ataca'&&!e.torre){const c=CARTA[e.c];if(!c.lejos)fx.push({q:'golpe',f:c.fx,x:e.tx*Q,y:e.ty*Q-(e.ov?18:8),a:Math.atan2(e.ty-e.y,e.tx-e.x),t:-.15,d:.24,C:PAL[c.a]})}
  else if(e.k==='golpe'){const a=e.torre?y-14:y-(e.vuela?20:9);echa(x,a,e.t,e.d>120?8:4,{v:e.d>120?75:50});if(num){const j=fx.find(f=>f.q==='num'&&!f.cura&&f.id===e.id&&f.t<.18);if(j){j.n+=e.d;j.t=0}else fx.push({q:'num',id:e.id,n:e.d,ef:e.ef,x:x+az(-5,5),y:a-14,t:0,d:.7})}}
  else if(e.k==='cura')fx.push({q:'num',id:-1,n:'+'+e.d,cura:1,x,y:y-(e.vuela?34:23),t:0,d:.9});
  else if(e.k==='area')fx.push({q:'aro',x,y:y-6,r:e.r*Q,t:0,d:.3,C:PAL[e.t]});
  else if(e.k==='sale')fx.push({q:'aro',x,y,r:18,t:-.35,d:.35,C:['#fff',BANDO[e.l],BANDO[e.l]]});
  else if(e.k==='cae'){fx.push({q:'cae',x,y:y-(e.vuela?14:0),poke:e.poke,dir:e.dir,t:0,d:.45});echa(x,y-8,e.t,10,{v:65});echa(x,y-6,'normal',5,{v:40})}
  else if(e.k==='torre'){ruina.push({x,y,rey:e.rey,l:e.l});tiembla=1;for(let i=0;i<4;i++){echa(x+az(-14,14),y-az(4,26),'rock',14,{v:120,d:1});echa(x+az(-10,10),y-az(4,20),'fire',9,{v:80,d:.7})}fx.push({q:'aro',x,y:y-8,r:52,t:0,d:.45,C:['#fff','#fde047','#fb923c']},{q:'aro',x,y:y-8,r:34,t:-.1,d:.4,C:['#fff','#fb923c','#dc2626']})}
  else if(e.k==='hechizo'){fx.push({q:'hechizo',c:e.c,x,y,l:e.l,t:0,d:CARTA[e.c].dura+.35})}
  else if(e.k==='cae-hechizo'){tiembla=Math.max(tiembla,{terremoto:.8,'cometa-draco':1,trueno:.4,deseo:0}[e.c]??.25);for(let i=0;i<5;i++)echa(x+az(-30,30),y+az(-22,22),CARTA[e.c].a,7,{v:80,d:.7})}}
 function avanza(dt){T+=dt;tiembla=Math.max(0,tiembla-dt*2.2);for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);for(const p of pt){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}pt=pt.filter(p=>p.t<p.d)}
 const barra=(x,y,w,k,l,n)=>{x=Math.round(x-w/2);y=Math.round(y);P(x-1,y-1,w+2,5,'#0b1220');P(x,y,w,3,OSC[l]);P(x,y,Math.max(1,Math.round(w*k)),3,l?'#f87171':'#60a5fa');P(x,y,Math.max(1,Math.round(w*k)),1,l?'#fecaca':'#bfdbfe');if(n)letra(n,x+w/2,y-2,'#fff',10)};
 function letra(s,x,y,c,t=12){g.font=`400 ${t}px "Jersey 10",system-ui,sans-serif`;g.textAlign='center';g.lineWidth=2.5;g.lineJoin='round';g.strokeStyle='#0b1220';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
 function sprite(id,anim,dir,t,bucle,x,y){const f=SpritesTorres.fotograma(id,anim,dir,t,bucle);if(!f){elipse(x,y-9,8,8,'#0b1220');elipse(x,y-9,7,7,'#e2e8f0');return}g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh)}
 function bola(x,y){elipse(x,y,5,5,'#0b1220');elipse(x,y-1,4,3,'#ef4444');elipse(x,y+2,4,2,'#f8fafc');P(x-4,y,8,1,'#0b1220');P(x-1,y-1,2,3,'#fff')}
 const pieza=(k,x,y)=>EscenasTorres.pieza(g,k,x,y);
 // El centro de su base está 7 píxeles por debajo de su sitio. El Pokémon va entre la torre y las almenas de delante
 function dTorre(u){const x=Math.round(u.x*Q),y=Math.round(u.y*Q)+7,R=u.rey,n=R?'rey':'lat',X=x-(R?39:24),Y=y-(R?59:43),pie=y-(R?32:25),k=u.vida/u.max;
  elipse(x+2,y+3,R?36:25,R?14:10,'rgba(20,14,40,.30)');pieza(n+u.l+'-'+tema,X,Y);
  const at=u.at<.45;if(R&&u.dormida)sprite(u.poke,'Sleep',0,T,true,x,pie-2);else sprite(u.poke,at?'Shoot':'Idle',u.dir,at?u.at:T,!at,x,pie-4);if(u.hielo>0)hielo(x,pie-8,12);pieza(n+'F-'+tema,X,Y);
  if(k<.66){g.fillStyle='#2a1526';const G=[[-13,-14,7],[9,-20,9],[-6,-4,6]];for(let i=0;i<(k<.33?3:k<.5?2:1);i++){const[a,b,l]=G[i];for(let j=0;j<l;j++)g.fillRect(x+a*(R?1.3:1)+((j*7)%5>2?1:0)+(j>>1),y+b+j,j%3?1:2,1)}}
  if(k<.33&&Math.random()<.10)echa(x+az(-12,12),y-az(8,26),'normal',1,{v:12,g:-38,d:1.1});
  if(!R||!u.dormida||u.vida<u.max){const w=R?46:38,by=y+(R?14:11);P(x-w/2-1,by-1,w+2,10,'#2a1526');P(x-w/2,by,w,8,OSC[u.l]);const q=Math.max(1,Math.round(w*k));P(x-w/2,by,q,8,u.l?'#dc4a58':'#3f78e4');P(x-w/2,by,q,2,u.l?'#ff9a9a':'#93bcff');P(x-w/2,by+7,q,1,u.l?'#a82a40':'#2a52b0');if(num)letra(u.vida,x,by+8,'#fff',11)}}
 function dRuina(r){const x=Math.round(r.x),y=Math.round(r.y)+7,R=r.rey;pieza((R?'reyR-':'latR-')+tema,x-(R?33:24),y-(R?22:17));if(Math.random()<.07)echa(x+az(-12,12),y-4,'normal',1,{v:14,g:-34,d:1})}
 const hielo=(x,y,r)=>{P(x-r,y-r,r*2,r*2,'rgba(165,243,252,.45)');P(x-r,y-r,r*2,2,'#e0fbff');P(x-r,y-r,2,r*2,'#cffafe');P(x+r-2,y-r,2,r*2,'#67d3e6');P(x-r,y+r-2,r*2,2,'#67d3e6');P(x-r+4,y-r+4,3,6,'#fff')};
 function dUnidad(u){const x=u.x*Q,y=u.y*Q,v=u.vuela?16+Math.sin(T*5+u.id)*2:0,r=Math.round(u.r*13);
  elipse(x,y,r+1,(r*.5|0)+1,OSC[u.l]);elipse(x,y,r,r*.5|0,BANDO[u.l]);elipse(x,y,r-2,(r*.5|0)-1,'rgba(11,18,32,.45)');
  const s=TORRES_CFG.espera-u.sale;if(u.sale>0&&s<.35){bola(x,y-8-(1-s/.35)*(1-s/.35)*90-v);return}
  const at=u.at<.5&&!u.sale>0;let yy=y-7-v;sprite(u.poke,at?(u.lejos?'Shoot':'Attack'):u.mueve?'Walk':'Idle',u.dir,at?u.at:u.hielo>0?0:T+u.id*.13,!at,x,yy);
  if(u.sale>0){const k=(s-.35)/.65;if(k<.25){elipse(x,yy,13-k*30|0,13-k*30|0,'#fff')}aro(x,y,r+4,'#fff',1,.5);P(x-10,y+9,20,3,'#0b1220');P(x-9,y+10,18*k,1,'#fff')}
  if(u.hielo>0)hielo(x,yy,Math.max(9,r+1));else if(u.lento>0&&(T*8|0)%2)P(x+az(-8,8),yy+az(-8,6),2,2,'#cffafe');
  if(u.vida<u.max)barra(x,yy-(u.r>.7?23:19),u.r>.7?26:18,u.vida/u.max,u.l)}
 function pinta(E,e={}){if(vez++%40===0||!mide_)mide();if(!mide_)return;num=e.num!==false;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,mx*S,mt*S);g.imageSmoothingEnabled=false;
  // El temblor mueve los dos lienzos a la vez
  const tb=e.temblor===0?0:tiembla*(e.temblor||1),mv=tb>.02?`${Math.round(az(-4,4)*tb)}px ${Math.round(az(-4,4)*tb)}px`:'';if(mv!==ult){ult=mv;o.caja.style.translate=mv}
  // Destellos del río (por debajo de los puentes)
  for(let i=0;i<20;i++){const w=i%3?7:11,x=((i*61+T*9)%(W+mx*2+20))-10-mx,y=13*Q+7+(i*17)%19;if(!TORRES_CFG.puentes.some(p=>x+w>p*Q-21&&x<p*Q+21))P(x,y,w,1,RI[i%2])}
  for(const r of ruina)dRuina(r);
  // Zona donde no se puede sacar, y sitio elegido
  if(e.zonas){const z=e.zonas,vale=(x,y)=>z.some(([a,b,c,d])=>x+.5>=a&&x+.5<c&&y+.5>=b&&y+.5<d);for(let y=0;y<28;y++)for(let x=0;x<18;x++)if(!vale(x,y)){P(x*Q,y*Q,Q,Q,'rgba(96,8,30,.30)');for(let k=0;k<4;k++)P(x*Q+k*4+(3-k%4)*0,y*Q+15-k*4,2,2,'rgba(255,120,130,.22)');
    for(const[a,b,X,Y,w,h]of[[0,1,0,Q-2,Q,2],[0,-1,0,0,Q,2],[1,0,Q-2,0,2,Q],[-1,0,0,0,2,Q]])if(x+a>=0&&x+a<18&&y+b>=0&&y+b<28&&vale(x+a,y+b))P(x*Q+X,y*Q+Y,w,h,(T*3|0)%2?'#ffffff':'#ffb0b8')}}
  const L=[...E.us].sort((a,b)=>(a.vuela?1:0)-(b.vuela?1:0)||a.y-b.y);
  for(const f of fx)if(f.q==='hechizo'&&f.t>=0&&f.c==='terremoto')hechizo(f,f.t/f.d);
  for(const u of L)u.torre?dTorre(u):dUnidad(u);
  if(e.fantasma){const f=e.fantasma,c=CARTA[f.k],x=f.x*Q,y=f.y*Q;if(c.hechizo){aro(x,y,c.r*Q,'#fff',2,1);aro(x,y,c.r*Q-3,PAL[c.a][1],2,1)}else{if(c.lejos)aro(x,y,(c.alc+c.r)*Q,'rgba(255,255,255,.55)',1,1);g.globalAlpha=.7;for(let j=0;j<c.num;j++){const a=j/c.num*6.283-1.57,q=c.num>1?14:0;elipse(x+Math.cos(a)*q,y+Math.sin(a)*q,c.r*13|0,c.r*6|0,AZ);sprite(c.id,'Idle',4,T,true,x+Math.cos(a)*q,y+Math.sin(a)*q-7-(c.vuela?16:0))}g.globalAlpha=1}}
  for(const p of E.prs){const c=CARTA[p.c],o0=c?p.alto||6:(p.alto||20)+11,tot=Math.hypot(p.tx-p.ox,p.ty-p.oy)||1,k=Math.min(1,Math.hypot(p.x-p.ox,p.y-p.oy)/tot),fin=p.obj.vuela?22:p.obj.torre?20:8,x=p.x*Q,y=p.y*Q-(o0+(fin-o0)*k),f=c?c.fx:'torre';(PROY[f]||PROY.torre)(p,x,y,p.ox*Q,p.oy*Q-o0,Math.atan2(p.ty-p.oy,p.tx-p.ox))}
  for(const f of fx){if(f.t<0)continue;const k=f.t/f.d;
   if(f.q==='golpe')(GOLPE[f.f]||GOLPE.puno)(f,k,f.C);else if(f.q==='aro'){aro(f.x,f.y,f.r*(.3+.7*k),k<.4?f.C[0]:k<.75?f.C[1]:f.C[2],k<.6?3:2)}
   else if(f.q==='cae'){if((f.t*20|0)%2===0)sprite(f.poke,'Hurt',f.dir,f.t,false,f.x,f.y-7)}else if(f.q==='hechizo'&&f.c!=='terremoto')hechizo(f,k)}
  for(const p of pt)P(p.x,p.y,p.s,p.s,p.c);
  for(const f of fx)if(f.q==='num'){const s=f.cura?'#86efac':f.ef>1?'#fde047':f.ef<1?'#94a3b8':'#fff';letra(f.n,f.x,f.y-f.t*16,s,f.ef>1?15:12)}
  }
 return{evento,avanza,pinta,mide,sitio,lento(){if(S>2){menos=5-S;mide()}},limpia(){fx=[];pt=[];ruina=[];tiembla=0}}}
return{crea,carga,W,H,Q,PAL};
})();
