// MUNDO MISTERIOSO · DENTRO DE LA MAZMORRA: la pantalla, los controles, la reproducción de lo que pasa y el dibujo. Las reglas están en motor-md.js.
//  · ExpedicionMD.abre({E,sp,casa,fin,rehace}) monta la pantalla dentro de «casa» y empieza. E = MotorMD.nuevaExpedicion(…) · sp = sprites cargados {id:sprite}
//    fin(E) se llama al acabar (salir, caer o abandonar) · rehace() vuelve a empezar el Mundo de Pruebas
//  · ExpedicionMD.para() la quita · menu() abre el menú · msg('texto') · faltaSprite(id) carga un sprite que no estaba · activa = ¿hay una en marcha?
// Controles: teclado (flechas/WASD, dos a la vez o Q E Z C o el teclado numérico para las diagonales; Mayús = ver las casillas y girar sin moverse; Espacio = atacar;
//   1-4 = ataques; X o 5 = esperar; Intro = bajar; I = mochila; G = casillas siempre a la vista; Esc = menú; P = panel de pruebas), ratón (pulsar en el mapa = andar hacia allí,
//   pulsar a un rival de al lado = pegarle) y dedo (cruceta en la que se puede deslizar de una dirección a otra).
// Estilos: css/mazmorra.css, la parte .ex
const ExpedicionMD=(()=>{
const{ic,esc,obj,pinta,DE,emoji,emojis,emojiHTML,sinEmoji,retrato,barra,ventana,pregunta,avisa,suena,tono}=PiezasMD;
const T=24,PASO=170,LETRA='"Jersey 10",system-ui,sans-serif',NEGRO='#141230',ANCHO=matchMedia('(min-width:900px) and (min-height:521px)'),GIRADO=matchMedia('(orientation:landscape) and (max-height:520px)');
const CASA=()=>document.getElementById('mm-mazmorra'),EF=e=>e===0?'x0':e>=1?'x'+e:e===.5?'x½':e===.25?'x¼':'x'+e;
let J=null,O=null,flojo=false;   // J = lo que se está jugando · O = lo que pidió quien la abrió
const uDe=uid=>J.E.unidades.find(u=>u.uid===uid)||J.E.equipo.find(u=>u.uid===uid)||J.E.reclutados.find(u=>u.uid===uid),lider=()=>MotorMD.lider(J.E);
const vis=u=>J.vis[u.uid]||(J.vis[u.uid]={x:u.x,y:u.y,hp:u.hp,dir:u.dir,anim:'Idle',at:0,alfa:1,muerto:false,flash:0,ox:0,oy:0,est:u.est?u.est.k:null,vol:u._vi||'',forma:u.forma||null});   // cómo se ve ahora mismo cada uno
const ajuste=(k,d)=>{try{const v=Ajustes.valor(k);return v==null?d:v}catch(e){return d}};

// ================= MONTAR Y QUITAR =================
const FLECHAS_PAD=[[5,'diagonal',0],[4,'flecha',0],[3,'diagonal',90],[6,'flecha',270],[-1,'esperar',0],[2,'flecha',90],[7,'diagonal',270],[0,'flecha',180],[1,'diagonal',180]];
function abre(o){
 para();O=o;const{E,sp,casa}=o,mundo=!!E.maz.mundo;if(!mundo)E.niebla=!!ajuste('md-niebla',true);   // en el Mundo de Pruebas se pone en su panel
 casa.innerHTML=`<div class="ex${mundo?' mundo':''}"><div class="ex-map"><canvas></canvas></div>
  <div class="ex-hud"><button class="rel azul ex-b" data-x="menu" aria-label="Menú">${ic('menu',2)}</button><div class="ex-pis"><b></b><small></small></div><div class="ex-bar" role="img">${obj('manzana',1.5)}${barra(1,1)}<b></b></div><div class="ex-din">${obj('poke',1.5)}<b></b></div></div>
  <div class="ex-eq"></div><div class="ex-jefe" hidden></div><canvas class="ex-mini"></canvas><div class="ex-cam"></div><div class="ex-msg" role="log" aria-live="polite"></div>
  <div class="ex-preg" hidden></div><div class="ex-ctl"><div class="ex-acc"></div><div class="ex-pad" aria-hidden="true">${FLECHAS_PAD.map(([d,k,r])=>`<i data-d="${d}" class="${d<0?'cen':d%2?'dia':''}"><span style="rotate:${r}deg">${ic(k,d<0?2:2)}</span></i>`).join('')}</div><div class="ex-atq"></div></div><div class="ex-ban"><h3></h3><p></p></div></div>`;
 const R=casa.querySelector('.ex'),q=s=>R.querySelector(s),cv=q('canvas');
 J={E,sp,R,cv,g:cv.getContext('2d'),q,trampas:new Set(),ven:new Map(),vis:{},cola:[],actual:null,textos:[],efectos:[],reg:[],pisoC:null,cam:null,pend:null,girar:false,shift:false,rejilla:!!ajuste('md-casillas',false),activo:true,fallback:{},panel:false};
 montaBotones();montaPad(q('.ex-pad'));montaRaton(cv);
 R.addEventListener('contextmenu',e=>e.preventDefault());q('.ex-mini').classList.toggle('flojo',flojo);q('.ex-mini').onclick=e=>{flojo=e.currentTarget.classList.toggle('flojo')};   // tocar el minimapa lo deja casi transparente, por si tapa algo
 addEventListener('keydown',teclaAbajo);addEventListener('keyup',teclaArriba);addEventListener('blur',sueltaTodo);
 J.cola.push(...E.ev.splice(0));hud();botones();requestAnimationFrame(bucle)}
function para(){if(!J)return;const j=J;J.activo=false;J=null;clearInterval(j.rep);removeEventListener('keydown',teclaAbajo);removeEventListener('keyup',teclaArriba);removeEventListener('blur',sueltaTodo);pulsadas.clear();clearTimeout(tFlecha);clearTimeout(j.tm);if(typeof Sonido!=='undefined')Sonido.mazmorra(false)}
function acaba(){if(!J||J.fin)return;const E=J.E,f=O.fin;PiezasMD.cierraVentanas();para();f(E)}
function faltaSprite(id){const sp=J&&J.sp;if(sp&&!(id in sp)){sp[id]=null;SpritesMD.cargar(id).then(s=>{sp[id]=s})}}

// ================= BOTONES =================
// Los botones se crean una vez y luego solo cambian por dentro: así un toque nunca se pierde porque el botón se haya vuelto a pintar a la mitad
function montaBotones(){
 const mundo=!!J.E.maz.mundo,A=J.q('.ex-acc'),M=J.q('.ex-atq'),b=(x,c,h,t)=>`<button class="rel ${c}" data-x="${x}">${h}<kbd>${t}</kbd></button>`;
 A.innerHTML=b('girar','azul',`${ic('girar',2)}<span>Girar</span>`,'Mayús')+b('mochila','azul',`${Piezas.ic('mochila')}<span>Mochila</span><em></em>`,'I')+(mundo?b('pruebas','ver',`${Pixel.frasco}<span>Pruebas</span>`,'P'):'')+b('bajar','no',`${ic('escalera',2)}<span>Bajar</span>`,'Intro');
 M.innerHTML=[0,1,2,3].map(i=>`<button class="ex-at" data-x="mov:${i}"><b></b><small></small><u hidden></u><kbd>${i+1}</kbd></button>`).join('')+`<button class="rel rojo ex-go" data-x="atacar">${Piezas.ic('fisico')}<span>Atacar</span><kbd>Espacio</kbd></button>`;
 // Atacar y girar responden al apoyar el dedo; lo que abre una ventana, al soltar
 const YA=/^(atacar|mov|girar|bajar|si|no)$/;let ya=0;
 J.R.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-x]');if(!b||e.button||b.disabled)return;const[k,v]=b.dataset.x.split(':');if(!YA.test(k))return;e.preventDefault();ya=performance.now();b.classList.add('pul');setTimeout(()=>b.classList.remove('pul'),110);haz(k,v);
  if(k==='girar'&&J){const t0=ya,fuera=()=>{removeEventListener('pointerup',fuera);removeEventListener('pointercancel',fuera);if(J&&J.girar&&performance.now()-t0>400)haz('girar')};addEventListener('pointerup',fuera);addEventListener('pointercancel',fuera)}});   // mantener «Girar» vale solo mientras se mantiene
 J.R.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b||b.disabled)return;const[k,v]=b.dataset.x.split(':');if(YA.test(k)&&performance.now()-ya<900)return;haz(k,v)})}
function haz(k,v){if(!J)return;
 if(k==='atacar')intenta({tipo:'atacar'});else if(k==='mov')intenta({tipo:'mov',i:+v});else if(k==='girar'){J.girar=!J.girar;botones()}else if(k==='bajar'||k==='si')intenta({tipo:'bajar'});else if(k==='no')cierraPregunta();
 else if(k==='menu')menu();else if(k==='mochila')mochila();else if(k==='pruebas')abrePruebas()}
