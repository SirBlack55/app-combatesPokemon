// MODO DUELO DE TORRES: el castillo. Este archivo une las piezas de js/torres/, pasa las páginas, lleva la partida en marcha y responde a los botones (data-a):
//   cartas.js (cartas, arenas, rivales y números: aquí se cambia el juego) · coleccion-torres.js (copas, Poké Balls, niveles y torneos) · motor-torres.js (reglas del combate) · ia-torres.js (el rival) ·
//   dibujo-torres.js (la partida dibujada) · escenas-torres.js (portada, Poké Balls y fichas) · pantallas-torres.js (el HTML) · piezas-torres.js (iconos y cartas) · css/torres.css
//  · Se juega arrastrando una carta al campo, o tocando la carta y luego el sitio. En el ordenador, teclas 1-4 para elegir carta y Esc para la pausa.
//  · Tres pestañas (Cartas, Luchar y Arenas). Las fichas son ventanas; la partida y las Poké Balls se ponen encima de todo. Un botón nuevo: su entrada en HACE.
//  · Guarda en el navegador (torres-v1) la colección, el mazo, las copas y lo demás.
// Va después de los archivos de js/torres/ y antes de ajustes.js. Las pantallas se cargan más tarde, con los dibujos de los demás modos.
const ModoTorres=(()=>{
const CLAVE='torres-v1',OP={num:true},K=ColeccionTorres;let V,X,Z;   // PantallasTorres, PiezasTorres y EscenasTorres
let c=null,salir=null,G=null,P=null,AB=null,tab='jugar',ES=[],HERO=null;const F={orden:'rareza',cambio:null};
const CU=document.body,q=s=>c.querySelector(s),quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const ANCHA=matchMedia('(orientation:landscape) and (min-width:900px) and (min-height:521px)'),GIRADA=matchMedia('(orientation:landscape) and (max-height:520px)'),lado=()=>ANCHA.matches||GIRADA.matches;   // lado = en la partida, las cartas van a la derecha del campo
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(G))}catch(e){}};
function lee(){let g=null;try{g=JSON.parse(localStorage.getItem(CLAVE))}catch(e){}G=K.completa(g);if(!IATorres.NIVEL[G.nivel])G.nivel='normal';guarda()}
function viste(){V=PantallasTorres;X=PiezasTorres;Z=EscenasTorres;const S=CU.style;if(S.getPropertyValue('--muro'))return;for(const[k,u]of Object.entries(X.fondos()))S.setProperty(k,u);
 const url=f=>`url(${new URL(asset(f),document.baseURI).href})`;S.setProperty('--piezas',url('img/torres/piezas.png'));S.setProperty('--pieza-w',PIEZAS_TO.w+'px');Z.carga()}

// ---------- Páginas ----------
// Lo grande que se ve el castillo: el doble, o más si sobra sitio
const escala=()=>{const e=q('.to-hero');return GIRADA.matches||!e?1.5:Math.max(2,Math.min(4,Math.floor(Math.min(e.clientWidth/290,e.clientHeight/200))))};
const para=()=>{for(const e of ES)e.para();ES=[]};
function monta(){c.innerHTML=V.marco();pinta(0)}
// y: por dónde se queda (nada = como estaba)
function pinta(y){const R=q('.to-hoj'),pag=q('.to-pag');if(!R)return;if(y==null)y=R.scrollTop;para();const a=K.arena(G.max),sube=Object.keys(G.cartas).filter(k=>K.puedeSubir(G,k)).length;
 q('.to-din').innerHTML=X.oro(V.es(G.oro),1.5);q('.to-nav').innerHTML=V.nav(tab,{jugar:G.bolas.length,cartas:sube});titulo();
 const h=q('.to-hero');if(tab==='jugar'&&h&&+h.dataset.a===a){q('.to-rest').innerHTML=V.jugar(G);HERO.mazo(G.mazo)}
 else{if(HERO){HERO.para();HERO=null}pag.className='to-pag p-'+tab;pag.innerHTML=tab==='jugar'?`<section class="to-hero" data-a="${a}">${V.portada()}</section><div class="to-rest">${V.jugar(G)}</div>`:tab==='cartas'?V.cartas(G,F):V.arenas(G);if(tab==='jugar')HERO=Z.portada(q('.to-port'),{a,mazo:G.mazo,z:escala()})}
 c.dataset.tab=tab;ajusta1(pag);
 for(const e of pag.querySelectorAll('[data-postal]'))ES.push(Z.postal(e,+e.dataset.postal,+e.dataset.postal===a));for(const e of pag.querySelectorAll('[data-poke]'))ES.push(Z.unPoke(e,{id:+e.dataset.poke}));R.scrollTop=y}
