// MODO AVENTURA: un viaje libre por Kanto. La pantalla principal es el mapa de la región, con el primero de tu equipo andando de un lugar a otro.
// Aquí están el armazón (cabecera, menú de abajo y paso de una pantalla a otra), el mapa con lo que hay en cada lugar, y elegir el primer Pokémon. Lo demás, en js/aventura:
//   mapa.js (el dibujo del mapa) · paisajes.js (los fondos) · combates-av.js (antes y después de cada combate, capturas y evoluciones) · pantallas-av.js (equipo, fichas, mochila, tienda y entrenador)
//   piezas-av.js (iconos, objetos y ventanas) · aventura.js (las reglas) · regiones.js (los datos: lugares, encuentros, entrenadores…) · guardado-aventura.js
// Estilos: css/aventura.css. Todo cuelga de #mm-aventura.
//  · Una pantalla se pinta con pon({t:'Título', h:'<html>', k:{acción:f}, atras:f}); lo que se toca lleva data-k="acción:dato".
//  · Un lugar, un entrenador o una región nuevos solo son datos en regiones.js: aquí no hay que tocar nada.
const ModoAventura=(()=>{
 const{esc,ic,zona,cosa,obj,cuantos,dinero,medalla,retrato,persona,quien,dice,tono,barra,ventana,avisa,suena,CLAVE,mecanica}=PiezasAV;
 const G=()=>document.getElementById('mm-aventura'),ANCHO=matchMedia('(min-width:900px) and (min-height:521px)'),GIRADO=matchMedia('(orientation:landscape) and (max-height:520px)');
 let salir,run=null,montado=false,CUE,NAV,TIT,DIN,ACC={},ATRAS=null,alSalir=null,vez=0;   // vez = cuántas pantallas van: lo que termina de cargar tarde mira si sigue siendo la suya

 // ---------- Datos ----------
 const nm=id=>(DEX[id]||{}).n||'Nº '+id,rz=id=>(typeof RAREZA_POR_ESPECIE!=='undefined'&&RAREZA_POR_ESPECIE[id]||['N'])[0],grupoDe=id=>(typeof GRUPO_EXP!=='undefined'&&GRUPO_EXP[id])||'m';
 // Ataques por nivel, menos los que aquí no harían nada: los que dependen de habilidades, de objetos equipados o de un compañero (EFX, en ataques-especiales.js). Salpicadura sí: es la gracia de Magikarp
 const SIN=new Set(['fling','natural-gift','belch','poltergeist']),vale=k=>{const e=EFX[k];return!SIN.has(k)&&!(e&&(e.hb||e.ob||e.nada&&k!=='splash'))};
 // Los que salen ya con ataques puestos (salvajes y rivales) no llevan los que se doblan en cada golpe: la máquina los encadena y acaban tumbando a cualquiera. Los tuyos sí los aprenden
 const CRECE=new Set(['rollout','ice-ball']);
 const ataques={salvaje:(id,n)=>PorNivel.salvaje(id,n,k=>vale(k)&&!CRECE.has(k)),mejores:(id,n)=>PorNivel.mejores(id,n,vale),sabe:(id,n)=>PorNivel.sabe(id,n,vale),nuevos:(id,a,b)=>PorNivel.nuevos(id,a,b,vale),alEvolucionar:id=>PorNivel.alEvolucionar(id,vale),siguiente:(id,n)=>PorNivel.siguiente(id,n,vale)};
 const ctx=()=>({Experiencia,grupoDe,EVOLUCIONES:typeof EVOLUCIONES!=='undefined'?EVOLUCIONES:{},rateDe:id=>typeof GENERO_RATE!=='undefined'?GENERO_RATE[id]:undefined,rz,ataques,piedras:id=>Object.keys(MEGA).filter(k=>MEGA[k][0]===id)});
 const region=()=>REGIONES[run.region],lugar=(id=run.nodo)=>region().nodos[id];
 async function guardar(){try{await GuardadoAventura.guardar(run)}catch(e){ventana({t:'No se ha podido guardar',h:'<p>El navegador no tiene sitio. Borra datos de otras páginas para no perder lo que hagas.</p>'})}}
 // Cuánta experiencia lleva para el siguiente nivel: [lleva, hace falta]. En el nivel máximo, null
 const xpDe=p=>{if(p.nivel>=Experiencia.NIVEL_MAX)return null;const g=grupoDe(p.especieId),a=Experiencia.xpTotal(g,p.nivel),b=Experiencia.xpTotal(g,p.nivel+1);return[Math.max(0,Math.min(b-a-1,p.xp-a)),b-a]};
 const barraXp=p=>{const x=xpDe(p);return barra(x?x[0]:1,x?x[1]:1,'xp')};

 // ---------- Armazón ----------
 const MENU=[['mapa','Mapa',()=>ic('mapa')],['equipo','Equipo',()=>cosa('poke0',2)],['mochila','Mochila',()=>ic('mochila')],['entrenador','Entrenador',()=>Pixel.perfil]];
 const M={get run(){return run},get vez(){return vez},pon,ir:(a,v)=>IR[a](v),guardar,nm,ctx,xpDe,barraXp,region,lugar,refresca,ANCHO,GIRADO,cajon:()=>CUE,grupoDe};
 let PANT,COMB;const pant=()=>PANT||(comb(),PANT=PantallasAV(M)),comb=()=>{if(!COMB){COMB=CombatesAV(M);for(const k of['evolucion','novedades','frente','posa','sombra'])M[k]=COMB[k]}return COMB};
 const IR={mapa:v=>mapa(v),equipo:v=>pant().equipo(v),mochila:()=>pant().mochila(),tienda:()=>pant().tienda(),entrenador:()=>pant().entrenador(),inicial:()=>inicial()};
 const COMUN={ir:v=>{const[a,...r]=v.split('/');if(IR[a])IR[a](r.join('/'))},ficha:v=>pant().ficha(v),lucha:v=>comb().lucha(v),atras:()=>atras(),ajustes:()=>Ajustes.abre('aventura')};
 function monta(){
  if(montado)return;montado=true;const c=G(),C=MODOS.find(m=>m.id==='aventura').col;C.forEach((x,i)=>c.style.setProperty('--m'+(i+1),x));
  c.style.setProperty('--trama',Pixel.trama('aventura','#bfe6f7','#a9dbf2'));c.style.setProperty('--cosas',`url(${new URL(asset('img/aventura/cosas.png'),document.baseURI).href})`);c.style.setProperty('--hoja',COSAS_AV.w+'px');
  c.innerHTML=`<header class="av-cab"><button class="rel azul av-b" data-k="atras"></button><h2></h2><button class="av-din" data-k="ir:mochila" aria-label="Tu dinero"></button><button class="rel azul av-b" data-k="ajustes" aria-label="Ajustes">${Pixel.ajustes}</button></header>
   <div class="av-cue" role="main"></div><nav class="av-nav" aria-label="Aventura">${MENU.map(([k,n,i])=>`<button data-k="ir:${k}" data-n="${k}">${i()}<span>${n}</span></button>`).join('')}</nav>`;
  CUE=c.querySelector('.av-cue');NAV=c.querySelector('.av-nav');TIT=c.querySelector('h2');DIN=c.querySelector('.av-din');
  c.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled||!c.contains(b)||b.closest('.av-ven'))return;const[a,...r]=b.dataset.k.split(':'),h=ACC[a]||COMUN[a];if(h)h(r.join(':'),b,e)});
  c.addEventListener('focusout',()=>setTimeout(()=>window.scrollTo(0,0),60));   // al cerrarse el teclado, el iPhone puede dejar la página corrida
  addEventListener('keydown',e=>{if(document.body.dataset.modo!=='aventura'||document.body.classList.contains('av-combate')||PiezasAV.hayVentana()||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName)||document.querySelector('#aj.on,.av-evo'))return;
   if(e.key==='Escape'){e.preventDefault();return atras()}
   if(G().dataset.p!=='mapa')return;const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];   // en el mapa: flechas para moverse e Intro para luchar
   if(d){e.preventDefault();if(!e.repeat)hacia(d)}else if(e.key==='Enter'&&!e.target.closest('button,a')){const b=CUE.querySelector('.av-enc .rel');if(b){e.preventDefault();b.click()}}})}
 const atras=()=>ATRAS?ATRAS():salir();
 function refresca(){if(run){DIN.hidden=false;DIN.innerHTML=`${ic('dinero')}<b>${run.dinero}</b>`}else DIN.hidden=true}
 // o: {t título, h html, k acciones, atras (nada = salir del modo; false = no se puede volver), n cuál del menú se enciende, c clase de la pantalla, solo (sin el menú), fin (al irse de ella)}
 function pon(o){
  if(alSalir){const f=alSalir;alSalir=null;f()}
  const c=G();vez++;ACC=o.k||{};ATRAS=o.atras===false?()=>{}:o.atras||null;c.dataset.p=o.c||'';c.classList.toggle('solo',!!o.solo||!run);
  const b=c.querySelector('.av-cab [data-k=atras]');b.hidden=o.atras===false;b.innerHTML=Pixel.ic(o.atras?'izq':'casa');b.setAttribute('aria-label',o.atras?'Volver':'Volver a los modos');
  CUE.className='av-cue av-p-'+(o.c||'');CUE.innerHTML=o.h;CUE.scrollTop=0;
  for(const x of NAV.children){if(x.dataset.n===o.n)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')}
  refresca();TIT.innerHTML=o.t;TIT.style.fontSize='';const w=TIT.clientWidth;if(w&&TIT.scrollWidth>w)TIT.style.fontSize=Pixel.talla(TIT.textContent,w,[28,26,24,22,20,18,16])+'px';
  alSalir=o.fin||null;return vez}

 // ---------- El mapa ----------
 // El vecino que queda más en esa dirección, según por dónde sale el camino
 function hacia([a,b]){if(andando)return V.apura();const R=region(),D=MAPAS[R.id]||{nodos:{},caminos:{}};let el=null,mejor=.55;
  for(const id of Aventura.vecinos(R,run.nodo)){const C=MapaAventura.camino(R,D,run.nodo,id),p=C[0],q=C[Math.min(C.length-1,Math.max(1,Math.round(C.length*.6)))],x=q[0]-p[0],y=q[1]-p[1],k=(x*a+y*b)/(Math.hypot(x,y)||1);if(k>mejor){mejor=k;el=id}}
  if(el)M.ve(el);else suena('nada')}
 // Qué se puede hacer todavía en un lugar (sin contar los Pokémon salvajes, que no se acaban)
 const cierres={},cierre=id=>{const k=run.nodo+run.medallas.join();if(cierres.k!==k){for(const x in cierres)delete cierres[x];cierres.k=k}return cierres[id]??=Aventura.bloqueo(run,region(),id)};   // por qué no se puede ir ('' si se puede); el mapa lo pregunta en cada fotograma
 const ESTADO=id=>id===run.nodo?'aqui':lugar(id).proximamente?'pronto':cierre(id)?'no':run.visitados[id]?'si':'nuevo';
 function pendiente(id){const n=lugar(id),L=[],e=(n.entrenadores||[]).filter((_,i)=>!run.vencidos[id+':e'+i]).length;
  if(n.gimnasio&&!run.vencidos[id+':gim'])L.push('Gimnasio');if(e)L.push(e===1?'1 entrenador':e+' entrenadores');if(n.hallazgo&&!run.hallazgos[id])L.push('Un objeto escondido');return L}
 let V=null,andando=false,tS=0;   // V = el dibujo del mapa · tS = cuándo se quita el cartel con el nombre del lugar
 // La tira con las caras de tu equipo; en el ordenador, una columna con sus nombres y su experiencia
 const tira=()=>Aventura.equipo(run).map(p=>`<button data-k="ficha:${p.uid}" aria-label="${esc(nm(p.especieId))}, nivel ${p.nivel}">${retrato(p.especieId)}<b>${p.nivel}</b></button>`).join('');
 const columna=()=>`<h3>Tu equipo</h3>${Aventura.equipo(run).map(p=>`<button class="av-mie" data-k="ficha:${p.uid}">${retrato(p.especieId)}<span><b>${esc(nm(p.especieId))}</b><small>Nivel ${p.nivel}</small>${barraXp(p)}</span></button>`).join('')}<h3>Medallas</h3><button class="av-meds" data-k="ir:entrenador" aria-label="Tienes ${run.medallas.length} de ${PiezasAV.MEDALLAS.length} medallas">${PiezasAV.MEDALLAS.map(m=>medalla(m,1,run.medallas.includes(m))).join('')}</button>`;
 function mapa(aviso){
  if(!run)return entra();if(run.pendCaptura)return comb().captura();
  const yo=pon({t:esc(region().nombre),c:'mapa',n:'mapa',fin:()=>{if(P){P.para();P=null}V.para();V=null;andando=false;ob.disconnect()},h:`<div class="av-map"></div><div class="av-tira">${tira()}</div><aside class="av-izq">${columna()}</aside>
   <div class="av-mbo"><button class="rel azul av-b" data-k="lugares" aria-label="Ir a otro lugar">${ic('lista')}</button><button class="rel azul av-b" data-k="centra" aria-label="Volver a donde estás" hidden>${ic('centrar')}</button></div>
   <p class="av-sen" role="status"></p><p class="av-tec" aria-hidden="true"><kbd>Flechas</kbd>Moverte<kbd>Intro</kbd>Luchar</p><article class="av-lug"></article>`,k:{ve:id=>ve(id),centra:()=>V.centra(),lugares:()=>lugares(),busca:()=>busca(),salta:()=>{if(P&&P.salta)P.salta()}}});
  const L=CUE.querySelector('.av-lug'),B=CUE.querySelector('[data-k=centra]');let P=null;
  const util=()=>{const w=CUE.clientWidth,h=CUE.clientHeight,ver=!L.classList.contains('fuera');const I=CUE.querySelector('.av-izq'),T=CUE.querySelector('.av-tira'),x=I.offsetWidth?I.offsetLeft+I.offsetWidth:0,y=T.offsetHeight?T.offsetTop+T.offsetHeight:0,lado=ANCHO.matches||GIRADO.matches;   // x,y: lo que tapa tu equipo
   return{x,y,w:(ver&&lado?L.offsetLeft:w)-x,h:(ver&&!lado?h-L.offsetHeight:h)-y}};
  V=MapaAventura.vista(CUE.querySelector('.av-map'),{region:region(),en:run.nodo,lider:Aventura.equipo(run)[0].especieId,estado:ESTADO,cosas:id=>pendiente(id).length>0,util,alMover:f=>{B.hidden=!f}});
  let tr;const ob=new ResizeObserver(()=>{clearTimeout(tr);tr=setTimeout(()=>{if(vez===yo)V.ajusta()},60)});ob.observe(L);
  // ----- Lo que hay en el lugar donde estás -----
  function pinta(){
   if(P){P.para();P=null}const R=region(),n=lugar(),acc=Aventura.acciones(run,R),sal=acc.find(a=>a.tipo==='salvaje'),gim=acc.find(a=>a.tipo==='gimnasio'),ent=acc.filter(a=>a.tipo==='entrenador'),hechos=ent.filter(a=>a.hecho);
   const riv=(a,i)=>{const t=n.entrenadores[i];return`<article class="av-ent">${persona(quien(t))}<div class="tx"><b>${esc(a.titulo)}</b>${caras(a.enemigos)}<span class="pr">Premio ${dinero(t.dinero??a.enemigos.reduce((s,e)=>s+e.nv,0)*Aventura.CFG.dinero.entrenador)}${claves(t)}</span></div><button class="rel rojo" data-k="lucha:${a.clave}" aria-label="Retar a ${esc(a.titulo)}">Retar</button></article>`};
   const vec=Aventura.vecinos(R,run.nodo),q=n.encuentros?n.encuentros.map(e=>e.id):[],tengo=id=>run.pokes.some(p=>p.especieId===id);
   L.innerHTML=`<header><i class="hu">${zona(n)}</i><div><h3>${esc(n.nombre)}</h3><p>${esc(n.desc||'')}</p></div></header><div class="av-cu">
    ${sal?`<section class="av-enc"><canvas data-k="salta"></canvas><div class="tx"><small>${sal.enemigos[0].tera?'¡Uno muy raro!':'Te sale al paso'}</small><b>${esc(nm(sal.enemigos[0].id))}</b><em>Nivel ${sal.enemigos[0].nv}</em></div>${sal.enemigos[0].tera?PiezasAV.teratipo(sal.enemigos[0].tera):''}<button class="rel oro" data-k="lucha:salvaje">¡Luchar!</button></section>`:''}
    ${gim?gimnasio(n,gim):''}
    ${ent.length>hechos.length?`<section><h4>Entrenadores</h4>${ent.map((a,i)=>a.hecho?'':riv(a,i)).join('')}</section>`:''}
    ${n.hallazgo&&!run.hallazgos[run.nodo]?`<article class="av-fila"><i class="hu">${Pixel.ic('lupa','#8a5a2c')}</i><span><b>Algo brilla por aquí…</b><small>Puede que sea un objeto</small></span><button class="rel azul" data-k="busca">Buscar</button></article>`:''}
    ${n.tienda?`<article class="av-fila"><i class="hu lib">${cosa('tienda',2)}</i><span><b>Poké Mart</b><small>${n.tienda.some(x=>x.si&&run.objetos[x.si])?'Bolas, caramelos, piedras y megapiedras':n.tienda.some(x=>/-stone$/.test(x.o))?'Bolas, caramelos y piedras':'Bolas y caramelos'}</small></span><button class="rel azul" data-k="ir:tienda">Entrar</button></article>`:''}
    ${q.length?`<section><h4>Viven aquí <small>tienes ${q.filter(tengo).length} de ${q.length}</small></h4><div class="av-viv">${n.encuentros.map(e=>`<span title="${tengo(e.id)?esc(nm(e.id)):'Todavía no lo tienes'}">${tengo(e.id)?retrato(e.id):'<i>?</i>'}</span>`).join('')}</div></section>`:''}
    ${hechos.length?`<section><h4>Ya les has ganado</h4><div class="av-hec">${ent.map((a,i)=>a.hecho?`<span>${Pixel.ic('listo','#3fa650')}${esc(a.titulo)}</span>`:'').join('')}</div></section>`:''}
    <section><h4>Caminos</h4><div class="av-cam">${vec.map(camino).join('')}</div></section></div>`;
   L.classList.toggle('poco',!sal&&!gim&&ent.length===hechos.length);
   if(sal)P=comb().encuentro(L.querySelector('canvas'),sal.enemigos[0],n,run.nodo);
   CUE.querySelector('.av-tira').innerHTML=tira();CUE.querySelector('.av-izq').innerHTML=columna();refresca();guardar();   // el salvaje que ha salido queda fijado
   comb().precarga(sal?sal.enemigos:[])}
  // ----- Ir a otro lugar: el Pokémon anda por el camino, pasando por los que haya en medio -----
  async function ve(id,vuela){
   if(andando)return V.apura();if(id===run.nodo)return V.centra();
   const R=region(),a=cierre(id),n=R.nodos[id];if(a){V.mira(id);suena('nada');return avisa(n.proximamente?`${esc(n.nombre)} se abrirá más adelante.`:`${esc(n.nombre)}: ${esc(a[0].toLowerCase()+a.slice(1))}.`,'mal')}
   const de=run.nodo,nuevo=!run.visitados[id];
   if(vuela&&Aventura.viajeRapido(run,R).includes(id)){Aventura.ir(run,R,id,true);await guardar();suena('dash',0);CUE.querySelector('.av-map').classList.add('vuela');setTimeout(()=>{if(vez===yo)mapa(true)},260);return}
   const ruta=Aventura.rutaHasta(run,R,id);for(const k of ruta)Aventura.ir(run,R,k);await guardar();if(vez!==yo)return;
   andando=true;L.classList.add('fuera');V.refresca();V.ajusta();await V.anda([de,...ruta]);if(vez!==yo)return;
   andando=false;pinta();L.classList.remove('fuera');L.querySelector('.av-cu').scrollTop=0;V.refresca();V.ajusta();senal(nuevo)}
  M.ve=ve;
  function senal(nuevo){const s=CUE.querySelector('.av-sen');s.innerHTML=`${nuevo?'<small>¡Lugar nuevo!</small>':''}<b>${esc(lugar().nombre)}</b>`;s.className='av-sen';void s.offsetWidth;s.className='av-sen on';if(nuevo)suena('abre');clearTimeout(tS);tS=setTimeout(()=>{s.className='av-sen'},2200)}
  async function busca(){const n=lugar(),p=Aventura.recogerHallazgo(run,region());if(!p)return;await guardar();suena('tachan',0);await ventana({t:'¡Has encontrado algo!',c:'cen',h:`<div class="av-gana">${Object.entries(p).map(([k,v])=>`<span>${obj(k,2)}<b>${cuantos(k,v)}</b></span>`).join('')}</div>`,b:[['si','A la mochila','oro']]});if(vez===yo){pinta();V.refresca()}}
  // ----- La lista de lugares. A un pueblo donde ya has estado se vuelve volando -----
  async function lugares(){
   const R=region(),vr=Aventura.viajeRapido(run,R),fila=id=>{const n=R.nodos[id],q=ESTADO(id),p=pendiente(id),v=vr.includes(id);
    return`<button class="av-ir ${q}" ${q==='aqui'?'disabled':`data-v="${id}"`}><i class="hu">${zona(n)}</i><span><b>${esc(n.nombre)}</b><small>${q==='aqui'?'Estás aquí':q==='nuevo'?'¡Nuevo! Todavía no has ido':q==='no'?esc(cierre(id)):q==='pronto'?'Próximamente':p.length?p.join(' · '):n.tienda?'Poké Mart':n.encuentros?'Pokémon salvajes':esc(n.desc||'')}</small></span>${v?ic('alas'):q==='no'||q==='pronto'?ic('candado'):q==='aqui'?'':Pixel.ic('der','#a9804a')}</button>`};
   const v=await ventana({t:'¿A dónde vamos?',c:'lis',b:[],h:`${vr.length?`<p class="av-nota">${ic('alas',1)} A los pueblos y ciudades donde ya has estado se vuelve volando.</p>`:''}<div class="av-irs">${Object.keys(R.nodos).map(fila).join('')}</div>`});if(v&&vez===yo)ve(v,true)}
  pinta();if(aviso===true)senal(false);else if(typeof aviso==='string'&&aviso)avisa(aviso);return yo}
 const insignia=(k,t)=>`<i class="av-me" title="${esc(t)}" aria-label="${esc(t)}">${cosa('o_'+CLAVE[k].k,1)}</i>`;   // un objeto clave, en pequeño
 // Las caras de un equipo, con su nivel. El que se transforma en combate lleva encima el objeto con el que lo hace
 const caras=L=>`<span class="av-cas">${L.map(e=>{const m=mecanica(e),c=m&&CLAVE[m];return`<span ${c?'class="tr" ':''}title="${esc(nm(e.id))}${c?'. '+c.hace:''}">${retrato(e.id)}<b>${e.nv}</b>${c?insignia(m,c.hace):''}</span>`}).join('')}</span>`;
 const claves=t=>Object.keys(t.premio||{}).filter(k=>CLAVE[k]&&!run.objetos[k]).map(k=>insignia(k,objetoNombre(k))).join('');   // lo que da además del dinero, si es un objeto clave que no tienes
 M.caras=caras;
 // El cartel de un gimnasio, con el color de su tipo
 function gimnasio(n,a){const g=n.gimnasio,ya=a.hecho;
  return`<section class="av-gim${ya?' ya':''}" style="${tono(g.tipo||'normal')}"><div class="foto">${persona(quien(g))}</div><div class="tx"><small>Gimnasio de ${esc(n.nombre)}</small><b>${esc(a.titulo)}</b>${ya?`<p>${medalla(g.medalla,2)}<span>Tienes la medalla ${esc(g.medalla)}</span></p>`:`${caras(a.enemigos)}<p>${medalla(g.medalla,1)}<span>Medalla ${esc(g.medalla)}</span>${claves(g)}</p>`}</div>${ya?'':`<button class="rel oro" data-k="lucha:gim">¡Retar al gimnasio!</button>`}</section>`}
 function camino(id){const n=lugar(id),q=ESTADO(id);
  return`<button class="${q}" data-k="ve:${id}"><i class="hu">${zona(n)}</i><span><b>${esc(n.nombre)}</b><small>${q==='nuevo'?'¡Nuevo!':q==='pronto'?'Próximamente':q==='no'?esc(cierre(id)):pendiente(id)[0]||'Ya has estado'}</small></span>${q==='no'||q==='pronto'?ic('candado',1.5):''}</button>`}

 // ---------- Empezar: elegir el primer Pokémon ----------
 function inicial(){
  run=null;const R=Object.values(REGIONES)[0],C=Aventura.CFG.inicial;let el=null,P=null,ocupado=false;
  const FRASE={1:'Es tranquilo y resistente. ¡Con él los primeros gimnasios se te darán de maravilla!',4:'Tiene mucho carácter. Empezar con él es más difícil, ¡pero cuando crece no hay quien lo pare!',7:'Es muy equilibrado y se defiende bien. ¡Una elección segura!'};
  const pinta=()=>{CUE.querySelector('.av-dh').innerHTML=dice('oak',el?`<b>${esc(nm(el))}</b> es de tipo ${DEX[el].t.map(t=>NT[t]).join(' y ')}. ${FRASE[el]||'¡Buena elección!'}`:`¡Hola! Soy el profesor Oak. Aquí empieza tu viaje por ${esc(R.nombre)}: ve a donde quieras, captura Pokémon y consigue las medallas de los gimnasios. ¿Quién será tu primer compañero?`);
   for(const b of CUE.querySelectorAll('.av-ini button'))b.setAttribute('aria-pressed',+b.dataset.id===el);const b=CUE.querySelector('[data-k=empieza]');b.disabled=!el||ocupado;b.textContent=el?`¡Te elijo a ti, ${nm(el)}!`:'Elige una Poké Ball';b.style.fontSize=Pixel.talla(b.textContent,b.clientWidth-20,[28,26,24,22,20,18])+'px'};
  const yo=pon({t:'Aventura',c:'inicial',solo:true,fin:()=>P&&P.para(),h:`<div class="av-dh"></div><div class="av-lab"><canvas></canvas></div><footer class="av-pie"><div class="av-ini">${R.iniciales.map(id=>`<button data-k="elige:${id}" data-id="${id}" style="${tono(DEX[id].t[0])}">${cosa('poke0',2)}<b>${esc(nm(id))}</b></button>`).join('')}</div><button class="rel oro" data-k="empieza"></button></footer>`,k:{
   elige:v=>{if(ocupado)return;el=el===+v?null:+v;P.elige(el);suena(el?'sale':'vuelve',0);pinta()},
   async empieza(){if(!el||ocupado)return;ocupado=true;run=Aventura.nuevaPartida(R,el,ctx(),Perfil.nombre);await guardar();if(vez!==yo)return;suena('tachan',0);mapa();
    ventana({t:'¡Empieza tu aventura!',c:'cen',h:`<p>El profesor Oak te da ${cuantos('pokeball',C.pokeball)} y ${C.dinero} monedas.</p><div class="av-gana"><span>${obj('pokeball',2)}<b>×${C.pokeball}</b></span><span>${ic('dinero',4)}<b>${C.dinero}</b></span></div><p>Toca un lugar del mapa para ir. En las rutas hay Pokémon salvajes: gánales y podrás capturarlos.</p>`,b:[['si','¡Vamos!','oro']]})}}});
  P=comb().laboratorio(CUE.querySelector('canvas'),R.iniciales);pinta()}

 // ---------- Entrar y salir del modo ----------
 async function entra(){run=await GuardadoAventura.cargar();if(document.body.dataset.modo!=='aventura')return;
  if(!run||!REGIONES[run.region])return inicial();if(!region().nodos[run.nodo])run.nodo=region().inicio;
  const{da,quita}=Aventura.alDia(run,Object.values(REGIONES),ctx()),fotos=L=>`<div class="av-gana">${L.map(k=>`<span>${obj(k,2)}<b>${cuantos(k,1)}</b></span>`).join('')}</div>`;mapa();if(da.length||quita.length)await guardar();
  if(quita.length)await ventana({t:'Cada cosa, en su región',c:'cen',h:`<p>${quita.length>1?'Estos objetos ya no se consiguen':'Este objeto ya no se consigue'} en Kanto: ${quita.length>1?'volverán':'volverá'} cuando se pueda viajar a ${quita.map(k=>CLAVE[k].de).join(', ').replace(/, ([^,]*)$/,' y $1')}.</p>${fotos(quita)}`,b:[['si','Vale','oro']]});
  if(da.length)ventana({t:da.length>1?'¡Tienes regalos!':'¡Tienes un regalo!',c:'cen',h:`<p>Te lo mandan los rivales a los que ya habías ganado.</p>${fotos(da)}${da.map(k=>`<p class="av-nota">${CLAVE[k].g}</p>`).join('')}`,b:[['si','A la mochila','oro']]})}
 function abrir(c,s){salir=s;monta();run=null;entra()}
 function cerrar(){PiezasAV.cierraVentanas();comb().corta();if(alSalir){const f=alSalir;alSalir=null;f()}vez++}
 async function borra(){await GuardadoAventura.borrar();run=null;inicial()}M.borra=borra;
 // Para probar (Ajustes → Aventura): los tres objetos clave y todas las megapiedras, que en Kanto no se consiguen
 async function prueba(){if(!run)return avisa('Empieza antes una partida.','mal');run.prueba=1;for(const k of[...Object.keys(CLAVE),...Object.keys(MEGA)])run.objetos[k]=run.objetos[k]||1;await guardar();avisa('Ya tienes los objetos clave y todas las megapiedras.')}
 return{abrir,cerrar,prueba};
})();
