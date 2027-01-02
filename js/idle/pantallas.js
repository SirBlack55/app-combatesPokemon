// EL CUADERNO DE VIAJE: las páginas del modo Idle. Aquí solo se dibuja; lo que hace cada botón está en js/modos/idle.js.
//  · Botones: data-a = acción, data-x = dato (líder, zona, número del Pokémon…).
//  · data-viv="clave" marca los números que cambian mientras se juega: ModoIdle los refresca con viva(), sin rehacer la página.
//  · data-precio: el botón se apaga solo si no llega el dinero.
//  · <canvas data-pai='{"zona":…}'> es un paisaje con su Pokémon o su entrenador: lo pone en marcha ModoIdle con paisaje() al pintar la página.
// Los estilos están en css/idle.css y los iconos, sellos y botones en piezas-idle.js. Va DESPUÉS de piezas-idle.js.
const PantallasIdle=(()=>{
const I=Idle,K=KANTO,E=KANTO_ESP,MOV=KANTO_MOV,X=PiezasIdle,{ic,sello,cara,spr,tipo,estrellas,disco,cosa,caramelo,btn,enl,barra,cinta,esc,genero}=X,tono=PiezasMD.tono;
const STATS=[['ps','PS'],['atk','Ataque'],['def','Defensa'],['spa','At. esp.'],['spd','Def. esp.'],['spe','Velocidad']];
// ---------- Ayudas ----------
const num=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:true}),corto=n=>n<1e5?num(n):n<1e6?num(Math.floor(n/1e3))+' mil':(Math.floor(n/1e4)/100).toLocaleString('es-ES',{maximumFractionDigits:n<1e7?2:1})+' M';
const pl=(n,s,p)=>`${num(n)} ${n===1?s:p||s+'s'}`;
const tiempo=s=>{const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?`${h} h${m?` ${m} min`:''}`:m?`${m} min`:`${Math.floor(s)} s`};
const viv=(k,v)=>`<span data-viv="${k}">${v}</span>`,y=L=>L.length<2?L.join():L.slice(0,-1).join(', ')+' y '+L[L.length-1];
const fracXp=p=>{if(p.n>=I.CFG.nivelMax)return 1;const a=I.xpNivel(p.e,p.n),b=I.xpNivel(p.e,p.n+1);return Math.max(0,Math.min(1,(p.x-a)/(b-a)))};
const nMov=k=>MOV[I.IX[k]][1],junto=s=>s.replace(/ %/g,'\u00a0%').replace(/(Rutas?|y|a) (\d)/g,'$1\u00a0$2'),   // que no se separen al cambiar de línea
 RP=ic('dinero'),dinero=(n,v)=>`<span class="id-mon">${RP}<b${v?` data-viv="${v}"`:''}>${n}</b></span>`;
const paisaje=(o,c='')=>`<canvas class="id-pai ${c}" data-pai='${JSON.stringify(o)}'></canvas>`;
// El sprite de cada líder en entrenadores.js
const GENTE={surge:'ltsurge',lorelei:'lorelei-gen3',agatha:'agatha-gen3',azul:'blue'},gente=(l,c='')=>X.persona(GENTE[l.id]||l.id,c);
const color=l=>l.campeon?'elec':l.t;   // el campeón, en dorado
const nivelMedio=P=>{const T=I.equipo(P);return Math.round(T.reduce((a,p)=>a+p.n,0)/T.length)};
// Merece un aviso: puede subir una estrella o evolucionar a alguien que aún no tienes (los demás se quedan como están para la colección)
const avisoPoke=(P,p)=>I.puedeEstrella(P,p)||I.evoluciones(P,p).some(x=>x.ok&&!P.pokes.some(q=>q.e===x.o.a));
// Un hueco del álbum: cromo pegado (atrapado), a lápiz (visto) o solo su silueta
const cromo=(P,e,t=64)=>P.dex[e]?cara(e,t,{sh:P.shinies[e]}):P.vistos[e]?cara(e,t,{no:1}):`<span class="id-ca vac" style="--t:${t}px">${spr(e,{mudo:1,c:'sombra'})}</span>`;
const fila=(a,x,t,s,d='',c='')=>`<button class="id-fil ${c}" data-a="${a}" data-x="${x}">${t}<span>${s}</span>${d}</button>`;

// ---------- Lo que siempre está ----------
const PEST=[['ruta','Ruta','#6cc24a','#b4ee8c','#46902c'],['mapa','Mapa','#4aa8e0','#a4def8','#2c78ac'],['equipo','Equipo','#e8564f','#ffa69a','#b03236'],['dex','Pokédex','#f2a03d','#ffd48c','#c06f1c'],['tienda','Tienda','#a874dc','#d8baf6','#7848ac']];
const TITULO={mapa:'Mapa de Kanto',equipo:'Tu equipo',dex:'Pokédex',tienda:'Tienda'};
const pokeBola=X.pieza('poke0',2),bolita=si=>X.pieza('poke0',1,si?'':'gas');
const ICONO={ruta:ic('ruta'),mapa:ic('mapa'),equipo:pokeBola,dex:ic('album'),tienda:ic('tienda')};
const cabecera=P=>`<header class="id-cab"><button class="rel blan id-b" data-a="atras" aria-label="Volver al menú de modos">${Pixel.ic('casa','#3a5a30')}</button><h2></h2>
 <div class="id-meds" role="img" aria-label="${pl(P.medallas.length,'medalla')}">${K.lideres.filter(l=>l.medalla).map(l=>X.medalla(l,1,!!P.vencidos[l.id])).join('')}</div><div class="id-din" aria-label="Dinero">${RP}${viv('dinero',corto(P.dinero))}</div><button class="rel verde id-b" data-a="ajustes" aria-label="Ajustes">${Pixel.ajustes}</button></header>`;
