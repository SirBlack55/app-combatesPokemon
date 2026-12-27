// PANTALLAS DEL MODO IDLE: el HTML y los textos de cada pestaña y de cada ventana. Aquí solo se dibuja; lo que hace cada botón está en js/modos/idle.js.
//  · Botones: data-a = acción, data-x = dato (líder, zona, número del Pokémon…).
//  · data-viv="clave" marca los números que cambian mientras se juega: ModoIdle los refresca con viva(), sin rehacer la pantalla.
//  · data-precio: el botón se apaga solo si no llega el dinero.
// Los estilos están en css/idle.css. Va DESPUÉS de arena.js y ANTES de js/modos/idle.js.
const PantallasIdle=(()=>{
const I=Idle,K=KANTO,E=KANTO_ESP,MOV=KANTO_MOV,COSAS=SPR.replace(/pokemon\/$/,'items/'),MED=SPR.replace(/pokemon\/$/,'badges/');
const APIT=Object.fromEntries(Object.entries(TN).map(([a,b])=>[b,a])),STATS=[['ps','PS'],['atk','Ataque'],['def','Defensa'],['spa','At. esp.'],['spd','Def. esp.'],['spe','Velocidad']],GEN={M:'♂',F:'♀',N:''};
// ---------- Piezas ----------
const num=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:true}),corto=n=>n<1e5?num(n):n<1e6?num(Math.floor(n/1e3))+' mil':(Math.floor(n/1e4)/100).toLocaleString('es-ES',{maximumFractionDigits:n<1e7?2:1})+' M';
const pl=(n,s,p)=>`${num(n)} ${n===1?s:p||s+'s'}`;
const tiempo=s=>{const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?`${h} h${m?` ${m} min`:''}`:m?`${m} min`:`${Math.floor(s)} s`};
const spr=(e,o={})=>`<img class="id-spr ${o.c||''}" src="${SPR}${o.sh?'shiny/':''}${e}.png" alt="${o.mudo?'':E[e].n}" width="96" height="96" draggable="false"${o.ya?'':' loading="lazy"'}>`;
const anim=(e,sh)=>`<img class="id-anim" src="${SPR}other/showdown/${sh?'shiny/':''}${e}.gif" alt="${E[e].n}" onerror="this.onerror=null;this.className='id-spr';this.src='${SPR}${sh?'shiny/':''}${e}.png'">`;
const cosa=(k,c='')=>`<img class="id-cosa ${c}" src="${COSAS}${k}.png" alt="" width="30" height="30" loading="lazy" draggable="false">`,iconoMT=k=>cosa('tm-'+APIT[MOV[I.IX[k]][2]]),iconoObj=k=>cosa(k==='cable-link'?'linking-cord':k,k==='cable-link'?'gr':'');
const insignia=(i,c='')=>`<img class="id-ins ${c}" src="${MED}${i+1}.png" alt="" draggable="false">`;
const tipo=t=>`<span class="id-tipo" style="--t:${TC[t]}">${NT[t]}</span>`,tipos=e=>E[e].t.map(tipo).join('');
const estrellas=n=>`<span class="id-est" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`;
const barra=(f,c='',t='')=>`<span class="id-bar ${c}"${t?` role="img" aria-label="${t}"`:''}><i style="width:${Math.max(0,Math.min(100,f*100)).toFixed(1)}%"></i></span>`;
const btn=(a,x,t,c='',m='')=>`<button class="id-b ${c}" data-a="${a}"${x!==''&&x!=null?` data-x="${x}"`:''}${m}>${t}</button>`;
const viv=(k,v)=>`<span data-viv="${k}">${v}</span>`;
const fracXp=p=>{if(p.n>=I.CFG.nivelMax)return 1;const a=I.xpNivel(p.e,p.n),b=I.xpNivel(p.e,p.n+1);return Math.max(0,Math.min(1,(p.x-a)/(b-a)))};
const RP='<i class="id-ps">₽</i> ',nMov=k=>MOV[I.IX[k]][1],medalla=l=>K.lideres.indexOf(l);

// ---------- Lo que siempre está ----------
const cabecera=P=>`<header class="id-cab"><button class="id-ico" data-a="salir" aria-label="Volver al menú de modos">⌂</button><div class="id-din" aria-label="Dinero">${RP}${viv('dinero',corto(P.dinero))}</div>
 <div class="id-meds" role="img" aria-label="${pl(P.medallas.length,'medalla')}">${K.lideres.filter(l=>l.medalla).map((l,i)=>insignia(i,P.vencidos[l.id]?'':'no')).join('')}</div><button class="id-ico" data-a="ajustes" aria-label="Ajustes">⚙️</button></header>`;
const tira=P=>`<div class="id-tira" role="group" aria-label="Tu equipo">${Array.from({length:I.CFG.equipo},(_,i)=>{const p=I.poke(P,P.equipo[i]);
 return p?`<button class="id-cas" data-a="ficha" data-x="${p.u}" data-u="${p.u}" aria-label="${E[p.e].n}, nivel ${p.n}">${spr(p.e,{sh:p.sh,mudo:1,ya:1})}<b>${viv('nivel:'+p.u,p.n)}</b>${barra(1,'ps')}${barra(fracXp(p),'xp')}</button>`:`<button class="id-cas vacia" data-a="pestana" data-x="equipo" aria-label="Hueco libre en el equipo">+</button>`}).join('')}</div>`;
