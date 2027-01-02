// MODO GACHA: un salón de máquinas de cápsulas. Aquí están el armazón (cabecera, menú de abajo y paso de una pantalla a otra) y las pantallas de inicio,
// banners, resultado de una tirada, celebraciones, misiones, objetos y partida. Lo demás, en js/gacha:
//   maquina.js (la máquina, el salón y la escena de tirar) · piezas.js (iconos, cartas, ventanas) · cartas.js (lo que se calcula de una carta)
//   caja-pantallas.js (la caja y la ficha de cada carta) · eventos-pantallas.js (eventos) · guardado.js (perfiles y partidas)
// Estilos: css/gacha.css. Todo cuelga de #mm-gacha.
//  · Una pantalla se pinta con pon({t:'Título', h:'<html>', k:{acción:f}, atras:f}); lo que se toca lleva data-k="acción:dato".
//  · Lo que gasta o da algo guarda la partida ANTES de enseñar la escena: cerrar la página a media tirada no pierde nada.
const Gacha=(()=>{
  const{ic,esc,obj,premios,lista,carta,cartel,barra,ventana,pregunta,avisa,suena,tipo,rareza,grande,chapa}=Piezas,{rz,ORD}=Cartas,OSC=Pixel.OSC;
  const G=()=>document.getElementById('mm-gacha');
  let salir,perfil=null,partida=null,montado=false,CUE,NAV,TIT,DIN,ACC={},ATRAS=null,pantalla='',alSalir=null;
  const tengo=k=>Cartas.tengo(partida,k),hoy=()=>Misiones.fechaJuego(),plural=(n,s,p)=>n+' '+(n===1?s:p||s+'s');
  const fecha=s=>{const[y,m,d]=s.split('-').map(Number);return d+' de '+['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][m-1]};
  async function guardar(){
    try{await Guardado.guardarPartida(perfil,partida)}
    catch(e){ventana({t:'No se ha podido guardar',h:'<p>El navegador no tiene sitio. Guarda una copia de tu partida en «Partida» para no perderla.</p>'})}
  }
  const ctxM=()=>({rz,ORD}),reg=(ev,n)=>{if(partida)Misiones.registrar(partida,ev,n)};   // cuenta un evento para las misiones (se guarda con la partida)

  // ---------- Armazón ----------
  const MENU=[['inicio','Inicio'],['maquina','Banners'],['caja','Caja'],['eventos','Eventos'],['misiones','Misiones']];
  const IR={inicio:()=>inicio(),maquina:v=>banners(v),caja:()=>caja().abre(),eventos:()=>eventos().abrir(),misiones:()=>misiones(),fiesta:()=>celebraciones(),objetos:()=>objetos(),partida:()=>pPartida()};
  const COMUN={ir:v=>{const[a,...r]=v.split('/');if(IR[a])IR[a](r.join('/'))},atras:()=>atras(),ajustes:()=>Ajustes.abre('gacha')};
  function monta(){
    if(montado)return;montado=true;const c=G(),C=MODOS.find(m=>m.id==='gacha').col,f=Pixel.mez(C[2],OSC,.12);
    C.forEach((x,i)=>c.style.setProperty('--m'+(i+1),x));c.style.setProperty('--trama',Pixel.trama('gacha',f,Pixel.mez(f,C[0],.3)));
    c.innerHTML=`<canvas class="gc-fon"></canvas><header class="gc-cab"><button class="rel azul gc-b" data-k="atras"></button><h2></h2><button class="gc-din" data-k="ir:objetos" aria-label="Tus Pokécoin"></button><button class="rel azul gc-b" data-k="ajustes" aria-label="Ajustes">${Pixel.ajustes}</button></header>
      <div class="gc-cue" role="main"></div><nav class="gc-nav" aria-label="Gacha">${MENU.map(([k,n])=>`<button data-k="ir:${k}" data-n="${k}">${ic(k)}<span>${n}</span></button>`).join('')}</nav>`;
    CUE=c.querySelector('.gc-cue');NAV=c.querySelector('.gc-nav');TIT=c.querySelector('h2');DIN=c.querySelector('.gc-din');
    const rep=Maquina.salon(c.querySelector('.gc-fon'));let tr;new ResizeObserver(()=>{clearTimeout(tr);tr=setTimeout(rep,120)}).observe(c);
    c.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled||!c.contains(b)||b.closest('.gc-ven,.gc-tira'))return;const[a,...r]=b.dataset.k.split(':'),h=ACC[a]||COMUN[a];if(h)h(r.join(':'),b,e)});
    c.addEventListener('focusout',()=>setTimeout(()=>window.scrollTo(0,0),60));   // al cerrarse el teclado, el iPhone puede dejar la página corrida
    addEventListener('keydown',e=>{if(e.key!=='Escape'||document.body.dataset.modo!=='gacha'||Piezas.abierta||e.defaultPrevented||/INPUT|SELECT/.test(e.target.tagName))return;e.preventDefault();atras()});
  }
  const atras=()=>ATRAS?ATRAS():salir();
  function dinero(){const n=partida?tengo('pokecoin'):0;DIN.hidden=!partida;DIN.innerHTML=obj('pokecoin')+`<b>${n}</b>`}
  // o: {t título, h html, k acciones, atras (nada = salir del modo), n cuál del menú se enciende, c clase de la pantalla, solo (sin el menú)}
  function pon(o){
    if(alSalir){alSalir();alSalir=null}
    const c=G();pantalla=o.c||'';ACC=o.k||{};ATRAS=o.atras||null;c.dataset.p=o.c||'';c.classList.toggle('solo',!!o.solo);c.classList.toggle('sin',!partida);
    TIT.innerHTML=o.t;TIT.style.fontSize='';const w=TIT.clientWidth;if(w&&TIT.scrollWidth>w)TIT.style.fontSize=Pixel.talla(TIT.textContent,w,[28,26,24,22,20,18])+'px';const b=c.querySelector('.gc-cab [data-k=atras]');b.innerHTML=Pixel.ic(o.atras?'izq':'casa');b.setAttribute('aria-label',o.atras?'Volver':'Volver a los modos');
    CUE.className='gc-cue gc-p-'+(o.c||'');CUE.innerHTML=o.h;CUE.scrollTop=0;
    for(const x of NAV.children){if(x.dataset.n===o.n)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')}
    dinero();chapas();alSalir=o.fin||null;apoya(CUE);
  }
  // Números rojos del menú
  function chapas(){
    if(!partida)return;const N={misiones:Misiones.pendientes(partida,ctxM()),eventos:EVENTOS.reduce((s,e)=>s+(Eventos.tieneMisiones(e)?Eventos.misionesPendientes(partida,e,hoy()):0),0),maquina:partida.tutorial.inicial?0:'!'};
    for(const x of NAV.children){const n=N[x.dataset.n]||0;let u=x.querySelector('u');if(!n){if(u)u.remove();continue}if(!u){u=document.createElement('u');x.append(u)}u.textContent=n>99?'99':n}
  }
  // Los sprites grandes traen hueco alrededor: se mide y se apoyan por los pies
  function apoya(d){for(const i of d.querySelectorAll('img.gc-spr'))if(i.dataset.id)Maquina.sprite(i.dataset.id).then(s=>{if(!s.caja)return;const[x0,y0,x1,y1,w,h]=s.caja;i.style.setProperty('--pie',((h-1-y1)/h).toFixed(4));i.style.setProperty('--lado',(((w-1-x1)-x0)/2/w).toFixed(4));i.style.setProperty('--arr',(y0/h).toFixed(4))},()=>{})}

  // ---------- Celebraciones: qué hay abierto hoy ----------
  const activas=()=>Celebraciones.activas(CELEBRACIONES,partida,hoy()),estadoC=c=>Celebraciones.estado(c,partida,hoy());
  const quedan=c=>{const n=estadoC(c).quedan;return n===1?'¡Último día!':'Quedan '+n+' días'};
  // Todas las máquinas en las que se puede tirar: la gratuita (si no se ha usado) y las de cada celebración
  function maquinas(){
    const L=[];if(!partida.tutorial.inicial)for(const b of BANNERS)if(b.tipo==='tutorial')L.push({b,gratis:true});
    for(const c of activas())for(const b of c.banners||[])L.push({b,c});return L;
  }
  const mezcla=m=>m.gratis?{...m.b.relleno.prob}:BannersNormales.probabilidades(m.b,rz).porRareza;
  const mezclaM=m=>!m.gratis&&(m.b.destacados||[]).some(d=>d.tr)?{...mezcla(m),TR:m.b.aparte||3}:mezcla(m);   // con sus cápsulas nacaradas, si tiene cartas que se transforman
  const nuevaMaquina=m=>m?Maquina.crea({mezcla:mezclaM(m),color:m.gratis?'#2f9e8f':m.b.color,lineas:m.gratis?['¡Gratis!']:[m.b.cartel||m.b.nombre.replace(/^Banner (de|del|de la) /,'').replace(/^./,x=>x.toUpperCase()),estadoC(m.c).quedan===1?'¡Último día!':estadoC(m.c).quedan+' días']}):Maquina.crea({vacia:true,lineas:['CERRADO']});
  const destacadosDe=m=>m.gratis?[4,7,1]:(m.b.destacados||[]).map(d=>d.id);

  // ---------- Inicio ----------
  function novedades(){
    const L=maquinas().map(m=>({t:m.gratis?'Tu primera tirada':m.b.nombre,s:m.gratis?'Diez cápsulas gratis, con un inicial seguro':(m.b.destacados.every(d=>d.tr&&CartaTr.clase(d.tr)===CartaTr.clase(m.b.destacados[0].tr))?`Cartas ${CartaTr.corto(m.b.destacados[0].tr)}: `:'Destacados: ')+destacadosDe(m).map(Cartas.nombre).join(' y '),cinta:m.gratis?'¡Gratis!':quedan(m.c),ids:destacadosDe(m),k:'ir:maquina/'+m.b.id}));
    for(const c of activas())if(!(c.banners||[]).length)L.push({t:c.nombre,s:'Su máquina llegará pronto',cinta:quedan(c),ids:c.portada||[6,9,3],k:'ir:fiesta'});
    for(const e of EVENTOS){const r=e.fases[e.fases.length-1].rivales.map(x=>x.esp);if(Eventos.disponible(e,hoy()))L.push({t:e.nombre.replace(/^Jefe de prueba: /,'Jefe: '),s:esc(Eventos.TIPOS[e.tipo].nombre),ids:r,k:'evento:'+e.id,aviso:Eventos.tieneMisiones(e)&&Eventos.misionesPendientes(partida,e,hoy())||''})}
    for(const c of Celebraciones.proximas(CELEBRACIONES,partida,hoy()))L.push({t:c.nombre,s:'Empieza el '+fecha(estadoC(c).inicio),cinta:'Pronto',ids:c.portada||[],k:'ir:fiesta'});
    return L.slice(0,6);
  }
  function inicio(){
    const L=maquinas(),m=L[0],N=novedades(),yo=Cartas.companero(partida),pend=Misiones.pendientes(partida,ctxM());
    pon({t:esc(partida.jugador.nombre),c:'inicio',n:'inicio',h:`<div class="gc-esc"><canvas class="gc-maq"></canvas><img class="gc-yo" alt="">${yo?`<button class="gc-com" data-k="companero" aria-label="${esc(Cartas.nombre(yo.especieId))}: ver su ficha">${grande(yo.especieId)}</button>`:''}</div>
      <div class="gc-nov"><div class="gc-pasa">${N.map(n=>cartel(n)).join('')}</div>${N.length>1?`<div class="gc-pun">${N.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`:''}</div>
      <div class="gc-hoy">${hoyHtml()}</div>
      <button class="rel oro gc-tirar" data-k="ir:${m?'maquina':'eventos'}">${m?m.gratis?'¡Tirada gratis!':'¡Tirar!':'Eventos'}</button>
      <div class="gc-men">${[['fiesta','Celebraciones',''],['objetos','Objetos',''],['tienda','Tienda','pronto'],['partida','Partida','']].map(([k,n,x])=>`<button class="rel azul ${x}" data-k="${x?'pronto':'ir:'+k}">${ic({fiesta:'fiesta',objetos:'mochila',tienda:'tienda',partida:'disco'}[k])}<span>${n}</span></button>`).join('')}</div>`,
      k:{companero:()=>caja().ficha(yo.id,inicio),evento:v=>eventos().evento(v),pronto:()=>avisa('La tienda abrirá más adelante'),login:()=>ventanaLogin(),reclama:reclamaDe(inicio)},
      fin:()=>{V.para();clearInterval(rel);ob.disconnect()}});
    Perfil.pinta(CUE.querySelector('.gc-yo'));
    const V=vistaMaquina(CUE.querySelector('.gc-maq'),CUE.querySelector('.gc-esc'),nuevaMaquina(m),'inicio');
    // Los carteles pasan solos (en el móvil se deslizan con el dedo)
    const P=CUE.querySelector('.gc-pasa'),pun=[...CUE.querySelectorAll('.gc-pun i')];let i=0,tocado=0;
    const rel=setInterval(()=>{if(document.hidden||P.scrollWidth<=P.clientWidth+4||performance.now()-tocado<9000)return;i=(i+1)%N.length;P.scrollTo({left:i*P.clientWidth,behavior:'smooth'})},5200);
    // En pantallas anchas van en columna: se encogen un poco para caber todos, y si aun así no caben, la lista se desplaza. Las misiones que no caben no se pueden pulsar
    const HL=CUE.querySelector('.gc-hoy .hl'),acomoda=()=>{const col=getComputedStyle(P).flexDirection==='column',n=N.length;
      if(col)P.style.setProperty('--alto',Math.max(104,Math.min(132,Math.floor((P.clientHeight-8-(n-1)*20)/Math.max(1,n))))+'px');P.classList.toggle('mas',col&&P.scrollHeight>P.clientHeight+4);P.style.setProperty('--mas-arr',P.scrollTop>6?'34px':'0px');P.style.setProperty('--mas-aba',P.scrollTop+P.clientHeight<P.scrollHeight-6?'34px':'0px');
      if(HL)for(const e of HL.children)e.inert=e.offsetLeft>HL.firstElementChild.offsetLeft+20},ob=new ResizeObserver(acomoda);
    acomoda();ob.observe(P);P.addEventListener('scroll',acomoda,{passive:true});
    P.addEventListener('scroll',()=>{const n=Math.round(P.scrollLeft/Math.max(1,P.clientWidth));pun.forEach((x,j)=>x.classList.toggle('on',j===n));i=n},{passive:true});
    P.addEventListener('pointerdown',()=>{tocado=performance.now()},{passive:true});
  }
  // La máquina en su escena: el tamaño del píxel sale del sitio que hay. --arr y --aba (en el CSS) son lo que tapan los carteles de arriba y los botones de abajo
  function vistaMaquina(cv,E,M,donde){
    let V=null,w=0,h=0,t=0;
    const mide=()=>{const r=E.getBoundingClientRect();if(!r.width||Math.abs(r.width-w)<2&&Math.abs(r.height-h)<2)return;w=r.width;h=r.height;const s=getComputedStyle(E),n=k=>parseFloat(s.getPropertyValue(k))||0,aba=n('--aba'),cx=n('--cx')||.5,dpr=Math.max(1,window.devicePixelRatio||1),lat=[...E.parentNode.querySelectorAll('.gc-nov,.gc-hoy')].filter(e=>e.offsetHeight>150).map(e=>e.offsetWidth+44),libre=w-(lat.length>1?2*Math.max(...lat):lat[0]||0);
      const z=Math.max(1,Math.min(6,Math.floor(Math.min((h-n('--arr')-aba)/172,libre/(donde==='inicio'?152:176))*dpr)/dpr)),o={z,pie:1-aba/h,cx};
      for(const[k,v]of[['--z',z],['--z2',Math.max(1,Math.round(z*dpr*.74)/dpr)],['--suelo',Math.round(aba)+'px']])E.style.setProperty(k,v);if(V)V.ajusta(o);else V=Maquina.vista(cv,{...o,maquina:M})};
    mide();const o=new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(mide,60)});o.observe(E);
    return{cambia:(m,d)=>V&&V.cambia(m,d),para(){o.disconnect();clearTimeout(t);if(V)V.para()}};
  }
  function hoyHtml(){const L=Misiones.DIARIAS.concat(Misiones.GENERALES).filter(m=>!Misiones.reclamada(partida,m)).map(m=>({m,p:Misiones.progreso(partida,m,ctxM())})).sort((a,b)=>(b.p>=b.m.meta)-(a.p>=a.m.meta)||(a.m.tipo==='general')-(b.m.tipo==='general')).slice(0,4);
    return`<h3>Premio diario</h3>${semana()}<h3>Misiones</h3><div class="hl">${L.map(x=>mision(x.m)).join('')}</div><button class="rel azul gc-mas" data-k="ir:misiones">Ver todas</button>`}

  // ---------- Banners: cada uno es una máquina ----------
  let cual=0;
  function banners(id){
    const L=maquinas();if(id){const i=L.findIndex(m=>m.b.id===id);if(i>=0)cual=i}if(cual>=L.length)cual=0;const m=L[cual];
    pon({t:'Banners',c:'banners',n:'maquina',h:`<div class="gc-esc"><canvas class="gc-maq"></canvas><div class="gc-des"></div>${L.length>1?`<button class="rel azul gc-b gc-iz" data-k="otra:-1" aria-label="Máquina anterior">${Pixel.ic('izq')}</button><button class="rel azul gc-b gc-de" data-k="otra:1" aria-label="Máquina siguiente">${Pixel.ic('der')}</button><div class="gc-pun">${L.map((_,i)=>`<i${i===cual?' class="on"':''}></i>`).join('')}</div>`:''}</div><section class="gc-inf"></section><footer class="gc-pie"></footer>`,
      k:{otra:d=>{cual=(cual+ +d+L.length)%L.length;V.cambia(nuevaMaquina(L[cual]),+d);info(L[cual]);CUE.querySelectorAll('.gc-pun i').forEach((x,i)=>x.classList.toggle('on',i===cual))},tira:n=>{const q=L[cual];q.gratis?tiraGratis(q.b):tirar(q.b,q.c,+n)},cartas:()=>verCartas(L[cual]),especie:v=>verEspecie(L[cual],+v),probs:()=>verProbs(L[cual])},
      fin:()=>V.para()});
    info(m);const V=vistaMaquina(CUE.querySelector('.gc-maq'),CUE.querySelector('.gc-esc'),nuevaMaquina(m),'banners');
  }
  function info(m){
    const I=CUE.querySelector('.gc-inf'),P=CUE.querySelector('.gc-pie'),D=CUE.querySelector('.gc-des');I.classList.toggle('cerr',!m);
    if(!m){const X=Celebraciones.proximas(CELEBRACIONES,partida,hoy());D.innerHTML='';P.innerHTML='';
      I.innerHTML=`<h3>No hay máquinas abiertas</h3><p>Cada celebración trae la suya. ${X.length?`La siguiente es «${esc(X[0].nombre)}», el ${fecha(estadoC(X[0]).inicio)}.`:'La próxima todavía no tiene fecha.'}</p><button class="rel azul gc-an" data-k="ir:fiesta">Ver celebraciones</button>`;return}
    const ids=destacadosDe(m);D.innerHTML=ids.slice(0,2).map((id,i)=>`<button data-k="especie:${id}" aria-label="${esc(Cartas.nombre(id))}">${grande(id)}${m.gratis?'':chapa(m.b.destacados[i].tr)}</button>`).join('');apoya(D);
    const pr=mezcla(m),tot=Object.values(pr).reduce((a,b)=>a+b,0),probs=`<button class="gc-prob" data-k="probs" aria-label="Probabilidades">${ORD.filter(r=>pr[r]>0).map(r=>`<span class="gc-${r}" style="flex:${Math.max(9,pr[r]/tot*100).toFixed(1)}"><b>${r}</b><small>${pc(pr[r]/tot*100)}</small></span>`).join('')}</button>`;
    if(m.gratis){
      I.innerHTML=`<h3>${esc(m.b.nombre)}</h3><p>Diez cápsulas: un inicial seguro y nueve Pokémon más. Si no te convencen, repite las veces que quieras.</p>${probs}<button class="rel azul gc-an" data-k="cartas">Ver cartas</button>${ANCHA.matches?`<div class="gc-todas">${todas(m)}</div>`:''}`;
      P.innerHTML='<button class="rel oro gc-x10" data-k="tira:10"><b>¡Tirada gratis!</b><small>10 cápsulas</small></button>';return}
    const b=m.b,n=(partida.pity&&partida.pity[b.id])||0,f=b.pity-n,pcs=tengo('pokecoin');
    I.innerHTML=`<h3>${esc(b.nombre)}</h3><p class="gc-sub"><span>${esc(m.c.nombre)} · </span>${quedan(m.c)}</p><div class="gc-dos">${(b.destacados||[]).map(d=>carta({especieId:d.id,arquetipo:d.arq,tr:d.tr},{k:'especie:'+d.id,pie:'Destacado'})).join('')}
      ${b.pity&&ids.length?`<div class="gc-gar">${ic('escudo')}<span><b>${f<=1?'¡La próxima es un destacado seguro!':`Destacado seguro en ${f} tiradas o menos`}</b>${barra(n,b.pity,'pasos')}<small>${n} de ${b.pity}</small></span></div>`:''}</div>${probs}<button class="rel azul gc-an" data-k="cartas">Ver cartas</button>${ANCHA.matches?`<div class="gc-todas">${todas(m)}</div>`:''}`;
    I.querySelectorAll('.gc-ba.pasos').forEach(x=>x.style.setProperty('--n',b.pity));
    P.innerHTML=[[1,b.precio.una,'azul'],[10,b.precio.multi,'oro']].map(([k,p,c])=>`<button class="rel ${pcs<p?'no':c} gc-x${k}" data-k="tira:${k}"><b>${k===1?'1 tirada':'10 tiradas'}</b><small>${obj('pokecoin')}${p}${pcs<p?` · te faltan ${p-pcs}`:''}</small></button>`).join('');
  }
  const pc=v=>(v<1?v.toFixed(1):v>=10?Math.round(v):v.toFixed(1)).toString().replace('.',',').replace(/,0$/,'')+' %';
  function verProbs(m){
    const pr=mezcla(m),tot=Object.values(pr).reduce((a,b)=>a+b,0),p=m.gratis?null:BannersNormales.probabilidades(m.b,rz);
    ventana({t:'Probabilidades',h:`<table class="gc-tab">${ORD.filter(r=>pr[r]>0).map(r=>`<tr><td>${rareza(r)}</td><td>${barra(pr[r],tot,'gc-'+r)}</td><td>${(pr[r]/tot*100).toFixed(1).replace('.',',')} %</td></tr>`).join('')}</table><p>${m.gratis?'Una de las diez es siempre un inicial. Estas son las probabilidades de las otras nueve, y ninguna se repite.':`En cada tirada, un ${p.destacado.toFixed(1).replace('.',',')} % de que salga un destacado.${m.b.pity?` Si pasan ${m.b.pity-1} sin ninguno, la siguiente lo es seguro.`:''}`}</p>`});
  }
  const ANCHA=matchMedia('(min-width:900px) and (min-height:521px)');
  // Las cartas de una máquina. En el ordenador van en la propia pantalla (los destacados ya salen arriba); en el móvil, en una ventana
  function todas(m,ventana_){
    const b=m.b,D=m.gratis?b.garantizado.pool.map(e=>({id:e.id,d:1})):(b.destacados||[]).map(e=>({...e,d:1})),R=(m.gratis?b.relleno.pool:b.pool||[]).map(e=>({...e})),por=(a,c)=>ORD.indexOf(rz(c.id))-ORD.indexOf(rz(a.id))||a.id-c.id;
    const g=(t,L)=>L.length?`<h4>${t} <small>${L.length}</small></h4><div class="gc-g">${L.sort(por).map(e=>carta({especieId:e.id,arquetipo:e.arq,tr:e.tr},{pie:e.arq?Cartas.nombreArq(e.arq):NT[Cartas.tipos(e.id)[0]]})).join('')}</div>`:'';
    return(m.gratis||ventana_?g(m.gratis?'Iniciales: uno seguro':'Destacados',D):'')+g(m.gratis?'Los demás':ventana_?'También pueden salir':'Otras que pueden salir',R);
  }
  const verCartas=m=>ventana({t:esc(m.b.nombre),c:'ancha',h:todas(m,true),b:[]});
  function verEspecie(m,id){
    const d=!m.gratis&&(m.b.destacados||[]).find(x=>x.id===id),r=rz(id),s=statsBase(id),E=Object.entries(Cartas.ST);
    ventana({t:esc(Cartas.nombre(id)),h:`<div class="gc-esp" style="${Piezas.tono(Cartas.tipos(id)[0])}">${grande(id)}<div>${rareza(r)}${Cartas.tipos(id).map(tipo).join('')}</div></div>${d?`<p>Sale como <b>${esc(Cartas.nombreArq(d.arq))}</b> en esta máquina.</p>${Piezas.panelTr(id,d.tr)}`:''}<div class="gc-sts">${E.map(([k,n])=>`<span>${n}</span>${barra(s[k],180)}<b>${s[k]}</b>`).join('')}</div>`,alPoner:V=>{apoya(V);if(d&&d.tr)Piezas.pintaTr(V,apoya)}});
  }

  // ---------- Tirar ----------
  const COMO=()=>Ajustes.valor('gacha-tirada')||'entera';
  // Lo que enseña la escena de cada cápsula. Nueva = la primera de su especie en la caja
  const paraEscena=(L,antes)=>L.map(t=>{const c=t.inst||t,n=!antes.has(c.especieId);antes.add(c.especieId);t.nueva=n;return{id:c.especieId,r:c.tr?'TR':rz(c.especieId),...(c.tr&&{rz:rz(c.especieId),tr:chapa(c.tr,'gr'),col:{mega:'#a06bff',giga:'#ff2d63'}[CartaTr.clase(c.tr)]||(Pixel.TONO[c.tr.tera]||['#a78bfa'])[0]}),nombre:esc(Cartas.nombre(c.especieId)),sub:Cartas.nombreArq(c.arquetipo),nueva:n,destacado:t.destacado}});
  async function tirar(b,c,veces){
    const precio=veces===1?b.precio.una:b.precio.multi,m={b,c};
    if(tengo('pokecoin')<precio){suena('nada');avisa(`Te faltan ${precio-tengo('pokecoin')} Pokécoin. Se ganan en las misiones, en los eventos y entrando cada día`,'mal');return}
    let r;try{r=BannersNormales.tiradas(b,rz,(partida.pity&&partida.pity[b.id])||0,veces)}catch(e){avisa('Esta máquina está vacía','mal');return}
    const antes=new Set(partida.box.map(x=>x.especieId));Cartas.gasta(partida,'pokecoin',precio);
    partida.pity=partida.pity||{};partida.pity[b.id]=r.pity;
    for(const t of r.cartas)t.inst=Guardado.nuevaCarta(partida,t,'banner:'+b.id);
    reg('tirada',veces);Cartas.asegurar(partida);await guardar();
    const E=paraEscena(r.cartas,antes),como=COMO(),M=nuevaMaquina(m);
    if(como!=='no')await Maquina.tirada(E,{mezcla:mezclaM(m),color:M.color,monedas:precio,rapida:como==='rapida'});
    resultado(m,r.cartas);
  }
  function resultado(m,L){
    const{b,c}=m,nd=L.filter(t=>t.destacado).length,n=(partida.pity&&partida.pity[b.id])||0,pcs=tengo('pokecoin'),nn=L.filter(t=>t.nueva).length;
    pon({t:'Resultado',c:'resultado',n:'maquina',atras:()=>banners(b.id),solo:true,h:`<div class="gc-res"><h3>${nd?`¡${plural(nd,'destacado')}!`:nn?`${plural(nn,'Pokémon nuevo','Pokémon nuevos')}`:'Más copias para fusionar'}</h3>${premioMesa(L)}<p>${b.pity&&(b.destacados||[]).length?`${ic('escudo')} Destacado seguro en ${b.pity-n} tiradas o menos`:''}</p></div>
      <footer class="gc-pie">${[[1,b.precio.una,'azul'],[10,b.precio.multi,'oro']].map(([k,p,cl])=>`<button class="rel ${pcs<p?'no':cl}" data-k="tira:${k}"><b>${k===1?'Otra':'Otras 10'}</b><small>${obj('pokecoin')}${p}</small></button>`).join('')}<button class="rel azul" data-k="ir:caja"><b>Caja</b></button></footer>`,
      k:{tira:k=>tirar(b,c,+k),carta:id=>caja().ficha(id,()=>resultado(m,L))}});
  }
  const premioMesa=(L,k=true)=>`<div class="gc-mesa n${L.length}">${[...L].sort((a,b)=>!!b.tr-!!a.tr||ORD.indexOf(rz((b.inst||b).especieId))-ORD.indexOf(rz((a.inst||a).especieId))).map((t,i)=>carta(t.inst||t,{k:k&&t.inst?'carta:'+t.inst.id:'',et:t.tr?CartaTr.nombre(t.tr):t.destacado?'Destacado':t.nueva&&k?'Nuevo':'',c:'sale',pie:t.inst?undefined:Cartas.nombreArq(t.arquetipo)}).replace('style="',`style="--i:${i};`)).join('')}</div>`;
  // La máquina gratuita: se puede repetir hasta quedarse con una tirada. Hasta entonces no se guarda nada
  async function tiraGratis(b,veces=0){
    const t=tiradaInicial(b,rz),m={b,gratis:true},M=nuevaMaquina(m),como=COMO();
    if(como!=='no')await Maquina.tirada(paraEscena(t,new Set()),{mezcla:mezcla(m),color:M.color,rapida:veces>0||como==='rapida'});
    pon({t:b.nombre,c:'resultado',n:'maquina',atras:()=>banners(),solo:true,h:`<div class="gc-res"><h3>¿Te los quedas?</h3>${premioMesa(t,false)}<p>${veces?`Has repetido ${plural(veces,'vez','veces')}. `:''}Puedes repetir hasta que te gusten.</p></div>
      <footer class="gc-pie"><button class="rel azul" data-k="otra"><b>Repetir</b></button><button class="rel oro" data-k="vale"><b>¡Me los quedo!</b></button></footer>`,
      k:{otra:()=>tiraGratis(b,veces+1),vale:async()=>{
        if(!await pregunta('¿Te quedas con estos?','Después ya no podrás repetir esta tirada.','¡Me los quedo!'))return;
        for(const c of t)Guardado.nuevaCarta(partida,c,'banner:'+b.id);
        partida.tutorial.inicial=true;Cartas.asegurar(partida);await guardar();suena('tachan');caja().abre();avisa('¡Diez Pokémon nuevos en tu caja!');
      }}});
  }

  // ---------- Celebraciones ----------
  function celebraciones(){
    const A=activas(),X=Celebraciones.proximas(CELEBRACIONES,partida,hoy());
    pon({t:'Celebraciones',c:'fiesta',atras:inicio,h:`${A.map(c=>{const st=estadoC(c),d=Celebraciones.dias(st.inicio,st.fin)+1,B=c.banners||[],r=c.regalo;
      return`<section class="gc-cel">${cartel({t:c.nombre,s:`${quedan(c)}: hasta el ${fecha(st.fin)}`,ids:c.portada||(B[0]&&B[0].destacados||[]).map(x=>x.id),k:B.length?'ir:maquina/'+B[0].id:'nada'})}${barra(st.quedan,d)}<p>${esc(c.desc||'')}</p>
        <div class="gc-fil">${r?`<span>${ic('regalo')} Regalo recibido ${premios(r)}</span>`:''}${B.map(b=>`<button class="rel oro" data-k="ir:maquina/${b.id}">${ic('maquina')} ${esc(b.nombre)}</button>`).join('')||`<span>${ic('maquina')} Su máquina llegará pronto</span>`}</div></section>`}).join('')}
      ${X.map(c=>{const st=estadoC(c);return`<section class="gc-cel prox">${cartel({t:c.nombre,s:`Del ${fecha(st.inicio)} al ${fecha(st.fin)}`,cinta:st.empieza===1?'¡Mañana!':`Faltan ${st.empieza} días`,ids:c.portada||[],k:'nada'})}<p>${esc(c.desc||'')}</p></section>`}).join('')}
      ${A.length||X.length?'':`<div class="gc-nada">${ic('fiesta',4)}<h3>Ahora no hay ninguna</h3><p>Las celebraciones duran un mes y traen su máquina, sus regalos y sus eventos.</p></div>`}`,k:{nada:()=>{}}});
  }

  // ---------- Misiones y premio diario ----------
  let pestM='diarias';
  function semana(){const d0=Misiones.diaLogin(partida);return`<div class="gc-sem">${Misiones.LOGIN.map((p,i)=>{const d=i+1;return`<span class="${d<d0?'ya':d===d0?'hoy':''}"><b>${d===d0?'Hoy':'Día '+d}</b>${Object.entries(p).map(([k,n])=>`<i title="${esc(objetoNombre(k))}">${obj(k)}<small>${n}</small></i>`).join('')}</span>`}).join('')}</div>`}
  function mision(m){const p=Misiones.progreso(partida,m,ctxM()),ok=p>=m.meta,ya=Misiones.reclamada(partida,m);
    return`<div class="gc-mis ${ya?'ya':ok?'ok':''}"><div><b>${esc(m.nombre)}</b><small>${esc(m.desc)}</small>${barra(p,m.meta)}<em>${p} de ${m.meta}</em></div><div class="tal">${premios(m.premio)}${ya?`<span class="hecho">${Piezas.uno('si','#7dff6a')} Hecha</span>`:ok?`<button class="rel oro" data-k="reclama:${m.id}">Reclamar</button>`:''}</div></div>`}
  const reclamaDe=v=>async id=>{const p=id==='todas'?Misiones.reclamarTodas(partida,ctxM()):Misiones.reclamar(partida,id,ctxM());if(!p)return;await guardar();suena('moneda');v();avisa('Recibes '+premios(p))};
  function misiones(){
    const x=ctxM(),L={diarias:Misiones.DIARIAS,generales:Misiones.GENERALES},P=k=>L[k].filter(m=>Misiones.progreso(partida,m,x)>=m.meta&&!Misiones.reclamada(partida,m)).length,pend=P('diarias')+P('generales');
    if(pestM==='diarias'&&!P('diarias')&&P('generales')&&!misiones.v)pestM='generales';misiones.v=1;
    const orden=m=>Misiones.reclamada(partida,m)?2:Misiones.progreso(partida,m,x)>=m.meta?0:1,r=(partida.login&&partida.login.racha)||0;
    pon({t:'Misiones',c:'misiones',n:'misiones',h:`<section class="gc-log"><h3>Premio diario <small>${r>1?`Llevas ${r} días seguidos`:'Entra cada día para seguir la racha'}</small></h3>${semana()}</section>
      <div class="gc-pes">${[['diarias','Diarias'],['generales','Generales']].map(([k,n])=>`<button data-k="pes:${k}" aria-pressed="${k===pestM}">${n}${P(k)?`<u>${P(k)}</u>`:''}</button>`).join('')}</div>
      <div class="gc-lis">${pend>1?`<button class="rel oro gc-tod" data-k="reclama:todas">Reclamar las ${pend}</button>`:''}${[...L[pestM]].sort((a,b)=>orden(a)-orden(b)).map(mision).join('')}<p class="gc-nota">${pestM==='diarias'?'Las diarias vuelven a empezar cada día a las 00:00.':'Las generales se hacen una sola vez.'}</p></div>`,
      k:{pes:v=>{pestM=v;const y=CUE.scrollTop;misiones();CUE.scrollTop=y},reclama:reclamaDe(()=>{const y=CUE.scrollTop;misiones();CUE.scrollTop=y})}});
  }
  // Al entrar: el premio de hoy y los regalos de las celebraciones que empiezan
  async function ventanaLogin(log,cels=[]){
    if(log)await ventana({t:'Premio diario',c:'premio',h:`<p>Día ${log.dia} de 7${log.racha>1?` · ${log.racha} días seguidos`:''}</p>${semana()}<div class="gc-gana">${Object.entries(log.premio).map(([k,n])=>`<span>${obj(k,2)}<b>${n} × ${esc(objetoNombre(k))}</b></span>`).join('')}</div>`,b:[['si','¡Gracias!','oro']],alPoner:()=>suena('moneda')});
    for(const m of cels)await ventana({t:esc(m.celebracion.nombre),c:'premio',h:`<p>¡Ya ha empezado! ${esc(m.celebracion.desc||'')}</p><div class="gc-gana">${Object.entries(m.premio).map(([k,n])=>`<span>${obj(k,2)}<b>${n} × ${esc(objetoNombre(k))}</b></span>`).join('')}</div>`,b:[['si','¡Gracias!','oro']],alPoner:()=>suena('tachan')});
  }

  // ---------- Objetos ----------
  let grupoO='todos';
  function objetos(){
    const usos={};for(const k in EVOLUCIONES)for(const e of EVOLUCIONES[k])for(const[o]of Cartas.costes(e))(usos[o]=usos[o]||[]).push(+k);
    const cl=k=>k==='pokecoin'?'monedas':Experiencia.XP_CARAMELO[k]?'caramelos':usos[k]?'evolucion':'equipar',L=Object.entries(partida.objetos||{}).filter(([,n])=>n>0);
    const desc=k=>k==='pokecoin'?'Para tirar en las máquinas':Experiencia.XP_CARAMELO[k]?`Da ${Experiencia.XP_CARAMELO[k].toLocaleString('es')} de experiencia`:usos[k]?'Hace evolucionar a '+[...new Set(usos[k])].slice(0,4).map(Cartas.nombre).join(', ')+(new Set(usos[k]).size>4?'…':''):esc(HabCarta.infoObj(k).d);
    const O=['monedas','caramelos','evolucion','equipar'],GR=[['todos','Todos'],['caramelos','Caramelos'],['evolucion','Evolución'],['equipar','Equipar']],V=L.filter(([k])=>grupoO==='todos'||cl(k)===grupoO).sort((a,b)=>O.indexOf(cl(a[0]))-O.indexOf(cl(b[0])));
    pon({t:'Objetos',c:'objetos',atras:inicio,h:`<div class="gc-pes">${GR.map(([k,n])=>`<button data-k="pes:${k}" aria-pressed="${k===grupoO}">${n}</button>`).join('')}</div><div class="gc-lis">${V.map(([k,n])=>`<div class="gc-obj">${obj(k,2)}<div><b>${esc(objetoNombre(k))}</b><small>${desc(k)}</small></div><em>${n}</em></div>`).join('')||'<div class="gc-nada"><h3>Aquí no hay nada</h3><p>Los objetos se ganan en los eventos y en las misiones.</p></div>'}</div>`,k:{pes:v=>{grupoO=v;objetos()}}});
  }

  // ---------- Partida ----------
  function pPartida(){
    const c=(partida.misiones&&partida.misiones.cont)||{},D=[['Cartas',partida.box.length],['Especies',new Set(partida.box.map(x=>x.especieId)).size],['Tiradas',c.tirada||0],['Evoluciones',c.evolucion||0],['Fusiones',c.fusion||0],['Nivel más alto',partida.box.reduce((m,x)=>Math.max(m,x.nivel),0)]];
    const act=hoy(),real=Misiones.hoyLocal();
    pon({t:'Partida',c:'partida',atras:inicio,h:`<section class="gc-per"><img class="gc-yo" alt=""><div><h3>${esc(partida.jugador.nombre)}</h3><p>Juega desde el ${fecha(partida.jugador.creado)}</p></div><button class="rel azul gc-b" data-k="nombre" aria-label="Cambiar el nombre">${Pixel.lapiz}</button></section>
      <div class="gc-num">${D.map(([n,v])=>`<span><b>${v}</b><small>${n}</small></span>`).join('')}</div>
      <div class="gc-ops"><button class="rel azul" data-k="exporta">Guardar una copia<small>Descarga un archivo con tu partida</small></button><button class="rel azul" data-k="importa">Recuperar una copia<small>Entra como un perfil nuevo</small></button><button class="rel azul" data-k="perfiles">Cambiar de perfil<small>Cada uno tiene su partida</small></button><button class="rel rojo" data-k="borra">Borrar este perfil<small>No se puede deshacer</small></button></div>
      ${act!==real?`<p class="gc-nota mal">Estás jugando con la fecha del ${fecha(act)}. Se cambia en Ajustes → Gacha.</p>`:''}<input type="file" accept=".json,application/json" hidden>`,
      k:{perfiles:()=>perfiles(),importa:()=>CUE.querySelector('input').click(),
        exporta:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([Guardado.exportarPartida(partida)],{type:'application/json'}));a.download='gacha-'+partida.jugador.nombre.replace(/[^\w-]+/g,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);avisa('Copia guardada')},
        nombre:async()=>{let n='';const v=await ventana({t:'Tu nombre',h:`<input class="gc-in" maxlength="20" value="${esc(partida.jugador.nombre)}" aria-label="Tu nombre" autocomplete="off">`,b:[['','Cancelar'],['si','Guardar','oro']],alPoner:(V,cierra)=>{const i=V.querySelector('input');n=i.value;i.oninput=()=>n=i.value;i.onkeydown=e=>{if(e.key==='Enter')cierra('si')};i.focus();i.select()}});n=n.trim();if(v!=='si'||!n)return;partida.jugador.nombre=n;await guardar();await Guardado.renombrar(perfil,n);pPartida()},
        borra:async()=>{if(!await pregunta('¿Borrar este perfil?',`Se borra la partida de «${esc(partida.jugador.nombre)}» con sus ${plural(partida.box.length,'carta')}. No se puede deshacer.`,'Borrar','rojo'))return;await Guardado.borrarPerfil(perfil);perfiles()}}});
    Perfil.pinta(CUE.querySelector('.gc-yo'));lee(CUE.querySelector('input'));
  }
  function lee(i){i.onchange=async()=>{try{const id=await Guardado.importarPartida(await i.files[0].text());await entra(id);avisa('Copia recuperada')}catch(e){ventana({t:'No se ha podido abrir',h:'<p>Ese archivo no es una copia de una partida del Gacha.</p>'})}}}

  // ---------- Perfiles ----------
  async function entra(id){perfil=id;await Guardado.elegirPerfil(id);partida=await Guardado.cargarPartida(id);if(!partida)return perfiles();empieza()}
  async function perfiles(){
    partida=null;perfil=null;const P=await Guardado.listarPerfiles(),D=await Promise.all(P.map(p=>Guardado.cargarPartida(p.id).catch(()=>null)));
    pon({t:'Gacha',c:'perfiles',solo:true,h:`<div class="gc-qui"><h3>${P.length?'¿Quién juega?':'¡Bienvenido al salón!'}</h3>${P.map((p,i)=>`<button class="rel azul" data-k="entra:${p.id}">${D[i]&&D[i].box.length?`<span class="ca">${Equipos.cara(Cartas.companero(D[i]).especieId)}</span>`:''}<b>${esc(p.nombre)}</b><small>${D[i]?plural(D[i].box.length,'carta'):'Partida dañada'}</small></button>`).join('')}
      <form><label>${P.length?'Perfil nuevo':'¿Cómo te llamas?'}<input class="gc-in" maxlength="20" placeholder="Tu nombre" value="${P.length||Perfil.nuevo?'':esc(Perfil.nombre)}" autocomplete="off"></label><button class="rel oro">${P.length?'Crear':'¡Empezar!'}</button></form><button class="gc-enl" data-k="importa">Recuperar una copia guardada</button><input type="file" accept=".json,application/json" hidden></div>`,
      k:{entra:id=>entra(id),importa:()=>CUE.querySelector('input[type=file]').click()}});
    lee(CUE.querySelector('input[type=file]'));
    CUE.querySelector('form').onsubmit=async e=>{e.preventDefault();const i=CUE.querySelector('.gc-in'),n=i.value.trim();if(!n){i.focus();return}await entra(await Guardado.crearPerfil(n))};
  }
  // Lo de cada día: pone al día las cartas, da el premio diario y los regalos, y enseña el inicio
  function empieza(){
    let cambio=Cartas.asegurar(partida);const r=Misiones.entrar(partida),c=Celebraciones.entrar(CELEBRACIONES,partida,hoy());
    if(cambio||r.cambio||c.cambio)guardar();misiones.v=0;inicio();if(r.login||c.mensajes.length)ventanaLogin(r.login,c.mensajes);
  }

  // ---------- Las pantallas de los otros archivos ----------
  const X={partida:()=>partida,pon,guardar,reg,hoy,inicio,apoya,dinero,cue:()=>CUE,tengo,ventanaLogin,volverCaja:()=>caja().abre()};
  let CJ,EV;const caja=()=>CJ=CJ||GachaCaja.crear(X),eventos=()=>EV=EV||GachaEventos.crear({...X,caja});

  // Punto de entrada: lo llama el menú de modos
  let entrando=null;
  const abrir=(_,volver)=>entrando=empezarModo(volver);
  async function empezarModo(volver){
    salir=volver;monta();Maquina.carga();pintaBarra();
    if(partida&&perfil){const id=await Guardado.perfilActivo();if(id===perfil){partida=await Guardado.cargarPartida(id)||partida;return empieza()}}
    perfil=await Guardado.perfilActivo();partida=perfil?await Guardado.cargarPartida(perfil):null;
    if(partida)empieza();else perfiles();
  }
  // Para probar sin esperar (Ajustes → Gacha): cuando esté equilibrado se puede borrar, con sus líneas de abajo
  async function prueba(k){
    if(document.body.dataset.modo!=='gacha')irA('gacha');await entrando;
    if(k==='ver'){
      const por={};for(let id=1;id<=1025;id++)(por[rz(id)]=por[rz(id)]||[]).push(id);
      await Maquina.tirada(['N','N','R','R','R','SR','SR','SSR','UR','LR'].filter(r=>por[r]).map(r=>{const id=por[r][Math.random()*por[r].length|0];return{id,r,nombre:esc(Cartas.nombre(id)),nueva:true}}).slice(1).concat(paraEscena([{especieId:359,arquetipo:'fisico',tr:{mega:'absolite'}}],new Set())),{monedas:30,mezcla:{N:20,R:35,SR:20,SSR:10,UR:5,LR:5,TR:5}});
      return avisa('Era de ejemplo: tu partida no ha cambiado')}
    if(!partida){ventana({t:'Primero, un perfil',h:'<p>Entra en el Gacha y elige quién juega.</p>'});return}
    const da=()=>{for(const[o,n]of Object.entries(OBJETOS_PRUEBA))partida.objetos[o]=tengo(o)+n};
    if(k==='fecha'){let f=hoy();const v=await ventana({t:'Fecha de prueba',h:`<p>Cambia el premio diario, las misiones diarias y las celebraciones.</p><input class="gc-in" type="date" value="${f}" aria-label="Fecha">`,b:[['real','La de hoy'],['si','Usar esta','oro']],alPoner:V=>{V.querySelector('input').onchange=e=>f=e.target.value}});if(!v)return;try{v==='real'?localStorage.removeItem('gacha-fecha-prueba'):localStorage.setItem('gacha-fecha-prueba',f)}catch(e){}return empieza()}
    if(k==='evo'){Cartas.darPrueba(partida,CARTAS_PRUEBA);da()}else if(k==='objetos')da();else if(k==='fusion')Cartas.darPrueba(partida,CARTAS_PRUEBA_FUSION);else if(k==='hab')Cartas.darPrueba(partida,HabCarta.CARTAS_PRUEBA);else if(k==='tr')Cartas.darPrueba(partida,CARTAS_PRUEBA_TR);
    Cartas.asegurar(partida);await guardar();if(document.body.dataset.modo==='gacha')k==='objetos'?objetos():caja().abre();avisa('Añadido');
  }
  return{abrir,prueba,cerrar:()=>{if(alSalir){alSalir();alSalir=null}}};
})();