// El equipo andando: el lienzo lo pinta marcha.js y debajo va un botón por Pokémon. El primero es el de la derecha, el que va delante
const marcha=P=>`<div class="id-mar"><canvas aria-hidden="true"></canvas><div class="id-eq" role="group" aria-label="Tu equipo"></div></div>`;
const chapas=P=>Array.from({length:I.CFG.equipo},(_,i)=>{const p=I.poke(P,P.equipo[i]);return p?`<button data-a="ficha" data-x="${p.u}" data-u="${p.u}" aria-label="${E[p.e].n}, nivel ${p.n}"><b>${viv('nivel:'+p.u,p.n)}</b>${avisoPoke(P,p)?'<em>!</em>':''}${barra(1,'ps')}${barra(fracXp(p),'xp')}</button>`:`<button class="vac" data-a="pestana" data-x="equipo" aria-label="Hueco libre en el equipo">${Pixel.ic('mas','#a5e47a',2)}</button>`}).join('');
const nav=(act,av={})=>PEST.map(([k,n,a,b,c])=>`<button data-a="pestana" data-x="${k}" style="--a:${a};--b:${b};--c:${c}"${k===act?' aria-current="page"':''}>${ICONO[k]}<span>${n}</span>${av[k]?`<em>${av[k]===true?'!':av[k]}</em>`:''}</button>`).join('');
// Encima del campo: quién lucha (el tuyo y el salvaje) y la velocidad
const placa=(s,c='')=>`<div class="id-pl ${c}" data-s="${s}"><i class="c"></i><span><b></b><em></em><i class="id-ba ps" style="--q:1"></i></span></div>`;
const placas=()=>`${placa(0)}${placa(1)}`;

// ---------- Empezar ----------
const PISTA={1:['hierba','El camino más llevadero: les gana a Brock y a Misty.'],4:['lava','El más difícil: los dos primeros gimnasios se le atragantan.'],7:['mar','Equilibrado: con Brock va sobrado, con Misty sufre.']};
const inicio=(sel,yo,av)=>`<header class="id-cab"><button class="rel blan id-b" data-a="salir" aria-label="Volver al menú de modos">${Pixel.ic('casa','#3a5a30')}</button><h2>Cuaderno nuevo</h2></header>
 <section class="id-hoj"><div class="id-pag id-ini"><div class="due"><div class="id-pol">${av}</div><div><small>Este cuaderno es de</small><h3>${esc(yo||'Entrenador')}</h3><p>Un viaje por Kanto. Tu equipo anda y pelea solo, también cuando no estás.</p></div></div>
 ${cinta('¿Con quién sales?')}<div class="id-tres" role="radiogroup" aria-label="Primer Pokémon">${K.iniciales.map(e=>`<button class="id-pol" role="radio" aria-checked="${sel===e}" data-a="elige" data-x="${e}">${paisaje({zona:PISTA[e][0],sem:e,e,pie:[.5,.84],hor:.5,z:2,base:30,chico:1})}<b>${E[e].n}</b></button>`).join('')}</div>
 <p class="id-pis" aria-live="polite">${sel?`${E[sel].t.map(tipo).join('')}<span>${PISTA[sel][1]}</span>`:'<span>Toca uno para saber más. A los otros dos los conocerás por el camino.</span>'}</p>
 ${btn('empieza','',sel?`Salir de viaje con ${E[sel].n}`:'Elige a tu compañero',sel?'oro gra':'no gra',sel?'':' disabled')}${enl('importa','','Recuperar una copia guardada')}</div></section>`;

// ---------- Ruta ----------
const huellas=(h,t,meta)=>`<div class="id-hue" role="img" aria-label="${h} de ${t}"><i data-viv="avance" style="--q:${(h/t).toFixed(4)}"></i>${meta}</div>`;
function objetivo(P){const o=I.objetivo(P);
 if(o.t==='lider'){const l=I.lider(o.id),nv=Math.max(...I.equipoLider(P,l).map(x=>x.n)),mio=nivelMedio(P);
  return`<section class="id-ret" style="${tono(color(l))}"><div class="fo">${gente(l)}</div><div class="tx"><small>${l.c}</small><h3>${l.n} te espera</h3><p>Nivel recomendado: <b>${nv}</b></p><p>Tu equipo, de media: <b>${mio}</b></p></div><div class="ri">${l.medalla?X.medalla(l,2):''}${btn('antes','lider:'+l.id,`Retar a ${l.n}`,'oro')}</div></section>`}
 if(o.t==='jefe'){const j=I.jefe(o.id);return`<section class="id-ret" style="${tono(E[j.e].t[0])}"><div class="fo">${spr(j.e,{mudo:1})}</div><div class="tx"><small>${j.c}</small><h3>${E[j.e].n} anda cerca</h3><p>Nivel <b>${j.nv}</b>. ${j.txt}</p></div><div class="ri">${btn('antes','jefe:'+j.id,`Ir a por ${E[j.e].n}`,'oro')}</div></section>`}
 if(o.t==='dex')return`<section class="id-pos"><h3>${o.hecho<o.total?'Completa la Pokédex':'¡Pokédex completa!'}</h3><p>${o.hecho<o.total?`Te faltan <b>${o.total-o.hecho}</b>. En la Pokédex pone dónde sale cada uno.`:'Tienes a los 151. Ahora, a por los shinies.'}</p>${huellas(o.hecho,o.total,ic('copa'))}</section>`;
 if(!o.en)return`<section class="id-pos"><h3>Siguiente paso</h3><p>Para seguir: ${o.falta}.</p></section>`;
 const l=o.t==='abre'?I.lider(o.id):null,fin=l?`podrás retar a <b>${l.n}</b>`:`se abrirá <b>${junto(I.zona(o.id).n)}</b>`,otra=o.en!==P.zona;
 return`<section class="id-pos"><p>Gana <b data-viv="faltan">${o.total-o.hecho}</b> ${o.total-o.hecho===1?'combate':'combates'} más en <b>${junto(I.zona(o.en).n)}</b> y ${fin}.</p>${huellas(o.hecho,o.total,l?l.medalla?X.medalla(l,2):ic('copa'):sello(o.id,1))}${otra?btn('viaja',o.en,`Ir a ${I.zona(o.en).n}`,'oro'):''}</section>`}
