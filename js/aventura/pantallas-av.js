// LA AVENTURA · SUS PANTALLAS: el equipo y la caja, la ficha de cada Pokémon, la mochila, la tienda y la tarjeta de entrenador.
// M = lo que presta el armazón (js/modos/aventura.js): run, pon(pantalla), ir(pantalla,dato), guardar(), nm(id), ctx(), xpDe(p), barraXp(p), lugar(), region(), refresca(), cajon()
const PantallasAV=M=>{
const{esc,ic,obj,cuantos,dinero,MEDALLAS,medalla,retrato,dice,tipo,teratipo,tono,barra,genero,ventana,pregunta,avisa,suena,BOLA,CLAVE,datosAtaque,ataque,cabeAtaque}=PiezasAV;
const G=()=>document.getElementById('mm-aventura'),R=()=>M.run,q=s=>M.cajon().querySelector(s),qq=s=>[...M.cajon().querySelectorAll(s)],llano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const enEquipo=uid=>R().equipo.indexOf(uid),MAX=()=>Aventura.CFG.equipoMax,doble=()=>innerWidth>=1100&&M.ANCHO.matches;
// Letra de los nombres de las cartas: la más grande con la que caben
function cabe(){const L=[...G().querySelectorAll(':is(.av-c>b,.av-m b)')];for(const b of L)b._w=b.clientWidth-2;for(const b of L)if(b._w>0)b.style.fontSize=Pixel.talla(b.textContent,b._w,[21,20,19,18,17,16,15,14,13,12])+'px'}
let tc;addEventListener('resize',()=>{clearTimeout(tc);tc=setTimeout(()=>{if(document.body.dataset.modo==='aventura'){cabe();cabeAtaque(G())}},150)});

// ---------- Equipo y caja ----------
const ORDENES={nivel:['Nivel',(a,b)=>b.nivel-a.nivel||a.especieId-b.especieId],numero:['Número',(a,b)=>a.especieId-b.especieId||b.nivel-a.nivel],nombre:['Nombre',(a,b)=>M.nm(a.especieId).localeCompare(M.nm(b.especieId))||b.nivel-a.nivel],nuevos:['Nuevos',(a,b)=>+b.uid.slice(1)-+a.uid.slice(1)]};
let orden='nivel',busca='',sel=null;
const poke=(p,k='data-k="ficha:')=>{const i=enEquipo(p.uid);return`<button class="av-c${i===0?' pri':i>0?' eq':''}" ${k}${p.uid}" data-uid="${p.uid}">${retrato(p.especieId)}${i===0?ic('primero',1.5):''}<b>${esc(M.nm(p.especieId))}</b><small>Nv ${p.nivel}${genero(p.genero,1)}</small></button>`};
const caja=()=>{const t=llano(busca.trim());return R().pokes.filter(p=>enEquipo(p.uid)<0&&(!t||llano(M.nm(p.especieId)).includes(t)||String(p.especieId)===t)).sort(ORDENES[orden][1])};
const miembro=(p,i)=>`<button class="av-m${i?'':' pri'}" data-k="ficha:${p.uid}" data-uid="${p.uid}">${retrato(p.especieId)}<span><b>${esc(M.nm(p.especieId))}</b><small>Nv ${p.nivel}${genero(p.genero,1)}</small>${M.barraXp(p)}</span>${i?'':ic('primero',1.5)}</button>`;
const seis=()=>{const E=Aventura.equipo(R());return Array.from({length:MAX()},(_,i)=>E[i]?miembro(E[i],i):`<button class="av-m vac" data-k="mete" aria-label="Añadir un Pokémon al equipo">${Pixel.ic('mas','#8fd3ef',2)}</button>`).join('')};
const cartas=()=>{const L=caja();return L.length?L.map(p=>poke(p)).join(''):`<div class="av-nada"><h3>${busca?'Ninguno se llama así':'La caja está vacía'}</h3><p>${busca?'':'Los Pokémon que captures con el equipo completo vendrán aquí.'}</p></div>`};
function equipo(uid){
 const dos=doble();if(uid)sel=uid;if(uid&&!dos)return ficha(uid);if(dos&&!Aventura.poke(R(),sel))sel=R().equipo[0];
 const marca=()=>{for(const b of qq('.av-cj [data-uid]'))b.classList.toggle('on',dos&&b.dataset.uid===sel)},fuera=()=>R().pokes.length-R().equipo.length;
 const pinta=()=>{q('.av-eq').innerHTML=seis();q('.av-box').innerHTML=cartas();q('.av-cta').textContent=`La caja: ${fuera()===1?'1 Pokémon':fuera()+' Pokémon'}`;q('[data-k=orden] span').textContent=ORDENES[orden][0];marca();cabe();M.refresca()};
 let para=null;const fic=()=>{if(para)para();para=pintaFicha(q('.av-fic'),Aventura.poke(R(),sel),()=>{if(!Aventura.poke(R(),sel))sel=R().equipo[0];pinta();fic()})};
 M.pon({t:'Equipo',c:'equipo'+(dos?' doble':''),n:'equipo',atras:()=>M.ir('mapa'),h:`<div class="av-cj"><div class="av-eq"></div><div class="av-her"><label class="av-bus">${Pixel.ic('lupa','#a9804a')}<input type="search" placeholder="Buscar en la caja" aria-label="Buscar un Pokémon en la caja" autocomplete="off" value="${esc(busca)}"></label><button class="rel azul av-ord" data-k="orden" aria-label="Cambiar el orden">${Pixel.ic('filtro')}<span></span></button></div>
  <div class="av-lis"><p class="av-cta"></p><div class="av-g av-box"></div></div></div>${dos?'<article class="av-fic"></article>':''}`,k:{
  orden:()=>{const O=Object.keys(ORDENES);orden=O[(O.indexOf(orden)+1)%O.length];pinta();q('.av-lis').scrollTop=0},mete:()=>mete(),...(dos?{ficha:v=>{sel=v;marca();fic()}}:{})},fin:()=>para&&para()});
 q('.av-bus input').oninput=e=>{busca=e.target.value;q('.av-box').innerHTML=cartas();marca();cabe()};
 pinta();if(dos)fic()}
// Añadir al equipo desde un hueco vacío
async function mete(){
 const L=R().pokes.filter(p=>enEquipo(p.uid)<0).sort(ORDENES[orden][1]);if(!L.length)return avisa('No tienes a nadie en la caja. ¡Captura más Pokémon en las rutas!');
 const v=await elige('¿Quién se une?',L);if(!v)return;const m=Aventura.alternarEquipo(R(),v);if(m)return avisa(m,'mal');await M.guardar();suena('pop');equipo()}
const elige=(t,L,p='')=>ventana({t,c:'ancha',b:[],alPoner:cabe,h:`${p?`<p>${p}</p>`:''}<div class="av-g">${L.map(x=>poke(x,'data-v="')).join('')}</div>`});

// ---------- Ficha ----------
const PAIS={water:'mar',ice:'mar',rock:'monte',ground:'monte',steel:'monte',fighting:'monte',bug:'bosque',leaf:'bosque',ghost:'cueva',dark:'cueva',poison:'cueva',dragon:'cueva'};   // el paisaje de cada tipo; los demás, pradera
const FILAS=[['hp','PS'],['atk','Ataque'],['def','Defensa'],['spa','At. especial'],['spd','Def. especial'],['spe','Velocidad']];
function ficha(uid,aviso){const p=Aventura.poke(R(),uid);if(!p)return equipo();sel=uid;if(doble())return equipo(uid);
 let para=null;const pinta=()=>{if(para)para();if(!Aventura.poke(R(),uid))return equipo();para=pintaFicha(q('.av-fic'),Aventura.poke(R(),uid),pinta)};
 M.pon({t:esc(M.nm(p.especieId)),c:'ficha',n:'equipo',atras:()=>equipo(),h:'<article class="av-fic"></article>',fin:()=>para&&para()});pinta()}
// Pinta la ficha de p dentro de a. cambia = qué hacer cuando cambia algo. Devuelve cómo parar su dibujo
function pintaFicha(a,p,cambia){
 const id=p.especieId,T=DEX[id].t,i=enEquipo(p.uid),run=R(),x=M.xpDe(p),B=statsBase(id),e=Aventura.escalar(B,Math.round(B.hp*1.6+60),p.nivel),st={...e.st,hp:e.H},mx=Math.max(...FILAS.slice(1).map(([k])=>st[k])),ops=Aventura.opcionesEvo(run,p,M.ctx()),tope=p.nivel>=Experiencia.NIVEL_MAX,sig=M.ctx().ataques.siguiente(id,p.nivel),top=a.dataset.uid===p.uid&&a.querySelector('.av-cu')?a.querySelector('.av-cu').scrollTop:0;a.dataset.uid=p.uid;
 const car=Object.keys(Experiencia.XP_CARAMELO).map(k=>{const n=run.objetos[k]||0;return`<div class="av-car${n?'':' cero'}">${obj(k)}<span><b>${esc(objetoNombre(k))}</b><small>+${Experiencia.XP_CARAMELO[k]} de experiencia · tienes ${n}</small></span>${[1,10].map(c=>`<button class="rel ${n&&!tope?'oro':'no'}" data-f="car:${k}:${c}" ${n&&!tope?'':'disabled'} aria-label="Dar ${c} ${esc(objetoNombre(k))}">×${c}</button>`).join('')}</div>`}).join('');
 const evo=o=>{const v=o.e,ya=run.pokes.some(z=>z.especieId===v.a),req=v.t==='nivel'?`Al llegar al nivel ${v.nivel}`:v.t==='objeto'?[[v.o,v.n],...(v.x||[])].map(([k,n])=>`<span class="nec${(run.objetos[k]||0)>=n?' si':''}">${obj(k)} ${esc(objetoNombre(k))} <b>${run.objetos[k]||0}/${n}</b></span>`).join(''):'Próximamente';
  return`<div class="av-evl">${PiezasAV.grande(v.a,ya?'':'som')}<span><b>${ya?esc(M.nm(v.a)):'¿?'}</b><small>${req}${v.g?` · solo ${v.g==='M'?'macho':'hembra'}`:''}</small></span>${v.t==='objeto'?`<button class="rel ${o.ok?'oro':'no'}" data-f="evo:${ops.indexOf(o)}" ${o.ok?'':'disabled'}>Evolucionar</button>`:''}</div>`};
 a.innerHTML=`<div class="av-hero" style="${tono(T[0])}"><canvas data-f="salta"></canvas><div class="da"><h3>${esc(M.nm(id))}</h3><div class="ty">${T.map(tipo).join('')}${genero(p.genero)}</div><div class="nv"><b>Nivel ${p.nivel}</b>${M.barraXp(p)}<small>${x?`Le faltan ${x[1]-x[0]} para subir`:'Nivel máximo'}</small></div></div>${i===0?`<em class="pri">${ic('primero',1)}El primero</em>`:i>0?'<em>En el equipo</em>':'<em class="caj">En la caja</em>'}</div>
  <div class="av-cu"><section class="av-hoja"><h4>Características</h4><div class="av-sts">${FILAS.map(([k,n])=>`<span>${n}</span><b>${Math.round(st[k])}</b>${barra(st[k],k==='hp'?Math.max(st.hp,mx*1.6):mx)}`).join('')}</div></section>
  <section class="av-hoja"><h4>Ataques ${Aventura.puedeLlevar(p,M.ctx()).length>1?'<button class="av-enl" data-f="ataques">Cambiar</button>':''}</h4><div class="av-ats">${p.movs.map(k=>ataque(k)).join('')}</div>${sig?`<p class="av-nota">Al nivel ${sig.n} aprende ${esc(datosAtaque(sig.k).n)}.</p>`:''}</section>
  ${transforma(p)}
  <section class="av-hoja"><h4>Caramelos <small>dan experiencia</small></h4>${car}</section>
  <section class="av-hoja"><h4>Evolución</h4>${ops.length?ops.map(evo).join(''):'<p class="av-nota">No tiene más evoluciones.</p>'}</section>
  <button class="av-enl roj" data-f="libera">Liberar</button></div>
  <footer class="av-pie">${i<0?`<button class="rel oro" data-f="entra">${run.equipo.length>=MAX()?'Cambiar por otro':'Al equipo'}</button>`:`<button class="rel azul" data-f="saca">A la caja</button>${i>0?'<button class="rel oro" data-f="primero">Poner primero</button>':''}`}</footer>`;
 if(top)a.querySelector('.av-cu').scrollTop=top;cabeAtaque(a);
 const cv=a.querySelector('canvas'),para=muestra(cv,p);let ocupado=false;
 const sube=async r=>{suena(r.despues>r.antes?'nivel':'pop');await M.novedades(p,r.pasos);cambia();avisa(r.despues>r.antes?`¡Sube al nivel ${r.despues}!`:`+${r.xp} de experiencia`)};
 a.onclick=async ev=>{const b=ev.target.closest('[data-f]');if(!b||b.disabled||ocupado||!a.contains(b))return;ev.stopPropagation();const[k,...v]=b.dataset.f.split(':');
  if(k==='salta')return cv.salta&&cv.salta();ocupado=true;try{
  if(k==='car'){const r=Aventura.usarCaramelo(run,p,v[0],+v[1],M.ctx());if(r){await M.guardar();await sube(r)}}
  if(k==='evo'){const o=ops[+v[0]];if(await pregunta('¿Evolucionar?',`${esc(M.nm(id))} usará ${[[o.e.o,o.e.n],...(o.e.x||[])].map(([k,n])=>cuantos(k,n)).join(' y ')}.`,'Evolucionar')){const r=Aventura.evolucionar(run,p,o.e,M.ctx());if(r){await M.guardar();await M.novedades(p,r);cambia()}}}
  if(k==='ataques'&&await cambiaAtaques(p))cambia();
  if(k==='piedra'){p.obj=v[0];await M.guardar();suena('pop');cambia()}
  if(k==='saca'){const m=Aventura.alternarEquipo(run,p.uid);if(m){suena('nada');avisa(esc(m)+'.','mal')}else{await M.guardar();suena('pop');cambia()}}
  if(k==='primero'){Aventura.ponerPrimero(run,p.uid);await M.guardar();suena('pop');cambia();avisa(`${esc(M.nm(id))} irá el primero.`)}
  if(k==='entra'){if(run.equipo.length>=MAX()){const s=await elige(`${esc(M.nm(id))} entra por…`,Aventura.equipo(run));if(!s)return;run.equipo[enEquipo(s)]=p.uid}else Aventura.alternarEquipo(run,p.uid);await M.guardar();suena('pop');cambia()}
  if(k==='libera'&&await pregunta(`¿Liberar a ${esc(M.nm(id))}?`,'Volverá a la naturaleza. No se puede deshacer.','Liberar','rojo')){const m=Aventura.liberar(run,p.uid);if(m){suena('nada');avisa(esc(m)+'.','mal')}else{await M.guardar();avisa(`Adiós, ${esc(M.nm(id))}. ¡Buen viaje!`);cambia()}}
  }finally{ocupado=false}};
 return para}
// Qué puede hacer en combate con los objetos clave que llevas: su megapiedra (si tiene dos, se elige) y su teratipo
function transforma(p){const run=R(),m=Aventura.mecanicas(run),P=M.ctx().piedras(p.especieId),L=Aventura.misPiedras(run,p,M.ctx()),lleva=Aventura.megapiedra(run,p,M.ctx()),F=[];
 if(m.mega&&P.length)F.push(L.length?`<div class="av-tra">${obj(lleva)}<span><b>Megaevoluciona</b><small>${L.length>1?'¿Con cuál?':'Con la '+esc(objetoNombre(lleva))}</small></span></div>${L.length>1?`<div class="av-dos">${L.map(k=>`<button class="rel ${k===lleva?'oro':'blan'}" data-f="piedra:${k}" aria-pressed="${k===lleva}">${esc(objetoNombre(k))}</button>`).join('')}</div>`:''}`
  :`<div class="av-tra no">${obj(P[0])}<span><b>Puede megaevolucionar</b><small>Te falta la ${P.map(k=>esc(objetoNombre(k))).join(' o la ')}</small></span></div>`);
 if(m.tera)F.push(`<div class="av-tra">${obj('orbe-tera')}<span><b>Se teracristaliza</b>${teratipo(p.tera||DEX[p.especieId].t[0])}</span></div>`);
 if(m.dmx)F.push(`<div class="av-tra">${obj('maximunequera')}<span><b>Se dinamaxiza</b><small>Tres ataques gigantes y el doble de PS</small></span></div>`);
 return F.length?`<section class="av-hoja"><h4>En combate</h4>${F.join('')}</section>`:''}
// Elegir sus cuatro ataques entre todos los que ya ha aprendido. Devuelve true si ha cambiado algo
async function cambiaAtaques(p){const S=Aventura.puedeLlevar(p,M.ctx()).reverse(),antes=p.movs.join();let L=[...p.movs];
 const pinta=V=>{V.querySelector('.av-cta').textContent=`Lleva ${L.length} de 4. Toca para quitar o poner.`;for(const b of V.querySelectorAll('.av-at'))b.setAttribute('aria-pressed',L.includes(b.dataset.a))};
 await ventana({t:'Ataques de '+esc(M.nm(p.especieId)),c:'ancha ats',b:[['si','Listo','oro']],alPoner:V=>{pinta(V);cabeAtaque(V)},h:`<p class="av-cta"></p><div class="av-ats">${[...S].sort((a,b)=>L.includes(b)-L.includes(a)).map(k=>ataque(k,{d:1,at:`data-k="pon:${k}" data-a="${k}"`,mas:Pixel.ic('listo','#ffffff')})).join('')}</div>`,k:{
  pon(k,b){if(L.includes(k)){if(L.length<2){suena('nada');return avisa('Tiene que quedarse al menos con uno.','mal')}L=L.filter(x=>x!==k)}else{if(L.length>=4){suena('nada');return avisa('Ya lleva cuatro. Quita uno antes.','mal')}L.push(k)}suena('pop');pinta(b.closest('.av-ven'))}}});
 if(L.join()===antes||!Aventura.ponAtaques(p,L,M.ctx()))return false;await M.guardar();return true}
function muestra(cv,p){let F=null,t0=-9,t=0;M.frente(p.especieId).then(f=>{F=f;P.ahora()});
 const P=Paisajes.vista(cv,{zona:PAIS[DEX[p.especieId].t[0]]||'hierba',sem:p.especieId,hor:.42,pie:M.GIRADO.matches?[.5,.50]:[.25,.80],base:40,vivo:()=>t-t0<.8,alPintar(g,e){t=e.t;const k=(t-t0)/.6,s=k>=0&&k<1?Math.abs(Math.sin(k*Math.PI*2))*12*(1-k*.4):0;if(!F)return;M.sombra(g,e,e.x,e.y+1,Math.min(30,F.w*.42)-s*.6);M.posa(g,F,e.x,e.y+2-s,1)}});
 cv.salta=()=>{t0=t;suena('pop',.3);P.ahora()};return P.para}

// ---------- Mochila ----------
const PARA={pokeball:'Para capturar Pokémon salvajes',superball:'Captura mejor que una Poké Ball',ultraball:'Captura mucho mejor que una Poké Ball'};
const usos=k=>R().pokes.filter(p=>Aventura.opcionesEvo(R(),p,M.ctx()).some(o=>o.e.t==='objeto'&&(o.e.o===k||(o.e.x||[]).some(x=>x[0]===k))));
const deMio=k=>R().pokes.some(p=>p.especieId===MEGA[k][0]),deQuien=k=>`Para ${M.nm(MEGA[k][0])}${deMio(k)?'':', que aún no tienes'}`;   // de quién es una megapiedra, y si ya lo tienes (esas van primero)
const cuenta=k=>BOLA[k]?PARA[k]:CLAVE[k]?CLAVE[k].d:MEGA[k]?deQuien(k):Experiencia.XP_CARAMELO[k]?`Da ${Experiencia.XP_CARAMELO[k]} de experiencia`:(L=>L.length?`Puede evolucionar a ${[...new Set(L.map(p=>M.nm(p.especieId)))].slice(0,3).join(', ')}`:'Hace evolucionar a algunos Pokémon')(usos(k));
const fila=(k,der,x='')=>`<article class="av-fila"><i class="hu">${obj(k)}</i><span><b>${esc(objetoNombre(k))}${x}</b><small>${esc(cuenta(k))}</small></span>${der}</article>`;
function mochila(){
 const O=R().objetos,K=Object.keys(O).filter(k=>O[k]>0),C=Object.keys(Experiencia.XP_CARAMELO),sec=(t,L)=>L.length?`<section><h4>${t}</h4>${L.map(k=>fila(k,BOLA[k]?'':`<button class="rel azul" data-k="usa:${k}">Usar</button>`,` <em>×${O[k]}</em>`)).join('')}</section>`:'',solo=(t,L)=>L.length?`<section><h4>${t}</h4>${L.map(k=>fila(k,'')).join('')}</section>`:'';
 M.pon({t:'Mochila',c:'mochila',n:'mochila',atras:()=>M.ir('mapa'),h:`<div class="av-lis"><div class="av-bolsa">${ic('mochila',3)}<div><small>Tu dinero</small>${dinero(R().dinero)}</div>${M.lugar().tienda?'<button class="rel oro" data-k="ir:tienda">Al Poké Mart</button>':''}</div><div class="av-secs">${sec('Poké Balls',Object.keys(BOLA).filter(k=>K.includes(k)))}${sec('Caramelos',C.filter(k=>K.includes(k)))}${sec('Para evolucionar',K.filter(k=>!BOLA[k]&&!C.includes(k)&&!CLAVE[k]&&!MEGA[k]))}${solo('Objetos clave',Object.keys(CLAVE).filter(k=>K.includes(k)))}${solo('Megapiedras',K.filter(k=>MEGA[k]).sort((a,b)=>deMio(b)-deMio(a)))}</div>
  ${K.length?'':`<div class="av-nada"><h3>No llevas nada</h3><p>Compra algo en un Poké Mart, busca por las rutas o gana a los entrenadores.</p></div>`}</div>`,k:{
  async usa(k){const L=C.includes(k)?R().pokes.filter(p=>p.nivel<Experiencia.NIVEL_MAX):usos(k);if(!L.length){suena('nada');return avisa('Ninguno de tus Pokémon puede usarlo ahora.','mal')}
   const v=await elige('¿Para quién es?',[...L].sort((a,b)=>(enEquipo(b.uid)>=0)-(enEquipo(a.uid)>=0)||b.nivel-a.nivel));if(!v)return;ficha(v);requestAnimationFrame(()=>{const b=q(`[data-f^="${C.includes(k)?'car:'+k:'evo:'}"]`);if(b)b.closest('section').scrollIntoView({block:'center'})})}}})}

// ---------- Tienda ----------
let frase='';
function tienda(){
 const todo=M.lugar().tienda;if(!todo)return M.ir('mapa');const D=R(),L=todo.filter(x=>!x.si||D.objetos[x.si]),top=M.cajon().classList.contains('av-p-tienda')?q('.av-lis').scrollTop:0;
 const dic=frase||(D.dinero<Math.min(...L.map(x=>x.precio))?'Vuelve cuando hayas ganado algún combate. ¡Los entrenadores dan buenos premios!':'¡Bienvenido al Poké Mart! ¿Qué necesitas?');frase='';
 const unaFila=({o,precio})=>{const uno=MEGA[o],ya=uno&&D.objetos[o];return`<article class="av-fila tie"><i class="hu">${obj(o)}</i><span><b>${esc(objetoNombre(o))}</b><small>${esc(cuenta(o))}</small><small class="pr">${ya?'Ya la tienes':`${dinero(precio)}${D.objetos[o]?` <em>Tienes ${D.objetos[o]}</em>`:''}`}</small></span><div class="bs">${ya?'':(uno?[1]:[1,10]).map(n=>`<button class="rel ${D.dinero>=precio*n?'oro':'no'}" data-k="compra:${o}/${n}" aria-label="Comprar ${cuantos(o,n)} por ${precio*n}">${uno?'Comprar':'×'+n}</button>`).join('')}</div></article>`};
 const A=L.filter(x=>!MEGA[x.o]),B=L.filter(x=>MEGA[x.o]).sort((a,b)=>deMio(b.o)-deMio(a.o));
 M.pon({t:'Poké Mart',c:'tienda',n:'mapa',atras:()=>M.ir('mapa'),h:`<div class="av-arr">${dice('clerkf-gen8',dic)}</div><div class="av-lis">${A.map(unaFila).join('')}${B.length?`<h4 class="av-tit">Megapiedras</h4>${B.map(unaFila).join('')}`:''}</div>`,k:{
  async compra(v){const[o,n]=v.split('/'),x=L.find(z=>z.o===o);if(!Aventura.comprar(D,o,x.precio,+n)){suena('nada');return avisa(`Te faltan ${x.precio*n-D.dinero} monedas.`,'mal')}await M.guardar();suena('moneda');frase=`¡Aquí tienes: ${cuantos(o,+n)}! ¿Algo más?`;tienda()}}});if(top)q('.av-lis').scrollTop=top}

// ---------- Tarjeta de entrenador ----------
const quienDa=k=>{for(const n of Object.values(M.region().nodos))for(const t of[...(n.entrenadores||[]),...(n.gimnasio?[n.gimnasio]:[])])if(t.premio&&t.premio[k])return`Gana a ${esc(t.nombre.split(' ').pop())}, en ${/^Ruta/.test(n.nombre)?'la ':''}${esc(n.nombre)}`;return`Llegará cuando se pueda viajar a ${CLAVE[k].de}`};
function entrenador(){
 const D=R(),N=Object.values(M.region().nodos).filter(n=>!n.proximamente).length,s=D.stats,dias=Math.max(1,Math.floor((Date.now()-(D.creada||Date.now()))/864e5)+1),dato=(v,t)=>`<span><b>${v}</b><small>${t}</small></span>`,esp=new Set(D.pokes.map(p=>p.especieId)).size,lider=Object.fromEntries(Object.values(M.region().nodos).filter(n=>n.gimnasio).map(n=>[n.gimnasio.medalla,n]));
 M.pon({t:'Entrenador',c:'entrenador',n:'entrenador',atras:()=>M.ir('mapa'),h:`<div class="av-lis"><article class="av-tar"><header><b>${esc(Perfil.nombre)}</b><small>${dias===1?'Primer día de viaje':dias+' días de viaje'}</small></header><div class="yo"><img class="av-pe" alt=""><dl><dt>Dinero</dt><dd>${dinero(D.dinero)}</dd><dt>Está en</dt><dd>${esc(M.lugar().nombre)}</dd><dt>Medallas</dt><dd>${D.medallas.length} de ${MEDALLAS.length}</dd></dl></div>
   <div class="av-dat">${dato(s.combates||0,'combates ganados')}${dato(s.capturas||0,'capturas')}${dato(s.derrotas||0,s.derrotas===1?'derrota':'derrotas')}${dato(D.pokes.length,'Pokémon')}${dato(esp,esp===1?'especie':'especies')}${dato(`${Object.keys(D.visitados).length}/${N}`,'lugares')}</div></article>
  <section class="av-est"><h4>Medallas de ${esc(M.region().nombre)}</h4><div>${MEDALLAS.map(m=>{const si=D.medallas.includes(m),n=lider[m];return`<span class="${si?'si':''}">${medalla(m,2,si)}<b>${si?esc(m):'???'}</b>${n?`<small>${esc(n.gimnasio.nombre)}</small>`:''}</span>`}).join('')}</div>${MEDALLAS.every(m=>lider[m])?'':'<p>Las demás llegarán cuando el mapa crezca.</p>'}</section>
  <section class="av-hoja"><h4>Objetos clave</h4>${Object.keys(CLAVE).map(k=>`<div class="av-tra${D.objetos[k]?'':' no'}">${obj(k)}<span><b>${esc(objetoNombre(k))}</b><small>${D.objetos[k]?CLAVE[k].d:quienDa(k)}</small></span></div>`).join('')}</section>
  <div class="av-bts"><button class="rel azul" data-k="creditos">Créditos de los gráficos</button><button class="rel rojo" data-k="borra">Borrar la partida</button></div></div>`,k:{
  creditos:()=>ventana({t:'Créditos',c:'cre',h:`<p><b>Pokémon que andan y caras</b>PMD Sprite Repository (PMDCollab) y sus artistas: <a href="https://sprites.pmdcollab.org/" target="_blank" rel="noopener">sprites.pmdcollab.org</a></p><p><b>Entrenadores</b>Pokémon Showdown</p><p><b>Pokémon y datos</b>PokéAPI</p><p><b>Mapa y paisajes</b>Dibujados para este juego</p><p class="av-nota">Pokémon es de Nintendo, Creatures y Game Freak. Juego hecho por fans, gratis.</p>`}),
  async borra(){if(await pregunta('¿Borrar la partida?','Pierdes tus Pokémon, el dinero, los objetos y las medallas. No se puede deshacer.','Borrar','rojo'))M.borra()}}});Perfil.pinta(q('.av-tar img'))}
return{equipo,ficha,mochila,tienda,entrenador,cabe};
};