const mandos=v=>`<div class="id-mandos"><span class="id-aqui" data-viv="aqui"></span><span class="id-vel" role="group" aria-label="Velocidad">${[1,2,3].map(n=>`<button data-a="vel" data-x="${n}" aria-pressed="${n===v}">x${n}</button>`).join('')}</span></div>`;
const PEST=[['ruta','Ruta','bicycle'],['mapa','Mapa','town-map'],['equipo','Equipo','poke-ball'],['dex','Pokédex','pal-pad'],['tienda','Tienda','coin-case']];
const nav=(act,av={})=>`<nav class="id-nav" aria-label="Pestañas del modo Idle">${PEST.map(([k,n,i])=>`<button data-a="pestana" data-x="${k}"${k===act?' aria-current="page"':''}>${cosa(i)}<span>${n}</span>${av[k]?`<em>${av[k]===true?'!':av[k]}</em>`:''}</button>`).join('')}</nav>`;

// ---------- Empezar ----------
const PISTA={1:['hierba','El camino más llevadero: les gana a Brock y a Misty.'],4:['lava','El más difícil: los dos primeros gimnasios se le atragantan.'],7:['mar','Equilibrado: con Brock va sobrado, con Misty sufre.']};
const inicio=(sel)=>`<div class="id-inicio"><button class="id-ico" data-a="salir" aria-label="Volver al menú de modos">⌂</button><h2>Elige a tu primer Pokémon</h2><p>Saldréis juntos a la Ruta 1 y peleará solo. A los otros dos iniciales los conocerás más adelante.</p>
 <div class="id-tres" role="radiogroup" aria-label="Inicial">${K.iniciales.map(e=>`<button role="radio" aria-checked="${sel===e}" data-a="elige" data-x="${e}" class="id-suelo" data-b="${PISTA[e][0]}">${anim(e)}<b>${E[e].n}</b>${tipos(e)}</button>`).join('')}</div>
 <p class="id-pista" aria-live="polite">${sel?PISTA[sel][1]:'Toca uno para saber más.'}</p>${btn('empieza','',sel?`Empezar con ${E[sel].n}`:'Empezar','sol',sel?'':' disabled')}${btn('importa','','Recuperar una copia guardada','plano')}</div>`;

// ---------- Pestaña Ruta ----------
function objetivo(P){const o=I.objetivo(P);
 if(o.t==='lider'){const l=I.lider(o.id),i=medalla(l),T=I.equipoLider(P,l);return`<section class="id-meta"><div class="id-reto-r">${l.medalla?insignia(i,'gr'):spr(T[T.length-1].e)}<div><h3>${l.n} te espera</h3><p>${l.c}. Recomendado: nivel ${Math.max(...T.map(x=>x.n))}.</p></div></div>${btn('antes','lider:'+l.id,`Retar a ${l.n}`,'sol')}</section>`}
 if(o.t==='jefe'){const j=I.jefe(o.id);return`<section class="id-meta"><div class="id-reto-r">${spr(j.e)}<div><h3>${E[j.e].n} anda cerca</h3><p>${j.c}. Nivel ${j.nv}.</p></div></div>${btn('antes','jefe:'+j.id,`Ir a por ${E[j.e].n}`,'sol')}</section>`}
 if(o.t==='dex')return`<section class="id-meta"><h3>${o.hecho<o.total?'Completa la Pokédex':'¡Pokédex completa!'}</h3><p>${o.hecho<o.total?`Te faltan ${pl(o.total-o.hecho,'Pokémon','Pokémon')}. En la Pokédex pone dónde sale cada uno.`:'Tienes a los 151. Ahora, a por los shinies.'}</p>${barra(o.hecho/o.total,'sol')}</section>`;
 const fin=o.t==='abre'?`podrás retar a <b>${I.lider(o.id).n}</b>`:`se abrirá <b>${I.zona(o.id).n}</b>`;
 if(!o.en)return`<section class="id-meta"><h3>Siguiente paso</h3><p>Para seguir: ${o.falta}.</p></section>`;
 return`<section class="id-meta"><p>Gana <b data-viv="faltan">${o.total-o.hecho}</b> combates más en <b>${I.zona(o.en).n}</b> y ${fin}.</p><span class="id-bar sol" data-viv="avance"><i style="width:${o.hecho/o.total*100}%"></i></span>${o.en!==P.zona?btn('viaja',o.en,`Ir a ${I.zona(o.en).n}`,'sol'):''}</section>`}
function suelo(P,z){const T=z.enc.reduce((a,x)=>a+x[1],0),L=[...z.enc].sort((a,b)=>b[1]-a[1]);
 return`<div class="id-suelo id-escena" data-b="${z.b}">${L.map(([e,w])=>{const cap=P.dex[e],vis=P.vistos[e];return`<button data-a="especie" data-x="${e}" aria-label="${vis?E[e].n:'Pokémon sin ver'}, sale el ${Math.round(w/T*100)} por ciento de las veces${cap?', atrapado':''}">${spr(e,{c:vis?'':'sombra',mudo:1})}<span>${Math.round(w/T*100)} %${cap?cosa('poke-ball','mini'):''}</span></button>`}).join('')}</div>`}
function ruta(P,D){const z=I.zona(P.zona),A=I.abiertas(P),i=A.indexOf(P.zona);
 return`${objetivo(P)}<section><div class="id-tit"><button class="id-ico" data-a="viaja" data-x="${A[i-1]||''}"${i>0?'':' disabled'} aria-label="Zona anterior">◀</button><h3>${z.n}<small>Salvajes de nivel ${z.nv[0]} a ${z.nv[1]}</small></h3><button class="id-ico" data-a="viaja" data-x="${A[i+1]||''}"${i<A.length-1?'':' disabled'} aria-label="Zona siguiente">▶</button></div>${suelo(P,z)}</section>
 <section><h3>Tu ritmo aquí</h3><dl class="id-datos"><div><dt>Combates por minuto</dt><dd data-viv="ritmo">…</dd></div><div><dt>Dinero por minuto</dt><dd>${RP}<span data-viv="ritmoDinero">…</span></dd></div><div><dt>Victorias en esta zona</dt><dd data-viv="ganadas">${num(P.victorias[P.zona]||0)}</dd></div><div><dt>Si te vas 8 horas</dt><dd data-viv="noche">…</dd></div></dl></section>
 <section><h3>Diario</h3><ol class="id-diario">${diario(D)}</ol></section>${btn('ayuda','','Cómo funciona','plano')}`}