function ruta(P,D){const z=I.zona(P.zona),A=I.abiertas(P),i=A.indexOf(P.zona),T=z.enc.reduce((a,x)=>a+x[1],0),L=[...z.enc].sort((a,b)=>b[1]-a[1]),n=L.filter(x=>P.dex[x[0]]).length;
 const flecha=(d,t,k)=>`<button class="rel verde id-b" data-a="viaja" data-x="${A[d]||''}"${A[d]?` aria-label="${t}: ${I.zona(A[d]).n}"`:` disabled aria-label="${t}"`}>${Pixel.ic(k,'#fff',2)}</button>`;
 return`${objetivo(P)}
 <section class="id-zon"><button class="se" data-a="pestana" data-x="mapa" aria-label="Ver el mapa">${sello(z.id,2)}</button><div><h3>${z.n}</h3><p>Salvajes: <span class="junto">Nv ${z.nv[0]}–${z.nv[1]}</span></p><p>Combates ganados: <b data-viv="ganadas">${num(P.victorias[P.zona]||0)}</b></p><nav aria-label="Cambiar de zona">${flecha(i-1,'Zona anterior','izq')}${flecha(i+1,'Zona siguiente','der')}</nav></div></section>
 <section>${cinta('Salen aquí',`${n} de ${L.length}`,'rosa')}<div class="id-cro">${L.map(([e,w])=>{const q=Math.round(w/T*100);return`<button data-a="especie" data-x="${e}" aria-label="${P.vistos[e]?E[e].n:'Pokémon sin ver'}, sale el ${q} por ciento de las veces${P.dex[e]?', atrapado':''}">${cromo(P,e)}<span>${q} %</span></button>`}).join('')}</div></section>
 <section>${cinta('Tu ritmo','','cielo')}<dl class="id-rit"><div><dt>Combates por minuto</dt><dd data-viv="ritmo">…</dd></div><div><dt>Dinero por minuto</dt><dd>${RP}<span data-viv="ritmoDinero">…</span></dd></div><div class="an">${ic('luna')}<dt>Si te vas 8 horas, unos</dt><dd data-viv="noche">…</dd></div></dl></section>
 <section>${cinta('Diario','','sol')}<ol class="id-dia">${diario(D)}</ol></section>${enl('ayuda','','Cómo funciona')}`}
const diario=D=>D.length?D.map(d=>`<li class="${d.c||''}">${d.i||''}<span>${d.t}</span></li>`).join(''):'<li class="nada"><span>Aquí se irá apuntando lo que pase: capturas, subidas de nivel, evoluciones…</span></li>';
const ayuda=()=>{const C=I.CFG;return[['ruta','Tu equipo pelea solo. Tú eliges la ruta, quién va en el equipo y en qué gastar.'],['exp','Cada victoria da experiencia a los seis, dinero y una tirada de Poké Ball.'],['mapa',`En cada ruta se aprende bien hasta unos ${C.xp.margen} niveles por encima de sus salvajes. Después, cada vez menos: toca avanzar.`],['caramelo',`Los repetidos dan caramelos de su línea y pueden mejorar un IV. Con los caramelos subes estrellas: +${Math.round(C.estrella*100)} % a todo.`],['album',`Cada especie nueva en la Pokédex da un ${Math.round(C.dex*100)} % más de experiencia y de dinero.`],['espadas','Los gimnasios son el muro. Entras con todos curados y puedes manejar tú a los tuyos. Lo que hace falta para dinamaxizarse, teracristalizar y megaevolucionar en ellos se compra en la tienda.'],['luna',`Con el juego cerrado se guarda tu ritmo en la ruta. Al volver lo cobras, hasta ${C.fuera.tope/3600} horas.`]].map(([k,t])=>`<div class="id-con"><i>${k==='caramelo'?caramelo():ic(k)}</i><p>${t}</p></div>`).join('')+btn('atras','','Entendido','oro gra')};

// Lo que se compra para transformarse: su dibujo es el de la Aventura
const clave=(k,z=2)=>X.pieza({maximunequera:'o_dmx','orbe-tera':'o_tera'}[k],z),PARA_CLAVE={maximunequera:'Dinamaxiza a uno de los seis: dobla sus PS y lanza Maxiataques.','orbe-tera':'Teracristaliza a uno de los seis: pega más fuerte con su mejor tipo.'};
// Un suceso de las reglas → línea del diario. g = merece un aviso grande en la arena
function suceso(P,s){const n=u=>{const p=I.poke(P,u);return p?E[p.e].n:'Tu Pokémon'},f=(e,sh)=>cara(e,40,{sh,ya:1,c:'mini'});
 switch(s.k){
  case'nivel':{const p=I.poke(P,s.u);return p?{i:f(p.e,p.sh),t:`<b>${E[p.e].n}</b> sube al nivel ${s.a}.`,c:'nv'}:null}
  case'evo':return{i:f(s.a,(I.poke(P,s.u)||{}).sh),t:`<b>${E[s.de].n}</b> ha evolucionado a <b>${E[s.a].n}</b>.`,c:'oro',g:1};
  case'puede':return{i:f((I.poke(P,s.u)||{e:s.a}).e),t:`<b>${n(s.u)}</b> ya puede evolucionar.`,c:'oro'};
  case'cap':return s.rep?{i:f(s.e,s.sh),t:`${E[s.e].n} repetido: ${s.cara===1?'un caramelo':s.cara+' caramelos'}${s.mejor?' y mejora una estadística':''}.`}
   :{i:f(s.e,s.sh),t:`<b>${E[s.e].n}${s.sh?' shiny':''}</b> ${s.nueva?'es nuevo en tu Pokédex':'se une a la caja'}${s.equipo?' y entra en el equipo':''}.`,c:s.sh?'brilla':'oro',g:s.nueva||s.sh};
  case'caramelo':return{i:caramelo(),t:`<b>${n(s.u)}</b> encuentra un caramelo.`};
  case'zona':return{i:sello(s.id,1,'mini'),t:`Se abre <b>${I.zona(s.id).n}</b>.`,c:'oro',g:1};
  case'lider':return{i:I.lider(s.id).medalla?X.medalla(I.lider(s.id),1):ic('copa'),t:`<b>${I.lider(s.id).n}</b> acepta tu reto.`,c:'oro',g:1};
  case'jefe':return{i:f(I.jefe(s.id).e),t:`<b>${E[I.jefe(s.id).e].n}</b> ha aparecido en ${I.jefe(s.id).c}.`,c:'oro',g:1};
  case'medalla':return{i:X.medalla(I.lider(s.id),1),t:`Consigues la <b>Medalla ${I.lider(s.id).medalla}</b>.`,c:'oro'};
  case'mt':return{i:disco('mt',MOV[I.IX[s.m]][2],2),t:`Consigues la MT <b>${nMov(s.m)}</b>.`,c:'oro'};
  case'regalo':return{i:f(s.e),t:`<b>${E[s.e].n}</b> se une a ti.`,c:'oro',g:1};
  case'clave':return{i:clave(s.o,1),t:`<b>${objetoNombre(s.o)}</b>: ya está en la tienda.`,c:'oro',g:1};
  case'campeon':return{i:ic('copa'),t:'<b>Eres campeón de Kanto.</b>',c:'brilla'};
  case'centro':return{i:ic('cura'),t:'Tu equipo ha caído y descansa en el Centro Pokémon.',c:'mal'};
 }return s.t?s:null}