function botones(){
 const{E}=J,L=lider(),Z=J.q('.ex-atq'),B=[...Z.children];Z.dataset.n=[0,1,2,3].filter(i=>L.movs[i]&&E.D.mov[L.movs[i].key]).length;
 for(let i=0;i<4;i++){const b=B[i],m=L.movs[i],d=m&&E.D.mov[m.key];b.hidden=!d;if(!d)continue;
  const nv=MotorMD.nivelMov(m.usos),pv=MotorMD.prevision(E,L,d),u=b.querySelector('u'),K=[m.key,m.pp,m.ppMax,nv,pv.join(),b.clientWidth].join('|');b.disabled=m.pp<=0;if(b._k===K)continue;b._k=K;
  b.style.cssText=tono(d.t);b.title=d.d||'';const n=b.querySelector('b'),a=(b.clientWidth||110)-16;const T1=ANCHO.matches?[26,24,22,20,18]:[22,20,18,17,16],f=Pixel.talla(d.n,a,d.n.includes(' ')?[...T1,1]:[...T1,15,14,13,12]);n.textContent=d.n;n.classList.toggle('dos',f===1);n.style.fontSize=f===1?'':f+'px';
  b.querySelector('small').innerHTML=`${ic(d.alc in{frente:1,proyectil:1,rayo:1,sala:1,yo:1}?d.alc:'frente',1.5)}<span>${m.pp}/${m.ppMax}</span>${nv>1?`<em>Nv${nv}</em>`:''}`;
  u.hidden=!pv.length;if(pv.length){const c=pv.length>1?'varios':GolpesMD.clase(pv[0]);u.className=c;u.textContent=pv.map(EF).join(' ')}}   // la eficacia contra el rival al que le daría ahora
 const g=J.q('[data-x=girar]'),s=J.q('[data-x=bajar]');g.classList.toggle('oro',J.girar);g.classList.toggle('azul',!J.girar);g.setAttribute('aria-pressed',J.girar);
 s.disabled=!E.enEscalera;s.classList.toggle('oro',E.enEscalera);s.classList.toggle('no',!E.enEscalera);J.q('[data-x=mochila] em').textContent=E.mochila.length}

// La cruceta: se apoya el dedo y se puede deslizar de una flecha a otra sin levantarlo. En el centro, esperar
function montaPad(p){
 let id=null,dir=null,n=0;
 const cual=e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;if(Math.hypot(x,y)<.16)return-1;
  const a=((Math.atan2(x,y)/(Math.PI/4))%8+8)%8,k=Math.round(a);return k%2&&Math.abs(a-k)>.38?(a>k?k+1:k-1)%8:k%8};   // las diagonales ocupan un poco menos: cuesta más darles sin querer
 const marca=()=>{for(const i of p.children)i.classList.toggle('on',id!==null&&+i.dataset.d===dir)};
 const paso=()=>{if(!J||id===null)return;if(dir<0){if(!n++)intenta({tipo:'esperar'});return}n++;intenta({tipo:J.girar?'girar':'mover',dir})};
 const fuera=e=>{if(e&&e.pointerId!==id)return;clearInterval(J&&J.rep);if(J&&n>1&&J.pend&&J.pend.tipo==='mover')J.pend=null;id=null;dir=null;marca()};   // al soltar tras andar varias casillas no se da un paso de más
 p.onpointerdown=e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{p.setPointerCapture(id)}catch(x){}n=0;dir=cual(e);marca();paso();clearInterval(J.rep);J.rep=setInterval(paso,PASO)};
 p.onpointermove=e=>{if(e.pointerId!==id)return;const d=cual(e);if(d===dir||d<0&&n)return;dir=d;marca();if(J.girar||!ocupado())paso()};
 p.onpointerup=p.onpointercancel=p.onlostpointercapture=fuera;J.sueltaPad=()=>fuera()}
// El ratón en el mapa: mantener pulsado anda hacia el puntero; sobre un rival de al lado, le pega
function montaRaton(cv){
 let e0=null;const mundo=e=>{const r=cv.getBoundingClientRect(),V=J.vista,k=cv.width/r.width;return[((e.clientX-r.left)*k-V.x)/V.z/T,((e.clientY-r.top)*k-V.y)/V.z/T]};
 const rumbo=()=>{const[x,y]=mundo(e0),L=lider(),dx=x-L.x-.5,dy=y-L.y-.5;return Math.hypot(dx,dy)<.55?-1:((Math.round(Math.atan2(dx,dy)/(Math.PI/4))%8)+8)%8};
 const paso=()=>{if(!J||!e0||!J.vista)return;const d=rumbo();if(d>=0)intenta({tipo:J.girar||J.shift||e0.shiftKey?'girar':'mover',dir:d})};
 const suelta=()=>{e0=null;clearInterval(J&&J.rep)};
 cv.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.button||!J.vista)return;e.preventDefault();e0=e;try{cv.setPointerCapture(e.pointerId)}catch(x){}
  const[x,y]=mundo(e).map(Math.floor),L=lider(),r=J.E.unidades.find(u=>u.vivo&&u.x===x&&u.y===y&&u.bando==='enem');
  if(r&&Math.max(Math.abs(r.x-L.x),Math.abs(r.y-L.y))===1&&!J.girar&&!e.shiftKey){const d=MotorMD.DIRS.findIndex(([a,b])=>a===r.x-L.x&&b===r.y-L.y);e0=null;if(ocupado())return;intenta({tipo:'girar',dir:d});intenta({tipo:'atacar'});return}
  paso();clearInterval(J.rep);J.rep=setInterval(paso,PASO)};
 cv.onpointermove=e=>{if(e0)e0=e};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=suelta;J.sueltaRaton=suelta}
function frena(){if(!J)return;clearInterval(J.rep);if(J.sueltaPad)J.sueltaPad();if(J.sueltaRaton)J.sueltaRaton();if(J.pend&&J.pend.tipo==='mover')J.pend=null}

// ================= ACCIONES =================
const ocupado=()=>!!(J.actual||J.cola.length);
async function intenta(a){
 if(!J||!J.activo||J.E.fin||J.panel||J.duda)return;
 if(a.tipo==='mov'&&!J.E.maz.mundo){   // el líder se debilita al usarlo: es perder la expedición
  const L=lider(),m=L.movs[a.i]&&J.E.D.mov[L.movs[a.i].key];
  if(m&&(m.fx&&/^(kamik|gambito)$/.test(m.fx.k)||m.ef&&m.ef.kam)&&!J.E.mochila.includes('revivir')){J.duda=true;const j=J,si=await pregunta(`¿Usar ${esc(m.n)}?`,`${esc(L.nombre)} se debilita al usarlo. Como es el líder, perderías la expedición.`,'Usarlo','rojo');j.duda=false;if(!si||J!==j)return}}
 if(a.tipo!=='bajar')cierraPregunta();
 if(ocupado()){J.pend=a;return}
 ejecuta(a)}
function ejecuta(a){const{E}=J;MotorMD.accion(E,a);J.cola.push(...E.ev.splice(0));if(a.tipo==='bajar')cierraPregunta();botones();if(E.niebla)avista()}
// Si al andar sale de la niebla un rival que no se veía (o hace rato que no), te paras: con la tecla o la cruceta mantenida te chocarías con él
function avista(nada){   // nada = solo apuntar a los que ya están a la vista
 const{E}=J,L=lider(),V=J.ven,n=E.turno;let nuevo=false;
 for(const u of MotorMD.vivos(E,'enem'))if(MotorMD.seVe(E,L,u.x,u.y)){if(!(n-V.get(u.uid)<12))nuevo=true;V.set(u.uid,n)}
 if(nuevo&&!nada){frena();clearTimeout(tFlecha);J.alto=true}}
function preguntaEscalera(){const{E}=J,p=J.q('.ex-preg'),fin=E.piso>=E.maz.pisos;p.innerHTML=`<p>${E.maz.mundo?'¿Cambiar el decorado?':fin?'¡La salida! ¿Terminar la expedición?':`¿Bajar al piso ${E.piso+1}?`}</p><div><button class="rel oro" data-x="si">${E.maz.mundo?'Cambiar':fin?'Salir':'Bajar'}</button><button class="rel azul" data-x="no">Quedarse</button></div>`;p.hidden=false}
const cierraPregunta=()=>{if(J)J.q('.ex-preg').hidden=true};

// Mochila
function mochila(){
 if(!J||!J.activo||J.panel||J.duda||PiezasMD.hayVentana()||J.E.fin)return;frena();
 const{E}=J,c={};for(const k of E.mochila)c[k]=(c[k]||0)+1;const O=Object.keys(OBJETOS_MD),j=J;
 const fila=([k,n])=>{const d=OBJETOS_MD[k],v=d.ef.revivir?'':d.ef.lanzar?'Lanzar':'Usar';return`<div class="md-fil"><i class="hu">${obj(k)}</i><span><b>${esc(d.n)}${n>1?` <em>x${n}</em>`:''}</b><small>${esc(d.desc)}</small></span>${v?`<button class="rel ${d.ef.lanzar?'rojo':'ver'}" data-v="${k}">${v}</button>`:''}</div>`};
 ventana({t:'Mochila',c:'ex-moc ancha',b:[],tecla:'KeyI',h:`<p class="md-cta">${E.mochila.length} de ${MOCHILA_MAX} objetos · Barriga ${E.barriga} de ${BARRIGA_MAX}</p>${E.mochila.length?Object.entries(c).sort((a,b)=>O.indexOf(a[0])-O.indexOf(b[0])).map(fila).join(''):'<p>No llevas nada. Los objetos del suelo se recogen al pisarlos.</p>'}`}).then(k=>{if(k&&J===j)intenta({tipo:'objeto',i:E.mochila.indexOf(k)})})}

