// ESPECTÁCULO: mejoras visuales globales que se notan en TODOS los combates (va después de choques.js).
//  · Brillo (bloom): lo más luminoso de la pantalla resplandece.
//  · Marcas en el suelo: cada golpe fuerte deja huella según su tipo (quemado, grietas, charcos, escarcha, raíces…)
//    y se quedan casi todo el combate. Para ponerlas a mano desde un ataque custom: marcaSuelo(x,y,'fire',1.2).
//  · Fotograma de impacto: en los golpes muy fuertes y en los K.O., un instante con los colores invertidos.
//  · Aviso: anillos del color del tipo alrededor del Pokémon justo cuando empieza un ataque.
//  · Anuncios grandes: "¡A luchar!", "¡K.O.!", "¡Último Pokémon!". Para lanzar uno: anuncio('¡Texto!','#fde047').
// Todo se puede apagar o ajustar aquí:
const ESP_CFG={bloom:true,bloomK:.75,marcas:true,marcasMax:70,marcaVida:80,impacto:true,impactoMs:70,aviso:true,anuncios:true};
const ESPV={marcas:[],avisos:[],anun:null,invHasta:0,invUlt:0};

// ---------- Marcas en el suelo ----------
// Cada tipo de marca se dibuja una vez en un lienzo pequeño (3 variantes al azar) y luego se reutiliza.
const MARCA_TIPO={fire:'quemado',ground:'grieta',rock:'grieta',fighting:'grieta',steel:'grieta',dragon:'grieta',water:'charco',ice:'escarcha',
 leaf:'raices',bug:'raices',elec:'chamusca',poison:'mancha',ghost:'sombra',dark:'sombra',normal:'abolladura',flying:'rozadura'};