const ayuda=()=>{const C=I.CFG;return`<h2>Cómo funciona</h2><ul class="id-consejos"><li>Tu equipo pelea solo. Tú eliges la ruta, quién va en el equipo y en qué gastar.</li><li>Cada victoria da experiencia a los seis, dinero y una tirada de Poké Ball.</li>
 <li>En cada ruta se aprende bien hasta unos ${C.xp.margen} niveles por encima de sus salvajes. Después, cada vez menos: toca avanzar.</li><li>Los repetidos dan caramelos de su línea y pueden mejorar un IV. Con los caramelos subes estrellas (+${Math.round(C.estrella*100)} % a todo).</li>
 <li>Cada especie nueva en la Pokédex da un ${Math.round(C.dex*100)} % más de experiencia y de dinero.</li><li>Los gimnasios son el muro. Entras con todos curados, hay Tera, Dinamax y megaevoluciones, y puedes manejar tú a los tuyos.</li>
 <li>Con el juego cerrado se guarda tu ritmo en la ruta. Al volver lo cobras, hasta ${C.fuera.tope/3600} horas.</li></ul>${btn('cierra','','Entendido','sol ancho')}`};
const diario=D=>D.length?D.map(d=>`<li class="${d.c||''}">${d.i||''}<span>${d.t}</span></li>`).join(''):'<li class="id-nada">Aquí irá saliendo lo que pase: capturas, subidas de nivel, evoluciones…</li>';

// Un suceso de las reglas → línea del diario. g = merece un aviso grande en la arena
function suceso(P,s){const n=u=>{const p=I.poke(P,u);return p?E[p.e].n:'Tu Pokémon'},f=(e,sh)=>spr(e,{sh,mudo:1,ya:1});
 switch(s.k){
  case'nivel':{const p=I.poke(P,s.u);return p?{i:f(p.e,p.sh),t:`<b>${E[p.e].n}</b> sube al nivel ${s.a}.`,c:'nv'}:null}
  case'evo':return{i:f(s.a,(I.poke(P,s.u)||{}).sh),t:`<b>${E[s.de].n}</b> ha evolucionado a <b>${E[s.a].n}</b>.`,c:'oro',g:1};
  case'puede':return{i:f((I.poke(P,s.u)||{e:s.a}).e),t:`<b>${n(s.u)}</b> ya puede evolucionar.`,c:'oro'};
  case'cap':return s.rep?{i:f(s.e,s.sh),t:`${E[s.e].n} repetido: ${s.cara===1?'un caramelo':s.cara+' caramelos'}${s.mejor?' y mejora una estadística':''}.`}
   :{i:f(s.e,s.sh),t:`${s.sh?'✨ ':''}<b>${E[s.e].n}${s.sh?' shiny':''}</b> ${s.nueva?'es nuevo en tu Pokédex':'se une a la caja'}${s.equipo?' y entra en el equipo':''}.`,c:s.sh?'brilla':'oro',g:s.nueva||s.sh};
  case'caramelo':return{i:cosa('rare-candy'),t:`<b>${n(s.u)}</b> encuentra un caramelo.`};
  case'zona':return{i:cosa('town-map'),t:`Se abre <b>${I.zona(s.id).n}</b>.`,c:'oro',g:1};
  case'lider':return{i:I.lider(s.id).medalla?insignia(medalla(I.lider(s.id))):cosa('star-piece'),t:`<b>${I.lider(s.id).n}</b> acepta tu reto.`,c:'oro',g:1};
  case'jefe':return{i:f(I.jefe(s.id).e),t:`<b>${E[I.jefe(s.id).e].n}</b> ha aparecido en ${I.jefe(s.id).c}.`,c:'oro',g:1};
  case'medalla':return{i:insignia(medalla(I.lider(s.id))),t:`Consigues la <b>Medalla ${I.lider(s.id).medalla}</b>.`,c:'oro'};
  case'mt':return{i:iconoMT(s.m),t:`Consigues la MT <b>${nMov(s.m)}</b>.`,c:'oro'};
  case'regalo':return{i:f(s.e),t:`<b>${E[s.e].n}</b> se une a ti.`,c:'oro',g:1};
  case'campeon':return{i:cosa('master-ball'),t:'<b>Eres campeón de Kanto.</b>',c:'brilla'};
  case'centro':return{i:cosa('revive'),t:'Tu equipo ha caído y descansa en el Centro Pokémon.',c:'mal'};
 }return s.t?s:null}

