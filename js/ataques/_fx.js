// AYUDAS DE DIBUJO para los ataques con animación propia (va después de _ayudas.js y antes de los ataques).
// Coordenadas: m.x/m.y = pies del Pokémon (suelo). cen(m) = centro del sprite. Lo de "suelo" se dibuja bajo los Pokémon.
//  · nuevaFx(id,o,tg,extra)     crea la entidad visual del ataque (CUSTOM[id].eup / edraw / esuelo)
//  · CUSTOM[id].esuelo(e)       opcional: dibujo bajo los Pokémon (sombras, grietas, agua en el suelo, lo que queda "detrás")
//  · golpe(tg,m,p,dm,primero)   el golpe con todos los datos del ataque (tipo, categoría, efectos secundarios)
//  · pt({...})                  partícula (x,y,vx,vy,l,c,s,g brillo,sh forma,gy gravedad,r,vr,sw)
//  · flechasStat(m,['atk',..])  flechas de subida de características
const cen=m=>({x:m.x,y:m.y-34-(m.z||0)});
const dirA=(a,b)=>{const A=cen(a),B=cen(b),dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1;return{ux:dx/L,uy:dy/L,nx:-dy/L,ny:dx/L,L,A,B}};
const lerp=(a,b,u)=>a+(b-a)*u,clamp01=u=>Math.max(0,Math.min(1,u)),suave=u=>{u=clamp01(u);return u*u*(3-2*u)};
function nuevaFx(id,o,tg,x){const e=Object.assign({k:'u',cu:id,o,tg,t:0,life:9,delay:0},x);ents.push(e);return e}
function golpe(tg,m,p,dm,f){if(tg&&!tg.dead&&m&&!m.dead)hit(tg,dm==null?p.p:dm,p.t,m,{cat:p.cat,fx:p.fx,f:f!==false})}
function pt(o){if(ps.length>=940)return;const l=o.l||.5;ps.push(Object.assign({vx:0,vy:0,s:3,c:'#fff'},o,{l,m:o.m||l}))}
// glow: luz que se suma (blanquea; bien para núcleos y luz blanca/azulada). Con modo 'n' se pinta normal y conserva el color
// (en la hierba verde, la luz roja o morada sumada se vuelve amarilla o blanca: para color de verdad, 'n' o aura()).
function glow(x,y,r,c,a,modo){if(a<=0||r<=0)return;cx.save();cx.globalCompositeOperation=modo==='n'?'source-over':'lighter';cx.globalAlpha=Math.min(1,a==null?1:a);cx.drawImage(glowSpr(c),x-r,y-r,r*2,r*2);cx.restore()}
// Aura de color (mezcla normal, sin centro blanco): rx/ry = radios
function aura(x,y,rx,ry,c,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);cx.drawImage(humoSpr(c),x-rx,y-ry,rx*2,ry*2);cx.restore()}
function elipse(x,y,r,c,a,w,k){cx.save();cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=w||2;cx.beginPath();cx.ellipse(x,y,Math.max(.1,r),Math.max(.1,r*(k||.5)),0,0,7);cx.stroke();cx.restore()}
// Destello de 4 puntas (brillo de estrella)
function estrella4(x,y,r,c,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.globalCompositeOperation='lighter';cx.globalAlpha=clamp01(a);
 for(const [k,col] of [[1,c],[.55,'#fff']]){cx.fillStyle=col;cx.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.13*k:r*k,an=i*PI/4;cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill()}
 cx.restore();glow(x,y,r*.7,c,a*.8)}
// Media luna (cuchillas de aire, tajos): centro, ángulo hacia donde apunta la curva, radio, grosor
function mediaLuna(x,y,ang,r,g,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r,-1.15,1.15);cx.arc(-g,0,r*.92,1.05,-1.05,true);cx.closePath();cx.fill();cx.restore()}
// Rocas dibujadas a mano (se generan una vez, con luz arriba a la izquierda)
const _rocas=[];
function rocaSpr(i){if(!_rocas.length)for(let k=0;k<6;k++){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),P=[];
  for(let j=0;j<9;j++){const a=j/9*PI*2+R(-.2,.2),q=R(19,29);P.push([32+Math.cos(a)*q,32+Math.sin(a)*q*.9])}
  const G=g.createLinearGradient(10,8,54,58);G.addColorStop(0,'#d6d3d1');G.addColorStop(.45,'#a8a29e');G.addColorStop(1,'#57534e');g.fillStyle=G;g.strokeStyle='#292524';g.lineWidth=2.5;g.lineJoin='round';
  g.beginPath();P.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(41,37,36,.55)';g.lineWidth=1.5;for(let j=0;j<3;j++){const a=P[Math.floor(R(0,9))],b=P[Math.floor(R(0,9))];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(32+R(-6,6),32+R(-6,6));g.lineTo(b[0],b[1]);g.stroke()}
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(24,22,8,4,-.6,0,7);g.fill();_rocas.push(c)}
 return _rocas[i%_rocas.length]}