// El título de la cabecera: más pequeño o más corto si no cabe (con la pantalla tumbada, las pestañas van en la misma fila)
function titulo(){const e=q('.to-cab h2'),t=V.TIT[tab],s=t.split(' ').pop();e.textContent=t;e.style.fontSize='';const r=e.getBoundingClientRect(),n=q('.to-nav').firstElementChild.getBoundingClientRect(),w=Math.min(r.width,n.top<r.bottom?n.left-r.left-12:1e4),z=Pixel.talla(t,w,[parseFloat(getComputedStyle(e).fontSize),28,26,24,22,0]);
 if(z)e.style.fontSize=z+'px';else if(w>50)e.textContent=s[0].toUpperCase()+s.slice(1);else e.textContent=''}
// El texto de un elemento, lo más grande que quepa en una línea
const encaja=(e,T)=>{e.style.fontSize=Pixel.talla(e.textContent,e.clientWidth,T)+'px'};
// Los nombres largos de las cartas, algo más pequeños (o con su nombre corto, si lo tienen)
const TALLAS=[20,19,18,17,16,15,14,13];
function ajusta1(raiz){for(const b of raiz.querySelectorAll('.to-c>b')){const w=b.clientWidth;if(w<=20||b.scrollWidth<=w)continue;let t=Pixel.talla(b.textContent,w-5,TALLAS);if(t<17){const q=CARTAS.find(q=>q.corto&&q.n===b.textContent);if(q){b.textContent=q.corto;t=Pixel.talla(q.corto,w-5,TALLAS)}}b.style.fontSize=t+'px'}}
function ve(t){if(tab===t&&!F.cambio)return q('.to-hoj').scrollTo({top:0,behavior:quieto()?'auto':'smooth'});tab=t;F.cambio=null;pinta(0);if(t==='arenas'){const e=q('.to-are.aqui'),R=q('.to-hoj');if(e&&K.arena(G.max)>1)R.scrollTop=Math.max(0,e.offsetTop-R.clientHeight*.22)}}
// ---------- La ficha de una carta, y cambiarla ----------
async function carta(k){const m=F.cambio,en=k=>G.mazo.includes(k);
 if(m){if(k===m||!G.cartas[k]||en(k)===en(m))return m===k?cancela():X.suena('nada',0,400);const[a,b]=en(m)?[m,k]:[k,m];G.mazo[G.mazo.indexOf(a)]=b;F.cambio=null;guarda();X.suena('pop',.6,400);pinta(en(m)?null:0);return X.avisa(`<b>${CARTA[b].n}</b> entra en el mazo`)}
 let esc=null;const pon=W=>{if(esc)esc.para();const v=W.querySelector('.to-vq');v.innerHTML=V.ficha(G,k);const cv=v.querySelector('.es canvas');esc=cv?Z.ficha(cv,k):null};
 const v=await X.ventana({t:CARTA[k].n,h:'',b:[],c:'fic r-'+CARTA[k].r_,alPoner:pon,k:{sube(_,b){if(!K.sube(G,k))return;guarda();X.suena('nivel');const W=b.closest('.to-ven');pon(W);W.classList.remove('sube');void W.offsetWidth;W.classList.add('sube')}}});
 if(esc)esc.para();if(!c||!c.isConnected||!q('.to-hoj'))return;if(v==='cambia'){F.cambio=k;tab='cartas';pinta(0);if(en(k)){const r=q('.to-res');if(!ANCHA.matches)q('.to-hoj').scrollTop=Math.max(0,r.offsetTop-146)}}else pinta()}