// ---------- Pestaña Mapa ----------
function mapa(P){const zona=z=>{const r=I.requisito(P,z),aqui=P.zona===z.id,L=[...z.enc].sort((a,b)=>b[1]-a[1]),c=z.enc.filter(x=>P.dex[x[0]]).length;
  return`<li><button class="id-suelo id-zona${aqui?' aqui':''}${r.ok?'':' cerrada'}" data-b="${z.b}" data-a="viaja" data-x="${z.id}"${r.ok?'':' disabled'}${aqui?' aria-current="location"':''}><span class="rot"><b>${z.n}</b><small>${r.ok?`Nivel ${z.nv[0]} a ${z.nv[1]}${cosa('poke-ball','mini')} <span aria-label="${c} de ${z.enc.length} atrapados">${c}/${z.enc.length}</span>`:r.falta}</small></span><span class="sale">${L.slice(0,4).map(([e])=>spr(e,{c:P.vistos[e]?'':'sombra',mudo:1})).join('')}</span>${aqui?'<em>Estás aquí</em>':''}</button></li>`};
 const lider=l=>{const r=I.requisito(P,l),v=P.vencidos[l.id],i=medalla(l),nv=Math.max(...l.eq.map(x=>x[1]));return`<li><button class="id-gim${v?' hecho':''}${r.ok||v?'':' cerrada'}" style="--t:${TC[l.t]}" data-a="antes" data-x="lider:${l.id}"${r.ok||v?'':' disabled'}>${l.medalla?insignia(i,v?'gr':'gr no'):cosa(l.campeon?'master-ball':'star-piece','gr')}<span class="rot"><b>${l.n}</b><small>${v?(l.medalla?`Medalla ${l.medalla} conseguida`:'Vencido'):r.ok?`${l.c}. Nivel ${nv}`:r.falta}</small></span>${r.ok&&!v?'<em>Retar</em>':''}</button></li>`};
 const jefe=j=>{const r=I.requisito(P,j),J=P.jefes[j.id]||{};return`<li><button class="id-suelo id-zona jefe${r.ok?'':' cerrada'}" data-b="${j.b}" data-a="antes" data-x="jefe:${j.id}"${r.ok?'':' disabled'}><span class="rot"><b>${P.vistos[j.e]||r.ok?E[j.e].n:'Algo enorme'}</b><small>${r.ok?`${j.c}. Nivel ${j.nv}${J.cap?'. Atrapado':''}`:`${j.c}. ${r.falta}`}</small></span><span class="sale">${spr(j.e,{c:'gr'+(r.ok?'':' sombra'),mudo:1})}</span></button></li>`};
 let h='';for(let m=0;m<=8;m++){const Z=K.zonas.filter(z=>(z.med||0)===m&&!z.liga),J=K.jefes.filter(j=>j.med===m&&!j.liga);h+=`<h3>${m===0?'Al empezar':m===1?'Con 1 medalla':`Con ${m} medallas`}</h3><ol class="id-camino">${Z.map(zona).join('')}${J.map(jefe).join('')}${m<8?lider(K.lideres[m]):''}</ol>`}
 return`${h}<h3>Liga Pokémon</h3><ol class="id-camino">${K.lideres.slice(8).map(lider).join('')}</ol><h3>Después de la Liga</h3><ol class="id-camino">${K.zonas.filter(z=>z.liga).map(zona).join('')}${K.jefes.filter(j=>j.liga).map(jefe).join('')}</ol>`}

// ---------- Pestaña Equipo ----------
const ORDEN={poder:['Poder',(P,p)=>-I.poder(P,p)],nivel:['Nivel',(P,p)=>-p.n],numero:['Número',(P,p)=>p.e],est:['Estrellas',(P,p)=>-p.est]};
// Merece un aviso: puede subir una estrella o evolucionar a alguien que aún no tienes (los demás se quedan como están para la colección)
const avisoPoke=(P,p)=>I.puedeEstrella(P,p)||I.evoluciones(P,p).some(x=>x.ok&&!P.pokes.some(q=>q.e===x.o.a));
function equipo(P,F){const T=I.equipo(P),en=new Set(P.equipo),C=P.pokes.filter(p=>!en.has(p.u)&&(!F.tipo||E[p.e].t.includes(F.tipo))),f=ORDEN[F.orden][1],v=new Map(C.map(p=>[p,f(P,p)]));C.sort((a,b)=>v.get(a)-v.get(b)||a.e-b.e);
 return`<section><div class="id-tit"><h3>Tu equipo<small>Poder ${num(I.poderEquipo(P))}</small></h3>${btn('auto','','Los más fuertes')}</div>
 <div class="id-equipo">${T.map((p,i)=>`<button data-a="ficha" data-x="${p.u}">${spr(p.e,{sh:p.sh,mudo:1})}<span class="rot"><b>${E[p.e].n}${p.sh?' ✨':''}</b><small>Nivel ${viv('nivel:'+p.u,p.n)}${p.est?` <i aria-label="${p.est} estrellas">★${p.est}</i>`:''}</small><small>Poder ${num(I.poder(P,p))}</small></span>${i===0?'<span class="pri">Primero</span>':''}${avisoPoke(P,p)?'<em>!</em>':''}</button>`).join('')}</div></section>
 <section><div class="id-tit"><h3>Caja<small>${pl(P.pokes.length-T.length,'Pokémon','Pokémon')}</small></h3><label>Ordenar <select data-c="orden">${Object.entries(ORDEN).map(([k,[n]])=>`<option value="${k}"${k===F.orden?' selected':''}>${n}</option>`).join('')}</select></label><label>Tipo <select data-c="tipo"><option value="">Todos</option>${Object.keys(TC).filter(t=>NT[t]&&t!=='stellar').map(t=>`<option value="${t}"${t===F.tipo?' selected':''}>${NT[t]}</option>`).join('')}</select></label></div>
 ${C.length?`<div class="id-caja">${C.map(p=>`<button data-a="ficha" data-x="${p.u}" aria-label="${E[p.e].n}, nivel ${p.n}">${spr(p.e,{sh:p.sh,mudo:1})}<b>${viv('nivel:'+p.u,p.n)}</b>${p.sh?'<i>✨</i>':''}${avisoPoke(P,p)?'<em>!</em>':''}</button>`).join('')}</div>`:`<p class="id-nada">${F.tipo?'No tienes ninguno de ese tipo en la caja.':'La caja está vacía. Cuando el equipo esté completo, los nuevos vendrán aquí.'}</p>`}</section>`}