// Menú: misiones, mensajes, controles, ajustes y abandonar
const TECLAS=[['Flechas o WASD','Mover. Dos a la vez, o Q E Z C, para las diagonales'],['Mayús','Mantener para ver las casillas y girar sin moverte'],['Espacio','Atacar'],['1 a 4','Tus ataques'],['X','Esperar un turno'],['Intro','Bajar por la escalera'],['I','Mochila'],['G','Dejar las casillas a la vista'],['Ratón','Mantener pulsado para andar hacia allí. Sobre un rival de al lado, le pegas']];
const DEDOS=[['Cruceta','Mover. Puedes deslizar el dedo de una flecha a otra. En el centro, esperas un turno'],['Girar','Encendido, ves las casillas y miras hacia otro lado sin moverte'],['Atacar','Un golpe normal al de delante. No gasta PP'],['Tus ataques','El número de la esquina dice cuánto le afecta al rival: x2 es el doble'],['Bajar','Se enciende al pisar la escalera'],['Minimapa','Tócalo para verlo más transparente']];
async function menu(){
 if(!J||J.panel||J.duda||PiezasMD.hayVentana())return;frena();const{E}=J,j=J,mundo=E.maz.mundo,tactil=matchMedia('(pointer:coarse)').matches;
 const mis=(E.misiones||[]).map(m=>{const c=esc((E.D.esp[m.cliente]||{}).nombre||''),t=m.tipo==='rescate'?`Rescata a ${c}`:m.tipo==='entrega'?`Lleva ${esc(OBJETOS_MD[m.obj].n)} a ${c}`:`Derrota a ${m.n} enemigos`;return`<li class="${m.hecho?'si':''}">${ic(m.tipo,1.5)}<span>${t}<small>${m.hecho?'¡Cumplida!':m.tipo==='derrotar'?`Llevas ${m.prog||0} de ${m.n}`:'En el piso '+m.piso}</small></span></li>`}).join('');
 const v=await ventana({t:mundo?'Mundo de Pruebas':`${esc(E.maz.nombre)}, piso ${E.piso}`,c:'ex-menu',b:[],h:`${mis&&!mundo?`<h4>Tus misiones aquí</h4><ul class="ex-mis">${mis}</ul>`:''}<div class="ex-ops"><button class="rel oro" data-v="">Seguir jugando</button><button class="rel azul" data-v="reg">Últimos mensajes</button><button class="rel azul" data-v="teclas">Controles</button><button class="rel azul" data-v="ajustes">Ajustes</button><button class="rel rojo" data-v="salir">${mundo?'Salir al campamento':'Abandonar'}</button></div>`});
 if(J!==j)return;
 if(v==='reg')ventana({t:'Últimos mensajes',c:'ex-reg',b:[],h:J.reg.length?J.reg.slice(-40).map(m=>`<p>${m}</p>`).join(''):'<p>Todavía no ha pasado nada.</p>',alPoner:V=>{const d=V.querySelector('.md-vq');d.scrollTop=d.scrollHeight}});
 if(v==='teclas')ventana({t:'Controles',b:[],h:`<dl class="ex-tec">${(tactil?DEDOS:TECLAS).map(([k,d])=>`<dt>${k}</dt><dd>${d}</dd>`).join('')}</dl>`});
 if(v==='ajustes')Ajustes.abre('mazmorra');
 if(v==='salir'){if(mundo)return acaba();if(await pregunta('¿Abandonar la expedición?','Conservas la experiencia, los objetos y los Pokémon que se han unido.','Abandonar','rojo')&&J===j){E.fin='abandono';acaba()}}}