const _mSpr={};
function sprMarca(clase,t){const k=clase+'|'+t;let L=_mSpr[k];if(!L){L=_mSpr[k]=[];for(let i=0;i<3;i++)L.push(pintaMarca(clase,t))}return L[Math.floor(Math.random()*3)]}
function pintaMarca(clase,t){const c=document.createElement('canvas');c.width=128;c.height=80;const g=c.getContext('2d');g.translate(64,40);g.scale(1,.6);   // vista aérea inclinada: aplastada en vertical
 const rama=(x,y,a,L,w,col,n)=>{g.strokeStyle=col;g.lineCap='round';const paso=(x,y,a,L,w,d)=>{if(d>n||L<3)return;const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
   paso(x2,y2,a+RS(-.5,.5),L*R(.6,.85),w*.7,d+1);if(Math.random()<.55)paso(x2,y2,a+RS(-1.1,1.1),L*R(.4,.7),w*.6,d+1)};paso(x,y,a,L,w,0)};
 const mancha=(r,col,irr)=>{g.fillStyle=col;g.beginPath();const n=14;for(let i=0;i<=n;i++){const a=i/n*PI*2,q=r*R(1-irr,1+irr*.4);g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()};
 const rad=(r,c0,c1)=>{const G=g.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,c0);G.addColorStop(1,c1);g.fillStyle=G;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
 if(clase==='quemado'){rad(46,'rgba(20,12,8,.85)','rgba(20,12,8,0)');for(let i=0;i<7;i++)rama(0,0,R(0,7),R(16,26),3,'rgba(15,10,6,.8)',2);for(let i=0;i<10;i++){g.fillStyle='rgba(251,146,60,.7)';g.fillRect(R(-26,26),R(-26,26),2,2)}}
 else if(clase==='grieta'){rad(30,'rgba(40,28,16,.55)','rgba(40,28,16,0)');for(let i=0;i<6;i++)rama(0,0,R(0,7),R(14,24),3.2,'rgba(30,20,12,.85)',3);for(let i=0;i<6;i++){g.fillStyle='rgba(120,100,80,.9)';g.beginPath();g.arc(R(-30,30),R(-30,30),R(1.5,3.5),0,7);g.fill()}}
 else if(clase==='charco'){mancha(36,'rgba(37,99,235,.45)',.35);g.save();g.scale(.7,.7);mancha(30,'rgba(56,189,248,.45)',.3);g.restore();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-10,-8,9,4,-.4,0,7);g.fill()}
 else if(clase==='escarcha'){mancha(38,'rgba(224,242,254,.6)',.35);for(let i=0;i<9;i++){const a=R(0,7),L=R(18,40);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.stroke();
   g.strokeStyle='rgba(125,211,252,.8)';g.lineWidth=1.2;const m=L*.6,px=Math.cos(a)*m,py=Math.sin(a)*m;for(const s of[-1,1]){g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+s*.7)*8,py+Math.sin(a+s*.7)*8);g.stroke()}}}
 else if(clase==='raices'){for(let i=0;i<6;i++)rama(R(-6,6),R(-6,6),R(0,7),R(16,24),3.4,i%2?'rgba(54,40,20,.8)':'rgba(21,61,26,.8)',3)}
 else if(clase==='chamusca'){rad(28,'rgba(23,23,23,.7)','rgba(23,23,23,0)');for(let i=0;i<10;i++){const a=i/10*PI*2+R(-.2,.2);g.strokeStyle='rgba(23,23,23,.75)';g.lineWidth=2;g.beginPath();g.moveTo(0,0);let x=0,y=0;for(let k=0;k<4;k++){x+=Math.cos(a)*9+R(-5,5);y+=Math.sin(a)*9+R(-5,5);g.lineTo(x,y)}g.stroke()}g.fillStyle='rgba(253,224,71,.6)';for(let i=0;i<8;i++)g.fillRect(R(-22,22),R(-22,22),2,2)}
 else if(clase==='mancha'){mancha(34,'rgba(88,28,135,.55)',.4);for(let i=0;i<6;i++){g.strokeStyle='rgba(192,132,252,.8)';g.lineWidth=1.5;g.beginPath();g.arc(R(-22,22),R(-22,22),R(2,5),0,7);g.stroke()}}
 else if(clase==='sombra'){rad(44,'rgba(30,10,50,.7)','rgba(30,10,50,0)');for(let i=0;i<5;i++)rama(0,0,R(0,7),R(14,22),4,'rgba(20,6,34,.6)',1)}
 else if(clase==='abolladura'){g.strokeStyle='rgba(30,30,30,.45)';g.lineWidth=4;g.beginPath();g.arc(0,0,22,0,7);g.stroke();rad(20,'rgba(0,0,0,.35)','rgba(0,0,0,.05)');for(let i=0;i<5;i++)rama(0,0,R(0,7),R(10,16),2,'rgba(30,30,30,.55)',1)}
 else if(clase==='rozadura'){for(let i=0;i<4;i++){g.strokeStyle='rgba(30,40,30,.45)';g.lineWidth=2.5;g.beginPath();const r=12+i*8;g.arc(0,0,r,R(0,2),R(3,5));g.stroke()}}
 return c}
function marcaSuelo(x,y,t,k){if(!ESP_CFG.marcas||typeof document==='undefined')return;const clase=MARCA_TIPO[t]||MARCA_TIPO[t==='electric'?'elec':t==='grass'?'leaf':'normal'];
 ESPV.marcas.push({x,y,spr:sprMarca(clase,t),k:k||1,fx:Math.random()<.5?-1:1,l:ESP_CFG.marcaVida,m:ESP_CFG.marcaVida,n:0});
 if(ESPV.marcas.length>ESP_CFG.marcasMax)ESPV.marcas.shift()}

// ---------- Aviso al empezar un ataque ----------
function avisoAtaque(m,c){if(ESP_CFG.aviso)ESPV.avisos.push({m,c:c||'#fff',l:.42,m0:.42})}

// ---------- Anuncios grandes ----------
function anuncio(s,c,d){if(!ESP_CFG.anuncios)return;ESPV.anun={s,c:c||'#fde047',l:d||1.4,m:d||1.4}}