// ---------- Ficha de un Pokémon ----------
function ataque(k,on,extra=''){const m=MOV[I.IX[k]];return`<button class="id-mov" data-a="ataque" data-x="${k}" aria-pressed="${on}" style="--t:${TC[m[2]]}">${TI(m[2],18)}<b>${m[1]}</b><small>${m[3]==='sta'?'De estado':`Potencia ${m[4]||'variable'}`}${extra}</small></button>`}
function ficha(P,u,o={}){const p=I.poke(P,u);if(!p)return'';const e=E[p.e],s=I.stats(p),en=P.equipo.includes(u),A=I.ataques(P,p),Ev=I.evoluciones(P,p),l=I.linea(p.e),car=P.caramelos[l]||0,cu=I.CFG.caramelos[p.est],hb=p.hab&&(typeof HAB!=='undefined'&&HAB[p.hab]||HABILIDADES_INFO[p.hab]&&{n:HABILIDADES_INFO[p.hab][0],d:HABILIDADES_INFO[p.hab][1]}),px=I.proximo(p),max=Math.max(200,...Object.values(s)),MG=K.megas.filter(m=>m[1]===p.e&&I.objeto(P,m[0])),lleva=I.megapiedra(P,p);
 const evo=Ev.map(({o:v,ok,falta,objetos})=>{const n=E[v.a].n,t=P.dex[v.a];return`<div class="id-evo">${spr(v.a,{c:t?'':'sombra',mudo:1})}<span class="rot"><b>${t?n:'¿?'}</b><small>${ok?(objetos.length?`Gasta ${falta}.`:'Ya tiene el nivel.'):objetos.length?`Necesita ${falta}. Se vende en la tienda.`:`Al ${falta.replace('Nivel','nivel')}.`}</small></span>${ok?btn('evoluciona',u+':'+v.a,'Evolucionar','sol'):''}</div>`}).join('');
 return`<div class="id-suelo id-foto" data-b="${o.b||'hierba'}">${anim(p.e,p.sh)}</div>
 <div class="id-tit"><h2>${e.n}${p.sh?' ✨':''} <span class="id-gen">${GEN[p.g]||''}</span><small>Nivel ${p.n}. Poder ${num(I.poder(P,p))}</small></h2>${tipos(p.e)}</div>${barra(fracXp(p),'xp alta','Experiencia')}<p class="id-peq">${p.n>=I.CFG.nivelMax?'Nivel máximo.':`${num(I.xpNivel(p.e,p.n+1)-p.x)} de experiencia para el nivel ${p.n+1}.`}</p>
 <div class="id-bs">${en?btn('caja',u,'A la caja','',P.equipo.length<2?' disabled':'')+(P.equipo[0]!==u?btn('primero',u,'Que salga primero'):''):btn('alequipo',u,'Meter en el equipo','sol')}${I.transferible(P,p)?btn('transfiere',u,'Transferir por caramelos'):''}</div>
 ${evo?`<h3>Evolución</h3>${evo}`:''}
 <h3>Estrellas</h3><div class="id-evo">${cosa('rare-candy','gr')}<span class="rot">${estrellas(p.est)}<small>${cu?`${num(car)} de ${cu} caramelos de ${E[l].n}. Cada estrella: +5 % a todo.`:'Tiene todas las estrellas.'}</small></span>${cu?btn('estrella',u,'Subir estrella',I.puedeEstrella(P,p)?'sol':'',I.puedeEstrella(P,p)?'':' disabled'):''}</div>
 <h3>Ataques</h3><div class="id-movs">${A.map(k=>ataque(k,true)).join('')}</div><p class="id-peq">${p.mv?'Elegidos por ti.':'Elegidos solos: los que más daño hacen.'}${px?` En el nivel ${px.n} aprende ${nMov(px.k)}.`:''}</p>
 <div class="id-bs">${btn('masataques',u,o.mas?'Ocultar los demás':'Cambiar ataques','',` aria-expanded="${!!o.mas}"`)}${p.mv?btn('atauto',u,'Volver a automático'):''}</div>${o.mas?`<p class="id-peq">Toca un ataque para ponerlo o quitarlo. Puede llevar cuatro.</p><div class="id-movs">${I.sabe(P,p).filter(a=>!A.includes(a[0])).sort((a,b)=>MOV[I.IX[b[0]]][6]-MOV[I.IX[a[0]]][6]).map(([k,n])=>ataque(k,false,n==='MT'?', por MT':`, nivel ${n}`)).join('')||'<p class="id-nada">Aún no sabe más ataques.</p>'}</div>`:''}
 ${MG.length?`<h3>Megapiedra</h3><p class="id-peq">La usa en gimnasios y contra jefes.</p><div class="id-bs">${MG.map(m=>btn('mega',u+':'+m[0],cosa(m[0])+MEGA[m[0]][2],'',` aria-pressed="${lleva===m[0]}"`)).join('')}</div>`:''}
 <h3>Estadísticas</h3><dl class="id-stats">${STATS.map(([k,n],i)=>`<div><dt>${n}</dt><dd>${num(s[k])}</dd>${barra(s[k]/max,'st')}<small class="${p.iv[i]===31?'pleno':''}">IV ${p.iv[i]}</small></div>`).join('')}</dl><p class="id-peq">Los IVs van de 0 a 31 y mejoran al atrapar repetidos. Este va por el ${I.potencial(p)} %.</p>
 ${hb?`<h3>Habilidad</h3><p><b>${hb.n}.</b> ${hb.d||''}</p>`:''}`}
