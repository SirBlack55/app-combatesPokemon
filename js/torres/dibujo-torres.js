// DUELO DE TORRES · Dibujo del campo, los Pokémon, las torres y los ataques. Todo en pixel art sobre un campo de 288 x 448 (16 por casilla), sin degradados.
//  · DibujoTorres.crea(lienzo) → {evento(e), avanza(dt), pinta(E,extra), limpia()}. Solo mira la partida: nunca la cambia.
//  · Los Pokémon son los de Mundo Misterioso (SpritesMD). Ataque de cada carta: campo fx de cartas.js → PROY (los que vuelan) o GOLPE (los de cerca).
// Va después de ia-torres.js.
const DibujoTorres=(()=>{
const Q=16,W=TORRES_CFG.ancho*Q,H=TORRES_CFG.alto*Q,AZ='#3b82f6',RO='#ef4444',BANDO=[AZ,RO],OSC=['#1e3a8a','#7f1d1d'],az=(a,b)=>a+Math.random()*(b-a);
const PAL={normal:['#fff','#e7e5e4','#a8a29e'],fire:['#fef08a','#fb923c','#dc2626'],water:['#e0f2fe','#38bdf8','#1d4ed8'],elec:['#fff','#fde047','#ca8a04'],leaf:['#d9f99d','#4ade80','#15803d'],ice:['#fff','#a5f3fc','#0891b2'],fighting:['#fff','#fb923c','#b91c1c'],poison:['#f5d0fe','#c084fc','#7e22ce'],ground:['#fde68a','#d6a550','#78350f'],flying:['#fff','#bfdbfe','#6366f1'],psychic:['#fff','#f472b6','#be185d'],bug:['#f7fee7','#a3e635','#4d7c0f'],rock:['#e7e5e4','#a8a29e','#57534e'],ghost:['#ddd6fe','#818cf8','#312e81'],dark:['#cbd5e1','#64748b','#0f172a'],steel:['#fff','#cbd5e1','#475569'],fairy:['#fff','#f9a8d4','#db2777'],dragon:['#f0abfc','#a78bfa','#5b21b6']};
// ---- El campo: se dibuja una vez ----
function campo(){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let s=11;const r=()=>{s=s*16807%2147483647;return s/2147483647},R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x|0,y|0,w,h)};
 for(let y=0;y<28;y++)for(let x=0;x<18;x++)R(x*Q,y*Q,Q,Q,(x+y)%2?'#6fbf4b':'#69b746');
 for(let i=0;i<260;i++){const x=r()*W,y=r()*H;R(x,y,1,2,'#4f9a37');R(x+2,y-1,1,3,'#58a53d');if(r()<.13){R(x+6,y,2,2,r()<.5?'#fef3c7':'#fbcfe8');R(x+7,y+1,1,1,'#f59e0b')}}
 const camino=(x,y,w,h)=>{R(x-1,y,w+2,h,'#b98d4f');R(x,y,w,h,'#dcb877');for(let i=0;i<w*h/70;i++)R(x+r()*(w-3),y+r()*(h-2),2+r()*2,1,r()<.5?'#c9a262':'#ead09a')};
 for(const p of TORRES_CFG.puentes){const x=p*Q-13;camino(x,34,26,H-68)}camino(3.5*Q-13,34,11*Q+26,20);camino(3.5*Q-13,H-54,11*Q+26,20);
 // Río con orillas
 const y0=13*Q,y1=15*Q;R(0,y0-3,W,y1-y0+6,'#8b6b3d');R(0,y0-1,W,y1-y0+2,'#e9d8a6');R(0,y0+2,W,y1-y0-4,'#3b8fd9');R(0,y0+2,W,3,'#2b6fb0');
 for(let i=0;i<16;i++){const x=r()*W,b=r()<.5?y0-4:y1+1;R(x,b,5,3,'#a8a29e');R(x+1,b,3,1,'#d6d3d1')}
 // Bordes: árboles y arbustos
 const arbol=(x,y)=>{R(x-2,y-3,4,5,'#6b4423');R(x-8,y-16,16,12,'#2f7a34');R(x-6,y-19,12,3,'#2f7a34');R(x-9,y-12,18,6,'#2f7a34');R(x-6,y-17,7,5,'#46a045');R(x-7,y-11,4,3,'#46a045');R(x+2,y-8,5,2,'#235c29')};
 for(const[x,y]of[[8,22],[W-8,24],[28,16],[W-30,17],[6,64],[W-6,70],[5,150],[W-5,158],[5,296],[W-6,300],[6,396],[W-5,392],[26,H-4],[W-24,H-3],[8,H-16],[W-8,H-18]])arbol(x,y);
 return c}