function cancela(){F.cambio=null;pinta()}
// ---------- Abrir una Poké Ball: se toca para abrirla y las cartas salen de una en una ----------
const ORD={c:0,r:1,e:2,l:3},letra='crel';
function abreBola(i){const b=G.bolas[i];if(!b||AB)return;const r=K.abre(G,i);guarda();const d=document.createElement('div');d.className='to-abre f0';d.setAttribute('role','dialog');d.setAttribute('aria-label','Abrir '+K.BOLAS[b.t]);
 d.innerHTML=`<canvas></canvas><div class="ti"><h2 class="to-ban">${K.BOLAS[b.t]}</h2><p>${b.leg?'Torneo de '+CARTA[b.leg].n:ARENAS[b.a-1].n}</p></div><div class="re"></div><div class="pi">${X.btn('abrir','','Abrir','oro gra')}</div>`;
 c.append(d);AB={d,r,b,fase:0,i:-1,t:0};AB.esc=Z.bola(d.querySelector('canvas'),{t:b.t,z:3});X.suena('clac',.4);if(matchMedia('(pointer:fine)').matches)d.querySelector('button').focus({preventScroll:true})}
async function sigueBola(todo){const A=AB;if(!A)return;
 if(A.fase===0){A.fase=1;const mejor=A.r.cartas.reduce((a,q)=>Math.max(a,ORD[CARTA[q.k].r_]),0);A.d.className='to-abre f1';A.d.querySelector('.pi').innerHTML='';X.suena('carga',mejor/3,400);await A.esc.abre(letra[mejor]);if(AB!==A)return;A.fase=2;A.d.className='to-abre f2';X.suena('sale',0,400);return carta1(A,0)}
 if(A.fase===2){if(!todo&&performance.now()-A.t<180)return;return todo||A.i+1>=A.r.cartas.length?resumen(A):carta1(A,A.i+1)}
 if(A.fase===3)cierraBola()}
function carta1(A,i){A.i=i;A.t=performance.now();const x=A.r.cartas[i],k=x.k,C=CARTA[k],n=A.r.cartas.length,f=K.falta(G,k),t=G.cartas[k];A.esc.luz(C.r_);A.esc.chispas(C.r_==='l'?70:C.r_==='e'?44:x.nueva?26:12,.34);
 A.d.querySelector('.re').innerHTML=`<div class="to-rev r-${C.r_}"><div class="gr">${X.cara(k,160)}${X.coste(C.coste,'gra')}</div><h3>${C.n}</h3>${X.rareza(C.r_)}${x.nueva?'<strong>¡Nueva!</strong>':x.oro?`<span class="mas">Ya está al máximo ${X.oro('+'+x.oro)}</span>`:`<span class="mas">+1<span class="to-pg gr${f&&t.c>=f.copias?' ya':''}" style="--q:${f?Math.min(1,t.c/f.copias).toFixed(3):1}"><u>${f?t.c+'/'+f.copias:'Máximo'}</u></span></span>`}</div>`;
 A.d.querySelector('.pi').innerHTML=`<p>${i+1} de ${n}. Toca para seguir</p>${n-i>2?'<button class="to-enl" data-a="saltar">Saltar</button>':''}`;X.suena(C.r_==='l'?'tachan':C.r_==='e'?'brillo':x.nueva?'pop':'tic',C.r_==='l'?1:.6,400)}
function resumen(A){A.fase=3;A.d.className='to-abre f3';const M=new Map();for(const x of A.r.cartas){const q=M.get(x.k)||{k:x.k,por:0,oro:0};q.por++;q.oro+=x.oro||0;q.nueva=q.nueva||x.nueva;M.set(x.k,q)}const L=[...M.values()].reverse(),hay=G.bolas.length;   // las que salen repetidas, una vez con su x2
 A.d.querySelector('.ti').innerHTML=`<h2 class="to-ban">${K.BOLAS[A.b.t]}</h2>`;
 A.d.querySelector('.re').innerHTML=`<div class="to-m">${L.map(x=>X.carta(x.k,{g:G,n:G.cartas[x.k].n,at:'tabindex="-1"',c:'fija',por:x.por,pie:x.nueva?'<span class="to-pg nu"><u>¡Nueva!</u></span>':x.oro?`<span class="to-pg"><u>+${x.oro} ${X.ic('dinero',1.5)}</u></span>`:null})).join('')}</div><p class="oro">${X.oro('+'+A.r.oro,2)}</p>`;
 A.d.querySelector('.pi').innerHTML=(hay?X.btn('otrabola','',`Abrir otra (${hay})`,'azul gra'):'')+X.btn('abrir','','Seguir','oro gra');ajusta1(A.d);X.suena('tic',.6,400)}