function roca(x,y,s,rot,i,a){cx.save();cx.globalAlpha=a==null?1:clamp01(a);cx.translate(x,y);cx.rotate(rot);cx.drawImage(rocaSpr(i),-s,-s,s*2,s*2);cx.restore()}
function sombra(x,y,r,a){cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,r,r*.5,0,0,7);cx.fill();cx.restore()}
// Copia del sprite de un Pokémon en otro sitio (estelas, imágenes residuales)
function copiaSprite(m,x,y,a,filtro){const sx=m.sx,fl=m.fl;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);if(filtro)cx.filter=filtro;try{drawApi(m)}catch(e){}cx.restore();m.sx=sx;m.fl=fl}

// ---- Flechas de subida de características (como en los juegos: suben desde los pies) ----
const COL_STAT={atk:'#f87171',def:'#fb923c',spa:'#f472b6',spd:'#4ade80',spe:'#38bdf8',acc:'#facc15',eva:'#e2e8f0'};
function flechasStat(m,st,ret,baja){nuevaFx('_flechas',m,null,{deco:true,life:1.1,delay:ret||0,baja:!!baja,st:st.map(k=>COL_STAT[k]||'#fff'),sem:R(0,9)})}
// Flechas de bajada (caen desde arriba, apuntando hacia abajo), p. ej. Fuerza Bruta baja Ataque y Defensa del usuario
const flechasBaja=(m,st,ret)=>flechasStat(m,st,ret,true);
CUSTOM['_flechas']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=1.1-e.t;if(e.o.dead)e.life=0},
 edraw(e){const o=e.o;if(e.t<=0)return;const n=e.st.length*3;cx.save();cx.lineCap='round';cx.lineJoin='round';
  for(let i=0;i<n;i++){const c=e.st[i%e.st.length],d=i/n*.45,u=clamp01((e.t-d)/.6);if(u<=0||u>=1)continue;
   const x=o.x+Math.sin(e.sem+i*2.4)*24,y=e.baja?o.y-74+u*70:o.y+4-u*70,a=Math.sin(u*PI),w=e.baja?-7:7;
   cx.globalAlpha=a;cx.globalCompositeOperation='lighter';glow(x,y-3,16,c,a*.7);cx.globalCompositeOperation='source-over';
   for(const [lw,col] of [[6,'rgba(0,0,0,.35)'],[4,c],[1.6,'#fff']]){cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x-w,y+4*Math.sign(w));cx.lineTo(x,y-4*Math.sign(w));cx.lineTo(x+w,y+4*Math.sign(w));cx.stroke()}}
  cx.restore()}};

// ---- Capa "suelo" para los ataques custom ----
{const c0=fxCapa;fxCapa=function(capa){c0(capa);if(capa!=='suelo')return;
 for(const e of ents)if(e.k==='u'&&!(e.delay>0)&&CUSTOM[e.cu]&&CUSTOM[e.cu].esuelo){cx.save();try{CUSTOM[e.cu].esuelo(e)}catch(er){}cx.restore()}}}

// ---- Tamaño temporal del sprite (Desarrollo, etc.): m.escFx = 1.3 lo dibuja más grande desde los pies ----
{const d0=drawM;drawM=function(m){if(m.escFx&&!m.sc)m.escFx=1;const k=m.escFx;if(!k||k===1)return d0(m);cx.save();cx.translate(m.x,m.y);cx.scale(k,k);cx.translate(-m.x,-m.y);try{d0(m)}finally{cx.restore()}}}