function puentes(g){for(const p of TORRES_CFG.puentes){const x=p*Q-19,y=13*Q-6,h=44;g.fillStyle='rgba(15,40,80,.35)';g.fillRect(x+2,y+h-4,36,6);g.fillStyle='#a56a35';g.fillRect(x,y,38,h);for(let i=0;i<h;i+=5){g.fillStyle='#7c4a21';g.fillRect(x+3,y+i,32,1);g.fillStyle='#c4874d';g.fillRect(x+4+(i*7)%19,y+i+2,8,1)}g.fillStyle='#5b3315';g.fillRect(x,y,3,h);g.fillRect(x+35,y,3,h);for(const j of[0,h-6]){g.fillStyle='#8a5a2e';g.fillRect(x-1,y+j-3,5,8);g.fillRect(x+34,y+j-3,5,8);g.fillStyle='#d9a066';g.fillRect(x-1,y+j-3,5,2);g.fillRect(x+34,y+j-3,5,2)}}}
function crea(cv){const g=cv.getContext('2d');let S=2,fondo=null,T=0,fx=[],pt=[],ruina=[],tiembla=0,num=true;
 const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const mide=()=>{const a=cv.clientWidth*(window.devicePixelRatio||1),n=Math.max(2,Math.min(4,Math.round(a/W)));if(n!==S||cv.width!==W*n){S=n;cv.width=W*S;cv.height=H*S}};
 const echa=(x,y,t,n,o={})=>{if(pt.length>420)return;const C=PAL[t]||PAL.normal;for(let i=0;i<n;i++){const a=az(0,6.28),v=az(15,o.v||60);pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-(o.sube||12),g:o.g==null?110:o.g,t:0,d:az(.25,o.d||.55),s:az(0,1)<.35?3:2,c:C[i%3]})}};
 // Elipse a escalones
 const elipse=(x,y,a,b,c)=>{g.fillStyle=c;for(let j=-b;j<=b;j++){const w=Math.round(a*Math.sqrt(1-j*j/(b*b+.5)));g.fillRect(Math.round(x-w),Math.round(y+j),w*2,1)}};
 const aro=(x,y,r,c,gr=2,ap=.62)=>{const n=Math.max(12,r*2|0);for(let i=0;i<n;i++){const a=i/n*6.283;P(x+Math.cos(a)*r-gr/2,y+Math.sin(a)*r*ap-gr/2,gr,gr,c)}};
 const linea=(x,y,x2,y2,c,gr=2)=>{const n=Math.max(1,Math.hypot(x2-x,y2-y)/gr|0);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(x+(x2-x)*i/n-gr/2),Math.round(y+(y2-y)*i/n-gr/2),gr,gr)};
 const zigzag=(x,y,x2,y2,C,gr)=>{const d=Math.hypot(x2-x,y2-y),n=Math.max(2,d/9|0),nx=-(y2-y)/(d||1),ny=(x2-x)/(d||1),L=[[x,y]];for(let i=1;i<n;i++){const o=az(-5,5);L.push([x+(x2-x)*i/n+nx*o,y+(y2-y)*i/n+ny*o])}L.push([x2,y2]);for(const[c,w]of[[C[2],gr+2],[C[1],gr],[C[0],1]])for(let i=1;i<L.length;i++)linea(...L[i-1],...L[i],c,w)};
 // Ataques que viajan: x,y = dónde van; a = ángulo
 const PROY={
  rayo(p,x,y,x0,y0){zigzag(x0,y0,x,y,PAL.elec,2)},
  hoja(p,x,y){for(let i=0;i<3;i++){const a=T*18+i*2.1,q=x+Math.cos(a)*4,w=y+Math.sin(a)*4;P(q-2,w-1,5,2,'#15803d');P(q-1,w-2,3,3,'#4ade80');P(q,w-1,1,1,'#d9f99d')}},
  bola(p,x,y){const C=PAL.ghost;elipse(x,y,7,6,C[2]);elipse(x,y,5,4,'#4c1d95');elipse(x-1,y-1,3,2,C[1]);P(x-2,y-3,2,2,C[0]);if(Math.random()<.5)echa(x,y,'ghost',1,{v:14,g:0,sube:0,d:.4})},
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
  else{for(let i=0;i<34;i++){const a=i*2.4+T*5,w=r*((i*37%100)/100),h=(i*53%40)-T*50%40;const q=x+Math.cos(a)*w,z=y+Math.sin(a)*w*.8+h*.3-6;P(q,z,i%3?2:3,i%3?2:3,i%4?'#fff':'#a5f3fc')}for(let i=0;i<3;i++){const a=T*6+i*2.1;for(let j=0;j<9;j++)P(x+Math.cos(a+j*.16)*r*(.95-i*.2),y+Math.sin(a+j*.16)*r*(.76-i*.16),3,2,'#cffafe')}}}
 function evento(e){const x=e.x*Q,y=e.y*Q;
  if(e.k==='ataca'&&!e.torre){const c=CARTA[e.c];if(!c.lejos)fx.push({q:'golpe',f:c.fx,x:e.tx*Q,y:e.ty*Q-(e.ov?18:8),a:Math.atan2(e.ty-e.y,e.tx-e.x),t:-.15,d:.24,C:PAL[c.a]})}
  else if(e.k==='golpe'){const a=e.torre?y-14:y-(e.vuela?20:9);echa(x,a,e.t,e.d>120?8:4,{v:e.d>120?75:50});if(num){const j=fx.find(f=>f.q==='num'&&f.id===e.id&&f.t<.18);if(j){j.n+=e.d;j.t=0}else fx.push({q:'num',id:e.id,n:e.d,ef:e.ef,x:x+az(-5,5),y:a-14,t:0,d:.7})}}
  else if(e.k==='area')fx.push({q:'aro',x,y:y-6,r:e.r*Q,t:0,d:.3,C:PAL[e.t]});
  else if(e.k==='sale')fx.push({q:'aro',x,y,r:18,t:-.35,d:.35,C:['#fff',BANDO[e.l],BANDO[e.l]]});
  else if(e.k==='cae'){fx.push({q:'cae',x,y:y-(e.vuela?14:0),poke:e.poke,dir:e.dir,t:0,d:.45});echa(x,y-8,e.t,10,{v:65});echa(x,y-6,'normal',5,{v:40})}
  else if(e.k==='torre'){ruina.push({x,y,rey:e.rey,l:e.l});tiembla=1;for(let i=0;i<4;i++){echa(x+az(-14,14),y-az(4,26),'rock',14,{v:120,d:1});echa(x+az(-10,10),y-az(4,20),'fire',9,{v:80,d:.7})}fx.push({q:'aro',x,y:y-8,r:52,t:0,d:.45,C:['#fff','#fde047','#fb923c']},{q:'aro',x,y:y-8,r:34,t:-.1,d:.4,C:['#fff','#fb923c','#dc2626']})}
  else if(e.k==='hechizo'){fx.push({q:'hechizo',c:e.c,x,y,l:e.l,t:0,d:CARTA[e.c].dura+.35})}
  else if(e.k==='cae-hechizo'){tiembla=Math.max(tiembla,e.c==='terremoto'?.8:.25);for(let i=0;i<5;i++)echa(x+az(-30,30),y+az(-22,22),CARTA[e.c].a,7,{v:80,d:.7})}}
 function avanza(dt){T+=dt;tiembla=Math.max(0,tiembla-dt*2.2);for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);for(const p of pt){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}pt=pt.filter(p=>p.t<p.d)}
 const barra=(x,y,w,k,l,n)=>{x=Math.round(x-w/2);y=Math.round(y);P(x-1,y-1,w+2,5,'#0b1220');P(x,y,w,3,OSC[l]);P(x,y,Math.max(1,Math.round(w*k)),3,l?'#f87171':'#60a5fa');P(x,y,Math.max(1,Math.round(w*k)),1,l?'#fecaca':'#bfdbfe');if(n)letra(n,x+w/2,y-2,'#fff',10)};
 function letra(s,x,y,c,t=12){g.font=`400 ${t}px "Jersey 10",system-ui,sans-serif`;g.textAlign='center';g.lineWidth=2.5;g.lineJoin='round';g.strokeStyle='#0b1220';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
 function sprite(id,anim,dir,t,bucle,x,y){const f=SpritesMD.fotograma(sps[id],anim,dir,t,bucle);if(!f){elipse(x,y-9,8,8,'#0b1220');elipse(x,y-9,7,7,'#e2e8f0');return}g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh)}
 function bola(x,y){elipse(x,y,5,5,'#0b1220');elipse(x,y-1,4,3,'#ef4444');elipse(x,y+2,4,2,'#f8fafc');P(x-4,y,8,1,'#0b1220');P(x-1,y-1,2,3,'#fff')}
 function dTorre(u){const x=u.x*Q,y=u.y*Q,w=u.rey?46:36,h=u.rey?26:20,X=x-w/2,Y=y-h+10,b=BANDO[u.l],o=OSC[u.l];
  elipse(x,y+11,w/2+3,5,'rgba(20,40,20,.35)');P(X,Y,w,h,'#57534e');P(X+1,Y+1,w-2,h-3,'#8f8a85');for(let i=0;i<h-5;i+=5)for(let j=0;j<w-4;j+=9)P(X+2+(i%10?4:0)+j,Y+2+i,Math.min(7,w-6-j-(i%10?4:0))||1,3,(i+j)%4?'#a8a29e':'#b9b4ae');
  P(X-2,Y-6,w+4,7,'#57534e');P(X-1,Y-5,w+2,4,'#c9c4be');P(X-1,Y-2,w+2,1,'#8f8a85');for(let i=0;i<w;i+=8)P(X-1+i,Y-9,5,4,'#c9c4be'),P(X-1+i,Y-9,5,1,'#e7e5e4');
  P(x-6,Y,12,h-6,o);P(x-5,Y,10,h-7,b);P(x-2,Y+3,4,4,'#fff');P(x-6,Y+h-6,4,3,o);P(x+2,Y+h-6,4,3,o);
  const at=u.at<.45,yy=Y-9;if(u.rey&&u.dormida)sprite(u.poke,'Sleep',0,T,true,x,yy);else sprite(u.poke,at?'Shoot':'Idle',u.dir,at?u.at:T,!at,x,yy);if(u.hielo>0)hielo(x,yy,12);
  if(!u.rey||!u.dormida||u.vida<u.max)barra(x,u.l?Y-(u.rey?34:28):y+15,w-4,u.vida/u.max,u.l);if(num&&(!u.rey||u.vida<u.max))letra(u.vida,x,u.l?Y-(u.rey?35:29):y+28,'#fff',11)}
 function dRuina(r){const x=r.x,y=r.y,k=r.rey?1.3:1;elipse(x,y+3,18*k|0,8*k|0,'#4b453f');for(let i=0;i<9;i++){const a=i*2.4,q=(5+i*1.5)*k,s=4+i%3*2;P(x+Math.cos(a)*q-3,y+Math.sin(a)*q*.45-s/2,s+2,s,'#57534e');P(x+Math.cos(a)*q-2,y+Math.sin(a)*q*.45-s/2,s,s-2,i%2?'#a8a29e':'#8f8a85')}if(Math.random()<.06)echa(x+az(-8,8),y-4,'normal',1,{v:16,g:-30,d:.9})}
 const hielo=(x,y,r)=>{P(x-r,y-r,r*2,r*2,'rgba(165,243,252,.45)');P(x-r,y-r,r*2,2,'#e0fbff');P(x-r,y-r,2,r*2,'#cffafe');P(x+r-2,y-r,2,r*2,'#67d3e6');P(x-r,y+r-2,r*2,2,'#67d3e6');P(x-r+4,y-r+4,3,6,'#fff')};
 function dUnidad(u){const x=u.x*Q,y=u.y*Q,v=u.vuela?16+Math.sin(T*5+u.id)*2:0,r=Math.round(u.r*13);
  elipse(x,y,r+1,(r*.5|0)+1,OSC[u.l]);elipse(x,y,r,r*.5|0,BANDO[u.l]);elipse(x,y,r-2,(r*.5|0)-1,'rgba(11,18,32,.45)');
  const s=TORRES_CFG.espera-u.sale;if(u.sale>0&&s<.35){bola(x,y-8-(1-s/.35)*(1-s/.35)*90-v);return}
  const at=u.at<.5&&!u.sale>0;let yy=y-7-v;sprite(u.poke,at?(u.lejos?'Shoot':'Attack'):u.mueve?'Walk':'Idle',u.dir,at?u.at:u.hielo>0?0:T+u.id*.13,!at,x,yy);
  if(u.sale>0){const k=(s-.35)/.65;if(k<.25){elipse(x,yy,13-k*30|0,13-k*30|0,'#fff')}aro(x,y,r+4,'#fff',1,.5);P(x-10,y+9,20,3,'#0b1220');P(x-9,y+10,18*k,1,'#fff')}
  if(u.hielo>0)hielo(x,yy,Math.max(9,r+1));else if(u.lento>0&&(T*8|0)%2)P(x+az(-8,8),yy+az(-8,6),2,2,'#cffafe');
  if(u.vida<u.max)barra(x,yy-(u.r>.7?23:19),u.r>.7?26:18,u.vida/u.max,u.l)}
 let sps={};
 function pinta(E,o={}){mide();fondo=fondo||campo();num=o.num!==false;sps=o.sps||sps;g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;
  if(tiembla&&o.temblor!==0)g.translate(Math.round(az(-3,3)*tiembla*(o.temblor||1)),Math.round(az(-3,3)*tiembla*(o.temblor||1)));
  g.drawImage(fondo,0,0);for(let i=0;i<22;i++){const x=((i*61+T*9)%(W+20))-10,y=13*Q+6+(i*17)%20;P(x,y,i%3?7:11,1,i%2?'#7cc4f5':'#5aaeea')}puentes(g);
  for(const r of ruina)dRuina(r);
  // Zona donde no se puede sacar, y sitio elegido
  if(o.zonas){g.fillStyle='rgba(220,38,38,.28)';const z=o.zonas;for(let y=0;y<28;y++)for(let x=0;x<18;x++)if(!z.some(([a,b,c,d])=>x>=a&&x<c&&y+.5>=b&&y+.5<d))g.fillRect(x*Q,y*Q,Q,Q);g.fillStyle='#fca5a5';for(let x=0;x<W;x+=8)g.fillRect(x,15*Q+5,4,2)}
  const L=[...E.us].sort((a,b)=>(a.vuela?1:0)-(b.vuela?1:0)||a.y-b.y);
  for(const f of fx)if(f.q==='hechizo'&&f.t>=0&&f.c==='terremoto')hechizo(f,f.t/f.d);
  for(const u of L)u.torre?dTorre(u):dUnidad(u);
  if(o.fantasma){const f=o.fantasma,c=CARTA[f.k],x=f.x*Q,y=f.y*Q;if(c.hechizo){aro(x,y,c.r*Q,'#fff',2,1);aro(x,y,c.r*Q-3,PAL[c.a][1],2,1)}else{if(c.lejos)aro(x,y,(c.alc+c.r)*Q,'rgba(255,255,255,.55)',1,1);g.globalAlpha=.7;for(let j=0;j<c.num;j++){const a=j/c.num*6.283-1.57,q=c.num>1?14:0;elipse(x+Math.cos(a)*q,y+Math.sin(a)*q,c.r*13|0,c.r*6|0,AZ);sprite(c.id,'Idle',4,T,true,x+Math.cos(a)*q,y+Math.sin(a)*q-7-(c.vuela?16:0))}g.globalAlpha=1}}
  for(const p of E.prs){const c=CARTA[p.c],o0=p.alto||6,tot=Math.hypot(p.tx-p.ox,p.ty-p.oy)||1,k=Math.min(1,Math.hypot(p.x-p.ox,p.y-p.oy)/tot),fin=p.obj.vuela?22:p.obj.torre?18:8,x=p.x*Q,y=p.y*Q-(o0+(fin-o0)*k),f=c?c.fx:'torre';(PROY[f]||PROY.torre)(p,x,y,p.ox*Q,p.oy*Q-o0,Math.atan2(p.ty-p.oy,p.tx-p.ox))}
  for(const f of fx){if(f.t<0)continue;const k=f.t/f.d;
   if(f.q==='golpe')(GOLPE[f.f]||GOLPE.puno)(f,k,f.C);else if(f.q==='aro'){aro(f.x,f.y,f.r*(.3+.7*k),k<.4?f.C[0]:k<.75?f.C[1]:f.C[2],k<.6?3:2)}
   else if(f.q==='cae'){if((f.t*20|0)%2===0)sprite(f.poke,'Hurt',f.dir,f.t,false,f.x,f.y-7)}else if(f.q==='hechizo'&&f.c!=='terremoto')hechizo(f,k)}
  for(const p of pt)P(p.x,p.y,p.s,p.s,p.c);
  for(const f of fx)if(f.q==='num'){const s=f.ef>1?'#fde047':f.ef<1?'#94a3b8':'#fff';letra(f.n,f.x,f.y-f.t*16,s,f.ef>1?15:12)}
  if(o.aviso){g.setTransform(S,0,0,S,0,0);const a=o.aviso;letra(a.s,W/2,H/2-6,a.c||'#fff',a.g||30);if(a.s2)letra(a.s2,W/2,H/2+16,'#fff',16)}}
 return{evento,avanza,pinta,limpia(){fx=[];pt=[];ruina=[];tiembla=0}}}
return{crea,W,H,Q,PAL};
})();