function cierraBola(otra){const A=AB;if(!A)return;AB=null;A.esc.para();A.d.remove();pinta();if(otra&&G.bolas.length)abreBola(G.bolas.length-1)}

// ---------- Partida ----------
const J=s=>P&&P.el?P.el.querySelector(s):null;
function rivalDe(a,leg){if(leg){const[s,n,cl]=FINAL_TO[leg];return{s,c:cl,n}}const L=RIVALES_TO[a-1],[s,cl,g]=L[Math.random()*L.length|0],N=NOMBRES_TO[g];return{s,c:cl,n:N[Math.random()*N.length|0]}}
// Con la partida puesta, lo de detrás no se puede tocar ni con el teclado
const detras=si=>{for(const e of c.children)if(!P||e!==P.el)e.inert=si};
// tipo: 'liga' (copas y Poké Balls), 'torneo' o 'amistoso' (no cuenta)
async function jugar(tipo){limpia();para();if(HERO){HERO.para();HERO=null;const h=q('.to-hero');if(h)h.dataset.a=0}
 const a=K.arena(G.max),R=tipo==='torneo'?K.rivalTorneo(G):K.rival(tipo==='liga'?G.copas:G.max),yo=P={pausa:true,carga:true,tipo,a};
 if(tipo==='amistoso'){R.v=G.nivel;const N=G.mazo.map(k=>G.cartas[k].n);R.nivel=Math.max(1,Math.round(N.reduce((a,b)=>a+b)/8))}
 const leg=tipo==='torneo'&&R.ronda===K.CFG.torneo.rondas?G.torneo.leg:null,reyes=[TORRES_CFG.rey.id,leg?CARTA[leg].id:TORRES_CFG.rey.id],tema=ARENAS[a-1].tema;
 const D=yo.D={tipo,tema,nivel:R.nivel,dif:G.nivel,copas:G.copas,arena:ARENAS[a-1].n,rival:rivalDe(a,leg),yo:{s:Perfil.avatar,n:Perfil.nombre},sub:tipo==='torneo'?leg?'¡La final!':'Ronda '+R.ronda:tipo==='amistoso'?'Entrenamiento':ARENAS[a-1].n};
 const el=yo.el=document.createElement('div');el.className='to-juego';el.innerHTML=V.partida(D);c.append(el);if(document.activeElement)document.activeElement.blur();detras(true);CU.classList.add('to-on');pintaBarra();for(const e of el.querySelectorAll('.to-pre .la b'))if(!e.closest('.to-cop'))encaja(e,ANCHA.matches?[52,46,40,34,28]:[38,34,30,26,23,20]);if(ANCHA.matches)for(const e of el.querySelectorAll('.to-lad b'))encaja(e,[28,25,22,20]);X.suena('clac',.5);const t0=performance.now();
 const mazos=[G.mazo,R.mazo],ids=[...new Set([...mazos.flat().map(k=>CARTA[k].id).filter(Boolean),TORRES_CFG.torre.id,...reyes])];
 let n=0;const ya=()=>{if(P===yo&&yo.carga){const p=J('.to-pre .car i');if(p)p.style.setProperty('--q',(++n/(ids.length+1)).toFixed(3))}};
 await Promise.race([Promise.all([DibujoTorres.carga(tema).then(ya),...ids.map(i=>SpritesTorres.cargar(i).then(ya))]),new Promise(r=>setTimeout(r,15000))]);
 try{await document.fonts.load('12px "Jersey 10"')}catch(e){}
 const falta=(quieto()?700:1900)-(performance.now()-t0);if(falta>0)await new Promise(r=>setTimeout(r,falta));if(P!==yo)return;   // se ha salido mientras cargaba
 const semilla=Math.random()*1e9|0;Object.assign(yo,{carga:false,pausa:false,E:Torres.nueva({mazos,semilla,reyes,niveles:[K.niveles(G),Object.fromEntries(R.mazo.map(k=>[k,R.nivel]))]}),ia:IATorres.nueva(1,R.v,semilla+1),
  d:DibujoTorres.crea(J('.cam'),{tema,fondo:J('.fon'),caja:J('.to-campo'),margen}),carta:-1,fan:null,sob:0,nf:0,ant:performance.now(),firma:''});
 const v=J('.to-velo');v.classList.add('abre');setTimeout(()=>{if(P===yo&&!yo.pausa)velo('')},quieto()?0:420);controles(yo);if(window.ResizeObserver){yo.ojo=new ResizeObserver(()=>{if(P===yo)yo.d.mide()});yo.ojo.observe(J('.to-j'))}
 aviso(leg?'¡La final!':tipo==='torneo'?'Ronda '+R.ronda:'¡A luchar!','',1.5);yo.raf=requestAnimationFrame(bucle)}