const elegirHueco=(P,u)=>`<h2>¿A quién sustituye?</h2><p>El equipo está completo. Elige quién se va a la caja para que entre ${E[I.poke(P,u).e].n}.</p><div class="id-equipo">${I.equipo(P).map(p=>`<button data-a="sustituye" data-x="${u}:${p.u}">${spr(p.e,{sh:p.sh,mudo:1})}<span class="rot"><b>${E[p.e].n}</b><small>Nivel ${p.n}. Poder ${num(I.poder(P,p))}</small></span></button>`).join('')}</div>`;

// ---------- Pestaña Pokédex ----------
function dex(P,falta){const n=I.especies(P),L=Object.keys(E).map(Number).filter(e=>!falta||!P.dex[e]);
 return`<section><div class="id-tit"><h3>${n} de 151<small>+${n} % de experiencia y de dinero</small></h3>${btn('dexfalta','',falta?'Ver todos':'Ver los que faltan','',` aria-pressed="${!!falta}"`)}</div>${barra(n/151,'sol')}</section>
 <div class="id-dex">${L.map(e=>{const c=P.dex[e],v=P.vistos[e];return`<button data-a="especie" data-x="${e}" class="${c?'':'no'}" aria-label="${c||v?E[e].n:'Número '+e+', sin ver'}">${spr(e,{sh:P.shinies[e]&&c,c:c?'':'sombra',mudo:1})}<small>${e}${P.shinies[e]?' ✨':''}</small></button>`}).join('')||'<p class="id-nada">No te falta ninguno.</p>'}</div>`}
function especie(P,e){const c=P.dex[e],v=P.vistos[e],D=I.donde(e),A=I.abiertas(P),pre=I.ANTES[e],j=K.jefes.find(x=>x.e===e),mio=P.pokes.filter(p=>p.e===e);
 const op=pre&&(EVOLUCIONES[pre]||[]).find(o=>o.a===e),de=pre?`<li>${spr(pre,{c:P.vistos[pre]?'':'sombra',mudo:1})}<span class="rot"><b>Evoluciona de ${P.vistos[pre]?E[pre].n:'otro Pokémon'}</b><small>${op.t==='nivel'?`Al nivel ${op.nivel}`:`Con ${objetoNombre(op.o)}`}</small></span></li>`:'',otro=K.iniciales.includes(I.linea(e))&&!pre?'<li><span class="rot"><b>Es uno de los tres iniciales</b><small>Misty y Erika te darán los que no elegiste.</small></span></li>':'';
 return`<div class="id-suelo id-foto" data-b="${D[0]?I.zona(D[0].id).b:j?j.b:'hierba'}">${c?anim(e,P.shinies[e]):spr(e,{c:'gr sombra',mudo:1})}</div><div class="id-tit"><h2>${c||v?E[e].n:'¿?'}<small>Número ${e}</small></h2>${c||v?tipos(e):''}</div>
 <p>${c?`Atrapado ${c===1?'una vez':num(c)+' veces'}${P.shinies[e]?`, ${pl(P.shinies[e],'shiny','shinies')}`:''}.`:v?'Lo has visto, pero aún no es tuyo.':'Todavía no lo has visto.'}</p>${mio.length?`<div class="id-bs">${mio.map(p=>btn('ficha',p.u,`Ver a tu ${E[e].n} de nivel ${p.n}${p.sh?' ✨':''}`)).join('')}</div>`:''}
 <h3>Dónde encontrarlo</h3><ul class="id-lista">${D.map(z=>`<li><span class="rot"><b>${z.n}</b><small>Sale el ${z.p} % de las veces</small></span>${A.includes(z.id)?(P.zona===z.id?'<em>Estás aquí</em>':btn('viaja',z.id,'Ir')):'<em>Cerrada</em>'}</li>`).join('')}${j?`<li><span class="rot"><b>${j.c}</b><small>${j.txt}</small></span></li>`:''}${de}${otro}</ul>`}

// ---------- Pestaña Tienda ----------
function tienda(P){const T=I.tienda(P),fila=(ic,n,d,b)=>`<li>${ic}<span class="rot"><b>${n}</b><small>${d}</small></span>${b}</li>`,pr=(t,id,precio,falta)=>falta?`<em>${falta}</em>`:btn('compra',t+':'+id,RP+corto(precio),'pre',` data-precio="${precio}"${precio>P.dinero?' disabled':''}`);
 const quien=k=>{const L=P.pokes.filter(p=>(EVOLUCIONES[p.e]||[]).some(o=>o.o===k&&E[o.a]));return L.length?'Para '+[...new Set(L.map(p=>E[p.e].n))].slice(0,3).join(', ')+'.':'Ahora mismo nadie de los tuyos la usa.'};
 return`<section><h3>Mejoras<small>Son para siempre</small></h3><ul class="id-lista">${T.mejoras.map(m=>fila(cosa(m.id==='bola'?['great-ball','ultra-ball','quick-ball','master-ball'][Math.min(3,m.nivel)]:m.i,'gr'),`${m.n}${m.nivel?` <i>nivel ${m.nivel}</i>`:''}`,m.d,m.precio==null?'<em>Al máximo</em>':pr('mejoras',m.id,m.precio,m.falta))).join('')}</ul></section>
 <section><h3>Para evolucionar</h3><ul class="id-lista">${T.objetos.map(o=>fila(iconoObj(o.k),`${objetoNombre(o.k)}${o.tengo?` <i>tienes ${o.tengo}</i>`:''}`,quien(o.k),pr('objetos',o.k,o.precio,o.falta))).join('')}</ul></section>
 <section><h3>MT<small>No se gastan: valen para todos los que puedan aprenderla</small></h3><ul class="id-lista">${T.mts.map(m=>{const v=MOV[I.IX[m.k]],c=P.pokes.filter(p=>E[p.e].m.includes(I.IX[m.k])).length;return fila(iconoMT(m.k),v[1],`${NT[v[2]]}, potencia ${v[4]}. ${c?`La aprenden ${c} de los tuyos`:'Ninguno de los tuyos la aprende'}.`,m.tengo?'<em>La tienes</em>':pr('mts',m.k,m.precio,m.falta))}).join('')}</ul></section>
 <section><h3>Megapiedras<small>Para gimnasios y jefes, una por combate</small></h3><ul class="id-lista">${T.megas.map(m=>fila(cosa(m.k),MEGA[m.k][2],P.pokes.some(p=>p.e===m.e)?`Para tu ${E[m.e].n}.`:`Para ${E[m.e].n}, que aún no tienes.`,m.tengo?'<em>La tienes</em>':pr('megas',m.k,m.precio,m.falta))).join('')}</ul></section>`}