// ---------- Mapa: un sello por zona ----------
// Lo que falta para abrir algo: k = 'z', 'l' o 'j' (zona, líder o jefe) y su id. Se refresca con cada victoria
const falta=(P,k)=>{const r=I.requisito(P,{z:I.zona,l:I.lider,j:I.jefe}[k[0]](k.slice(1)));return r.ok?'¡Ya se puede ir!':junto(r.falta)};
function mapa(P){const M=P.medallas.length;
 const zona=z=>{const r=I.requisito(P,z),aqui=P.zona===z.id,c=z.enc.filter(x=>P.dex[x[0]]).length,ya=c===z.enc.length;
  return`<li><button class="id-sit${r.ok?'':' no'}${aqui?' aqui':''}" data-a="viaja" data-x="${z.id}"${r.ok?'':' disabled'}${aqui?' aria-current="location"':''}><span class="s">${r.ok?sello(z.id,2):`<i class="hue">${Pixel.ic('candado','#8a978a',3)}</i>`}${ya?'<i class="mat"></i>':''}${aqui?`<i class="pin">${ic('pin',3)}</i>`:''}</span><b>${z.n}</b><small>${r.ok?`Nv ${z.nv[0]}–${z.nv[1]}<u>${bolita(c>0)}${c}/${z.enc.length}</u>`:r.med?'':viv('falta:z'+z.id,falta(P,'z'+z.id))}</small></button></li>`};
 const lider=l=>{const r=I.requisito(P,l),v=P.vencidos[l.id],nv=Math.max(...l.eq.map(x=>x[1])),si=r.ok||v;
  return`<li class="an"><button class="id-gim${v?' ya':si?' ve':' no'}" style="${tono(color(l))}" data-a="antes" data-x="lider:${l.id}"${si?'':' disabled'}><span class="fo">${gente(l)}</span><span class="tx"><b>${l.n}</b><small>${v?l.medalla?`Medalla ${l.medalla}`:'Vencido':r.ok?`${l.c}. Nivel ${nv}`:viv('falta:l'+l.id,falta(P,'l'+l.id))}</small></span>${l.medalla?X.medalla(l,2,!!v):v?ic('copa'):''}${r.ok&&!v?'<em>Retar</em>':''}</button></li>`};
 const jefe=j=>{const r=I.requisito(P,j),J=P.jefes[j.id]||{},c=P.vistos[j.e]||r.ok;
  return`<li class="an"><button class="id-gim jefe${J.cap?' ya':r.ok?' ve':' no'}" style="${tono(E[j.e].t[0])}" data-a="antes" data-x="jefe:${j.id}"${r.ok?'':' disabled'}><span class="fo">${spr(j.e,{mudo:1,c:r.ok?'':'sombra'})}</span><span class="tx"><b>${c?E[j.e].n:'Algo enorme'}</b><small>${r.ok?`${j.c}. ${J.cap?'Atrapado':'Nivel '+j.nv}`:viv('falta:j'+j.id,falta(P,'j'+j.id))}</small></span>${r.ok&&!J.cap?'<em>Ir</em>':J.cap?pokeBola:''}</button></li>`};
 let h='';for(let m=0;m<=8;m++){const Z=K.zonas.filter(z=>(z.med||0)===m&&!z.liga),J=K.jefes.filter(j=>j.med===m&&!j.liga),l=K.lideres[m];
  // Lo que queda muy lejos, en una línea: el mapa crece según se avanza
  if(m>M+1){h+=`<section class="id-lej"><h4>${Pixel.ic('candado','#8a978a',2)} Con ${m} medallas</h4><p>${y(Z.map(z=>z.n).concat(J.length?[J.length>1?`${J.length} Pokémon enormes`:'un Pokémon enorme']:[]))}.</p></section>`;continue}
  h+=`<section>${cinta(m===0?'Al empezar':m===1?'Con 1 medalla':`Con ${m} medallas`,'',['','rosa','cielo','sol'][m%4])}<ol class="id-sel">${Z.map(zona).join('')}${J.map(jefe).join('')}${m<8?lider(l):''}</ol></section>`}
 if(M>=7)h+=`<section>${cinta('Liga Pokémon','','sol')}<ol class="id-sel">${K.lideres.slice(8).map(lider).join('')}</ol></section>`;
 if(I.campeon(P))h+=`<section>${cinta('Después de la Liga','','rosa')}<ol class="id-sel">${K.zonas.filter(z=>z.liga).map(zona).join('')}${K.jefes.filter(j=>j.liga).map(jefe).join('')}</ol></section>`;
 return h}