// Lo que tapan los mandos por cada lado del campo
function margen(){const j=J('.to-j'),b=J('.to-baj'),l=J('.to-lad'),st=parseFloat(getComputedStyle(j).getPropertyValue('--st'))||0;if(!lado())return{t:st,r:0,b:b.offsetHeight,l:0};
 const r=b.offsetWidth+(ANCHA.matches?28:8),i=Math.max(l.offsetWidth+(ANCHA.matches?28:8),J('.to-sup').offsetWidth+6),w=j.clientWidth,f=(j.clientHeight-st)*288/464,par=w-2*Math.max(r,i)>=f-4;return{t:st,b:4,r:par?Math.max(r,i):r,l:par?Math.max(r,i):i}}
function limpia(){if(!P)return;if(P.raf)cancelAnimationFrame(P.raf);if(P.quita)P.quita();if(P.ojo)P.ojo.disconnect();clearTimeout(P.tA);if(P.esc)P.esc.para();if(P.el)P.el.remove();P=null;detras(false);CU.classList.remove('to-on');pintaBarra()}
function velo(h,cl=''){const v=J('.to-velo');if(!v)return;if(P.esc){P.esc.para();P.esc=null}v.innerHTML=h;v.className='to-velo '+cl+(h?' on':'')}
function aviso(t,t2='',s=1.8,cl=''){const a=J('.to-avj');if(!a)return;clearTimeout(P.tA);a.className='to-avj';void a.offsetWidth;a.innerHTML=`<b>${t}</b>${t2?`<small>${t2}</small>`:''}`;a.className='to-avj on '+cl;const b=a.firstChild;if(!/chi/.test(cl))b.style.fontSize=Pixel.talla(t,Math.min(a.clientWidth-64,620),ANCHA.matches?[64,56,48,42,36]:[44,40,36,32,28])+'px';P.tA=setTimeout(()=>{a.className='to-avj'},s*1000)}
const ajustesAbiertos=()=>{const a=document.querySelector('#aj');return!!a&&a.classList.contains('on')};
const ult={};const deja=(k,ms)=>{const t=performance.now();if(t-(ult[k]||0)<ms)return false;ult[k]=t;return true};
function oye(e){const x=(e.x||9)/18*800,s=X.suena;
 if(e.k==='golpe'){if(deja('g',55))s('golpe',Math.min(.75,.12+e.d/420),x,e.t,e.ef)}else if(e.k==='ataca'){if(deja('a'+(e.t||''),130))s('lanza',e.t||'normal',e.torre?.15:.35,x)}
 else if(e.k==='sale'){if(deja('s',80))s('sale',0,x)}else if(e.k==='cae'){if(deja('c',160))s('cae',0,x)}else if(e.k==='torre'){s('boom',1,x);s('roca',1,x)}
 else if(e.k==='hechizo')s({terremoto:'tierra',deseo:'brillo',trueno:'laser','cometa-draco':'silbido'}[e.c]||'viento',.9,x);else if(e.k==='cae-hechizo')s({terremoto:'boom',deseo:'cura',trueno:'trueno','cometa-draco':'boom'}[e.c]||'hielo',.9,x)}
