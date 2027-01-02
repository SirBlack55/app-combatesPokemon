// MODO MUNDO MISTERIOSO: el campamento de tu equipo. Aquí están el armazón (cabecera, menú de abajo y paso de una pantalla a otra) y las pantallas de la base,
// elegir mazmorra, empezar la partida, y lo que has conseguido al volver. Lo demás, en js/mazmorra:
//   campamento.js (el dibujo de la base) · pantallas-md.js (equipo, fichas, tienda, mochila y gremio) · expedicion.js (dentro de la mazmorra) · gremio.js (rangos y misiones)
//   test-md.js, pantalla-test.js y aura-md.js (el test de personalidad con el que empieza la partida)
//   piezas-md.js (iconos, objetos y ventanas) · motor-md.js (las reglas) · mundo-pruebas.js y panel-pruebas.js (el Mundo de Pruebas)
// Estilos: css/mazmorra.css. Todo cuelga de #mm-mazmorra.
//  · Una pantalla se pinta con pon({t:'Título', h:'<html>', k:{acción:f}, atras:f}); lo que se toca lleva data-k="acción:dato".
const ModoMazmorra=(()=>{
 const{ic,esc,obj,retrato,medalla,barra,dice,ventana,pregunta,avisa,suena}=PiezasMD,OSC=Pixel.OSC;
 const G=()=>document.getElementById('mm-mazmorra'),ANCHO=matchMedia('(min-width:900px) and (min-height:521px)'),veces=n=>n===1?'1 vez':n+' veces';
 let salir,partida=null,montado=false,CUE,NAV,TIT,DIN,ACC={},ATRAS=null,alSalir=null,vez=0;   // vez = cuántas pantallas van: lo que termina de cargar tarde mira si sigue siendo la suya

 // ---------- Datos ----------
 const NOM={};let leidos=false;
 function nm(id){if(!leidos){leidos=true;try{Object.assign(NOM,JSON.parse(localStorage.getItem('nombres-es-v1')||'{}'))}catch(e){}}return NOM[id]||(DEX[id]||{}).n||'Nº '+id}
 const nombres=ids=>Promise.all([...new Set(ids)].map(async id=>{try{NOM[id]=await DatosMD.nombreEs(id)}catch(e){}}));
 const pokeDe=uid=>partida.pokes.find(p=>p.uid===uid),equipo=()=>partida.equipo.map(pokeDe).filter(Boolean);
 async function guardar(){try{await GuardadoMazmorra.guardar(partida)}catch(e){ventana({t:'No se ha podido guardar',h:'<p>El navegador no tiene sitio. Borra datos de otras páginas para no perder lo que hagas.</p>'})}}
 async function cargaPartida(){
  partida=await GuardadoMazmorra.cargar();const p=partida;if(!p)return null;
  if(!Array.isArray(p.mochila))p.mochila=['manzana','aranja'];   // partidas de antes de la mochila, la tienda, el almacén y el gremio
  if(typeof p.dinero!=='number')p.dinero=300;
  if(!Array.isArray(p.almacen))p.almacen=[];
  if(!p.gremio)p.gremio={puntos:0,activas:[],tablon:null,hechas:0};
  return p}

 // ---------- Armazón ----------
 const MENU=[['base','Base'],['equipo','Equipo'],['gremio','Gremio'],['tienda','Tienda'],['mochila','Mochila']];
 let PANT;const pant=()=>PANT||(PANT=PantallasMD({get partida(){return partida},get vez(){return vez},pon,ir:(a,v)=>IR[a](v),guardar,nm,nombres,pokeDe,equipo,refresca,ANCHO,cajon:()=>CUE}));
 const IR={base:()=>base(),mazmorras:v=>mazmorras(v),partida:()=>pPartida(),pruebas:()=>pruebas(),equipo:v=>pant().equipo(v),gremio:()=>pant().gremio(),tienda:v=>pant().tienda(v),mochila:v=>pant().mochila(v)};
 const COMUN={ir:v=>{const[a,...r]=v.split('/');if(IR[a])IR[a](r.join('/'))},ficha:v=>pant().ficha(+v),maz:v=>mazmorras(v),entra:v=>explora(v),atras:()=>atras(),ajustes:()=>Ajustes.abre('mazmorra')};
 function monta(){
  if(montado)return;montado=true;const c=G(),C=MODOS.find(m=>m.id==='mazmorra').col,f=Pixel.mez(C[3],OSC,.2);
  C.forEach((x,i)=>c.style.setProperty('--m'+(i+1),x));c.style.setProperty('--trama',Pixel.trama('mazmorra',f,Pixel.mez(f,C[0],.26)));c.style.setProperty('--objetos',`url(${new URL(asset('img/mazmorras/objetos.png'),document.baseURI).href})`);
  c.innerHTML=`<header class="md-cab"><button class="rel azul md-b" data-k="atras"></button><h2></h2><button class="md-din" data-k="ir:tienda" aria-label="Tu dinero"></button><button class="rel azul md-b" data-k="ajustes" aria-label="Ajustes">${Pixel.ajustes}</button></header>
   <div class="md-cue" role="main"></div><nav class="md-nav" aria-label="Mundo Misterioso">${MENU.map(([k,n])=>`<button data-k="ir:${k}" data-n="${k}">${ic(k)}<span>${n}</span></button>`).join('')}</nav>`;
  CUE=c.querySelector('.md-cue');NAV=c.querySelector('.md-nav');TIT=c.querySelector('h2');DIN=c.querySelector('.md-din');
  c.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled||!c.contains(b)||b.closest('.md-ven,.ex'))return;const[a,...r]=b.dataset.k.split(':'),h=ACC[a]||COMUN[a];if(h)h(r.join(':'),b,e)});
  c.addEventListener('focusout',()=>setTimeout(()=>window.scrollTo(0,0),60));   // al cerrarse el teclado, el iPhone puede dejar la página corrida
  addEventListener('keydown',e=>{if(e.key!=='Escape'||document.body.dataset.modo!=='mazmorra'||ExpedicionMD.activa||PiezasMD.hayVentana()||e.defaultPrevented||/INPUT|SELECT/.test(e.target.tagName))return;e.preventDefault();atras()})}
 const atras=()=>ATRAS?ATRAS():salir();
 function refresca(){if(!partida)return;DIN.hidden=false;DIN.innerHTML=obj('poke',1.5)+`<b>${partida.dinero}</b>`;
  const nuevo=!partida.gremio.tablon||partida.gremio.tablon.fecha!==GremioMD.hoy();   // hay misiones de hoy sin mirar
  for(const x of NAV.children){let u=x.querySelector('u');if(x.dataset.n==='gremio'&&nuevo){if(!u)x.append(Object.assign(document.createElement('u'),{textContent:'!'}))}else if(u)u.remove()}}
 // o: {t título, h html, k acciones, atras (nada = salir del modo), n cuál del menú se enciende, c clase de la pantalla, solo (sin el menú), fin (al irse de ella)}
 function pon(o){
  if(alSalir){const f=alSalir;alSalir=null;f()}
  const c=G();vez++;ACC=o.k||{};c.dataset.p=o.c||'';c.classList.toggle('solo',!!o.solo||!partida);
  CUE.className='md-cue md-p-'+(o.c||'');CUE.innerHTML=o.h;CUE.scrollTop=0;
  for(const x of NAV.children){if(x.dataset.n===o.n)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')}
  if(partida)refresca();else DIN.hidden=true;
  cab(o);alSalir=o.fin||null;return vez}
 // Solo la cabecera: el título y adónde lleva la flecha. Para las pantallas que cambian por dentro sin volver a pintarse
 function cab(o){
  ATRAS=o.atras||null;const b=G().querySelector('.md-cab [data-k=atras]');b.innerHTML=Pixel.ic(o.atras?'izq':'casa');b.setAttribute('aria-label',o.atras?'Volver':'Volver a los modos');
  TIT.innerHTML=o.t;TIT.style.fontSize='';const w=TIT.clientWidth;if(w&&TIT.scrollWidth>w)TIT.style.fontSize=Pixel.talla(TIT.textContent,w,[28,26,24,22,20,18,16])+'px'}

 // ---------- La base ----------
 const SITIOS=[['gremio','Gremio','gremio'],['tienda','Tienda','tienda'],['almacen','Almacén','mochila/almacen'],['carpa','Equipo','equipo'],['poste','Mazmorras','mazmorras'],['muneco','Pruebas','pruebas']];
 const chapaRango=()=>{const p=partida.gremio.puntos,r=GremioMD.rango(p);return`<button class="md-ran" data-k="ir:gremio">${medalla(r)}<span><b>Rango ${r.n}</b>${r.sig?barra(p-r.p,r.sig.p-r.p,'oro')+`<small>${p} de ${r.sig.p} puntos</small>`:`<small>${p} puntos</small>`}</span></button>`};
 const abierta=m=>!m.rango||GremioMD.alcanzado(partida.gremio.puntos,m.rango),misionesEn=m=>partida.gremio.activas.filter(x=>x.maz===m.id);
 // El cartel de una mazmorra
 function cartel(m,on){const n=partida.completadas[m.id]||0,ok=abierta(m),mis=misionesEn(m).length;
  return`<button class="md-maz${ok?'':' cer'}" data-k="maz:${m.id}"${on==null?'':` aria-pressed="${!!on}"`}>${m.entrada?`<img alt="" src="${asset(m.entrada)}">`:''}<span class="tx"><b>${esc(m.nombre)}</b><small>${ok?`${m.pisos} pisos · Nivel ${m.niveles[0]} a ${m.niveles[1]}`:`Se abre con rango ${m.rango}`}</small></span>
   ${ok?n?`<em>Superada ${veces(n)}</em>`:'<em class="nue">¡Nueva!</em>':`<i class="can">${ic('candado')}</i>`}${mis?`<u aria-label="${mis===1?'1 misión':mis+' misiones'}">${mis}</u>`:''}</button>`}
 const miembro=(p,i)=>`<button class="md-mie" data-k="ficha:${p.uid}">${retrato(p.id)}<span><b>${esc(nm(p.id))}</b><small>Nivel ${p.nivel}</small></span>${i===0?obj('lider',1.5):''}</button>`;
 async function base(){
  if(!partida&&!(await cargaPartida()))return prologo();
  const eq=equipo();let V=null;
  const lados=()=>`<h3>Tu equipo</h3>${eq.map(miembro).join('')}<h3>Misiones aceptadas</h3>${partida.gremio.activas.length?partida.gremio.activas.map(m=>pant().carta(m,'ver')).join(''):'<p class="md-nota">Ninguna todavía. El gremio pone misiones nuevas cada día.</p>'}<button class="rel azul md-an" data-k="ir:gremio">Ir al gremio</button>`;
  const yo=pon({t:'Campamento',c:'base',n:'base',fin:()=>V&&V.para(),k:{mision:()=>IR.gremio()},h:`<canvas class="md-cam"></canvas><div class="md-sit">${SITIOS.map(([k,n,a])=>`<button data-s="${k}" data-k="ir:${a}" aria-label="${n}" hidden><span>${n}</span></button>`).join('')}${eq.map((p,i)=>`<button data-s="e${i}" data-k="ficha:${p.uid}" aria-label="${esc(nm(p.id))}" hidden></button>`).join('')}</div>
   ${chapaRango()}<button class="rel azul md-par" data-k="ir:partida">${ic('disco',1.5)}<span>Partida</span></button><aside class="md-iz"><h3>Mazmorras</h3><div>${MAZMORRAS.map(m=>cartel(m)).join('')}</div></aside><aside class="md-de">${lados()}</aside><button class="rel oro md-exp" data-k="ir:mazmorras">¡Explorar!</button>`});
  const cv=CUE.querySelector('.md-cam'),S=CUE.querySelector('.md-sit'),mide=()=>{const w=CUE.clientWidth,h=CUE.clientHeight;
   if(ANCHO.matches){const L=CUE.querySelector('.md-iz'),a=L.offsetWidth?L.offsetLeft+L.offsetWidth:0,b=CUE.querySelector('.md-de').offsetLeft,cx=(a+b)/2/w,z=w>=2300&&h>=1100?4:w>=1500&&h>=760?3:2;CUE.style.setProperty('--cx',cx);return{z,cx,pie:1-118/h,junto:Math.min(1,((b-a)/z-52)/248)}}   // en medio de lo que dejan libre las columnas
   if(h>=420||w<h)return{z:2,cx:.5,pie:1-104/h,junto:1};
   const i=CUE.querySelector('.md-ran').offsetLeft-12,a=(CUE.querySelector('.md-exp').offsetLeft-8-i)/2,k=Math.min(1,(a-47)/248);   // móvil girado: todo cabe entre la muesca y «¡Explorar!»
   return{z:2,cx:(i/2+156*k+Math.max(0,a-47-248*k)/2)*2/w,pie:1-14/h,junto:k}};
  V=Campamento.vista(cv,{equipo:eq.map(p=>p.id),...mide(),alMedir:R=>{for(const b of S.children){const r=R[b.dataset.s];b.hidden=!r;if(!r)continue;b.style.cssText=`left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
   const t=b.firstElementChild;if(!t)continue;const c=r.x+r.w/2,m=t.offsetWidth/2+5,W=CUE.clientWidth;b.style.setProperty('--dx',Math.round(c<m?m-c:c>W-m?W-m-c:0)+'px')}}});   // el nombre nunca se sale por un lado
  let tr;const ob=new ResizeObserver(()=>{clearTimeout(tr);tr=setTimeout(()=>{if(vez===yo)V.ajusta(mide())},90)});ob.observe(CUE);
  const f=alSalir;alSalir=()=>{ob.disconnect();f()};
  nombres([...eq.map(p=>p.id),...partida.gremio.activas.map(m=>m.cliente)]).then(()=>{if(vez===yo){CUE.querySelector('.md-de').innerHTML=lados();eq.forEach((p,i)=>S.querySelector(`[data-s=e${i}]`).setAttribute('aria-label',nm(p.id)))}})}

 // ---------- Elegir mazmorra ----------
 let elegida=null;
 function detalle(m){
  const ok=abierta(m),tengo=id=>partida.pokes.some(p=>p.id===id),L=m.enemigos.map(([id])=>id),n=partida.completadas[m.id]||0,mis=misionesEn(m),k=L.filter(tengo).length;
  const vive=(id,j)=>`<span title="${tengo(id)?esc(nm(id)):'Todavía no se te ha unido'}">${tengo(id)?retrato(id):'<i>?</i>'}${j?obj('jefe',1):''}</span>`;
  return`<div class="md-ent">${m.entrada?`<img alt="" src="${asset(m.entrada)}">`:''}<h3>${esc(m.nombre)}</h3></div>
   <div class="md-cu"><div class="md-dat"><span><b>${m.pisos}</b><small>pisos</small></span><span><b>${m.niveles[0]} a ${m.niveles[1]}</b><small>nivel</small></span><span><b>${n}</b><small>${n===1?'vez superada':'veces superada'}</small></span></div>
   <p class="md-meta">${m.jefe?`${obj('jefe',1.5)}<span>Para superarla hay que derrotar al jefe del último piso.</span>`:`${ic('escalera',1.5)}<span>Para superarla, llega a la escalera del último piso.</span>`}</p>
   <section class="md-w"><h4>Pokémon que viven aquí <small>tienes ${k} de ${L.length}</small></h4><div class="md-viv">${L.map(id=>vive(id)).join('')}${m.jefe?vive(m.jefe.id,1):''}</div></section>
   ${mis.length?`<section class="md-w"><h4>Tus misiones aquí</h4><div class="md-miss">${mis.map(x=>pant().carta(x,'ver')).join('')}</div></section>`:''}
   <section class="md-w"><h4>Tu equipo <button class="md-enl" data-k="ir:equipo">Cambiar</button></h4><div class="md-eq4">${equipo().map((p,i)=>`<button data-k="ficha:${p.uid}">${retrato(p.id)}<b>Nv ${p.nivel}</b>${i?'':obj('lider',1)}</button>`).join('')}</div></section></div>
   <footer class="md-pie">${ok?`<button class="rel oro" data-k="entra:${m.id}">Entrar</button>`:`<button class="rel no" disabled>${ic('candado',1.5)} Rango ${m.rango}</button>`}</footer>`}
 function mazmorras(id){
  const m=MAZMORRAS.find(x=>x.id===id),ancho=ANCHO.matches,ver=m||ancho&&(MAZMORRAS.find(x=>x.id===elegida)||MAZMORRAS.find(abierta));if(m)elegida=m.id;
  const lista=MAZMORRAS.map(x=>cartel(x,ancho?x===ver:null)).join('');
  const yo=pon(ancho?{t:'Mazmorras',c:'mazs',n:'base',atras:base,h:`<div class="md-lis">${lista}</div><article class="md-det">${detalle(ver)}</article>`}:m?{t:esc(m.nombre),c:'maz',n:'base',atras:()=>mazmorras(),h:`<article class="md-det">${detalle(m)}</article>`}:{t:'Mazmorras',c:'mazs',n:'base',atras:base,h:`<div class="md-lis">${lista}</div>`});
  if(ver)nombres([...ver.enemigos.map(([i])=>i),...misionesEn(ver).map(x=>x.cliente)]).then(()=>{if(vez===yo){const a=CUE.querySelector('.md-det .md-cu'),t=a&&a.scrollTop;CUE.querySelector('.md-det').innerHTML=detalle(ver);if(t)CUE.querySelector('.md-det .md-cu').scrollTop=t}})}

 // ---------- Empezar: el test de personalidad dice qué Pokémon eres y luego eliges compañero. También se pueden elegir los dos a mano ----------
 let TEST;const test=o=>(TEST||(TEST=PantallaTest({pon,cab,get vez(){return vez},nm,cajon:()=>CUE,ANCHO}))).abre(o);
 const prologo=ficha=>test({...ficha,alElegir:(id,caracter,ficha)=>inicial({id,caracter,ficha}),aMano:()=>inicial()});   // ficha = volver a la de un resultado ya sacado
 // tu = el que ha salido en el test {id,caracter,ficha}: ya es el líder y solo falta el compañero
 function inicial(tu){
  let lider=tu?tu.id:null,comp=null,cargando=false;const lista=TestMD.LISTA.filter(id=>!tu||id!==tu.id);
  const hueco=(id,t,k)=>`<button class="md-hue${id?'':' vac'}" data-k="quita:${k}" ${id&&!(tu&&k==='lider')?'':'disabled'}>${id?retrato(id):`<i>${k==='lider'?1:2}</i>`}<span><small>${t}</small><b>${id?esc(nm(id)):'Por elegir'}</b></span></button>`;
  const habla=()=>dice(441,!lider?'¿Con quién quieres explorar? Será el líder y lo moverás tú.':!comp?(tu?`¡${esc(nm(lider))}! Se te nota la ${TestMD.CARACTER[tu.caracter.c].n.toLowerCase()}. Ahora elige a tu compañero: peleará a tu lado él solo.`:`¡${esc(nm(lider))}, buena elección! Ahora elige a su compañero: peleará a tu lado él solo.`):`¡${esc(nm(lider))} y ${esc(nm(comp))}! Vais a formar un gran equipo. ¿Empezamos?`);
  const pinta=()=>{CUE.querySelector('.md-dh').innerHTML=habla();CUE.querySelector('.md-hues').innerHTML=hueco(lider,'Líder','lider')+hueco(comp,'Compañero','comp');CUE.querySelector('[data-k=empieza]').disabled=!(lider&&comp)||cargando;
   for(const c of CUE.querySelectorAll('.md-c')){const id=+c.dataset.id;c.classList.toggle('lid',id===lider);c.classList.toggle('eq',id===comp);c.setAttribute('aria-pressed',id===lider||id===comp)}};
  const cartas=()=>lista.map(id=>`<button class="md-c" data-k="elige:${id}" data-id="${id}">${retrato(id)}<b>${esc(nm(id))}</b></button>`).join('');
  const yo=pon({t:tu?'Tu compañero':'Elige tu equipo',c:'inicial',solo:true,atras:()=>prologo(tu&&tu.ficha),h:`<div class="md-dh"></div><div class="md-lis"><div class="md-g">${cartas()}</div>${tu?'':'<button class="md-enl md-ap" data-k="ir:pruebas">Probar antes en el Mundo de Pruebas</button>'}</div><footer class="md-pie"><div class="md-hues"></div><button class="rel oro" data-k="empieza">Empezar</button></footer>`,k:{
   elige:v=>{const id=+v;if(cargando)return;if(id===lider)lider=null;else if(id===comp)comp=null;else if(!lider)lider=id;else comp=id;pinta()},
   quita:v=>{if(cargando)return;if(v==='lider')lider=null;else comp=null;pinta()},
   async empieza(_,b){
    cargando=true;b.disabled=true;b.textContent='Preparando…';
    try{const D=await DatosMD.preparar([lider,comp],{[lider]:5,[comp]:5}),nuevo=(uid,id)=>({uid,id,nivel:5,xp:MotorMD.xpTotal(D.esp[id].grupo,5),movs:MotorMD.movsIniciales(D,id,5)});
     if(vez!==yo)return;
     partida={version:1,pokes:[nuevo(1,lider),nuevo(2,comp)],equipo:[1,2],completadas:{},sigUid:3,mochila:['manzana','manzana','aranja'],dinero:300,almacen:[],gremio:{puntos:0,activas:[],tablon:null,hechas:0},...(tu?{caracter:tu.caracter}:{})};
     await guardar();suena('tachan',0);base();avisa('¡Tu equipo ya tiene campamento! Pulsa «¡Explorar!» para salir.')}
    catch(e){if(vez===yo){cargando=false;b.textContent='Empezar';pinta();avisa(ERR,'mal')}}}}});
  pinta();pant().cabe()}

 // ---------- Partida ----------
 const caracter=()=>{const k=partida.caracter,C=TestMD.CARACTER;return k&&C[k.c]&&C[k.m]?`<p>Tu carácter: ${C[k.c].n.toLowerCase()} con un toque de ${C[k.m].n.toLowerCase()}.</p>`:''};
 async function pPartida(){
  const G=partida.gremio,s=Object.values(partida.completadas).reduce((a,b)=>a+b,0),n=(v,t)=>`<span><b>${v}</b><small>${t}</small></span>`;
  const r=await ventana({t:'Tu partida',b:[],h:`<div class="md-dat">${n(partida.pokes.length,'Pokémon')}${n(s,s===1?'expedición superada':'expediciones superadas')}${n(G.hechas,G.hechas===1?'misión cumplida':'misiones cumplidas')}</div>${caracter()}<button class="rel azul md-an" data-v="creditos">Créditos de los gráficos</button><button class="rel rojo md-an" data-v="borrar">Borrar la partida</button>`});
  if(r==='creditos')return creditos();
  if(r==='borrar'&&await pregunta('¿Borrar la partida?','Pierdes tus Pokémon, el dinero, los objetos y el rango del gremio. No se puede deshacer.','Borrar','rojo')){await GuardadoMazmorra.borrar();partida=null;prologo()}}
 const creditos=()=>ventana({t:'Créditos',c:'cre',h:`<p><b>Sprites y retratos</b>PMD Sprite Repository (PMDCollab) y sus artistas: <a href="https://sprites.pmdcollab.org/" target="_blank" rel="noopener">sprites.pmdcollab.org</a></p>
  <p><b>Suelos y paredes de las mazmorras</b>Pokémon Mundo Misterioso: Exploradores del Cielo. El de Valle Yermo, sacado por SilverDeoxys563 (The Spriters Resource)</p>
  <p><b>Imagen de la entrada</b>Sacada por Ecasol (The Spriters Resource)</p><p><b>Datos de los Pokémon</b>PokéAPI</p>
  <p class="md-nota">Pokémon y Mundo Misterioso son de Nintendo, Creatures, Game Freak y Spike Chunsoft. Juego hecho por fans, gratis.</p>`});

 // ---------- Salir de expedición ----------
 // Pantalla de carga: el equipo caminando en la oscuridad
 function camino(cv,ids){
  const g=cv.getContext('2d'),sp=[];ids.forEach((id,i)=>SpritesMD.cargar(id).then(s=>{sp[i]=s}));let t=0,ant=0,raf=0;
  const f=ms=>{raf=requestAnimationFrame(f);if(!cv.isConnected)return cancelAnimationFrame(raf);if(ms-ant<30)return;t+=Math.min(.1,(ms-ant)/1000);ant=ms;g.clearRect(0,0,cv.width,cv.height);
   g.fillStyle='#2c3780';for(let i=0;i<9;i++)g.fillRect(((i*37-t*46)%200+200)%200-6,50+i*7%9,5+i%3*2,1);
   sp.forEach((s,i)=>{const F=s&&SpritesMD.fotograma(s,'Walk',2,t+i*.13,true),x=96+(ids.length-1)*15-i*30,y=38;if(!F)return;g.fillStyle='rgba(8,8,30,.6)';g.fillRect(x-7,y+7,14,3);g.drawImage(F.im,F.sx,F.sy,F.fw,F.fh,x-(F.fw>>1),y-(F.fh>>1),F.fw,F.fh)})};
  raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)}
 const espera=(t,atrasF,ids)=>{let para;const yo=pon({t,c:'carga',solo:true,atras:atrasF,fin:()=>para&&para(),h:`<canvas class="md-and" width="192" height="64"></canvas><p role="status">Preparando la expedición…</p><i class="md-ba oro" style="--q:.04"></i>`});para=camino(CUE.querySelector('.md-and'),ids);
  return{yo,va:q=>{const b=vez===yo&&CUE.querySelector('.md-ba');if(b)b.style.setProperty('--q',q.toFixed(3))}}};
 const falla=(yo,vuelve)=>{if(vez===yo){vuelve();avisa(ERR,'mal')}};
 async function explora(id){
  const maz=MAZMORRAS.find(m=>m.id===id);if(!maz||!abierta(maz))return;
  const vuelve=()=>mazmorras(id),eq=equipo(),ids=[...new Set([...eq.map(p=>p.id),...maz.enemigos.map(([i])=>i),...(maz.jefe?[maz.jefe.id]:[])])],nivelMax={};
  for(const[i]of maz.enemigos)nivelMax[i]=maz.niveles[1]+2;
  if(maz.jefe)nivelMax[maz.jefe.id]=Math.max(nivelMax[maz.jefe.id]||0,maz.jefe.nivel+25);   // +25: por si se une al equipo y sube de nivel
  for(const p of eq)nivelMax[p.id]=Math.max(nivelMax[p.id]||0,p.nivel+25);
  const{yo,va}=espera(esc(maz.nombre),vuelve,eq.map(p=>p.id));let D;const sp={};
  try{D=await DatosMD.preparar(ids,nivelMax,(n,t)=>va(.04+.7*n/(t||ids.length*6)),eq.flatMap(p=>p.movs||[]));let k=0;
   await Promise.all([TilesMD.imagen(maz.tileset),...ids.map(async i=>{sp[i]=await SpritesMD.cargar(i);va(.74+.26*++k/ids.length)})]);await nombres(ids)}catch(e){return falla(yo,vuelve)}
  if(vez!==yo)return;
  juega(MotorMD.nuevaExpedicion({maz,D,equipo:eq,mochila:partida.mochila,misiones:partida.gremio.activas.filter(m=>m.maz===maz.id)}),sp,fin)}
 function juega(E,sp,alAcabar){pon({t:esc(E.maz.nombre),c:'juego',solo:true,atras:()=>ExpedicionMD.menu(),h:'',fin:()=>ExpedicionMD.para()});ExpedicionMD.abre({E,sp,casa:CUE,fin:alAcabar,rehace:pruebas})}

 // ---------- Mundo de Pruebas (js/mazmorra/mundo-pruebas.js y panel-pruebas.js) ----------
 async function pruebas(){
  const c=PanelPruebas.config(),ids=[...new Set([c.id,...MundoPruebas.ids()])],nivelMax={},{yo,va}=espera('Mundo de Pruebas',base,[c.id]);
  for(const id of ids)nivelMax[id]=1;nivelMax[c.id]=c.nivel;for(const id of[74,41,27,133,251])nivelMax[id]=Math.max(nivelMax[id]||0,c.nivel);   // los que pelean necesitan sus ataques
  let D;const sp={};
  try{D=await DatosMD.preparar(ids,nivelMax,(n,t)=>va(.04+.9*n/(t||ids.length*3)));for(const k of c.movs)try{D.mov[k]=await DatosMD.movimiento(k)}catch(e){}
   sp[c.id]=await SpritesMD.cargar(c.id);await TilesMD.imagen(Object.keys(TilesMD.TILESETS)[0])}catch(e){return falla(yo,base)}
  if(vez!==yo)return;   // ha vuelto atrás mientras cargaba
  const E=MotorMD.nuevaExpedicion({maz:MundoPruebas.maz(c.nivel,c.deco),D,equipo:[{id:c.id,nivel:c.nivel}],mochila:[]});if(c.movs.length)MundoPruebas.ponAtaques(E,c.movs,c.nv);
  juega(E,sp,()=>base());for(const id of ids)ExpedicionMD.faltaSprite(id);   // el resto de sprites van apareciendo
  ExpedicionMD.msg('Pulsa «Pruebas» para elegir Pokémon, ataques y a qué zona ir.')}

 // ---------- Al volver: lo que has conseguido ----------
 async function fin(E){
  const antes={};for(const p of partida.pokes)antes[p.uid]=p.nivel;
  for(const u of[...E.equipo,...E.reclutados])if(u.orig)MotorMD.restaura(E,u);   // deshace Transformación y Mimético
  for(const u of E.equipo)if(u.guid!=null){const p=pokeDe(u.guid);if(p){p.nivel=u.nivel;p.xp=u.xp;p.movs=u.movs.map(m=>m.key);p.usos={...(p.usos||{}),...Object.fromEntries(u.movs.map(m=>[m.key,m.usos]))}}}
  const nuevos=[],perdio=E.fin==='derrota',objetos=E.mochila.length;
  for(const u of E.reclutados){const p={uid:partida.sigUid++,id:u.id,nivel:u.nivel,xp:u.xp,movs:u.movs.map(m=>m.key),usos:Object.fromEntries(u.movs.filter(m=>m.usos).map(m=>[m.key,m.usos]))};partida.pokes.push(p);nuevos.push(p)}
  partida.mochila=perdio?[]:E.mochila.slice();if(!perdio)partida.dinero+=E.dinero;
  const cumplidas=perdio?[]:E.misiones.filter(m=>m.hecho),Gr=partida.gremio,r0=GremioMD.rango(Gr.puntos);
  for(const m of cumplidas){const p=m.premio;partida.dinero+=p.dinero;Gr.puntos+=p.puntos;Gr.hechas++;if(p.obj)(partida.mochila.length<MOCHILA_MAX?partida.mochila:partida.almacen).push(p.obj);Gr.activas=Gr.activas.filter(x=>x.id!==m.id)}
  const r1=GremioMD.rango(Gr.puntos);if(E.fin==='victoria')partida.completadas[E.maz.id]=(partida.completadas[E.maz.id]||0)+1;
  await guardar();
  const T={victoria:['¡Mazmorra superada!','bien'],derrota:['Tu líder no puede más','mal'],abandono:['Expedición abandonada','']}[E.fin]||['Fin de la expedición',''],eq=equipo();
  const yo=pon({t:esc(E.maz.nombre),c:'fin',solo:true,atras:base,h:`<div class="md-cu"><div class="md-res ${T[1]}"><h3>${T[0]}</h3><p>${E.fin==='victoria'?`Has recorrido los ${E.maz.pisos} pisos.`:`Llegaste al piso ${E.piso} de ${E.maz.pisos}.`}${E.fin!=='victoria'?' Conservas la experiencia y los Pokémon que se unieron.':''}</p></div>
   <div class="md-dat">${`<span class="${perdio&&E.dinero?'mal':''}"><b>${perdio?E.dinero?'-'+E.dinero:0:'+'+E.dinero}</b><small>Poké ${perdio?'perdidos':'encontrados'}</small></span>`}<span class="${perdio&&objetos?'mal':''}"><b>${perdio?objetos?'-'+objetos:0:objetos}</b><small>${perdio?'objetos perdidos':'objetos en la mochila'}</small></span><span><b>${nuevos.length}</b><small>${nuevos.length===1?'Pokémon nuevo':'Pokémon nuevos'}</small></span></div>
   <section class="md-w"><h4>Tu equipo</h4><div class="md-g cua">${eq.map((p,i)=>{const s=p.nivel-(antes[p.uid]??p.nivel);return`<div class="md-c${i?' eq':' lid'}${s?' sube':''}">${retrato(p.id,s?'Joyous':perdio?'Pain':'Normal')}<b>${esc(nm(p.id))}</b><small>Nv ${p.nivel}${s?` <i>+${s}</i>`:''}</small></div>`}).join('')}</div></section>
   ${nuevos.length?`<section class="md-w"><h4>Se han unido a ti</h4><div class="md-g cua">${nuevos.map(p=>`<div class="md-c">${retrato(p.id,'Happy')}<b>${esc(nm(p.id))}</b><small>Nv ${p.nivel}</small></div>`).join('')}</div></section>`:''}
   ${cumplidas.length?`<section class="md-w"><h4>Misiones cumplidas</h4><div class="md-miss">${cumplidas.map(m=>pant().carta(m,'hecha')).join('')}</div></section>`:''}</div>
   <footer class="md-pie"><button class="rel azul" data-k="ir:base">Al campamento</button><button class="rel oro" data-k="entra:${E.maz.id}">Otra vez</button></footer>`});
  pant().cabe();if(E.fin==='victoria')suena('tachan',0);
  if(r1.i>r0.i&&vez===yo){const N=MAZMORRAS.filter(m=>m.rango&&GremioMD.alcanzado(Gr.puntos,m.rango)&&!(r0.i>=GremioMD.RANGOS.findIndex(r=>r.n===m.rango)));
   ventana({t:'¡Subes de rango!',c:'rango',h:`<div class="md-sube">${medalla(r1,6)}<h4>Rango ${r1.n}</h4></div><p>${N.length?`Se abre una mazmorra nueva: ${N.map(m=>esc(m.nombre)).join(' y ')}.`:'El gremio está orgulloso de tu equipo.'}</p>`,b:[['si','¡Genial!','oro']]})}}

 // ---------- Entrar y salir del modo ----------
 function abrir(c,s){salir=s;monta();partida=null;base()}
 function cerrar(){PiezasMD.cierraVentanas();if(alSalir){const f=alSalir;alSalir=null;f()}vez++;ExpedicionMD.para()}
 // Ajustes → Mundo Misterioso → herramientas de prueba
 async function prueba(k){
  if(k==='test'){if(document.body.dataset.modo!=='mazmorra')return avisaAjustes('Entra en Mundo Misterioso y púlsalo desde allí.');if(ExpedicionMD.activa)return avisa('Primero termina la expedición.');return test({libre:true,sale:()=>base()})}   // hacerlo sin tocar la partida
  if(!partida&&!(await cargaPartida()))return avisaAjustes('Primero empieza una partida.');
  if(k==='rango'){const s=GremioMD.rango(partida.gremio.puntos).sig;if(!s)return avisaAjustes('Ya tienes el rango más alto.');partida.gremio.puntos=s.p;await guardar();avisaAjustes(`Rango ${s.n}.`);if(document.body.dataset.modo==='mazmorra'&&!ExpedicionMD.activa)base()}}
 const avisaAjustes=t=>{if(document.body.dataset.modo==='mazmorra')avisa(t);else alert(t)};
 return{abrir,cerrar,prueba};
})();