// ---------- Equipo ----------
const ORDEN={poder:['Poder',(P,p)=>-I.poder(P,p)],nivel:['Nivel',(P,p)=>-p.n],numero:['Número',(P,p)=>p.e],est:['Estrellas',(P,p)=>-p.est]};
const polaroid=(P,p,a,x,i)=>`<button class="id-pol" data-a="${a}" data-x="${x}" style="${tono(E[p.e].t.find(t=>t!=='normal')||'normal')}"><span class="f">${spr(p.e,{sh:p.sh,mudo:1})}${p.sh?X.brillo:''}</span><b>${E[p.e].n}</b><small>Nv ${viv('nivel:'+p.u,p.n)}${p.est?`<u>${Pixel.ic('estrella','#f2a71b',1)}${p.est}</u>`:''}</small>${i!=null?`<i class="n">${i+1}</i>`:''}${avisoPoke(P,p)?'<em>!</em>':''}</button>`;
const elige=(c,n,op,v)=>`<label class="id-sl"><span>${n}</span><select data-c="${c}">${op.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${t}</option>`).join('')}</select></label>`;
function equipo(P,F){const T=I.equipo(P),en=new Set(P.equipo),C=P.pokes.filter(p=>!en.has(p.u)&&(!F.tipo||E[p.e].t.includes(F.tipo))),f=ORDEN[F.orden][1],v=new Map(C.map(p=>[p,f(P,p)]));C.sort((a,b)=>v.get(a)-v.get(b)||a.e-b.e);
 return`<section>${cinta('Tu equipo',`Poder ${viv('poder',num(I.poderEquipo(P)))}`)}<div class="id-seis">${T.map((p,i)=>polaroid(P,p,'ficha',p.u,i)).join('')}${'<span class="id-pol vac"></span>'.repeat(Math.max(0,I.CFG.equipo-T.length))}</div>${btn('auto','','Poner a los más fuertes','verde gra')}</section>
 <section>${cinta('Caja',pl(P.pokes.length-T.length,'Pokémon','Pokémon'),'cielo')}<div class="id-fi">${elige('orden','Ordenar',Object.entries(ORDEN).map(([k,[n]])=>[k,n]),F.orden)}${elige('tipo','Tipo',[['','Todos']].concat(Object.keys(TC).filter(t=>NT[t]&&t!=='stellar').map(t=>[t,NT[t]])),F.tipo)}</div>
 ${C.length?`<div class="id-cro caja">${C.map(p=>`<button data-a="ficha" data-x="${p.u}" aria-label="${E[p.e].n}, nivel ${p.n}">${cara(p.e,64,{sh:p.sh})}<span>Nv ${viv('nivel:'+p.u,p.n)}</span>${avisoPoke(P,p)?'<em>!</em>':''}</button>`).join('')}</div>`:`<p class="id-nada">${F.tipo?'No tienes ninguno de ese tipo en la caja.':'La caja está vacía. Cuando el equipo esté completo, los nuevos vendrán aquí.'}</p>`}</section>`}

// ---------- Ficha de un Pokémon ----------
function ataque(k,on,extra=''){const m=MOV[I.IX[k]];return`<button class="rel id-mov" data-a="ataque" data-x="${k}" aria-pressed="${on}" style="${tono(m[2])}"><img alt="" src="${ICO[m[2]]||ICO.normal}"><b>${m[1]}</b><small>${m[3]==='sta'?'De estado':m[4]?'Potencia '+m[4]:'Potencia variable'}${extra}</small></button>`}
function ficha(P,u,o={}){const p=I.poke(P,u);if(!p)return'';const e=E[p.e],s=I.stats(p),en=P.equipo.includes(u),A=I.ataques(P,p),Ev=I.evoluciones(P,p),l=I.linea(p.e),car=P.caramelos[l]||0,cu=I.CFG.caramelos[p.est],hb=p.hab&&(typeof HAB!=='undefined'&&HAB[p.hab]||HABILIDADES_INFO[p.hab]&&{n:HABILIDADES_INFO[p.hab][0],d:HABILIDADES_INFO[p.hab][1]}),px=I.proximo(p),max=Math.max(200,...Object.values(s)),MG=K.megas.filter(m=>m[1]===p.e&&I.objeto(P,m[0])),lleva=I.megapiedra(P,p);
 const evo=Ev.map(({o:v,ok,falta,objetos})=>{const n=E[v.a].n,t=P.dex[v.a];return`<div class="id-evo">${cromo(P,v.a)}<span><b>${t?n:'¿?'}</b><small>${ok?objetos.length?`Gasta ${falta}.`:'Ya tiene el nivel.':objetos.length?`Necesita ${falta}. Se vende en la tienda.`:`Al ${falta.replace('Nivel','nivel')}.`}</small></span>${ok?btn('evoluciona',u+':'+v.a,'Evolucionar','oro'):''}</div>`}).join('');
 return`<div class="id-fot">${paisaje({zona:o.b||'hierba',sem:o.z||p.e,e:p.e,sh:p.sh,salta:1})}<div class="id-tip">${e.t.map(tipo).join('')}</div>${p.sh?`<i class="sh">${X.brillo}Shiny</i>`:''}</div>
 <div class="id-nom"><h3>${e.n} ${genero(p.g)}</h3><p><span>Nivel <b>${viv('nivel:'+u,p.n)}</b></span><span>Poder <b>${num(I.poder(P,p))}</b></span></p>${barra(fracXp(p),'xp gr','Experiencia')}<small>${p.n>=I.CFG.nivelMax?'Nivel máximo':`${num(I.xpNivel(p.e,p.n+1)-p.x)} de experiencia para el nivel ${p.n+1}`}</small></div>
 <div class="id-bs">${en?btn('caja',u,'A la caja','azul',P.equipo.length<2?' disabled':'')+(P.equipo[0]!==u?btn('primero',u,'Que salga primero','verde'):''):btn('alequipo',u,'Meter en el equipo','oro')}</div>
 ${evo?`<section>${cinta('Evolución','','sol')}${evo}</section>`:''}
 <section>${cinta('Estrellas',`${num(car)} ${car===1?'caramelo':'caramelos'}`,'rosa')}<div class="id-evo"><i class="ob">${caramelo(2)}</i><span>${estrellas(p.est)}<small>${cu?`La siguiente cuesta ${cu} caramelos de ${E[l].n} y da un 5 % más a todo.`:'Tiene todas las estrellas.'}</small></span>${cu?btn('estrella',u,'Subir',I.puedeEstrella(P,p)?'oro':'no',I.puedeEstrella(P,p)?'':' disabled'):''}</div></section>
 <section>${cinta('Ataques',p.mv?'Elegidos por ti':'Elegidos solos')}<div class="id-movs">${A.map(k=>ataque(k,true)).join('')}</div>${px?`<p class="id-not">En el nivel ${px.n} aprende ${nMov(px.k)}.</p>`:''}
 <div class="id-bs">${btn('masataques',u,o.mas?'Ocultar los demás':'Cambiar ataques','azul',` aria-expanded="${!!o.mas}"`)}${p.mv?btn('atauto',u,'Que elija solo','blan'):''}</div>${o.mas?`<p class="id-not">Toca un ataque para ponerlo o quitarlo. Puede llevar cuatro.</p><div class="id-movs otros">${I.sabe(P,p).filter(a=>!A.includes(a[0])).sort((a,b)=>MOV[I.IX[b[0]]][6]-MOV[I.IX[a[0]]][6]).map(([k,n])=>ataque(k,false,n==='MT'?', por MT':`, nivel ${n}`)).join('')||'<p class="id-nada">Aún no sabe más ataques.</p>'}</div>`:''}</section>
 ${MG.length?`<section>${cinta('Megapiedra','','cielo')}<p class="id-not">La usa en gimnasios y contra jefes.</p><div class="id-bs">${MG.map(m=>btn('mega',u+':'+m[0],disco('mega',E[p.e].t[0],2)+MEGA[m[0]][2],lleva===m[0]?'oro':'blan',` aria-pressed="${lleva===m[0]}"`)).join('')}</div></section>`:''}
 <section>${cinta('Estadísticas',`IVs al ${I.potencial(p)} %`,'cielo')}<dl class="id-sta">${STATS.map(([k,n],i)=>`<div><dt>${n}</dt><dd>${num(s[k])}</dd>${barra(s[k]/max,'st')}<small class="${p.iv[i]===31?'pleno':''}">${p.iv[i]}</small></div>`).join('')}</dl><p class="id-not">A la derecha, los IVs: van de 0 a 31 y mejoran al atrapar repetidos.</p></section>
 ${hb?`<section>${cinta('Habilidad','','rosa')}<p><b>${hb.n}.</b> ${hb.d||''}</p></section>`:''}${I.transferible(P,p)?enl('transfiere',u,'Transferir por caramelos','roj'):''}`}
const elegirHueco=(P,u)=>`<div class="id-evo">${cara(I.poke(P,u).e,64)}<span><b>${E[I.poke(P,u).e].n} quiere entrar</b><small>El equipo está completo. Toca a quien se va a la caja.</small></span></div><div class="id-seis">${I.equipo(P).map((p,i)=>polaroid(P,p,'sustituye',u+':'+p.u,i)).join('')}</div>`;

// ---------- Pokédex: el álbum de cromos ----------
function dex(P,falta){const n=I.especies(P),L=Object.keys(E).map(Number).filter(e=>!falta||!P.dex[e]),v=Object.keys(P.vistos).length;
 return`<section class="id-alb"><h3><b>${n}</b> de 151</h3><p>Cada cromo nuevo da un 1 % más de experiencia y de dinero. Llevas un <b>+${n} %</b>.</p>${barra(n/151,'sol gr')}<div class="id-bs">${btn('dexfalta','',falta?'Ver todos':'Ver los que faltan',falta?'oro':'blan',` aria-pressed="${!!falta}"`)}</div></section>
 <div class="id-cro dex">${L.map(e=>`<button data-a="especie" data-x="${e}" class="${P.dex[e]?'':P.vistos[e]?'vis':'no'}" aria-label="${P.dex[e]||P.vistos[e]?E[e].n:'Número '+e+', sin ver'}">${P.dex[e]||P.vistos[e]?cromo(P,e):`<span class="id-ca vac" style="--t:64px"><b>?</b></span>`}<span>${e}</span></button>`).join('')||'<p class="id-nada">No te falta ninguno.</p>'}</div>`}
function especie(P,e){const c=P.dex[e],v=P.vistos[e],D=I.donde(e),A=I.abiertas(P),pre=I.ANTES[e],j=K.jefes.find(x=>x.e===e),mio=P.pokes.filter(p=>p.e===e);
 const op=pre&&(EVOLUCIONES[pre]||[]).find(o=>o.a===e),li=(i,t,s,b='')=>`<li>${i}<span><b>${t}</b><small>${s}</small></span>${b}</li>`;
 const de=pre?li(cromo(P,pre),`Evoluciona de ${P.vistos[pre]?E[pre].n:'otro Pokémon'}`,op.t==='nivel'?`Al nivel ${op.nivel}`:`Con ${objetoNombre(op.o)}`):'',otro=K.iniciales.includes(I.linea(e))&&!pre?li(`<i class="ob">${pokeBola}</i>`,'Es uno de los tres iniciales','Misty y Erika te darán los que no elegiste.'):'';
 return`<div class="id-fot">${paisaje({zona:D[0]?I.zona(D[0].id).b:j?j.b:'hierba',sem:D[0]?D[0].id:e,e,sh:c&&P.shinies[e],sil:!c&&!v,gris:!c&&v})}${c||v?`<div class="id-tip">${E[e].t.map(tipo).join('')}</div>`:''}</div>
 <div class="id-nom"><h3>${c||v?E[e].n:'¿Quién será?'}</h3><p><span>Número <b>${e}</b></span></p><small>${c?`Atrapado ${c===1?'una vez':num(c)+' veces'}${P.shinies[e]?`, ${pl(P.shinies[e],'shiny','shinies')}`:''}`:v?'Lo has visto, pero aún no es tuyo':'Todavía no lo has visto'}</small></div>
 ${mio.length?`<div class="id-bs">${mio.map(p=>btn('ficha',p.u,`Ver al de nivel ${p.n}${p.sh?' (shiny)':''}`,'verde')).join('')}</div>`:''}
 <section>${cinta('Dónde encontrarlo','','cielo')}<ul class="id-lis">${D.map(z=>li(sello(z.id,1),z.n,`Sale el ${z.p} % de las veces`,A.includes(z.id)?P.zona===z.id?'<em>Estás aquí</em>':btn('viaja',z.id,'Ir','oro'):`<em>${Pixel.ic('candado','#8a978a',2)}</em>`)).join('')}${j?li(`<i class="ob">${ic('espadas')}</i>`,j.c,j.txt):''}${de}${otro}</ul></section>`}

// ---------- Tienda: un catálogo por secciones ----------
const SEC=[['mejoras','Mejoras','Son para siempre y valen para todos.'],['objetos','Evolución','Cada piedra se gasta al usarla.'],['mts','MT','No se gastan: valen para todos los que puedan aprenderla.'],['megas','Retos','Para gimnasios y jefes. En cada combate se usa una vez cada cosa.']];
function tienda(P,sec){const T=I.tienda(P),S=SEC.find(s=>s[0]===sec)||SEC[0],li=(i,n,d,b,c='')=>`<li class="${c}"><i class="ob">${i}</i><span><b>${n}</b><small>${d}</small></span>${b}</li>`;
 const pr=(t,id,precio,falta)=>falta?`<em>${falta}</em>`:`<button class="rel oro id-pre" data-a="compra" data-x="${t}:${id}" data-precio="${precio}"${precio>P.dinero?' disabled':''}>${RP}${corto(precio)}</button>`,ya=t=>`<em class="ya">${Pixel.ic('listo','#3f9a34',2)}${t}</em>`;
 const quien=k=>{const L=P.pokes.filter(p=>(EVOLUCIONES[p.e]||[]).some(o=>o.o===k&&E[o.a]));return L.length?'Para '+y([...new Set(L.map(p=>E[p.e].n))].slice(0,3))+'.':'Ahora mismo nadie de los tuyos la usa.'};
 const H={mejoras:()=>T.mejoras.map(m=>li(m.id==='bola'?PiezasAV.cosa(X.BOLAS[m.nivel],3):cosa(m.id,3),`${m.n}${m.nivel?`<u>Nv ${m.nivel}</u>`:''}`,junto(m.d),m.precio==null?ya('Al máximo'):pr('mejoras',m.id,m.precio,m.falta),m.falta?'no':'')),
  objetos:()=>T.objetos.map(o=>li(cosa(o.k,2),`${objetoNombre(o.k)}${o.tengo?`<u>Tienes ${o.tengo}</u>`:''}`,quien(o.k),pr('objetos',o.k,o.precio,o.falta),o.falta?'no':'')),
  mts:()=>T.mts.map(m=>{const v=MOV[I.IX[m.k]],c=P.pokes.filter(p=>E[p.e].m.includes(I.IX[m.k])).length;return li(disco('mt',v[2],3),v[1],`${NT[v[2]]}, potencia ${v[4]}. ${c?`La aprenden ${c} de los tuyos.`:'Ninguno de los tuyos la aprende.'}`,m.tengo?ya('La tienes'):pr('mts',m.k,m.precio,m.falta),m.falta&&!m.tengo?'no':'')}),
  megas:()=>T.claves.map(o=>li(clave(o.k),objetoNombre(o.k),PARA_CLAVE[o.k],o.tengo?ya('Lo tienes'):pr('claves',o.k,o.precio,o.falta),o.falta&&!o.tengo?'no':'')).concat(T.megas.map(m=>li(disco('mega',E[m.e].t[0],3),MEGA[m.k][2],P.pokes.some(p=>p.e===m.e)?`Para tu ${E[m.e].n}.`:`Para ${E[m.e].n}, que aún no tienes.`,m.tengo?ya('La tienes'):pr('megas',m.k,m.precio,m.falta),m.falta&&!m.tengo?'no':'')))};
 return`<div class="id-sec" role="group" aria-label="Secciones">${SEC.map(([k,n])=>`<button data-a="seccion" data-x="${k}" aria-pressed="${k===S[0]}">${n}</button>`).join('')}</div><p class="id-not">${S[2]}</p><ul class="id-lis cat">${H[S[0]]().join('')}</ul>`}

// ---------- Gimnasios y jefes ----------
const datosReto=(P,x)=>{const[t,id]=x.split(':');if(t==='lider'){const l=I.lider(id);return{t,id,d:l,eq:I.equipoLider(P,l),vida:l.vida,atq:l.atq,n:l.n,sitio:l.c,b:null,tipo:l.t,color:color(l)}}const j=I.jefe(id);return{t,id,d:j,eq:I.equipoJefe(j),vida:j.vida,atq:j.atq,n:E[j.e].n,sitio:j.c,b:j.b,tipo:E[j.e].t[0],color:E[j.e].t[0]}};
const recomendado=R=>Math.max(...R.eq.map(p=>p.n));
const foto=(R,c='')=>paisaje(R.t==='lider'?{zona:'gimnasio',tipo:R.color,sem:R.id,gente:GENTE[R.id]||R.id,pie:[.6,.84],hor:.46,base:52}:{zona:R.b,sem:R.id,e:R.eq[0].e,pie:[.64,.86],base:56},c);
function antes(P,R,mano){const T=I.equipo(P),nv=nivelMedio(P),rec=recomendado(R),ju=P.vencidos[R.id],J=P.jefes[R.id]||{};
 const jz=x=>x>=1.3?['bien',Pixel.ic('sube','#3f9a34',2),'Ventaja']:x<=.5?['mal',Pixel.ic('baja','#c4354a',2),'Sufre']:['','',''];   // duelo medio con los suyos: 1 = igualado
 return`<div class="id-fot car" style="${tono(R.color)}">${foto(R)}<div class="id-car"><h3>${R.n}</h3><p>${R.sitio}</p></div>${R.d.medalla?`<i class="me">${X.medalla(R.d,3,!!ju)}</i>`:''}</div>
 ${R.t==='jefe'?`<p>${R.d.txt} Aguanta como varios Pokémon juntos.</p><p class="id-not">${J.cap?'Ya es tuyo: si lo vuelves a vencer te da caramelos.':`Si lo vences, tienes un ${Math.round(I.probJefe(P,R.d)*100)} % de atraparlo. Sube en cada intento.`}</p>`:''}
 <section>${cinta(R.eq.length>1?'Su equipo':'Rival',R.d.medalla?`Tipo ${NT[R.tipo]}`:'','rosa')}<div class="id-cro seis">${R.eq.map(p=>`<span>${cara(p.e,64,{ya:1})}<span>Nv ${p.n}</span>${p.tr?`<i class="tr">${Piezas.sello(p.tr)}</i>`:''}</span>`).join('')}</div>${R.eq.filter(p=>p.tr).map(p=>`<p class="id-not">${CartaTr.avisa(p.e,p.tr,p.tr.prob?'a veces ':'')}.</p>`).join('')}</section>
 <section>${cinta('Tu equipo',`Nivel ${nv}. Aconsejado: ${rec}`)}<div class="id-cro seis">${T.map(p=>{const q=jz(I.ventaja(P,p,R.eq));return`<button class="${q[0]}" data-a="ficha" data-x="${p.u}" aria-label="${E[p.e].n}, nivel ${p.n}${q[2]?'. '+q[2]:''}">${cara(p.e,64,{sh:p.sh,ya:1})}<span>Nv ${p.n}</span>${q[1]?`<i>${q[1]}</i>`:''}</button>`}).join('')}</div>${btn('contra',R.t+':'+R.id,'Elegir a los mejores','azul gra')}${(C=>C.length?`<p class="id-not">Puedes usar ${y(C)}, una vez por combate.</p>`:'')([P.objetos.maximunequera&&'el Dinamax',P.objetos['orbe-tera']&&'la teracristalización',T.some(p=>I.megapiedra(P,p))&&'una megaevolución'].filter(Boolean))}</section>
 <section>${cinta('¿Quién manda?','','cielo')}<div class="id-dos" role="group" aria-label="Quién maneja a tu equipo">${[['0','Pelean solos',!mano],['1','Los manejo yo',!!mano]].map(([v,t,on])=>`<button data-a="mano" data-x="${v}" aria-pressed="${on}">${t}</button>`).join('')}</div></section>
 <div class="id-pie">${btn('combate',R.t+':'+R.id,ic('espadas')+(ju&&R.t==='lider'?'Combatir otra vez':'¡Combatir!'),'oro gra')}</div>${ju&&R.t==='lider'?'<p class="id-not cen">Ya le has ganado: la revancha no da más premios.</p>':''}`}
// Tras perder: solo consejos que sirvan ahora mismo
function consejos(P,R){const nv=nivelMedio(P),rec=recomendado(R),mejor=I.mejoresContra(P,R.eq).filter(u=>!P.equipo.includes(u)).map(u=>E[I.poke(P,u).e].n),T=I.equipo(P),ev=T.filter(p=>I.evoluciones(P,p).some(x=>x.ok)).map(p=>E[p.e].n),es=T.filter(p=>I.puedeEstrella(P,p)).map(p=>E[p.e].n),L=[];
 if(mejor.length)L.push(['equipo',`Pulsa «Elegir a los mejores» antes de combatir: ${y(mejor)} ${mejor.length>1?'irían':'iría'} mejor contra ${R.n}.`]);
 if(nv<rec)L.push(['exp',`Sube de nivel en la última ruta abierta: tu equipo tiene un ${nv} de media y aconsejamos el ${rec}.`]);
 const cl=I.tienda(P).claves.find(c=>!c.tengo&&!c.falta);if(cl)L.push(['tienda',`Compra ${cl.k==='orbe-tera'?'el Orbe Teracristal':'la Maximuñequera'} en la tienda: ayuda mucho en estos combates.`]);
 if(ev.length)L.push(['iris',`${y(ev)} ya ${ev.length>1?'pueden':'puede'} evolucionar.`]);if(es.length)L.push(['copa',`${y(es)} ${es.length>1?'pueden':'puede'} subir una estrella.`]);
 if(L.length<3)L.push(nv>=rec?['espadas','Vas bien de nivel. Vuelve a intentarlo: cada combate sale distinto.']:['tienda','Mira las MT de la tienda: dan ataques mejores.']);return L.slice(0,4)}
function resultado(P,R,gana,r){const l=R.d;
 if(!gana)return`<div class="id-fot car mal" style="${tono(R.color)}">${foto(R)}<div class="id-car"><h3>${R.n} ha sido demasiado</h3></div></div><p class="cen">No pierdes nada. Para la próxima:</p>${consejos(P,R).map(([k,t])=>`<div class="id-con"><i>${k==='equipo'?pokeBola:ic(k)}</i><p>${t}</p></div>`).join('')}<div class="id-pie dos">${btn('atras','','Seguir','azul')}${btn('antes',R.t+':'+R.id,'Otra vez','oro')}</div>`;
 const S=r.ev.filter(s=>s.k!=='nivel'&&s.k!=='medalla'),L=S.map(s=>suceso(P,s)).filter(Boolean),nv=r.ev.filter(s=>s.k==='nivel'&&P.equipo.includes(s.u)).length;
 const t=R.t==='lider'?l.medalla?r.repetido?`Vuelves a ganar a ${l.n}`:`¡Medalla ${l.medalla}!`:l.campeon&&!r.repetido?'¡Campeón de Kanto!':`¡Has vencido a ${l.n}!`:r.cap?`¡${E[l.e].n} es tuyo!`:r.cara?`Vences otra vez a ${E[l.e].n}`:`¡${E[l.e].n} se ha escapado!`;
 return`<div class="id-tri" style="${tono(R.color)}"><i class="ray"></i>${R.t==='lider'?l.medalla?X.medalla(l,5):ic('copa',6):cara(l.e,80,{ya:1,emo:r.cap?'Happy':'Normal'})}</div><h3 class="id-tit">${t}</h3>
 ${R.t==='jefe'&&!r.cap&&!r.cara?`<p class="cen">La Poké Ball no lo ha retenido. El próximo intento tendrá un ${Math.round(I.probJefe(P,l)*100)} %.</p>`:''}${r.cara?`<p class="cen">Te llevas ${r.cara} caramelos de ${E[I.linea(l.e)].n}.</p>`:''}
 ${r.dinero||nv?`<div class="id-pre2">${r.dinero?`<span>${ic('dinero',3)}<b>+${num(r.dinero)}</b></span>`:''}${nv?`<span>${ic('exp',3)}<b>${pl(nv,'sube de nivel','suben de nivel')}</b></span>`:''}</div>`:''}${L.length?`<ol class="id-dia">${diario(L)}</ol>`:''}<div class="id-pie">${btn('atras','','Seguir','oro gra')}</div>`}

// ---------- Al volver: una postal de tu equipo ----------
function fuera(P,R){const C=Object.entries(R.capturas).sort((a,b)=>b[1]-a[1]),z=I.zona(P.zona),L=[];
 for(const e of R.shinies)L.push({i:cara(e,40,{sh:1,ya:1,c:'mini'}),t:`<b>¡${E[e].n} shiny!</b>`,c:'brilla'});const Ev=[...R.evos].sort((a,b)=>P.equipo.includes(b.u)-P.equipo.includes(a.u));for(const x of Ev.slice(0,6))L.push(suceso(P,x));
 if(Ev.length>6)L.push({i:ic('iris'),t:`Y ${Ev.length-6} evoluciones más en la caja.`});for(const id of R.zonas)L.push(suceso(P,{k:'zona',id}));for(const id of R.lideres)L.push(suceso(P,{k:'lider',id}));
 return`<div class="id-pos2"><div class="se">${sello(z.id,2)}<i class="mat"></i></div><small>Desde ${z.n}</small><p>${R.victorias?`Hemos seguido ${tiempo(R.seg)} sin ti${R.tope?', que es lo más que aguantamos':''}. <b>${pl(R.victorias,'combate ganado','combates ganados')}</b>.`:`Llevamos ${tiempo(R.seg)} intentándolo, pero en esta ruta no podemos ganar. ¿Probamos en una anterior?`}</p>${R.dinero?`<p class="di">${ic('dinero',2)}<b>+${corto(R.dinero)}</b></p>`:''}<div class="fir">${I.equipo(P).map(p=>cara(p.e,40,{ya:1,c:'mini',emo:R.victorias?'Happy':'Normal'})).join('')}</div></div>
 ${R.niveles.length?`<section>${cinta('Han subido de nivel')}<div class="id-cro seis">${R.niveles.map(x=>`<span>${cara(x.e,64,{sh:(I.poke(P,x.u)||{}).sh,ya:1})}<span class="su">${x.de}${Pixel.ic('der','#3f9a34',1)}<b>${x.a}</b></span></span>`).join('')}</div></section>`:''}${L.length?`<section>${cinta('Novedades','','sol')}<ol class="id-dia">${diario(L)}</ol></section>`:''}
 ${C.length?`<section>${cinta('Atrapados',pl(C.reduce((a,b)=>a+b[1],0),'en total','en total'),'rosa')}<div class="id-cro">${C.map(([e,n])=>{const nu=R.nuevas.includes(+e);return`<span class="${nu?'nue':''}">${cara(+e,64)}<span>${nu?'¡Nuevo!':'x'+num(n)}</span></span>`}).join('')}</div></section>`:''}<div class="id-pie">${btn('atras','','Seguir el viaje','oro gra')}</div>`}
return{PEST,TITULO,RP,falta,num,corto,tiempo,cabecera,marcha,chapas,nav,placas,inicio,ayuda,ruta,diario,suceso,mapa,equipo,ficha,elegirHueco,dex,especie,tienda,datosReto,antes,resultado,fuera,fracXp,avisoPoke,gente};
})();