function bucle(t){const p=P;if(!p||!p.E)return;p.raf=requestAnimationFrame(bucle);const E=p.E,ms=t-p.ant,dt=Math.min(.1,ms/1000);p.ant=t;const para_=p.pausa||ajustesAbiertos();
 if(ms<400&&!para_&&!E.fin){p.ms=(p.ms||0)+ms;if(++p.nf>=90){if(p.ms/p.nf>24)p.d.lento();p.ms=p.nf=0}}   // a menos de 42 fotogramas por segundo, dibuja más gordo
 if(!para_){p.sob+=dt;while(p.sob>=Torres.DT){p.sob-=Torres.DT;if(!E.fin){p.ia.paso(E);Torres.paso(E)}}
  for(const e of E.ev){p.d.evento(e);oye(e);if(e.k==='torre')aviso(e.rey?'¡El rey ha caído!':e.l?'¡Torre abajo!':'¡Han tirado tu torre!','',1.7,e.l?'az':'ro');if(e.k==='extra')aviso('¡Prórroga!','La primera torre que caiga decide',2.5,'mo')}E.ev=[];
  if(!p.doble&&E.t>=TORRES_CFG.tiempo-TORRES_CFG.doble){p.doble=true;J('.to-j').classList.add('doble');aviso('¡Energía doble!','Último minuto',2,'mo')}
  p.d.avanza(dt);if(E.fin){p.fin=(p.fin||0)+dt;if(p.fin>1.7&&!p.hecho){p.hecho=true;resultado()}}}
 const k=p.carta>=0&&!E.fin?E.lados[0].mano[p.carta]:null;
 p.d.pinta(E,{num:OP.num,temblor:{nada:0,suave:.5}[typeof ESTILO!=='undefined'?ESTILO.temblor:'']??1,zonas:k&&!CARTA[k].hechizo?Torres.zonas(E,0):null,fantasma:k&&p.fan?{k,...Torres.ajusta(E,0,k,p.fan.x,p.fan.y)}:null});marcador(p)}
function marcador(p){const E=p.E,L=E.lados[0],tot=TORRES_CFG.tiempo+(E.extra?TORRES_CFG.extra:0),s=Math.max(0,Math.ceil(tot-E.t)),el=p.m=p.m||{t:J('.to-tie'),ro:J('.cr.ro'),az:J('.cr.az'),u:J('.to-e .bar u'),e:J('.to-e .to-en u'),mano:J('.to-man'),sig:J('.sig i')};
 const pon=(n,v)=>{if(n._v!==v){n._v=v;n.textContent=v;return true}},hm=(n,v,h)=>{if(n._v!==v){n._v=v;n.innerHTML=h();return true}};pon(el.t,(s/60|0)+':'+String(s%60).padStart(2,'0'));el.t.classList.toggle('ya',s<=10||E.extra);
 hm(el.ro,E.lados[1].coronas,()=>X.coronas(E.lados[1].coronas,'R',2));hm(el.az,L.coronas,()=>X.coronas(L.coronas,'A',2));const q=Math.round(L.e/TORRES_CFG.energia.max*200)/200;if(el.u._v!==q){el.u._v=q;el.u.style.transform=`scaleX(${q})`}if(pon(el.e,String(L.e|0)))J('.to-e').classList.toggle('lleno',L.e>=TORRES_CFG.energia.max);
 const f=L.mano.join()+'|'+L.cola[0];if(f!==p.firma){p.firma=f;el.mano.innerHTML=L.mano.map((k,i)=>X.carta(k,{c:'man',at:`data-i="${i}" data-t="${i+1}"`})).join('');el.sig.innerHTML=X.cara(L.cola[0],36)+X.coste(CARTA[L.cola[0]].coste,'mini');ajusta1(el.mano)}
 [...el.mano.children].forEach((b,i)=>{const k=L.mano[i],falta=1-Math.min(1,L.e/CARTA[k].coste),v=Math.round(falta*50)*2;b.classList.toggle('sin',falta>0);b.classList.toggle('sel',p.carta===i);if(b._f!==v){b._f=v;b.style.setProperty('--f',v+'%')}})}