// ---- Embestida genérica para ataques de contacto con animación propia ----
// o: {carga, viaje, tras, sep (distancia a la que se para), alCargar(u), alGolpe(tg), rebote (0-1)}
// Fases: se prepara (carga) → recorre hasta el rival (m.embiste=true, puede chocar) → golpe → retrocede. Devuelve true al acabar.
function embestidaRun(m,dt,s,o){const tg=m.tg,t=s.t;if(m.dead){m.embiste=false;return true}
 if((!tg||tg.dead)&&!s.h){m.sqz=0;m.embiste=false;return true}
 if(t<o.carga){m.sqz=(o.sqz==null?.35:o.sqz)*t/o.carga;m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);if(o.alCargar)o.alCargar(t/o.carga);return false}
 if(s.x0==null){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1,sep=o.sep||36;s.x0=m.x;s.y0=m.y;s.x1=tg.x-dx/L*sep;s.y1=tg.y-dy/L*Math.min(sep,14);m.sqz=0}
 if(!s.h){const u=clamp01((t-o.carga)/o.viaje);m.embiste=true;m.x=lerp(s.x0,s.x1,u*u);m.y=lerp(s.y0,s.y1,u*u);m.tilt=0;
  if(u>=1){s.h=1;s.th=t;m.embiste=false;o.alGolpe(tg);const k=o.rebote==null?.9:o.rebote;m.kx=(m.kx||0)-(s.x1-s.x0)*k;m.ky=(m.ky||0)-(s.y1-s.y0)*k}return false}
 m.sqz=Math.max(0,.4-(t-s.th)*2);return t>=s.th+(o.tras==null?.3:o.tras)}
// Rastro de imágenes del Pokémon mientras embiste (guardar posiciones en e.h)
function rastro(e,o,max){if(!e.h)e.h=[];if(o.embiste){e.h.push({x:o.x,y:o.y});if(e.h.length>(max||6))e.h.shift()}else if(e.h.length)e.h.shift()}
function dibujaRastro(e,o,filtro){if(!e.h)return;const n=e.h.length;for(let i=0;i<n;i++){copiaSprite(o,e.h[i].x,e.h[i].y,(i+1)/(n+1)*.45,filtro)}}
// Estrella de 5 puntas
function estrella5(x,y,r,c,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,an=-PI/2+i*PI/5;cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();cx.restore()}
// Rayo grueso por capas (de fuera a dentro); capas: [[ancho,color,alpha,modo]]
function rayoCapas(x1,y1,x2,y2,capas,a,vib){cx.save();cx.lineCap='round';for(const [lw,c,al,md] of capas){cx.globalCompositeOperation=md||'source-over';cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*(1+(vib==null?.08:vib)*Math.sin(T*50));cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()}cx.restore()}

// ---- Rayos que NO persiguen al rival ----
// Al dispararse, el rayo fija el punto al que apunta (donde estaba el rival, un poco más allá) y ya no se mueve.
// Si el rival se aparta, sale volando o se mete bajo tierra, el rayo no le da. En un pulso de choque, el rayo va al punto de choque.
function fijaRayo(e,extra){if(e.ap||!e.tg)return;const o=e.o,t=e.tg,dx=t.x-o.x,dy=t.y-o.y,L=Math.hypot(dx,dy)||1,x=extra==null?60:extra;e.ap={x:t.x+dx/L*x,y:t.y+dy/L*x,z:0}}
const refRayo=e=>e.cho?e.tg:(e.ap||e.tg);
// ¿El rayo (desde O, con alcance k de 0 a 1) está tocando al Pokémon t?
function rayoToca(e,O,k,t,ancho){if(!t||t.dead||t.hide||t.inv||(t.z||0)>30||!e.ap)return false;const F=cen(e.ap),dx=F.x-O.x,dy=F.y-O.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,C=cen(t),px=C.x-O.x,py=C.y-O.y,s=px*ux+py*uy;
 return s>=-10&&s<=L*k+10&&Math.abs(px*uy-py*ux)<(ancho||30)}

// ---- Rastro calcinado con llamas que se van apagando (Lanzallamas, Envite Ígneo, Llama Azul…) ----
// rastroFuego(o, x0,y0, x1,y1, {w, azul, dura}) — coordenadas de SUELO. Si x0,y0 = x1,y1 es una mancha redonda.
// Devuelve la entidad: pon e.rev (0-1) para ir descubriendo el rastro a medida que pasa el ataque (por defecto ya entero).
// Es decoración (deco): no cuenta como ataque en curso y no hace nada en el combate.
const FUEGO_DURA=7;
function rastroFuego(o,x0,y0,x1,y1,op){op=op||{};const L=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.min(10,Math.round(L/45)+(L<10?4:0)));
 return nuevaFx('_fuego',o,null,{deco:true,life:op.dura||FUEGO_DURA,dura:op.dura||FUEGO_DURA,x0,y0,x1,y1,w:op.w||18,azul:!!op.azul,rev:op.rev==null?1:op.rev,
  ll:Array.from({length:n},(_,i)=>({s:L<10?(i+R(.1,.9))/n:(i+.5)/n+R(-.04,.04),o:L<10?(op.w||18)*R(.55,1.2):R(-10,10),h:R(14,26),vive:R(2.5,(op.dura||FUEGO_DURA)-1),ph:R(0,9)})),
  mo:Array.from({length:L<10?8:Math.round(L/14)},()=>({s:R(0,1),o:R(-1,1),r:R(1.5,3)}))})}