// ================= TECLADO =================
const FLECHAS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]};
const DIAG={KeyQ:5,KeyE:3,KeyZ:7,KeyC:1,Numpad7:5,Numpad8:4,Numpad9:3,Numpad4:6,Numpad6:2,Numpad1:7,Numpad2:0,Numpad3:1};
const pulsadas=new Set();let tFlecha=null;
const dirDe=(dx,dy)=>MotorMD.DIRS.findIndex(d=>d[0]===dx&&d[1]===dy);
function teclaAbajo(ev){
 if(!J||!J.activo||document.body.dataset.modo!=='mazmorra'||/INPUT|TEXTAREA|SELECT/.test((ev.target||{}).tagName||''))return;
 if(J.panel||PiezasMD.hayVentana()||document.querySelector('#aj.on')||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 const c=ev.code;
 if(!ev.repeat)J.alto=false;else if(J.alto&&(FLECHAS[c]||DIAG[c]!=null)){ev.preventDefault();return}   // parado por avista(): hay que volver a pulsar
 if(c==='KeyP'&&J.E.maz.mundo){abrePruebas();return}
 if(c==='ShiftLeft'||c==='ShiftRight'){J.shift=true;return}
 // En Windows, Mayús + teclado numérico llega sin Mayús y como si fuera Inicio, AvPág...: se detecta aparte
 const girar=ev.shiftKey||J.girar||(/^Numpad\d$/.test(c)&&!/\d/.test(ev.key)&&ev.getModifierState('NumLock'));
 if(c==='KeyG'){if(!ev.repeat)J.rejilla=!J.rejilla;return}
 if(FLECHAS[c]&&girar){   // apuntando: gira al momento y NO se deshace al soltar, así la diagonal se queda puesta
  ev.preventDefault();clearTimeout(tFlecha);if(ev.repeat)return;pulsadas.add(c);
  let dx=0,dy=0;for(const k of pulsadas){dx+=FLECHAS[k][0];dy+=FLECHAS[k][1]}
  dx=Math.sign(dx);dy=Math.sign(dy);if(dx||dy)intenta({tipo:'girar',dir:dirDe(dx,dy)});return}
 if(FLECHAS[c]){ev.preventDefault();pulsadas.add(c);clearTimeout(tFlecha);
  const tocadas=new Set(pulsadas);   // se espera un momento por si se pulsa otra flecha (diagonal)
  tFlecha=setTimeout(()=>{let dx=0,dy=0;for(const k of new Set([...tocadas,...pulsadas])){dx+=FLECHAS[k][0];dy+=FLECHAS[k][1]}
   dx=Math.sign(dx);dy=Math.sign(dy);if(dx||dy)intenta({tipo:'mover',dir:dirDe(dx,dy)})},ev.repeat?0:45);return}
 if(DIAG[c]!=null){ev.preventDefault();intenta({tipo:girar?'girar':'mover',dir:DIAG[c]});return}
 if(c==='Space'){ev.preventDefault();intenta({tipo:'atacar'});return}
 if(/^Digit[1-4]$/.test(c)){intenta({tipo:'mov',i:+c.slice(5)-1});return}
 if(c==='KeyI'){mochila();return}
 if(c==='KeyX'||c==='Numpad5'||c==='Period'){intenta({tipo:'esperar'});return}
 if(c==='Enter'||c==='NumpadEnter'){if(J.E.enEscalera){ev.preventDefault();intenta({tipo:'bajar'})}return}
 if(c==='Escape'){ev.preventDefault();if(!J.q('.ex-preg').hidden)cierraPregunta();else menu()}}
function teclaArriba(ev){pulsadas.delete(ev.code);if(J&&(ev.code==='ShiftLeft'||ev.code==='ShiftRight'))J.shift=false}
function sueltaTodo(){pulsadas.clear();if(J){J.shift=false;frena()}}   // al cambiar de ventana no se queda nada pulsado

// ================= MUNDO DE PRUEBAS =================
function abrePruebas(){
 if(!J||!J.activo||J.panel||PiezasMD.hayVentana())return;if(ocupado()){J.luego=abrePruebas;return}
 cierraPregunta();frena();pulsadas.clear();J.panel=true;const{E}=J,j=J;
 PanelPruebas.abre({E,raiz:CASA(),cierra:()=>{if(J===j){J.panel=false;botones()}},listo:otro=>{
  if(J!==j)return;J.panel=false;if(otro==='deco')suelo();else if(otro){para();O.rehace();return}
  for(const u of E.unidades){faltaSprite(u.id);Object.assign(vis(u),{x:u.x,y:u.y,hp:u.hp,dir:u.dir,est:u.est?u.est.k:null,vol:u._vi||'',forma:u.forma||null})}
  J.cam=null;J.barriga=E.barriga;J.cola.push(...E.ev.splice(0));J.eqK='';hud();botones()}})}

// ================= REPRODUCCIÓN DE LO QUE PASA =================
function anim(v,a){if(v.anim!==a){v.anim=a;v.at=0}}
// Mensajes: los últimos se ven un rato encima del mapa; todos quedan en el menú
function msg(s){if(!J)return;const e=emojis(s)[0],t=(e?icono(e)+' ':'')+esc(sinEmoji(s));J.reg.push(t);if(J.reg.length>120)J.reg.splice(0,40);
 const c=J.q('.ex-msg'),d=document.createElement('p');d.innerHTML=t;c.append(d);while(c.children.length>(ANCHO.matches?7:3))c.firstChild.remove();c.classList.add('on');clearTimeout(J.tm);const j=J;J.tm=setTimeout(()=>{if(J===j)c.classList.remove('on')},4200)}
// Un emoji de los datos → el dibujo del objeto si lo tiene, o el emoji pasado a píxeles
const icono=e=>DE[e]?obj(DE[e],1):e==='📋'?ic('gremio',1.5):emojiHTML(e);
function flota(x,y,s,c,grande){const e=emojis(s)[0];J.textos.push({x,y,s:sinEmoji(s),ic:e||null,c,t:0,g:grande})}
// El dibujo del piso. Si el decorado se mueve (los tilesets nuestros: tiles-capas.js) y está apagado, se pinta parado una sola vez
const seMueve=()=>ajuste('md-vivo',true)&&CALIDAD.modo!=='baja'&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
function suelo(){
 const E=J.E,j=J,M=E.mapa;TilesMD.pintarPiso(M,E.maz.tileset).then(c=>{if(J!==j||E.mapa!==M)return;
  J.mueve=seMueve();J.vivo=!!c.anima&&J.mueve;
  if(c.anima&&!J.vivo)c.anima(c.getContext('2d'),0,0,0,c.width,c.height,true);J.pisoC=c})}
function empezar(e){
 const u=e.u!=null?uDe(e.u):null,v=u?vis(u):null;
 if(typeof Sonido!=='undefined')Sonido.md(e);   // js/sonido/enganche.js
 switch(e.k){
  case 'piso':{
   const E=J.E,j=J;J.pisoC=null;J.niebla=null;J.tapado=true;J.vis={};J.trampas=new Set(E.trampas.filter(t=>t.vista).map(t=>t.x+','+t.y));J.efectos=[];J.textos=[];J.cam=null;frena();
   suelo();
   for(const w of E.unidades)vis(w);if(E.niebla)avista(true);
   cartel(esc(E.maz.nombre),E.maz.mundo?'Prueba lo que quieras':'Piso '+e.piso);J.eqK='';msg(E.maz.mundo?E.maz.nombre:`${E.maz.nombre}, piso ${e.piso}`);hud();
   return{dur:1.5};
  }
  case 'mov':{   // todos los movimientos seguidos se animan a la vez
   const grupo=[e],ya=new Set([e.u]);
   while(J.cola.length&&J.cola[0].k==='mov'&&!ya.has(J.cola[0].u)){const m=J.cola.shift();ya.add(m.u);grupo.push(m)}
   const vs=grupo.map(m=>{const w=vis(uDe(m.u));w.dir=m.dir;anim(w,'Walk');return{w,x0:w.x,y0:w.y,x1:m.a[0],y1:m.a[1]}});
   return{dur:.13,paso:p=>{for(const o of vs){o.w.x=o.x0+(o.x1-o.x0)*p;o.w.y=o.y0+(o.y1-o.y0)*p}},
    fin:()=>{for(const o of vs){o.w.x=o.x1;o.w.y=o.y1}}};
  }
  case 'desliza':{   // lanzado o cambiado de sitio: todos los seguidos se mueven a la vez
   const grupo=[e];while(J.cola.length&&J.cola[0].k==='desliza')grupo.push(J.cola.shift());
   const vs=grupo.map(m=>{const w=vis(uDe(m.u));return{w,x0:w.x,y0:w.y,x1:m.a[0],y1:m.a[1]}});
   return{dur:.22,paso:p=>{const q=1-(1-p)*(1-p);for(const o of vs){o.w.x=o.x0+(o.x1-o.x0)*q;o.w.y=o.y0+(o.y1-o.y0)*q;o.w.oy=-Math.sin(p*Math.PI)*.35}},
    fin:()=>{for(const o of vs){o.w.x=o.x1;o.w.y=o.y1;o.w.oy=0}}};
  }
  case 'vol':if(v)v.vol=e.s;return null;
  case 'inv':if(v)v.alfa=e.on?.22:1;return e.on?{dur:.2}:null;   // escondido (Excavar, Vuelo...)
  case 'forma':if(v){faltaSprite(e.id);v.forma=e.id===u.id?null:e.id;J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#f0abfc',t:0,dur:.45})}return{dur:.3};
  case 'campo':J.campo={l:e.l,cl:e.cl,te:e.te};hud();return null;
  case 'puas':J.puas=e.l;return null;
  case 'vuelve':if(v){Object.assign(v,{muerto:false,alfa:1,hp:e.hp,x:e.a[0],y:e.a[1],flash:.6,est:null,vol:''})}hud();return{dur:.3};
  case 'gira':if(v)v.dir=e.dir;return null;
  case 'msg':msg(e.s);return null;
  case 'ps':if(v)v.hp=e.hp;hud();return null;
  case 'texto':if(v&&!oculto(u,v)){flota(v.x,v.y,e.s,e.c,e.g);if(e.inm)GolpesMD.noAfecta(J,v)}return null;
  case 'cura':if(v){v.hp=e.hp;if(!oculto(u,v))flota(v.x,v.y,'+'+e.d,'#7dff8a')}hud();return null;
  case 'nivel':if(v){v.hp=e.hp;flota(v.x,v.y,'¡Nivel '+e.nivel+'!','#ffe36b',1);J.efectos.push({k:'sube',v,x0:v.x,y0:v.y,c:'#ffe36b',t:0,dur:.8})}hud();return null;
  case 'nuevo':if(u)vis(u);return null;
  case 'barriga':J.barriga=e.v;hud();return null;
  case 'jefe':J.jefe=e.u;if(v){v.flash=.8}cartel(esc(u?u.nombre:'Jefe'),'¡Combate contra el jefe!',1);hud();return{dur:1.7};
  case 'dinero':J.dinero=e.v;hud();return null;
  case 'estado':if(v)v.est=e.e;hud();return null;
  case 'trampa':J.trampas.add(e.x+','+e.y);frena();J.efectos.push({k:'golpe',x0:e.x,y0:e.y,c:'#c79bff',t:0,dur:.3});return{dur:.25};
  case 'tele':if(v){J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#a5b4fc',t:0,dur:.45});v.x=e.a[0];v.y=e.a[1];J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#a5b4fc',t:0,dur:.45})}return{dur:.35};
  case 'mochila':botones();return null;
  case 'lanza':{if(v)v.dir=e.dir;if(e.da!=null)vis(uDe(e.da)).rev=.9;if(v)anim(v,'Attack');J.efectos.push({k:'lanza',x0:v?v.x:0,y0:v?v.y:0,x1:e.a[0],y1:e.a[1],ic:e.icono,t:0,dur:.3});
   return{dur:.3,fin:()=>v&&anim(v,'Idle')}}
  case 'recluta':if(v){v.muerto=false;v.alfa=1;v.hp=e.hp;v.flash=.6;flota(v.x,v.y,'¡Se une!','#ffe36b',1);J.efectos.push({k:'sube',v,x0:v.x,y0:v.y,c:'#8fe4ff',t:0,dur:.8})}J.eqK='';hud();return null;
  case 'escalera':frena();preguntaEscalera();return null;
  case 'ataque':{
   if(!v)return null;v.dir=e.dir;v.rev=.9;anim(v,e.cat==='spe'?'Shoot':'Attack');
   // Busca a quién le da (siguiente evento de daño o de texto) para dibujar el efecto hasta él
   let sig=null;for(const x of J.cola){if(x.k==='ataque')break;if((x.k==='dano'||x.k==='texto')&&x.u!==e.u){sig=x;break}}
   const recto=!!e.fin,b=recto?(e.obj!=null?uDe(e.obj):null):sig&&uDe(sig.u),vb=b&&vis(b);
   const col=(e.t&&TCOL[e.t])||'#f8fafc',[dx,dy]=MotorMD.DIRS[e.dir];
   for(const x of J.saltos||[])if(x.v===v){x.fin();x.ya=true}
   const dn=recto&&e.obj!=null&&J.cola.find(x=>x.k==='ataque'||x.k==='dano'),crit=!!dn&&dn.k==='dano'&&dn.u===e.obj&&dn.cr&&J.cola.length<=24;
   const corta=(a,toca)=>{if(!crit||!(toca<a.dur))return a;   // el crítico se congela justo al tocar, no al acabar el ataque
    return{dur:toca,paso:p=>a.paso(p*toca/a.dur),fin:()=>{(J.saltos=J.saltos||[]).push({v,t:toca,dur:a.dur,paso:a.paso,fin:a.fin})}}};
   const lejos=e.alc==='proyectil'||e.alc==='rayo',A=typeof ANIM_MD!=='undefined'&&ANIM_MD[e.key];
   // Punto final: el rival, la última casilla libre o el borde de la pared que lo corta
   const borde=e.pared?(dx&&dy?.5:.62):0,x1=vb?vb.x:recto?e.fin[0]+dx*borde:v.x+dx,y1=vb?vb.y:recto?e.fin[1]+dy*borde:v.y+dy;
   const lanzada=e.alc==='frente'?Math.max(Math.abs(x1-v.x),Math.abs(y1-v.y)):1;   // ataques con prioridad: se lanza hasta el rival (2 casillas)
   if(e.pared)J.efectos.push({k:'muro',x0:x1,y0:y1,dx,dy,t:-(A?A.llega??A.golpe:lejos?.3:.12),dur:.4});
   if(A){   // animación propia del ataque (js/mazmorra/animaciones/)
    const objs=[],dado=new Set();   // ataques de sala: todos a los que alcanza (una vez cada uno)
    if(!recto)for(const x of J.cola){if(x.k==='ataque')break;if((x.k==='dano'||x.k==='texto'||x.k==='estado')&&x.u!==e.u&&!dado.has(x.u)){dado.add(x.u);const w=uDe(x.u);if(w)objs.push([vis(w).x,vis(w).y])}}
    J.efectos.push({k:'anim',a:A,objs,x0:v.x,y0:v.y,x1,y1,dx,dy,nv:e.nv||1,hay:!!vb,pared:!!e.pared,t:0,dur:A.dur});
    const salto=lanzada>1&&vb?lanzada-.62:Math.min(A.salto??.38,e.pared?.38:1);   // cuánto se lanza el cuerpo hacia delante (en casillas)
    return corta({dur:A.golpe,paso:p=>{if(e.alc==='frente'){const s=Math.sin(p*Math.PI)*salto;v.ox=dx*s;v.oy=dy*s}},fin:()=>{v.ox=v.oy=0;anim(v,'Idle')}},A.llega??A.golpe);
   }
   if(lejos)J.efectos.push({k:e.alc,x0:v.x,y0:v.y,x1,y1,c:col,t:0,dur:.32});
   else if(e.alc==='sala')J.efectos.push({k:'sala',x0:v.x,y0:v.y,c:col,t:0,dur:.4});
   else if(e.alc==='yo')J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:col,t:0,dur:.45});
   return corta({dur:lejos?.34:e.alc==='sala'?.4:.26,paso:p=>{if(!lejos&&e.alc!=='yo'&&e.alc!=='sala'){const s=Math.sin(p*Math.PI)*(lanzada>1&&vb?lanzada-.62:.38);v.ox=dx*s;v.oy=dy*s}},
    fin:()=>{v.ox=v.oy=0;anim(v,'Idle')}},lejos?.3:.13);
  }
  case 'dano':{
   if(!v)return null;
   if(e.atq&&e.cr&&!e.listo&&J.cola.length<=24){GolpesMD.congela(J,e.de,e.u,e.dx,e.dy);J.cola.unshift({...e,listo:true});return null}   // crítico: primero la congelación; al soltarse, el golpe
   v.hp=e.hp;if(e.atq)v.rev=.9;hud();let dur=.2;const flojo=e.atq&&e.ef<1&&!e.cr;v.flash=flojo?.1:.25;if(!flojo)anim(v,'Hurt');   // poco eficaz: casi ni se inmuta
   if(e.atq)dur=GolpesMD.golpe(J,v,u.bando==='eq',e);   // golpe de un ataque: se ve según su eficacia (mazmorra/golpes-md.js)
   else if(!oculto(u,v)){J.temblor=Math.max(J.temblor||0,.14);flota(v.x,v.y,'-'+e.d,u.bando==='eq'?'#ff9f9f':'#ffffff');J.efectos.push({k:'golpe',x0:v.x,y0:v.y,c:'#ffffff',t:0,dur:.22})}   // veneno, trampas, hambre...
   if(u.lider)frena();
   return{dur,fin:()=>anim(v,'Idle')};
  }
  case 'cae':if(!v)return null;anim(v,'Hurt');return{dur:.45,paso:p=>{v.alfa=1-p},fin:()=>{v.muerto=true;if(J){J.eqK='';hud()}}};
  case 'fin':frena();return{dur:1.1,fin:acaba};
 }
 return null}
// El cartel negro al entrar en un piso, y el del jefe. Se quita solo (en dibujar) cuando pasa su tiempo y el suelo ya está pintado
function cartel(t,s,jefe){const b=J.q('.ex-ban');b.querySelector('h3').innerHTML=t;b.querySelector('p').innerHTML=s;b.classList.toggle('jefe',!!jefe);b.classList.add('on');J.ban=jefe?1.35:1.2}
// Con un crítico el ataque se corta en el momento de tocar y el cuerpo termina su salto por su cuenta, sin frenar el golpe
function sigueSalto(dt){
 for(const s of J.saltos||[]){s.t+=dt;const p=Math.min(1,s.t/s.dur);s.paso(p);if(p>=1){s.fin();s.ya=true}}
 J.saltos=(J.saltos||[]).filter(s=>!s.ya)}
function avanzar(dt){
 sigueSalto(dt);if(GolpesMD.congelado(J))return;
 const rapido=J.cola.length>24?3:J.cola.length>10?1.8:1;dt*=rapido;
 let n=0;while(!J.actual&&J.cola.length&&!GolpesMD.congelado(J)&&n++<300){const a=empezar(J.cola.shift());if(a){a.t=0;J.actual=a}}
 if(J.actual){const a=J.actual;a.t+=dt;a.paso&&a.paso(Math.min(1,a.t/a.dur));if(a.t>=a.dur){J.actual=null;a.fin&&a.fin()}}
 if(!J||!J.activo)return;
 if(!ocupado()&&J.pend){const p=J.pend;J.pend=null;ejecuta(p)}
 if(!ocupado()&&J.luego){const f=J.luego;J.luego=null;f()}}

// ================= MARCADOR =================
const colorPS=p=>p<.25?'#ff5a5a':p<.5?'#ffcb3d':'#5fd96a';
function hud(){
 const{E,q}=J,mundo=E.maz.mundo,bar=J.barriga??E.barriga,B=q('.ex-bar');
 q('.ex-pis b').textContent=mundo?'Pruebas':'Piso '+E.piso;q('.ex-pis small').textContent=mundo?'No se guarda':E.maz.nombre;
 B.querySelector('.md-ba').style.cssText=`--q:${bar/BARRIGA_MAX};--v:${bar<=20?'#ff5a5a':bar<=40?'#ffcb3d':'#ff9a4a'}`;B.querySelector('b').textContent=bar;B.classList.toggle('mal',bar<=20);B.setAttribute('aria-label',`Barriga: ${bar} de ${BARRIGA_MAX}`);
 q('.ex-din b').textContent=J.dinero??E.dinero;
 // El equipo: primero los que siguen en pie
 const L=[...E.equipo.filter(u=>!vis(u).muerto),...E.equipo.filter(u=>vis(u).muerto)].slice(0,4),K=L.map(u=>u.uid+'.'+u.id).join();
 if(J.eqK!==K){J.eqK=K;q('.ex-eq').innerHTML=L.map(u=>`<div class="ex-p${u.lider?' lid':''}">${retrato(u.id)}<span class="no">${esc(u.nombre)}</span><span class="nv"></span><i class="md-ba"></i><span class="ps"></span><span class="es"></span></div>`).join('')}
 [...q('.ex-eq').children].forEach((d,i)=>{const u=L[i],v=vis(u),h=v.muerto?0:Math.max(0,Math.round(v.hp)),p=h/u.st.hp,s=(v.est||'')+'|'+(v.vol||'');d.classList.toggle('ko',!!v.muerto);
  d.querySelector('.nv').textContent='Nv '+u.nivel;d.querySelector('.md-ba').style.cssText=`--q:${Math.min(1,p)};--v:${colorPS(p)}`;d.querySelector('.ps').innerHTML=v.muerto?'Debilitado':`${h}<small>/${u.st.hp}</small>`;
  const e=d.querySelector('.es');if(e._s!==s){e._s=s;e.innerHTML=v.est&&ESTADOS_MD[v.est]?`<b title="${ESTADOS_MD[v.est].n}">${obj(v.est==='tox'?'tox':v.est,1)}</b>`:''}});
 // El jefe
 const j=J.jefe&&E.unidades.find(u=>u.uid===J.jefe),D=q('.ex-jefe'),ve=!!j&&J.vis[j.uid]&&!J.vis[j.uid].muerto&&j.bando==='enem';D.hidden=!ve;
 if(ve){const p=Math.max(0,J.vis[j.uid].hp)/j.st.hp;if(!D.firstChild)D.innerHTML=`${obj('jefe',1.5)}<b>${esc(j.nombre)}</b><small>Nv ${j.nivel}</small><i class="md-ba"></i>`;D.querySelector('.md-ba').style.cssText=`--q:${p};--v:#ff5a5a`}
 const c=J.campo&&J.campo.l.length?J.campo.l.map(s=>`<span>${(e=>e?icono(e):'')(emojis(s)[0])}${esc(sinEmoji(s))}</span>`).join(''):'';if(J.camK!==c){J.camK=c;q('.ex-cam').innerHTML=c}}

// ================= DIBUJO =================
function bucle(ahora){
 if(!J||!J.activo)return;
 if(document.body.dataset.modo!=='mazmorra'||!J.R.isConnected){para();return}
 const dt=Math.min(.05,(ahora-(J.tAnt||ahora))/1000);J.tAnt=ahora;
 GolpesMD.avanzaCritico(J,dt);
 let d=dt;if(GolpesMD.congelado(J))d=0;else if(J.pausa>0){J.pausa-=dt;d=dt*.05}   // pausa muy corta al dar un golpe fuerte
 requestAnimationFrame(bucle);   // se pide antes: si algo falla, la partida sigue en vez de quedarse congelada
 try{avanzar(d)}catch(e){console.error('Mazmorra:',e);if(J)J.actual=null}
 if(J&&J.activo)dibujar(d)}
// Cuántos píxeles de la pantalla ocupa cada píxel del dibujo (siempre un número entero: así todos salen iguales)
function escala(w,h){const k={cerca:.8,normal:1,lejos:1.3}[ajuste('md-zoom','normal')]||1,n=ANCHO.matches?19:GIRADO.matches?15:9,m=ANCHO.matches?10:GIRADO.matches?7.5:8;return Math.max(1,Math.round(Math.min(w/(T*n*k),h/(T*m*k))))}
// ---- Niebla (niebla.js). La que ve el líder mientras se mueve: por eso va con su sitio en la pantalla y no con el del motor ----
function niebla(dt,vl){
 const{E}=J;if(!E.niebla)return J.niebla=null;
 const t=E.maz.tileset;if(!J.niebla||J.niebla.mapa!==E.mapa||J.niebla.t!==t){J.niebla=NieblaMD.crea(E.mapa,TilesMD.TILESETS[t].niebla);J.niebla.t=t}
 if(!J.tapado)J.niebla.avanza(dt,E.vistos,vl.x,vl.y,!J.mueve);
 return J.niebla}
// ¿Lo tapa la niebla? Tu equipo se ve siempre, y el que ataca o recibe un golpe (rev) se descubre un momento. A quien hay que rescatar se le sigue viendo una vez encontrado
const oculto=(u,v)=>!!J.niebla&&u.bando!=='eq'&&!(v.rev>0)&&!(u.bando==='cliente'&&J.E.vistos[u.y*J.E.mapa.ancho+u.x])&&!J.niebla.ve(v.x,v.y);
function asoma(u,v,dt){v.rev=Math.max(0,(v.rev||0)-dt);const o=oculto(u,v);v.luz=v.luz==null?+!o:Math.max(0,Math.min(1,v.luz+(o?-dt/.25:dt/.12)));return v.luz>0}   // aparece y desaparece poco a poco
function dibujar(dt){
 const{cv,g,E}=J,d=window.devicePixelRatio||1,w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||!h)return;
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;for(const b of J.q('.ex-atq').children)b._k='';botones()}
 if(J.ban!=null&&(J.ban-=dt)<=0&&J.pisoC){J.ban=null;J.tapado=false;J.q('.ex-ban').classList.remove('on')}
 const z=escala(w,h);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#07061a';g.fillRect(0,0,w,h);
 const L=lider(),vl=vis(L),cx=(vl.x+.5)*T,cy=(vl.y+.5)*T;
 J.cam=J.cam?{x:J.cam.x+(cx-J.cam.x)*Math.min(1,dt*12),y:J.cam.y+(cy-J.cam.y)*Math.min(1,dt*12)}:{x:cx,y:cy};
 const mx=w/z/2,my=h/z/2,MW=E.mapa.ancho*T,MH=E.mapa.alto*T;   // la cámara no se sale del mapa
 J.cam.x=MW>mx*2?Math.max(mx,Math.min(MW-mx,J.cam.x)):MW/2;J.cam.y=MH>my*2?Math.max(my,Math.min(MH-my,J.cam.y)):MH/2;
 J.temblor=Math.max(0,(J.temblor||0)-dt);const tb=J.temblor>0?J.temblor*10:0,sx=(Math.random()-.5)*tb,sy=(Math.random()-.5)*tb;   // temblor al golpear
 const K=GolpesMD.camara(J),zz=z*K.zoom,pv=J.crit&&J.vis[J.crit.a],px=pv?(pv.x+.5)*T:J.cam.x,py=pv?(pv.y+.5)*T:J.cam.y;J.z=zz;   // zoom del crítico: el rival no se mueve de su sitio
 const X0=Math.round(w/2-(J.cam.x+sx)*z+px*(z-zz)+K.x),Y0=Math.round(h/2-(J.cam.y+sy)*z+py*(z-zz)+K.y);J.vista={z:zz,x:X0,y:Y0};
 g.setTransform(zz,0,0,zz,X0,Y0);g.imageSmoothingEnabled=false;
 if(J.pisoC){g.drawImage(J.pisoC,0,0);if(J.vivo)J.pisoC.anima(g,J.reloj||0,-X0/zz-1,-Y0/zz-1,(w-X0)/zz+1,(h-Y0)/zz+1)}
 const apunta=J.shift||J.girar||J.rejilla;J.reloj=(J.reloj||0)+dt;
 if(apunta)cuadricula(g,mx,my);
 if(E.mapa.letreros)letreros(g);
 // La niebla deja ver el suelo y las paredes, pero la escalera, los objetos y las trampas no salen hasta que se descubren
 const es=E.mapa.escalera,visto=(x,y)=>!E.niebla||!!E.vistos[y*E.mapa.ancho+x];if(visto(es.x,es.y))escalera(g,es.x*T,es.y*T);
 for(const t of E.trampas)if(J.trampas.has(t.x+','+t.y)&&visto(t.x,t.y))pinta(g,'t-'+t.k,t.x*T+12,t.y*T+12);
 for(const[x,y,k,n]of J.puas||[])if(visto(x,y))puas(g,x*T,y*T,k,n);
 for(const o of E.objetos)if(visto(o.x,o.y)){sombra(g,o.x*T+12,o.y*T+19,7,2,.32);pinta(g,o.k,o.x*T+12,o.y*T+11)}
 // Pokémon (ordenados por altura) y, encima, el tiempo y la niebla
 const N=niebla(dt,vl),cubre=()=>{tiempo(g,mx,my);if(N)N.pinta(g,-X0/zz,-Y0/zz,(w-X0)/zz,(h-Y0)/zz)};
 const lista=E.unidades.concat(E.equipo.filter(u=>!E.unidades.includes(u))).filter(u=>J.vis[u.uid]&&!J.vis[u.uid].muerto&&asoma(u,J.vis[u.uid],dt)).sort((a,b)=>J.vis[a.uid].y-J.vis[b.uid].y);
 if(GolpesMD.oscuro(J)){   // crítico: un instante con todo más oscuro menos el que pega y el que recibe
  const dos=lista.filter(u=>u.uid===J.crit.de||u.uid===J.crit.a);for(const u of lista)if(!dos.includes(u))pokemon(g,u,J.vis[u.uid],dt);cubre();
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${GOLPES.critico.velo})`;g.fillRect(0,0,w,h);g.restore();
  for(const u of dos)pokemon(g,u,J.vis[u.uid],dt);
 }else{for(const u of lista)pokemon(g,u,J.vis[u.uid],dt);cubre()}
 for(const u of lista)encima(g,u,J.vis[u.uid],z);
 if(apunta)for(const[x,y,ef]of J.flechas||[])for(let i=0;i<(ef>=4||ef<=.25?2:1);i++)GolpesMD.flecha(g,x,y+i*5,ef>1,GolpesMD.color(ef));
 // Efectos y textos
 for(const f of J.efectos)efecto(g,f,dt);J.efectos=J.efectos.filter(f=>f.t<f.dur);
 g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
 for(const t of J.textos){t.t+=dt;if(t.golpe){GolpesMD.numero(g,t,(t.x+.5)*T,(t.y+.5)*T);continue}
  const a=Math.max(0,1-Math.max(0,t.t-.7)/.3),x=Math.round((t.x+.5)*T),y=Math.round((t.y+.5)*T-14-t.t*14);g.globalAlpha=a;g.font=`${t.g?14:11}px ${LETRA}`;
  let X=x;if(t.ic){const an=g.measureText(t.s).width,m=mini(t.ic);X=x+6;g.drawImage(m,X-an/2-13,y-10,11,11)}
  g.lineWidth=3;g.strokeStyle=NEGRO;g.strokeText(t.s,X,y);g.fillStyle=t.c;g.fillText(t.s,X,y)}
 g.globalAlpha=1;J.textos=J.textos.filter(t=>t.t<(t.dur||1));g.setTransform(1,0,0,1,0,0);
 minimapa()}

// ---- Formas a píxeles ----
function sombra(g,x,y,rx,ry,a=.3){g.fillStyle=`rgba(12,8,34,${a})`;x=Math.round(x);y=Math.round(y);for(let j=-ry;j<=ry;j++){const m=Math.round(rx*Math.sqrt(1-j*j/(ry*ry+.7)));g.fillRect(x-m,y+j,2*m,1)}}
function aro(g,x,y,rx,ry,gr,c){x=Math.round(x);y=Math.round(y);g.fillStyle=c;const m=(j,a,b)=>Math.abs(j)>b?-1:a*Math.sqrt(1-j*j/(b*b+.3)),R=Math.ceil(ry);for(let j=-R;j<=R;j++){const o=Math.round(m(j,rx,ry)),i=Math.round(m(j,rx-gr,ry-gr*ry/rx));if(o<0)continue;if(i<=0)g.fillRect(x-o,y+j,2*o+1,1);else{g.fillRect(x-o,y+j,o-i,1);g.fillRect(x+i+1,y+j,o-i,1)}}}
// Anillo de un píxel de grueso, sin huecos: cada fila llega hasta donde empieza la siguiente
function anillo(g,x,y,rx,ry,c){x=Math.round(x);y=Math.round(y);g.fillStyle=c;const m=j=>Math.abs(j)>ry?0:Math.round(rx*Math.sqrt(1-j*j/(ry*ry+1)));for(let j=-ry;j<=ry;j++){const o=m(j),i=m(Math.abs(j)+1),n=Math.max(1,o-i);g.fillRect(x-o,y+j,n,1);g.fillRect(x+o-n,y+j,n,1)}}
function disco(g,x,y,r,c){x=Math.round(x);y=Math.round(y);g.fillStyle=c;for(let j=-r;j<=r;j++){const m=Math.round(Math.sqrt(Math.max(0,r*r+r*.8-j*j)));g.fillRect(x-m,y+j,2*m+1,1)}}
// Flecha de hacia dónde mira el líder: una para los lados y otra para las esquinas, giradas
const RECTA=['..x..','.xxx.','xxxxx'],ESQ=['xxxx','.xxx','..xx','...x'];
function flechaDir(g,x,y,dx,dy){const F=dx&&dy?ESQ:RECTA,n=F.length,w=F[0].length;x=Math.round(x);y=Math.round(y);
 const P=[];F.forEach((l,j)=>[...l].forEach((c,i)=>{if(c!=='x')return;let a=i-(w-1)/2,b=j-(n-1)/2;if(dx&&dy){a*=dx;b*=-dy}else if(dy>0)b=-b;else if(dx)[a,b]=[-b*dx,a];P.push([Math.round(a),Math.round(b)])}));
 g.fillStyle=NEGRO;for(const[a,b]of P)g.fillRect(x+a-1,y+b-1,3,3);g.fillStyle='#ffd23f';for(const[a,b]of P)g.fillRect(x+a,y+b,1,1)}
// Un emoji (o el objeto que le toca) en pequeño, para los textos y lo que llevan encima
const minis={};function mini(e){if(minis[e])return minis[e];const k=DE[e];if(!k)return minis[e]=emoji(e,11);const h=PiezasMD.hoja();if(!h.complete||!h.naturalWidth)return emoji(e,11);const c=document.createElement('canvas');c.width=c.height=20;const g=c.getContext('2d');pinta(g,k,10,10);return minis[e]=c}
// Lo que llevan encima de la cabeza: estados, la señal de los clientes y la vida de los muñecos
function encima(g,u,v,z){
 const x=Math.round((v.x+v.ox+.5)*T),y=Math.round((v.y+v.oy+.5)*T),k=Math.max(1,Math.round(z*.55))/z,b=(s,f)=>Math.round(Math.sin(v.at*f)*1.5),alto=J.E.maz.mundo&&u.bando==='enem'?31:19,D=(im,cx,cy)=>g.drawImage(im,cx-im.width*k/2,cy-im.height*k/2,im.width*k,im.height*k);
 if(v.alfa*v.luz<.5)return;
 if(u.bando==='cliente')pinta(g,'aviso',x,y-22+b(0,4));
 const L=[];if(v.est&&ESTADOS_MD[v.est])L.push(estado(v.est));for(const e of emojis(v.vol))L.push(mini(e));if(!L.length)return;const an=11;L.forEach((m,i)=>D(m,x+(i-(L.length-1)/2)*an,y-alto+b(0,3+i)))}
const estados={};function estado(k){if(estados[k])return estados[k];const h=PiezasMD.hoja(),c=document.createElement('canvas');c.width=c.height=20;if(!h.complete||!h.naturalWidth)return c;pinta(c.getContext('2d'),k,10,10);return estados[k]=c}

// Cuadrícula para apuntar: casillas del suelo, las 8 líneas de tiro y, en amarillo, hacia donde miras.
// Amarillo fuerte = 4 casillas (proyectil), suave = hasta 10 (rayo); se corta en las paredes. Esquinas = rival en línea, con el color de tu mejor ataque: naranja súper eficaz, blanco normal, azulado poco eficaz, gris apagado si no le llegas.
function cuadricula(g,mx,my){
 J.flechas=[];const{E}=J,L=lider(),libre=(x,y)=>MotorMD.celda(E,x,y)!==0;
 const xa=Math.floor((J.cam.x-mx)/T)-1,xb=Math.ceil((J.cam.x+mx)/T)+1,ya=Math.floor((J.cam.y-my)/T)-1,yb=Math.ceil((J.cam.y+my)/T)+1;
 const tiros=MotorMD.DIRS.map((_,d)=>MotorMD.trayecto(E,L,{alc:'rayo',soloVe:true},d));
 tiros.forEach((r,d)=>r.casillas.forEach(([x,y],i)=>{const mia=d===L.dir;if(!mia&&i>3)return;
  g.fillStyle=mia?(i<4?'rgba(255,220,71,.45)':'rgba(255,220,71,.2)'):'rgba(255,255,255,.13)';g.fillRect(x*T,y*T,T,T)}));
 g.fillStyle='rgba(255,255,255,.38)';
 for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){if(!libre(x,y))continue;const X=x*T,Y=y*T;
  g.fillRect(X,Y,T,1);g.fillRect(X,Y+1,1,T-1);if(!libre(x+1,y))g.fillRect(X+T,Y,1,T);if(!libre(x,y+1))g.fillRect(X,Y+T,T,1)}
 tiros.forEach((r,d)=>{if(!r.obj)return;const X=r.obj.x*T,Y=r.obj.y*T,n=d===L.dir?2:1,ef=MotorMD.mejorEficacia(E,L,r.obj,d);g.globalAlpha=ef===null?.45:1;g.fillStyle=ef===null?'#94a3b8':GolpesMD.color(ef);
  for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){g.fillRect(X+(a?T-7:1),Y+(b?T-n:1),7,n);g.fillRect(X+(a?T-n:1),Y+(b?T-7:1),n,7)}
  if(ef!==null&&ef!==1&&ef!==0)J.flechas.push([X+T-1,Y-3,ef]);   // se pintan después, encima de los Pokémon
  g.globalAlpha=1})}
// Púas, rocas y redes del suelo (n = capas: más capas, más púas)
function puas(g,X,Y,k,n){
 const p=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)};
 if(k==='red'){g.globalAlpha=.6;for(let i=0;i<9;i++){p('#e2e8f0',4+i*2,4+i*2);p('#e2e8f0',20-i*2,4+i*2)}for(const[x,y,w,h]of[[8,8,9,1],[8,16,9,1],[8,8,1,9],[16,8,1,9]])p('#cbd5e1',x,y,w,h);g.globalAlpha=1;return}
 const[l,c,o]={puas:['#e2e8f0','#94a3b8','#334155'],toxicas:['#e9d5ff','#a855f7','#4c1d95'],rocas:['#d6c3a5','#8b7355','#44382a']}[k],G=k==='rocas'?1:0;
 const S=k==='rocas'?[[4,10],[14,7],[12,16]]:[[5,8],[15,10],[9,16],[17,17],[11,5],[4,14],[19,5]].slice(0,1+n*2);
 for(const[x,y]of S){p('rgba(0,0,0,.3)',x-2-G,y+2,5+G*2);p(o,x-2-G,y+1,5+G*2);p(c,x-1-G,y,3+G*2);p(c,x-1,y-1,2+G);p(l,x-1,y-1-G,1,2+G);p(l,x,y-3-G,1,2+G)}}
// Clima y campo: un tinte suave y unas pocas partículas de píxel por encima del suelo
function tiempo(g,mx,my){
 const c=J.campo;if(!c||!c.cl&&!c.te)return;const x0=Math.floor(J.cam.x-mx)-8,y0=Math.floor(J.cam.y-my)-8,w=mx*2+16,h=my*2+16;
 const tinte=(col)=>{g.fillStyle=col;g.fillRect(x0,y0,w,h)};
 if(c.te)tinte({elec:'rgba(253,224,71,.09)',leaf:'rgba(74,222,128,.1)',mist:'rgba(249,168,212,.12)',psy:'rgba(192,132,252,.12)'}[c.te]);
 if(!c.cl)return;tinte({sun:'rgba(251,191,36,.13)',rain:'rgba(30,58,138,.2)',sand:'rgba(202,138,4,.16)',hail:'rgba(186,230,253,.12)',snow:'rgba(186,230,253,.12)'}[c.cl]);
 if(c.cl==='sun')return;
 const[vx,vy,n]={rain:[-40,260,70],sand:[-150,24,60],hail:[-30,110,45],snow:[-12,32,50]}[c.cl],t=performance.now()/1000,mod=(a,b)=>((a%b)+b)%b;
 for(let i=0;i<n;i++){const a=(i*7919)%997/997,b=(i*104729)%991/991,k=.7+a*.6,x=Math.round(x0+mod(a*w*3+vx*k*t-x0,w)),y=Math.round(y0+mod(b*h*3+vy*k*t-y0,h));
  if(c.cl==='rain'){g.fillStyle=i%3?'#93c5fd':'#dbeafe';g.fillRect(x,y,1,4)}
  else if(c.cl==='sand'){g.fillStyle=i%3?'#fcd34d':'#d6a550';g.fillRect(x,y,i%4?2:3,1)}
  else{g.fillStyle='#fff';g.fillRect(x,y,c.cl==='hail'&&i%2?2:1,c.cl==='hail'&&i%2?2:1)}}}
function letreros(g){   // Mundo de Pruebas: nombre de cada zona, casillas marcadas y distancia o tipo de cada muñeco
 const{E}=J,m=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,20,1);g.fillRect(x,y+19,20,1);g.fillRect(x,y,1,20);g.fillRect(x+19,y,1,20)};
 for(const[x,y]of E.mapa.marcas)m(x*T+2,y*T+2,'#ffe36b');
 g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.strokeStyle=NEGRO;
 for(const l of E.mapa.letreros){g.font=`${l.p?9:16}px ${LETRA}`;g.lineWidth=l.p?2.5:4;
  const x=Math.round((l.x+.5)*T),y=Math.round((l.y+.5)*T+3),s=l.tipo?NT[l.tipo]:sinEmoji(l.s);g.strokeText(s,x,y);g.fillStyle=l.tipo?TCOL[l.tipo]||'#fff':'#fff';g.fillText(s,x,y)}}
function escalera(g,x,y){   // un hueco en el suelo con los escalones hacia abajo y un marco que brilla
 const p=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},on=Math.floor((J.reloj||0)*2.5)%2;
 p('#0d0b22',2,2,20,20);['#d9d2c4','#aea698','#7d776f','#524e52'].forEach((c,i)=>{p(c,3+i,4+i*4,18-i*2,3);p('#f4efe2',3+i,4+i*4,18-i*2,i<2?1:0)});
 const c=on?'#ffe98a':'#ffc53d';p(c,2,1,20,1);p(c,2,22,20,1);p(c,1,2,1,20);p(c,22,2,1,20);p('#fffbe0',1,1,4,1);p('#fffbe0',1,1,1,4);p('#fffbe0',19,22,4,1);p('#fffbe0',22,19,1,4)}
function pokemon(g,u,v,dt){
 v.at+=dt;v.flash=Math.max(0,v.flash-dt);
 const R=GolpesMD.reaccion(v,dt);v.emp=R?[R.x,R.y]:[0,0];const x=(v.x+v.ox+.5)*T+(R?R.x:0)+GolpesMD.vibra(J,u.uid)/(J.z||4),y=(v.y+v.oy+.5)*T+(R?R.y:0);   // R = empujón y parpadeo de un súper eficaz
 const alfa=v.alfa*v.luz;g.globalAlpha=alfa;const jefe=u.jefe&&u.bando==='enem';
 sombra(g,x,y+5,jefe?13:8,jefe?5:3,.34);if(u.bando==='eq')anillo(g,x,y+5,10,4,u.lider?'#ffd23f':'#5fd6ff');
 const sp=J.sp[v.forma||u.id],bucle=v.anim==='Idle'||v.anim==='Walk';
 let f=sp&&SpritesMD.fotograma(sp,v.anim,v.dir,v.at,bucle);
 if(f&&f.fin&&!bucle)f=SpritesMD.fotograma(sp,'Idle',v.dir,v.at,true);
 if(f&&R&&R.blanco)f=GolpesMD.silueta(f);
 const pon=(X,Y,k)=>{g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,X,Y,f.fw*k,f.fh*k);if(v.flash>0){g.globalAlpha=alfa*Math.min(1,v.flash*4)*.6;g.globalCompositeOperation='lighter';g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,X,Y,f.fw*k,f.fh*k);g.globalCompositeOperation='source-over'}};
 if(f&&jefe){const k=1.5;g.globalAlpha=alfa*(.4+Math.sin(v.at*3)*.18);anillo(g,x,y+5,17,7,'#a6f7a0');anillo(g,x,y+5,15,6,'#e2ffd8');g.globalAlpha=alfa;pon(Math.round(x-f.fw*k/2),Math.round(y+4-f.fh*k/2-f.fh*(k-1)/3),k)}   // el jefe se ve más grande y con aura
 else if(f)pon(Math.round(x-f.fw/2),Math.round(y-f.fh/2),1);
 else{   // sin sprite de PMDCollab: el de la PokéAPI
  const id=v.forma||u.id;let im=J.fallback[id];if(!im){im=J.fallback[id]=new Image();im.src=SPR+id+'.png'}
  if(im.complete&&im.naturalWidth)g.drawImage(im,Math.round(x-16),Math.round(y-22),32,32);else disco(g,x,y-2,7,TCOL[u.tipos[0]]||'#fff')}
 g.globalAlpha=alfa;
 if(J.E.maz.mundo&&u.bando==='enem'){const p=Math.max(0,Math.min(1,v.hp/u.st.hp)),y0=Math.round(y-24);g.fillStyle=NEGRO;g.fillRect(Math.round(x)-9,y0,18,4);g.fillStyle='#3a4080';g.fillRect(Math.round(x)-8,y0+1,16,2);g.fillStyle=colorPS(p);g.fillRect(Math.round(x)-8,y0+1,Math.round(16*p),2)}
 if(u.lider&&!v.muerto){const[dx,dy]=MotorMD.DIRS[v.dir];flechaDir(g,x+dx*(dy?11:13),y+4+dy*(dx?8:9),dx,dy)}
 g.globalAlpha=1}
function efecto(g,f,dt){
 f.t+=dt;if(f.t<0)return;const p=Math.min(1,f.t/f.dur),c=x=>(x+.5)*T;
 g.save();
 if(f.k==='proyectil'){const x=c(f.x0)+(c(f.x1)-c(f.x0))*p,y=c(f.y0)+(c(f.y1)-c(f.y0))*p-4;for(let i=3;i>0;i--){const q=Math.max(0,p-i*.07);g.globalAlpha=.5-.13*i;disco(g,c(f.x0)+(c(f.x1)-c(f.x0))*q,c(f.y0)+(c(f.y1)-c(f.y0))*q-4,4-i,f.c)}g.globalAlpha=1;disco(g,x,y,5,NEGRO);disco(g,x,y,4,f.c);disco(g,x-1,y-1,1,'#ffffff')}
 else if(f.k==='rayo'){const a=p<.25?p/.25:1-(p-.25)/.75,X0=c(f.x0),Y0=c(f.y0)-4,dx=c(f.x1)-X0,dy=c(f.y1)-4-Y0,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2);g.globalAlpha=a;for(const[r,col]of[[4,f.c],[2,'#ffffff']]){g.fillStyle=col;for(let i=0;i<=n;i++)g.fillRect(Math.round(X0+dx*i/n)-r+1,Math.round(Y0+dy*i/n)-r+1,r*2-1,r*2-1)}}
 else if(f.k==='sala'){g.globalAlpha=(1-p)*.9;aro(g,c(f.x0),c(f.y0),6+p*110,(6+p*110)*.8,4,f.c);g.globalAlpha=(1-p)*.5;aro(g,c(f.x0),c(f.y0),2+p*84,(2+p*84)*.8,2,'#ffffff')}
 else if(f.k==='yo'){g.globalAlpha=1-p*p;for(let i=0;i<8;i++){const an=i/8*Math.PI*2+p*3,x=Math.round(c(f.x0)+Math.cos(an)*11),y=Math.round(c(f.y0)-p*16+Math.sin(an)*5);g.fillStyle=NEGRO;g.fillRect(x-2,y-2,4,4);g.fillStyle=i%2?f.c:'#ffffff';g.fillRect(x-1,y-1,2,2)}}
 else if(f.k==='sube'){const X=c(f.v.x),Y=c(f.v.y);g.globalAlpha=p<.6?1:1-(p-.6)/.4;aro(g,X,Y+5,9+p*7,4+p*3,1.4,f.c);for(let i=0;i<10;i++){const q=(p*1.6+i*.13)%1,x=Math.round(X+Math.sin(i*2.4)*12),y=Math.round(Y+6-q*34);g.fillStyle=i%3?f.c:'#ffffff';g.fillRect(x,y,1,i%2?4:3);if(i%4===0)g.fillRect(x-1,y+1,3,1)}}
 else if(f.k==='lanza'){const x=c(f.x0)+(c(f.x1)-c(f.x0))*p,y=c(f.y0)+(c(f.y1)-c(f.y0))*p-6-Math.sin(p*Math.PI)*10;if(DE[f.ic])pinta(g,DE[f.ic],x,y);else{const m=emoji(f.ic);g.drawImage(m,Math.round(x-m.width/2),Math.round(y-m.height/2))}}
 else if(f.k==='anim')f.a.dibuja(g,{...f,x0:c(f.x0),y0:c(f.y0),x1:c(f.x1),y1:c(f.y1),objs:f.objs.map(([x,y])=>[c(x),c(y)])},f.t);
 else if(f.k==='muro'){   // trocitos de piedra que saltan al chocar con la pared
  for(let i=0;i<8;i++){const r=k=>{const s=Math.sin((i+1)*k)*43758.5;return s-Math.floor(s)},lx=(r(12.9)-.5)*26,ly=(r(78.2)-.5)*14,v=8+r(37.7)*10;
   const x=Math.round(c(f.x0)+lx*(.3+p)-f.dx*v*p),y=Math.round(c(f.y0)-4+ly*(.3+p)-f.dy*v*p-10*p+22*p*p),n=p<.6?2:1;
   g.fillStyle='#2b2724';g.fillRect(x-1,y-1,n+2,n+2);g.fillStyle=i%3?'#a8a29e':'#e7e5e4';g.fillRect(x,y,n,n)}}
 else if(f.k==='energia')GolpesMD.energia(g,f,c(f.x0),c(f.y0));
 else if(f.k==='impacto')GolpesMD.impacto(g,f,c(f.x0),c(f.y0));
 else if(f.k==='golpe'){const X=c(f.x0),Y=c(f.y0)-2;g.globalAlpha=1-p*.7;aro(g,X,Y,4+p*9,4+p*9,Math.max(1,3-p*2),f.c);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78,r=6+p*10;g.fillStyle=f.c;g.fillRect(Math.round(X+Math.cos(a)*r)-1,Math.round(Y+Math.sin(a)*r)-1,p<.5?3:2,p<.5?3:2)}}
 g.restore()}

// Minimapa: solo lo que ya has visto. Amarillo tú, verde tu equipo, rojo los rivales, blanco los clientes; la escalera parpadea. Se repinta unas 12 veces por segundo
function minimapa(){
 if((J.reloj||0)-(J.tMini??-1)<.08)return;J.tMini=J.reloj||0;
 const{E}=J,M=J.q('.ex-mini'),{ancho:W,alto:H,c,sala}=E.mapa,s=3,n=E.vistos.reduce((a,v)=>a+v,0);if(M.width!==W*s||M.height!==H*s){M.width=W*s;M.height=H*s;M.style.aspectRatio=W+'/'+H}
 if(!J.suelo||J.suelo.m!==E.mapa||J.suelo.n!==n){const k=J.suelo={m:E.mapa,n,c:document.createElement('canvas')};k.c.width=W*s;k.c.height=H*s;const q=k.c.getContext('2d');   // el suelo visto, que casi nunca cambia, se guarda pintado
  for(const borde of[1,0])for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(E.vistos[i]&&c[i]){q.fillStyle=borde?NEGRO:c[i]===2?'#3f9bf0':sala[i]>=0?'#c3ccff':'#98a4e8';q.fillRect(x*s-borde,y*s-borde,s+2*borde,s+2*borde)}}}
 const g=M.getContext('2d'),P=(x,y,col,n=s,o=0)=>{g.fillStyle=col;g.fillRect(x*s+o,y*s+o,n,n)},on=Math.floor((J.reloj||0)*2.5)%2;g.clearRect(0,0,M.width,M.height);g.drawImage(J.suelo.c,0,0);
 for(const t of E.trampas)if(E.vistos[t.y*W+t.x]&&J.trampas.has(t.x+','+t.y))P(t.x,t.y,'#b06cff');
 for(const o of E.objetos)if(E.vistos[o.y*W+o.x]){P(o.x,o.y,'#0f7fb0');P(o.x,o.y,'#5fe0ff',1,1)}
 const es=E.mapa.escalera;if(E.vistos[es.y*W+es.x]){g.fillStyle=NEGRO;g.fillRect(es.x*s-2,es.y*s-2,s+4,s+4);g.fillStyle=on?'#fff3a8':'#ffb92e';g.fillRect(es.x*s-1,es.y*s-1,s+2,s+2)}
 const L=lider();
 for(const u of MotorMD.vivos(E)){
  if(!(u.bando==='eq'||(u.bando==='cliente'&&E.vistos[u.y*W+u.x])||MotorMD.seVe(E,L,u.x,u.y)))continue;
  g.fillStyle=NEGRO;g.fillRect(u.x*s-1,u.y*s-1,s+2,s+2);g.fillStyle=u.lider?'#ffe13f':u.bando==='eq'?'#5fe06a':u.bando==='cliente'?'#ffffff':'#ff4d5e';g.fillRect(u.x*s,u.y*s,s,s)}}
return{abre,para,menu:()=>menu(),msg,faltaSprite,casillas(v){if(J)J.rejilla=v},decorado(){if(!J||!J.pisoC)return;J.mueve=seMueve();if(J.pisoC.anima&&J.vivo!==J.mueve)suelo()},ponNiebla(v){if(!J||J.E.maz.mundo)return;J.E.niebla=v;if(v)avista(true);botones()},libre:()=>!!J&&!ocupado(),donde:(x,y)=>{const r=J.cv.getBoundingClientRect(),k=r.width/J.cv.width,V=J.vista;return[r.left+(V.x+(x+.5)*T*V.z)*k,r.top+(V.y+(y+.5)*T*V.z)*k]},get activa(){return!!J}};
})();