function controles(p){const cv=J('.to-campo'),mano=J('.to-man'),sitio=e=>p.d.sitio(e.clientX,e.clientY),sobre=e=>{const r=mano.parentElement.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
 const lanza=s=>{const i=p.carta,E=p.E,k=E.lados[0].mano[i];if(i<0||p.pausa||E.fin)return;if(E.lados[0].e<CARTA[k].coste){aviso('Falta energía','',.8,'mo chi');X.suena('nada',0,400);p.fan=null;return}Torres.saca(E,0,i,s.x,s.y);p.carta=-1;p.fan=null};
 let ar=null;   // arrastre en marcha
 mano.addEventListener('pointerdown',e=>{const b=e.target.closest('.to-c');if(!b||p.pausa||p.E.fin||ar)return;e.preventDefault();const i=+b.dataset.i;ar={id:e.pointerId,ya:p.carta===i,x:e.clientX,y:e.clientY,mov:false};p.carta=i;p.fan=null;X.suena('clic')});
 const mv=e=>{if(P!==p||!p.E)return;if(ar&&e.pointerId===ar.id){if(Math.hypot(e.clientX-ar.x,e.clientY-ar.y)>10)ar.mov=true;const s=sitio(e);p.fan=ar.mov&&s.den&&!sobre(e)?s:null}else if(!ar&&p.carta>=0&&e.pointerType==='mouse'){const s=sitio(e);p.fan=s.den&&cv.contains(e.target)?s:null}};
 const up=e=>{if(P!==p||!ar||e.pointerId!==ar.id)return;const s=sitio(e),a=ar;ar=null;if(e.type==='pointercancel'){p.fan=null;return}
  if(a.campo||a.mov){if(s.den&&!sobre(e))lanza(s);else{p.fan=null;if(a.mov&&!a.campo)p.carta=-1}}else if(a.ya)p.carta=-1};
 cv.addEventListener('pointerdown',e=>{if(p.carta<0||p.pausa||ar)return;e.preventDefault();ar={id:e.pointerId,campo:true,mov:true,x:e.clientX,y:e.clientY};const s=sitio(e);p.fan=s.den?s:null});
 const tecla=e=>{if(P!==p||ajustesAbiertos())return;const n='1234'.indexOf(e.key);if(e.key&&n>=0&&!p.pausa&&!p.E.fin){p.carta=p.carta===n?-1:n;p.fan=null}else if(e.key==='Escape'){if(p.carta>=0){p.carta=-1;p.fan=null}else pausa()}};
 const fuera=()=>{if(P===p&&document.hidden&&!p.pausa&&!p.E.fin)pausa()};
 const O=[['pointermove',mv],['pointerup',up],['pointercancel',up],['keydown',tecla]];for(const[n,f]of O)window.addEventListener(n,f);document.addEventListener('visibilitychange',fuera);
 p.quita=()=>{for(const[n,f]of O)window.removeEventListener(n,f);document.removeEventListener('visibilitychange',fuera)}}
function pausa(){const p=P;if(!p||!p.E||p.E.fin)return;p.pausa=!p.pausa;p.carta=-1;p.fan=null;velo(p.pausa?V.pausa():'')}
// Apunta el final según el tipo de partida
function apunta(tipo,gana){if(tipo==='amistoso')return{};const r=tipo==='torneo'?K.finTorneo(G,gana):K.fin(G,gana);guarda();return r}
function resultado(){const p=P,f=p.E.fin,r=p.r=apunta(p.tipo,f.gana);if(typeof Musica!=='undefined')try{Musica.jingle(f.gana===1?'derrota':'victoria')}catch(e){}velo(V.final({gana:f.gana,f,r,G,tipo:p.tipo}),'res');
 if(r.arena)p.tA2=setTimeout(()=>{if(P!==p)return;velo(V.nueva(G,r.arena),'nue');p.esc=Z.portada(J('.to-nue canvas'),{a:r.arena,mazo:G.mazo,pie:.84});X.suena('tachan',1,400)},2100)}
// ---------- Botones ----------
const HACE={salir:()=>salir(),ajustes:()=>Ajustes.abre('torres'),pestana:x=>ve(x),jugar:()=>jugar('liga'),amistoso:()=>jugar('amistoso'),torneo:()=>jugar('torneo'),carta:k=>carta(k),nocambio:()=>cancela(),bola:i=>abreBola(+i),
 entrar(){if(K.entra(G,K.deHoy())){guarda();jugar('torneo')}},nivel(x){G.nivel=x;guarda();pinta()},
 sorteo:()=>X.ventana({t:'Qué sale en las Poké Balls',h:V.sorteo(G),b:[['','Vale','oro']],c:'sor'}),ayuda:()=>X.ventana({t:'Cómo se juega',h:V.ayuda(),b:[['','Entendido','oro']],c:'ayu'}),
 pausa(){if(P&&P.carga){limpia();pinta()}else pausa()},rendirse(){apunta(P.tipo,1);limpia();pinta()},otra(){jugar(P.tipo)},volver(){limpia();pinta(0)},premio(){limpia();tab='jugar';pinta(0);abreBola(G.bolas.length-1)},
 seguir(){const p=P;if(p&&p.r)velo(V.final({gana:p.E.fin.gana,f:p.E.fin,r:{...p.r,arena:null},G,tipo:p.tipo}),'res')},abrir:()=>sigueBola(),saltar:()=>sigueBola(true),otrabola:()=>cierraBola(true)};
function toca(e){if(e.target.closest('.to-ven'))return;const b=e.target.closest('[data-a]');if(AB&&!(b&&AB.d.contains(b)))return AB.fase===2?sigueBola():undefined;if(!b||b.disabled||P&&!P.el.contains(b))return;if(!P&&!AB)X.suena('clic');HACE[b.dataset.a](b.dataset.x,b)}
function elige(e){const s=e.target.closest('[data-c=orden]');if(s){F.orden=s.value;pinta()}}
function teclas(e){if(!c||!c.isConnected||CU.dataset.modo!=='torres'||P||ajustesAbiertos()||X.hayVentana())return;if(AB){if((e.key===' '||e.key==='Enter')&&AB.fase===2){e.preventDefault();sigueBola()}else if(e.key==='Escape')sigueBola(AB.fase===2);return}if(e.key==='Escape'&&F.cambio)cancela()}
addEventListener('keydown',teclas);
// Pasar de pestaña deslizando a los lados
let T0=null;function dedo(e){const t=e.changedTouches[0];if(e.type==='touchstart'){T0=e.touches.length>1||P||AB||X.hayVentana()||F.cambio||e.target.closest('.to-est,select')?null:{x:t.clientX,y:t.clientY,t:e.timeStamp};return}
 if(!T0)return;const dx=t.clientX-T0.x,dy=t.clientY-T0.y,r=e.timeStamp-T0.t;T0=null;if(r>600||Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.5)return;const L=V.PEST.map(p=>p[0]),n=L[L.indexOf(tab)+(dx<0?1:-1)];if(n){X.suena('clic');ve(n)}}
for(const m of[ANCHA,GIRADA]){const f=()=>{if(c&&c.isConnected&&CU.dataset.modo==='torres'&&!P&&q('.to-hoj')){const h=q('.to-hero');if(h)h.dataset.a=0;pinta()}};m.addEventListener?m.addEventListener('change',f):m.addListener(f)}
let tR=0;addEventListener('resize',()=>{clearTimeout(tR);tR=setTimeout(()=>{if(HERO&&!P&&HERO.pide!==escala()){q('.to-hero').dataset.a=0;pinta()}},250)});
// Atajos para probar (Ajustes → Duelo de Torres)
function prueba(k){if(!G)lee();if(k==='copas'){G.copas+=200;G.max=Math.max(G.max,G.copas);G.oro+=500}else if(k==='bolas'){const a=K.arena(G.max);for(const t of['poke','poke','poke','super','ultra'])G.bolas.push({t,a})}else if(k==='borra')G=K.nueva();guarda();if(c&&CU.dataset.modo==='torres'&&!P&&!AB&&q('.to-hoj'))pinta()}
return{
 abrir(cont,vuelve){viste();c=cont;salir=vuelve;lee();tab='jugar';F.cambio=null;if(!c._to){c._to=true;c.addEventListener('click',toca);c.addEventListener('change',elige);c.addEventListener('touchstart',dedo,{passive:true});c.addEventListener('touchend',dedo,{passive:true})}monta();pintaBarra()},
 cerrar(){if(!c)return;if(AB){AB.esc.para();AB.d.remove();AB=null}X.cierraVentanas();limpia();para();if(HERO){HERO.para();HERO=null}c.innerHTML=''},
 ajusta(k,v){OP[k]=v},prueba,
 musica:()=>!P||!P.E||P.E.fin?'menu':P.doble?'jefe':'combate',
 get partida(){return P},get datos(){return G},ve};
})();