CUSTOM['_fuego']={mv:{},fallback:()=>null,start(){},run(){return true},
 punto(e,s,o){const dx=e.x1-e.x0,dy=e.y1-e.y0,L=Math.hypot(dx,dy);if(L<10){return{x:e.x0+Math.cos(s*7)*o,y:e.y0+Math.sin(s*7)*o*.5}}return{x:e.x0+dx*s-dy/L*o,y:e.y0+dy*s+dx/L*o*.55}},
 col(e){return e.azul?['#1e3a8a','#3b82f6','#bae6fd']:['#b91c1c','#f97316','#fde047']},
 eup(e,dt){e.t+=dt;e.life=e.dura-e.t;
  for(const f of e.ll){if(f.s>e.rev)continue;const vivo=e.t<f.vive;
   if(vivo&&Math.random()<.04){const P=this.punto(e,f.s,f.o);pt({x:P.x+R(-4,4),y:P.y-R(10,20),vx:R(-8,8),vy:-R(25,50),l:R(.8,1.3),c:'#57534e',s:R(3,5)})}
   if(!vivo&&!f.fin){f.fin=1;const P=this.punto(e,f.s,f.o);for(let i=0;i<3;i++)pt({x:P.x+R(-5,5),y:P.y-R(4,12),vx:R(-10,10),vy:-R(20,40),l:R(.8,1.2),c:'#78716c',s:R(3,6)})}}},
 esuelo(e){const a=Math.min(1,e.t/.1)*clamp01(e.life/1.5);if(a<=0||e.rev<=0)return;const dx=e.x1-e.x0,dy=e.y1-e.y0,L=Math.hypot(dx,dy),brasa=clamp01(1-e.t/(e.dura*.6)),C=this.col(e);
  if(L<10){cx.globalAlpha=.75*a;cx.drawImage(humoSpr('#1c1008'),e.x0-e.w*1.4,e.y0-e.w*.7,e.w*2.8,e.w*1.4);aura(e.x0,e.y0,e.w,e.w*.5,C[1],.5*a*brasa)}
  else{const N=18,nx=-dy/L,ny=dx/L*.55,P=[],Q=[];
   for(let i=0;i<=N;i++){const s=i/N*e.rev,w=e.w*(i==0?.5:1)*(.75+.3*Math.sin(i*2.1+e.x0)),x=e.x0+dx*s,y=e.y0+4+dy*s;P.push([x+nx*w,y+ny*w]);Q.push([x-nx*w,y-ny*w])}
   // franja calcinada (negra con bordes marrones)
   cx.globalAlpha=.7*a;cx.fillStyle='#1c1008';cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=N;i>=0;i--)cx.lineTo(Q[i][0],Q[i][1]);cx.closePath();cx.fill();
   cx.globalAlpha=.5*a;cx.strokeStyle='#57301a';cx.lineWidth=3;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();cx.beginPath();Q.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();
   // grietas de brasa que laten y se van apagando
   if(brasa>0){cx.globalAlpha=a*brasa*(.6+.4*Math.sin(T*6));cx.strokeStyle=C[1];cx.lineWidth=2;cx.lineCap='round';cx.beginPath();
    for(let i=0;i<=N;i++){const s=i/N*e.rev;cx.lineTo(e.x0+dx*s+nx*Math.sin(i*1.9)*e.w*.4,e.y0+4+dy*s+ny*Math.sin(i*1.9)*e.w*.4)}cx.stroke();
    cx.globalCompositeOperation='lighter';cx.globalAlpha=a*brasa*.5;cx.strokeStyle=C[2];cx.lineWidth=1;cx.stroke();cx.globalCompositeOperation='source-over'}}
  // motas de brasa
  for(const m of e.mo){if(m.s>e.rev)continue;const P=this.punto(e,m.s,m.o*e.w*.8),b=clamp01(1-e.t/(e.dura*.7))*(.5+.5*Math.sin(T*5+m.s*30));if(b<=0)continue;cx.globalAlpha=a*b;cx.fillStyle=C[2];cx.beginPath();cx.arc(P.x,P.y+4,m.r,0,7);cx.fill()}},
 edraw(e){const a=clamp01(e.life/1.5),C=this.col(e);if(a<=0)return;
  // llamitas: cada una arde un rato y se apaga encogiendo
  const L=e.ll.filter(f=>f.s<=e.rev&&e.t<f.vive).map(f=>({f,P:this.punto(e,f.s,f.o)})).sort((u,v)=>u.P.y-v.P.y);
  for(const {f,P} of L){const nace=clamp01(e.t/.15),apaga=clamp01((f.vive-e.t)/1.2),h=f.h*nace*apaga*(1+.15*Math.sin(T*18+f.ph));if(h<2)continue;
   cx.save();for(let i=0;i<3;i++){const dx=(i-1)*h*.3,hh=h*(i==1?1:.7),fl=Math.sin(T*14+f.ph+i)*h*.08;cx.globalAlpha=.85*a;cx.drawImage(humoSpr(i==1?C[1]:C[0]),P.x+dx+fl-hh*.35,P.y-hh*1.05,hh*.7,hh*1.2)}
   cx.globalCompositeOperation='lighter';cx.globalAlpha=.8*a;cx.drawImage(glowSpr(C[2]),P.x-h*.22,P.y-h*.65,h*.44,h*.7);cx.restore()}}};