// ---------- Pasos (tiempo de juego) ----------
{const s0=step;step=function(dt){s0(dt);if(hs>0)return;
 for(const q of ESPV.marcas){q.l-=dt;q.n+=dt}ESPV.marcas=ESPV.marcas.filter(q=>q.l>0);
 for(const a of ESPV.avisos)a.l-=dt;ESPV.avisos=ESPV.avisos.filter(a=>a.l>0&&!a.m.dead);
 if(ESPV.anun){ESPV.anun.l-=dt;if(ESPV.anun.l<=0)ESPV.anun=null}
 for(const m of mons)if(m.dead&&m.u&&m.u.dead&&!m._ko){m._ko=1;if(!(typeof lab!=='undefined'&&lab))anuncio('¡K.O.!','#f87171',1.3)}}}

// ---------- Ganchos en el combate ----------
// Golpe: marca en el suelo + fotograma de impacto si es muy fuerte o deja K.O.
{const h0=hit;hit=function(tg,dm,t,o,e){const hp0=tg?tg.hp:0,r=h0.apply(this,arguments);if(!tg)return r;const dano=hp0-tg.hp;
 const P=Math.max(dm||0,(o&&o.last&&o.last.p)||0);   // poder del ataque (los de varios proyectiles reparten el daño)
 if(dano>0&&P>=45&&(tg._mkT==null||T-tg._mkT>.35)){tg._mkT=T;marcaSuelo(tg.x+R(-10,10),tg.y+8,t,.85+Math.min(1,P/130)*.7)}
 if(dano>0&&ESP_CFG.impacto&&(tg.hp<=0||dano>=tg.max*.35)){const n=performance.now();if(n-ESPV.invUlt>600){ESPV.invUlt=n;ESPV.invHasta=n+ESP_CFG.impactoMs}}
 return r}}
// Ataque: aviso con anillos del color de su tipo
{const a0=atk;atk=function(m){const p=m&&m.plan;if(p&&!m.dead)avisoAtaque(m,(typeof TCOL!=='undefined'&&TCOL[p.t])||'#fff');return a0.apply(this,arguments)}}
// Entrada: "¡A luchar!" al empezar y "¡Último Pokémon!" cuando sale el último de un equipo
{const sp0=spawn;spawn=function(side,u){const primero=ESPV.inicio,r=sp0.apply(this,arguments);ESPV.inicio=false;
 if(!(typeof lab!=='undefined'&&lab)){const quedan=team[side].filter(x=>x!==u&&!x.used&&!x.dead).length;
  if(primero)anuncio('¡A luchar!','#fde047',1.2);
  else if(team[side].length>1&&quedan===0&&!(typeof dob==='function'&&dob()))anuncio('¡Último Pokémon!',side?'#f87171':'#60a5fa',1.6)}
 return r}}

// ---------- Dibujo ----------
{const c0=fxCapa;fxCapa=function(capa){c0(capa);
 if(capa==='suelo'){
  for(const q of ESPV.marcas){const a=Math.min(1,q.n/.15)*Math.min(1,q.l/10);if(a<=0)continue;cx.save();cx.globalAlpha=a;cx.translate(q.x,q.y);cx.scale(q.fx*q.k,q.k);cx.drawImage(q.spr,-64,-40);cx.restore()}
  for(const a of ESPV.avisos){const u=1-a.l/a.m0,m=a.m,y=m.y+5,al=Math.sin(Math.min(1,u*1.3)*PI);cx.save();cx.globalCompositeOperation='lighter';
   cx.globalAlpha=al*.55;cx.drawImage(glowSpr(a.c),m.x-46,y-26,92,52);                                  // charco de luz bajo el Pokémon
   cx.strokeStyle=a.c;for(let i=0;i<3;i++){const r=(70-i*16)*(1-u*.5);cx.globalAlpha=al*(1-i*.22);cx.lineWidth=4-i;cx.beginPath();cx.ellipse(m.x,y,r,r*.5,0,0,7);cx.stroke()}
   cx.strokeStyle='#fff';cx.lineWidth=3;cx.globalAlpha=al;for(let k=0;k<3;k++){const a0=T*7+k*2.09,r=58*(1-u*.45);cx.beginPath();cx.ellipse(m.x,y,r,r*.5,0,a0,a0+.7);cx.stroke()}cx.restore()}
  pxFin();if(ESP_CFG.bloom&&!mons.length)bloomFoto()}
 if(capa==='aire'){pxFin();if(ESP_CFG.bloom)bloomPost()}}}