// ---------- Gimnasios y jefes ----------
const datosReto=(P,x)=>{const[t,id]=x.split(':');if(t==='lider'){const l=I.lider(id);return{t,id,d:l,eq:I.equipoLider(P,l),vida:l.vida,atq:l.atq,n:l.n,sitio:l.c,b:null,tipo:l.t}}const j=I.jefe(id);return{t,id,d:j,eq:I.equipoJefe(j),vida:j.vida,atq:j.atq,n:E[j.e].n,sitio:j.c,b:j.b,tipo:E[j.e].t[0]}};
const nivelMedio=P=>{const T=I.equipo(P);return Math.round(T.reduce((a,p)=>a+p.n,0)/T.length)},recomendado=R=>Math.max(...R.eq.map(p=>p.n)),y=L=>L.length<2?L.join():L.slice(0,-1).join(', ')+' y '+L[L.length-1];
function antes(P,R,mano){const T=I.equipo(P),nv=nivelMedio(P),rec=recomendado(R),v=I.ventaja,ju=P.vencidos[R.id],J=P.jefes[R.id]||{};
 const jz=x=>x>=1.3?['bien','Ventaja']:x<=.5?['mal','Sufre']:['',''];   // duelo medio con los suyos: 1 = igualado
 return`<div class="id-vs" style="--t:${TC[R.tipo]}">${spr(R.eq[R.eq.length-1].e,{c:'gr',mudo:1})}<div><h2>${R.n}</h2><p>${R.sitio}</p>${R.t==='lider'?(R.d.medalla?`<p>Especialista en tipo ${NT[R.tipo]}.</p>`:''):`<p>${R.d.txt}</p>`}</div></div>
 <h3>${R.eq.length>1?'Su equipo':'Rival'}</h3><div class="id-rivales">${R.eq.map(p=>`<span>${spr(p.e,{mudo:1})}<small>Nv. ${p.n}</small></span>`).join('')}</div>${R.t==='jefe'?`<p class="id-peq">Aguanta como varios Pokémon juntos. ${J.cap?'Ya es tuyo: si lo vuelves a vencer te da caramelos.':`Si lo vences, tienes un ${Math.round(I.probJefe(P,R.d)*100)} % de atraparlo. Sube en cada intento.`}</p>`:''}
 <div class="id-tit"><h3>Tu equipo<small>Nivel medio ${nv}. Recomendado: ${rec}</small></h3>${btn('contra',R.t+':'+R.id,'Elegir a los mejores')}</div><div class="id-rivales">${T.map(p=>{const q=jz(v(P,p,R.eq));return`<span class="${q[0]}">${spr(p.e,{sh:p.sh,mudo:1})}<small>Nv. ${p.n}</small>${q[1]?`<small>${q[1]}</small>`:''}</span>`}).join('')}</div>
 <div class="id-mano" role="group" aria-label="Quién maneja a tu equipo">${btn('mano','0','Pelean solos','',` aria-pressed="${!mano}"`)}${btn('mano','1','Los manejo yo','',` aria-pressed="${!!mano}"`)}</div>${btn('combate',R.t+':'+R.id,ju&&R.t==='lider'?'Combatir otra vez':'¡Combatir!','sol ancho')}${ju&&R.t==='lider'?'<p class="id-peq">Ya le has ganado: la revancha no da más premios.</p>':''}`}
const enReto=(P,R,mano)=>`<section class="id-meta" style="--t:${TC[R.tipo]}"><div class="id-reto-r">${R.t==='lider'&&R.d.medalla?insignia(medalla(R.d),'gr'):spr(R.eq[R.eq.length-1].e)}<div><h3>${R.n}</h3><p>${R.sitio}</p></div></div><div class="id-rivales">${R.eq.map((p,i)=>`<span data-rival="${i}">${spr(p.e,{mudo:1})}<small>Nv. ${p.n}</small></span>`).join('')}</div>
 <div class="id-mano" role="group" aria-label="Quién maneja a tu equipo">${btn('mano','0','Pelean solos','',` aria-pressed="${!mano}"`)}${btn('mano','1','Los manejo yo','',` aria-pressed="${!!mano}"`)}</div><p class="id-peq">${mano?'Muévete con la palanca del campo y ataca con los botones de debajo.':'Mira el combate o coge tú el mando cuando quieras.'}</p>${btn('rendirse','','Rendirse','plano')}</section>`;