// ---- Relámpago en zigzag (Voltio Cruel, Rayo, Puño Trueno…) ----
// relampago(x1,y1,x2,y2,{n:tramos, amp:zigzag, w:grosor, c:color, a:alfa, ramas:nº de ramitas}). Cambia de forma en cada
// fotograma (se vuelve a generar al azar), que es lo que hace que parezca electricidad de verdad.
function relampago(x1,y1,x2,y2,o){o=o||{};const n=o.n||8,amp=o.amp==null?14:o.amp,w=o.w||3,c=o.c||'#facc15',al=o.a==null?1:o.a,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 const P=[[x1,y1]];for(let i=1;i<n;i++){const u=i/n,q=(Math.random()*2-1)*amp*Math.sin(u*PI)+(Math.random()*2-1)*amp*.25;P.push([x1+dx*u+nx*q,y1+dy*u+ny*q])}P.push([x2,y2]);
 const traza=(Q,k)=>{for(const [lw,col,a,md] of [[w*3.4*k,c,.3,'lighter'],[w*1.7*k,c,.95,'source-over'],[w*.75*k,'#fff',1,'lighter']]){cx.globalCompositeOperation=md;cx.globalAlpha=a*al;cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();Q.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}};
 cx.save();cx.lineCap='round';cx.lineJoin='round';traza(P,1);
 for(let k=0;k<(o.ramas||0);k++){const p=P[1+Math.floor(Math.random()*Math.max(1,P.length-2))],an=Math.atan2(dy,dx)+(Math.random()<.5?1:-1)*R(.5,1.2),l=L*R(.12,.28),Q=[[p[0],p[1]]];
  for(let j=1;j<=3;j++){const u=j/3;Q.push([p[0]+Math.cos(an)*l*u+R(-5,5),p[1]+Math.sin(an)*l*u+R(-5,5)])}traza(Q,.55)}
 cx.restore();return P}

// ---- Flechas automáticas al cambiar las características ----
// Como en los juegos: si a un Pokémon le BAJAN características (Intimidación, Terratemblor, Gruñido, Fuerza Bruta…) caen
// flechas sobre él, y si le SUBEN por algo que no sea su propio ataque de estado (Nitrocarga, Autoestima, Danza Dragón de un
// aliado…) suben flechas. Los ataques de estado con animación propia ya enseñan sus flechas en el momento justo.
{const s0=stg;stg=function(x,o,aj){const antes=x&&x.stg?{...x.stg}:null,r=s0.apply(this,arguments);
 try{if(antes&&!x.dead&&typeof document!=='undefined'){const sube=[],baja=[];
  for(const k in x.stg){const d=(x.stg[k]||0)-(antes[k]||0);for(let i=0;i<Math.min(3,Math.abs(d));i++)(d>0?sube:baja).push(k)}
  const p=x.plan,propia=p&&p.cat==='sta'&&p.cu&&CUSTOM[p.cu]&&CUSTOM[p.cu].visual;
  if(baja.length)flechasStat(x,baja,0,true);if(sube.length&&!propia)flechasStat(x,sube,0)}}catch(er){}
 return r}}