// Brillo: solo resplandece lo que los efectos añaden encima (no la hierba, las líneas del campo ni los Pokémon).
// Se guarda la pantalla a tamaño reducido justo después de dibujar los Pokémon y se compara con la final, sin leer
// píxeles (los sprites vienen de otra web y el navegador no deja leerlos): todo con modos de mezcla y filtros.
let _bS=null,_bA=null,_bB=null;
const bloomTam=()=>{const z=cv.width>1800?3:2;return[cv.width>>z,cv.height>>z]};
function bloomFoto(){const[w,h]=bloomTam();if(w<8||h<8)return;
 if(!_bS){_bS=document.createElement('canvas');_bA=document.createElement('canvas');_bB=document.createElement('canvas')}
 if(_bS.width!==w||_bS.height!==h){for(const c of[_bS,_bA,_bB]){c.width=w;c.height=h}}
 const s=_bS.getContext('2d');s.globalCompositeOperation='copy';s.drawImage(cv,0,0,w,h);_bS.ok=1}
function bloomPost(){if(!_bS||!_bS.ok)return;_bS.ok=0;const[w,h]=bloomTam();if(_bS.width!==w||_bS.height!==h)return;
 const a=_bA.getContext('2d'),b=_bB.getContext('2d');
 a.globalCompositeOperation='copy';a.drawImage(cv,0,0,w,h);a.globalCompositeOperation='difference';a.drawImage(_bS,0,0);          // lo que ha cambiado
 b.globalCompositeOperation='copy';b.filter='grayscale(1) brightness(1.5) contrast(4)';b.drawImage(_bA,0,0);b.filter='none';     // máscara: solo cambios fuertes
 b.globalCompositeOperation='multiply';b.drawImage(cv,0,0,w,h);                                                                     // con el color real de la pantalla
 a.globalCompositeOperation='copy';a.filter='blur('+Math.max(4,cv.width/160)*w/cv.width+'px)';a.drawImage(_bB,0,0);a.filter='none';                  // se difumina en pequeño: se ve igual y cuesta mucho menos
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=ESP_CFG.bloomK;cx.imageSmoothingEnabled=true;cx.drawImage(_bA,0,0,cv.width,cv.height);cx.restore()}
// La foto se hace tras dibujar cada Pokémon: la última (tras todos) es la que vale
{const m0=drawM;drawM=function(m){const r=m0.apply(this,arguments);if(ESP_CFG.bloom&&m===ultM)bloomFoto();return r}}

{const d0=draw;draw=function(){d0();
 const n=performance.now();
 if(n<ESPV.invHasta){cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='difference';cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.restore()}   // fotograma de impacto: colores invertidos
 const A=ESPV.anun;if(A){const u=1-A.l/A.m,k=u<.12?1.7-u/.12*.7:1,al=Math.min(1,A.l/.25);cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=al;cx.translate(W/2,H*.42);cx.scale(k,k);cx.transform(1,0,-.12,1,0,0);
  cx.font='900 italic 52px system-ui';cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=12;cx.strokeStyle='#111827';cx.strokeText(A.s,0,0);
  cx.lineWidth=5;cx.strokeStyle='#fff';cx.strokeText(A.s,0,0);cx.fillStyle=A.c;cx.shadowColor=A.c;cx.shadowBlur=18;cx.fillText(A.s,0,0);cx.restore()}}}

// Al empezar un combate nuevo se limpian las marcas
{const s0=typeof start==='function'?start:null;if(s0)start=function(){ESPV.marcas=[];ESPV.inicio=true;ESPV.avisos=[];ESPV.anun=null;return s0.apply(this,arguments)}}