// Tras perder: solo consejos que sirvan ahora mismo
function consejos(P,R){const nv=nivelMedio(P),rec=recomendado(R),mejor=I.mejoresContra(P,R.eq).filter(u=>!P.equipo.includes(u)).map(u=>E[I.poke(P,u).e].n),T=I.equipo(P),ev=T.filter(p=>I.evoluciones(P,p).some(x=>x.ok)).map(p=>E[p.e].n),es=T.filter(p=>I.puedeEstrella(P,p)).map(p=>E[p.e].n),L=[];
 if(mejor.length)L.push(`Pulsa «Elegir a los mejores» antes de combatir: ${y(mejor)} ${mejor.length>1?'irían':'iría'} mejor contra ${R.n}.`);
 if(nv<rec)L.push(`Sube de nivel en la última ruta abierta: tu equipo tiene un ${nv} de media y aconsejamos el ${rec}.`);
 if(ev.length)L.push(`${y(ev)} ya ${ev.length>1?'pueden':'puede'} evolucionar.`);if(es.length)L.push(`${y(es)} ${es.length>1?'pueden':'puede'} subir una estrella.`);
 if(L.length<3)L.push(nv>=rec?'Vas bien de nivel. Vuelve a intentarlo: cada combate sale distinto.':'Mira las MT de la tienda: dan ataques mejores.');return L.slice(0,4)}
function resultado(P,R,gana,r){if(!gana)return`<h2>${R.n} ha sido demasiado</h2><p>No pierdes nada. Para la próxima:</p><ul class="id-consejos">${consejos(P,R).map(t=>`<li>${t}</li>`).join('')}</ul>${btn('vuelve','','Volver a la ruta','sol ancho')}`;
 const S=r.ev.filter(s=>s.k!=='nivel'),nv=r.ev.filter(s=>s.k==='nivel'&&P.equipo.includes(s.u)).length,L=S.map(s=>suceso(P,s)).filter(Boolean),l=R.d;
 const cab=R.t==='lider'?(l.medalla?`${insignia(medalla(l),'enorme')}<h2>${r.repetido?`Vuelves a ganar a ${l.n}`:`¡Medalla ${l.medalla}!`}</h2>`:l.campeon&&!r.repetido?`${cosa('master-ball','enorme')}<h2>¡Campeón de Kanto!</h2>`:`<h2>¡Has vencido a ${l.n}!</h2>`):r.cap?`${anim(l.e,(P.pokes.find(p=>p.e===l.e)||{}).sh)}<h2>¡${E[l.e].n} es tuyo!</h2>`:`${spr(l.e,{c:'gr'})}<h2>${r.cara?`Vences otra vez a ${E[l.e].n}`:`¡${E[l.e].n} se ha escapado!`}</h2>`;
 return`<div class="id-triunfo">${cab}</div>${R.t==='jefe'&&!r.cap&&!r.cara?`<p>La Poké Ball no lo ha retenido. El próximo intento tendrá un ${Math.round(I.probJefe(P,l)*100)} %.</p>`:''}${r.cara?`<p>Te llevas ${r.cara} caramelos de ${E[I.linea(l.e)].n}.</p>`:''}${r.dinero||r.xp?`<p>Ganas ${RP}${num(r.dinero)}${nv?` y ${nv===1?'uno de los tuyos sube':`${nv} de los tuyos suben`} de nivel`:''}.</p>`:''}${L.length?`<ol class="id-diario">${diario(L)}</ol>`:''}${btn('vuelve','','Seguir','sol ancho')}`}

// ---------- Al volver ----------
function fuera(P,R){const C=Object.entries(R.capturas).sort((a,b)=>b[1]-a[1]),z=I.zona(P.zona),li=(i,t)=>`<li>${i}<span>${t}</span></li>`,O=[];
 for(const e of R.shinies)O.push(li(spr(e,{sh:1,mudo:1}),`✨ <b>¡${E[e].n} shiny!</b>`));const Ev=[...R.evos].sort((a,b)=>P.equipo.includes(b.u)-P.equipo.includes(a.u));for(const x of Ev.slice(0,6))O.push(li(spr(x.a,{mudo:1}),`<b>${E[x.de].n}</b> ha evolucionado a <b>${E[x.a].n}</b>.`));
 if(Ev.length>6)O.push(li(cosa('rare-candy'),`Y ${Ev.length-6} evoluciones más en la caja.`));for(const id of R.zonas)O.push(li(cosa('town-map'),`Se abre <b>${I.zona(id).n}</b>.`));for(const id of R.lideres)O.push(li(cosa('star-piece'),`<b>${I.lider(id).n}</b> acepta tu reto.`));
 return`<h2>Mientras no estabas</h2><p>Tu equipo ha seguido en ${z.n} durante ${tiempo(R.seg)}${R.tope?`, el máximo`:''}. ${pl(R.victorias,'combate ganado','combates ganados')} y ${RP}${corto(R.dinero)}.</p>
 ${R.niveles.length?`<div class="id-rivales">${R.niveles.map(x=>`<span class="bien">${spr(x.e,{sh:(I.poke(P,x.u)||{}).sh,mudo:1})}<small>Nv. ${x.de} a ${x.a}</small></span>`).join('')}</div>`:''}${O.length?`<ol class="id-diario">${O.join('')}</ol>`:''}
 ${C.length?`<h3>Atrapados</h3><div class="id-rivales">${C.map(([e,n])=>`<span class="${R.nuevas.includes(+e)?'bien':''}">${spr(e,{mudo:1})}<small>${R.nuevas.includes(+e)?'Nuevo':'x'+num(n)}</small></span>`).join('')}</div>`:R.victorias?'':'<p>En esta ruta tu equipo no consigue ganar. Prueba en una anterior.</p>'}${btn('cierra','','Seguir','sol ancho')}`}
return{RP,num,corto,tiempo,spr,anim,cosa,insignia,cabecera,tira,mandos,nav,inicio,ayuda,ruta,diario,suceso,mapa,equipo,ficha,elegirHueco,dex,especie,tienda,datosReto,antes,enReto,resultado,fuera,fracXp,avisoPoke};
})();
