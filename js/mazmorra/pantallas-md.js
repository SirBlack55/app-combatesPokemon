// MUNDO MISTERIOSO · PANTALLAS DEL CAMPAMENTO: el equipo y la box, la ficha de cada Pokémon, la tienda, la mochila y el almacén, y el gremio.
// M = lo que presta el armazón (js/modos/mazmorra.js): partida, pon(pantalla), ir(pantalla,dato), guardar(), nm(id), nombres(ids), pokeDe(uid), equipo(), refresca(), cajon()
const PantallasMD=M=>{
const{ic,esc,obj,retrato,medalla,estrellas,tipo,tono,barra,dice,ventana,pregunta,avisa,suena}=PiezasMD;
const G=()=>document.getElementById('mm-mazmorra'),P=()=>M.partida,q=s=>M.cajon().querySelector(s),llano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const nombreB=id=>`<b>${esc(M.nm(id))}</b>`;
// Letra de los nombres de las cartas: la más grande con la que caben
function cabe(){const g=new Map();for(const b of G().querySelectorAll('.md-c>b')){const p=b.closest('.md-g,.md-eq')||b;if(!g.has(p))g.set(p,b.clientWidth-2);b._w=g.get(p)}for(const b of G().querySelectorAll('.md-c>b'))if(b._w>0)b.style.fontSize=Pixel.talla(b.textContent,b._w,[20,19,18,17,16,15,14,13,12])+'px'}
let tc;addEventListener('resize',()=>{clearTimeout(tc);tc=setTimeout(()=>{if(document.body.dataset.modo==='mazmorra')cabe()},150)});
const enEquipo=uid=>P().equipo.indexOf(uid);

// ---------- Equipo y box ----------
const ORDENES={nivel:['Nivel',(a,b)=>b.nivel-a.nivel||a.id-b.id],numero:['Número',(a,b)=>a.id-b.id||b.nivel-a.nivel],nombre:['Nombre',(a,b)=>M.nm(a.id).localeCompare(M.nm(b.id))||b.nivel-a.nivel],nuevos:['Nuevos',(a,b)=>b.uid-a.uid]};
let orden='nivel',busca='',sel=null;
const poke=(p,k='ficha')=>{const i=enEquipo(p.uid);return`<button class="md-c${i===0?' lid':i>0?' eq':''}" data-k="${k}:${p.uid}" data-uid="${p.uid}">${retrato(p.id)}${i===0?obj('lider',1):''}${nombreB(p.id)}<small>Nv ${p.nivel}</small></button>`};
const lista=()=>{const t=llano(busca.trim());return P().pokes.filter(p=>!t||llano(M.nm(p.id)).includes(t)||String(p.id)===t).sort(ORDENES[orden][1])};
const cuatro=()=>{const E=M.equipo();return[0,1,2,3].map(i=>E[i]?poke(E[i]):`<button class="md-c vac" data-k="mete" aria-label="Añadir un Pokémon al equipo">${Pixel.ic('mas','#aab4e6',4)}<b>Añadir</b></button>`).join('')};
const cartas=()=>{const L=lista();return L.length?L.map(p=>poke(p)).join(''):'<p class="md-nota">No hay ninguno con ese nombre.</p>'};
function equipo(){
 const doble=innerWidth>=1100&&M.ANCHO.matches;if(doble&&!M.pokeDe(sel))sel=P().equipo[0];
 const marca=()=>{for(const b of M.cajon().querySelectorAll('.md-c[data-uid]'))b.classList.toggle('on',doble&&+b.dataset.uid===sel)};
 const pinta=()=>{q('.md-eq').innerHTML=cuatro();q('.md-box').innerHTML=cartas();q('[data-k=orden] span').textContent=ORDENES[orden][0];marca();cabe()};
 const yo=M.pon({t:'Equipo',c:'equipo'+(doble?' doble':''),n:'equipo',h:`<div class="md-cj"><div class="md-eq"></div><div class="md-her"><label class="md-bus">${Pixel.ic('lupa','#8a7550')}<input type="search" placeholder="Buscar" aria-label="Buscar un Pokémon" autocomplete="off" value="${esc(busca)}"></label><button class="rel azul md-ord" data-k="orden" aria-label="Cambiar el orden">${Pixel.ic('filtro')}<span></span></button></div>
  <div class="md-lis"><p class="md-cta">${P().pokes.length===1?'1 Pokémon':P().pokes.length+' Pokémon'} en tu campamento</p><div class="md-g md-box"></div></div></div>${doble?'<article class="md-fic"></article>':''}`,k:{
  orden:()=>{const O=Object.keys(ORDENES);orden=O[(O.indexOf(orden)+1)%O.length];pinta();q('.md-lis').scrollTop=0},mete:()=>mete(),...(doble?{ficha:v=>{sel=+v;marca();pon()}}:{})},fin:()=>para()});
 const pon=()=>pintaFicha(q('.md-fic'),M.pokeDe(sel),yo,()=>{pinta();pon()});
 q('.md-bus input').oninput=e=>{busca=e.target.value;q('.md-box').innerHTML=cartas();marca();cabe()};
 pinta();if(doble)pon();
 M.nombres(P().pokes.map(p=>p.id)).then(()=>{if(M.vez===yo)pinta()})}
// Añadir al equipo desde un hueco vacío
async function mete(){
 const L=P().pokes.filter(p=>enEquipo(p.uid)<0).sort(ORDENES[orden][1]);if(!L.length)return avisa('Todos tus Pokémon ya están en el equipo. ¡Recluta más en las mazmorras!');
 const v=await ventana({t:'¿Quién se une?',c:'ancha',b:[],alPoner:cabe,h:`<div class="md-g">${L.map(p=>poke(p).replace(/data-k="ficha:/,'data-v="')).join('')}</div>`});
 if(v){P().equipo.push(+v);await M.guardar();suena('pop');equipo()}}

// ---------- Ficha ----------
let parar=null;const para=()=>{if(parar){parar();parar=null}};
const CAT={phy:'fisico',spe:'especial',sta:'estado'},CATN={phy:'Físico',spe:'Especial',sta:'De estado'},ALC={frente:['frente','Al de delante'],proyectil:['proyectil','Hasta 4 casillas'],rayo:['rayo','Hasta 10 casillas'],sala:['sala','A toda la sala'],yo:['yo','A sí mismo']};
const nivelAt=(p,k)=>{const u=(p.usos||{})[k]||0,n=MotorMD.nivelMov(u),a=[0,...MotorMD.USOS_NIVEL];return{u,n,de:a[n-1],a:a[n]||0}};
// Un ataque: o.k = lo que hace al tocarlo · o.on = elegido
function ataque(m,p,o={}){
 const L=nivelAt(p,m.key),A=ALC[m.alc]||ALC.frente,E=o.k?'button':'div';
 return`<${E} class="md-at${o.on===false?' off':''}" style="${tono(m.t)}"${o.k?` data-k="${o.k}" aria-pressed="${!!o.on}"`:''}><i class="ti" title="${CATN[m.cat]||''}">${ic(CAT[m.cat]||'estado')}</i><span class="no"><b>${esc(m.n)}${o.on?Pixel.ic('listo','#ffffff'):''}</b><small>${ic(A[0],1.5)}${A[1]}</small></span><span class="da"><span><small>Daño</small><b>${m.cat==='sta'||!m.p?'-':m.p}</b></span><span><small>PP</small><b>${m.pp}</b></span></span>
  <p>${esc(m.d||'')}</p><span class="ni"><b>Nv ${L.n}</b>${L.a?barra(L.u-L.de,L.a-L.de,'oro')+`<small>${L.u} de ${L.a} usos</small>`:'<small>Nivel máximo</small>'}</span></${E}>`}
const FILAS=[['hp','PS'],['atk','Ataque'],['def','Defensa'],['spa','At. Esp.'],['spd','Def. Esp.'],['spe','Velocidad']];
// Pinta la ficha de p dentro de a. cambia = qué hacer cuando cambia el equipo
function pintaFicha(a,p,yo,cambia){
 para();const i=enEquipo(p.uid),lleno=P().equipo.length>=MotorMD.MAX_EQUIPO;
 a.innerHTML=`<div class="md-hero"><canvas data-k="salta" title="Tócalo"></canvas><div class="da"><h3>${esc(M.nm(p.id))}</h3><div class="ty"></div><div class="nv"><b>Nivel ${p.nivel}</b>${barra(0,1,'xp')}<small class="fal"></small></div>${retrato(p.id,'Happy')}</div>${i===0?`<em class="lid">${obj('lider',1)}Líder</em>`:i>0?'<em>En el equipo</em>':''}</div>
  <div class="md-cu"><section class="md-w"><h4>Características</h4><div class="md-sts">${FILAS.map(([k,n])=>`<span>${n}</span><b data-s="${k}">-</b><i class="md-ba" data-s="${k}"></i>`).join('')}</div></section>
  <section class="md-ats"><h4>Ataques</h4><p class="md-nota">Cargando…</p></section></div>
  <footer class="md-pie">${i===0?`<button class="rel azul" data-k="ataques:${p.uid}">Cambiar ataques</button>`:i>0?`<button class="rel azul" data-k="saca">Sacar del equipo</button><button class="rel oro" data-k="lider">Hacer líder</button>`:`<button class="rel oro" data-k="entra2">${lleno?'Cambiar por otro':'Al equipo'}</button>`}</footer>`;
 const cv=a.querySelector('canvas');parar=muestra(cv,p.id);
 a.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b||!a.contains(b))return;const[k]=b.dataset.k.split(':');if(!['salta','saca','lider','entra2','ataques'].includes(k))return;e.stopPropagation();const Q=P().equipo;
  if(k==='salta')return cv.salta&&cv.salta();
  if(k==='ataques')return ataques(p,()=>M.ANCHO.matches&&innerWidth>=1100?equipo():ficha(p.uid));
  if(k==='saca'){if(Q.length<2)return;Q.splice(enEquipo(p.uid),1)}
  if(k==='lider'){Q.splice(enEquipo(p.uid),1);Q.unshift(p.uid)}
  if(k==='entra2'){if(Q.length<MotorMD.MAX_EQUIPO)Q.push(p.uid);else{const v=await ventana({t:`${esc(M.nm(p.id))} entra por…`,b:[],alPoner:cabe,h:`<div class="md-g cua">${M.equipo().map(x=>poke(x).replace(/data-k="ficha:/,'data-v="')).join('')}</div>`});if(!v)return;Q[enEquipo(+v)]=p.uid}}
  await M.guardar();suena('pop');cambia()};
 DatosMD.especie(p.id).then(async e=>{
  const st=MotorMD.calcStats(e.base,p.nivel),x0=MotorMD.xpTotal(e.grupo,p.nivel),x1=MotorMD.xpTotal(e.grupo,p.nivel+1),Mx=Math.max(...FILAS.slice(1).map(([k])=>st[k]));if(M.vez!==yo||!cv.isConnected)return;
  a.querySelector('.ty').innerHTML=e.tipos.map(tipo).join('');a.querySelector('.md-hero').style.cssText=tono(e.tipos[0]);
  a.querySelector('.nv .md-ba').style.setProperty('--q',p.nivel>=100?1:Math.max(0,Math.min(1,((p.xp||0)-x0)/(x1-x0))));a.querySelector('.fal').textContent=p.nivel>=100?'Nivel máximo':`Le faltan ${Math.max(1,x1-Math.max(x0,p.xp||0))} para subir`;
  for(const[k]of FILAS){a.querySelector(`b[data-s=${k}]`).textContent=st[k];a.querySelector(`i[data-s=${k}]`).style.setProperty('--q',Math.min(1,st[k]/(k==='hp'?Math.max(st.hp,Mx*1.6):Mx)))}
  const ms=(await Promise.all(p.movs.map(k=>DatosMD.movimiento(k).catch(()=>null)))).filter(Boolean);if(M.vez!==yo||!cv.isConnected)return;
  a.querySelector('.md-ats').innerHTML=`<h4>Ataques ${i===0?'':`<button class="md-enl" data-k="ataques:${p.uid}">Cambiar</button>`}</h4>${ms.map(m=>ataque(m,p)).join('')}`})
 .catch(()=>{const n=a.querySelector('.md-ats .md-nota');if(n)n.textContent=ERR})}
function ficha(uid){
 const p=M.pokeDe(uid);if(!p)return equipo();sel=uid;if(M.ANCHO.matches&&innerWidth>=1100)return equipo();
 const yo=M.pon({t:esc(M.nm(p.id)),c:'ficha',n:'equipo',atras:()=>equipo(),h:'<article class="md-fic"></article>',fin:()=>para()}),pon=()=>pintaFicha(q('.md-fic'),p,yo,pon);pon()}
// El Pokémon en su trozo de pradera. Al tocarlo hace su ataque
function muestra(cv,id){
 let s=null,F=null,t=0,ant=0,raf=0,a='Idle',vivo=true;const z=M.ANCHO.matches?3:innerHeight<=520?2:3,g=cv.getContext('2d');
 SpritesMD.cargar(id).then(x=>{s=x;if(!x&&vivo){const i=new Image();i.onload=()=>{F&&(s={quieto:i})};i.src=SPR+id+'.png'}});
 async function mide(){const w=Math.ceil(cv.clientWidth/z),h=Math.ceil(cv.clientHeight/z);if(!w||!h||w===cv.width&&h===cv.height&&F)return;cv.width=w;cv.height=h;const W=Math.ceil(w/24)+1,H=Math.ceil(h/24)+1,m=await TilesMD.pintarPiso({ancho:W,alto:H,c:new Uint8Array(W*H).fill(1)},'pradera-celebi');if(vivo)F=m}
 const f=ms=>{if(!vivo)return;raf=requestAnimationFrame(f);if(!F||ms-ant<30)return;t+=Math.min(.1,(ms-ant)/1000);ant=ms;const w=cv.width,h=cv.height,C=getComputedStyle(cv),x=Math.round(w*(+C.getPropertyValue('--x')||.5)),y=Math.round(h*(+C.getPropertyValue('--y')||.62));g.imageSmoothingEnabled=false;g.drawImage(F,0,0);
  g.fillStyle='rgba(20,60,10,.38)';for(let j=-4;j<=4;j++){const k=Math.round(13*Math.sqrt(1-j*j/17));g.fillRect(x-k,y+7+j,2*k,1)}
  if(s&&s.quieto)return g.drawImage(s.quieto,x-24,y-34,48,48);const A=s&&SpritesMD.fotograma(s,a,a==='Idle'?0:1,t,a==='Idle');if(!A)return;if(A.fin&&a!=='Idle'){a='Idle';t=0}g.drawImage(A.im,A.sx,A.sy,A.fw,A.fh,x-(A.fw>>1),y-(A.fh>>1)+2,A.fw,A.fh)};
 cv.salta=()=>{a='Attack';t=0;suena('clic')};const ob=new ResizeObserver(mide);ob.observe(cv);mide();raf=requestAnimationFrame(f);return()=>{vivo=false;cancelAnimationFrame(raf);ob.disconnect()}}

// ---------- Elegir los 4 ataques, entre los que ha aprendido subiendo de nivel (y los que ya llevaba) ----------
async function ataques(p,vuelve){
 const yo=M.pon({t:'Ataques de '+esc(M.nm(p.id)),c:'ataques',n:'equipo',atras:vuelve,h:'<p class="md-nada">Cargando ataques…</p>',k:{pon:k=>{if(sel4.includes(k)){if(sel4.length<2)return avisa('Tiene que quedarse al menos con uno.');sel4=sel4.filter(x=>x!==k)}else if(sel4.length<4)sel4.push(k);else return avisa('Ya tiene 4 ataques. Quita uno primero.');p.movs=[...sel4];M.guardar();pinta()}}});let movs=[],sel4=[],sig='';
 try{const e=await DatosMD.especie(p.id),ks=[...new Set([...[...e.aprende,...(e.recuerda||[])].filter(([lv])=>lv<=p.nivel).map(([,k])=>k),...p.movs])];movs=(await Promise.all(ks.map(k=>DatosMD.movimiento(k).catch(()=>null)))).filter(m=>m&&m.usable);
  for(const[lv,k]of e.aprende)if(lv>p.nivel&&!ks.includes(k)){const m=await DatosMD.movimiento(k).catch(()=>null);if(m&&m.usable){sig=`Al nivel ${lv} aprende ${esc(m.n)}. `;break}}}catch(e){if(M.vez===yo)q('.md-nada').textContent=ERR;return}
 if(M.vez!==yo)return;sel4=p.movs.filter(k=>movs.some(m=>m.key===k));
 const pinta=()=>{const y=q('.md-lis')?q('.md-lis').scrollTop:0;M.cajon().innerHTML=`<header class="md-4"><h4>Lleva ${sel4.length} de 4</h4><div>${[0,1,2,3].map(i=>{const m=movs.find(x=>x.key===sel4[i]);return m?`<button style="${tono(m.t)}" data-k="pon:${m.key}">${esc(m.n)}</button>`:'<span>Libre</span>'}).join('')}</div></header><div class="md-lis">${movs.map(m=>ataque(m,p,{k:'pon:'+m.key,on:sel4.includes(m.key)})).join('')}<p class="md-nota">${sig}Los que dependen de habilidades o de objetos equipados no salen.</p></div>`;q('.md-lis').scrollTop=y};pinta()}

// ---------- Tienda ----------
const ORDO=Object.keys(OBJETOS_MD),cuenta=l=>{const c={};for(const k of l)c[k]=(c[k]||0)+1;return Object.entries(c).sort((a,b)=>ORDO.indexOf(a[0])-ORDO.indexOf(b[0]))},n=(l,k)=>l.filter(x=>x===k).length,moneda=v=>`${obj('poke',1.5)}<b>${v}</b>`;
const fila=(k,der,x='')=>{const d=OBJETOS_MD[k];return`<div class="md-fil"><i class="hu">${obj(k)}</i><span><b>${esc(d.n)}${x}</b><small>${esc(d.desc)}</small></span>${der}</div>`};
const pesta=(l,on,k)=>`<div class="md-pes" role="tablist">${l.map(([id,t])=>`<button role="tab" data-k="${k}:${id}" aria-selected="${id===on}">${t}</button>`).join('')}</div>`;
let frase='';
function tienda(p){
 p=p==='vender'?'vender':'comprar';const D=P(),cabe=D.mochila.length<MOCHILA_MAX,compra=p==='comprar';
 const dic=frase||(compra?D.dinero<50?'Hoy andas justo de Poké... Vuelve cuando hayas explorado un poco.':'¡Bienvenido! Tengo de todo para tu próxima expedición.':D.mochila.length?'¿Qué me traes? Pago la mitad de lo que vale.':'No llevas nada en la mochila que pueda comprarte.');frase='';
 const y=q('.md-p-tienda .md-lis')||0,top=M.cajon().classList.contains('md-p-tienda')?M.cajon().querySelector('.md-lis').scrollTop:0;
 const L=compra?Object.entries(PRECIOS_MD).sort((a,b)=>a[1]-b[1]).map(([k,v])=>fila(k,`<button class="rel ${D.dinero>=v&&cabe?'oro':'no'}" data-k="compra:${k}" aria-label="Comprar ${esc(OBJETOS_MD[k].n)} por ${v}">${moneda(v)}</button>`,n(D.mochila,k)?` <em>Llevas ${n(D.mochila,k)}</em>`:'')).join('')
  :cuenta(D.mochila).map(([k,c])=>fila(k,`<button class="rel ver" data-k="vende:${k}" aria-label="Vender ${esc(OBJETOS_MD[k].n)} por ${mitad(k)}">${moneda('+'+mitad(k))}</button>`,` <em>x${c}</em>`)).join('');
 M.pon({t:'Tienda',c:'tienda',n:'tienda',h:`<div class="md-arr">${dice(352,dic)}${pesta([['comprar','Comprar'],['vender','Vender']],p,'ir:tienda/').replace(/ir:tienda\/:/g,'ir:tienda/')}<p class="md-cta">${ic('mochila',1.5)}Mochila: ${D.mochila.length} de ${MOCHILA_MAX}</p></div><div class="md-lis">${L||`<div class="md-nada"><h3>Mochila vacía</h3><p>Lo que recojas en las mazmorras se puede vender aquí.</p></div>`}</div>`,k:{
  async compra(k){const v=PRECIOS_MD[k];if(D.dinero<v){suena('nada');return avisa(`Te faltan ${v-D.dinero} Poké.`,'mal')}if(D.mochila.length>=MOCHILA_MAX){suena('nada');return avisa('La mochila está llena. Guarda algo en el almacén.','mal')}
   D.dinero-=v;D.mochila.push(k);await M.guardar();suena('moneda');frase=['¡Buena compra!','¡Gracias! ¿Algo más?','¡Que te sirva de mucho!'][D.mochila.length%3];tienda('comprar')},
  async vende(k){D.mochila.splice(D.mochila.indexOf(k),1);D.dinero+=mitad(k);await M.guardar();suena('moneda');frase='¡Trato hecho!';tienda('vender')}}});if(top)q('.md-lis').scrollTop=top}
const mitad=k=>Math.floor((PRECIOS_MD[k]||20)/2);

// ---------- Mochila y almacén ----------
function mochila(p){
 p=p==='almacen'?'almacen':'mochila';const D=P(),ancho=M.ANCHO.matches,top=q('.md-lis')&&M.cajon().classList.contains('md-p-mochila')?[...M.cajon().querySelectorAll('.md-lis')].map(x=>x.scrollTop):[];
 const col=(k,l,max,verbo,acc,vacio)=>`<section class="md-col"><header><h3>${k==='mochila'?'Mochila':'Almacén'}</h3>${barra(l.length,max,l.length>=max?'roja':'oro')}<b>${l.length} de ${max}</b></header><div class="md-lis">${l.length?cuenta(l).map(([o,c])=>fila(o,`<button class="rel azul" data-k="${acc}:${o}">${verbo}</button>`,c>1?` <em>x${c}</em>`:'')).join('')+(k==='mochila'?`<button class="rel azul md-an" data-k="todo">Guardar todo en el almacén</button>`:''):`<div class="md-nada"><h3>${vacio[0]}</h3><p>${vacio[1]}</p></div>`}</div></section>`;
 const A=col('mochila',D.mochila,MOCHILA_MAX,'Guardar','guarda',['Mochila vacía','Compra algo en la tienda o recógelo en las mazmorras.']),B=col('almacen',D.almacen,ALMACEN_MAX,'Sacar','saca',['Almacén vacío','Lo que dejes aquí no se pierde nunca.']);
 const mueve=async(de,a,max,k)=>{if(a.length>=max){suena('nada');return avisa(a===D.almacen?'El almacén está lleno.':'La mochila está llena.','mal')}de.splice(de.indexOf(k),1);a.push(k);await M.guardar();mochila(p)};
 M.pon({t:'Mochila',c:'mochila',n:'mochila',h:`<div class="md-arr">${dice(115,'Lo que guardes conmigo está a salvo. Lo que lleves en la mochila se pierde si tu líder cae.')}${ancho?'':pesta([['mochila','Mochila'],['almacen','Almacén']],p,'ir:mochila/').replace(/ir:mochila\/:/g,'ir:mochila/')}</div>${ancho?A+B:p==='mochila'?A:B}`,k:{guarda:k=>mueve(D.mochila,D.almacen,ALMACEN_MAX,k),saca:k=>mueve(D.almacen,D.mochila,MOCHILA_MAX,k),
  async todo(){const m=D.mochila.splice(0,ALMACEN_MAX-D.almacen.length);D.almacen.push(...m);await M.guardar();avisa(m.length===1?'Guardado.':`Guardados ${m.length} objetos.`);mochila(p)}}});
 [...M.cajon().querySelectorAll('.md-lis')].forEach((x,i)=>{if(top[i])x.scrollTop=top[i]})}

// ---------- Gremio ----------
const TM={rescate:['rescate','#e5485d'],entrega:['entrega','#e39a2c'],derrotar:['derrotar','#4a6fe0']};
// La carta de una misión. que = 'acepta' | 'cancela' (con botón) | 'ver' | 'hecha'
function carta(m,que){
 const z=MAZMORRAS.find(x=>x.id===m.maz)||{nombre:m.maz},c=esc(M.nm(m.cliente)),p=m.premio;
 const t=m.tipo==='rescate'?`Rescata a ${c}`:m.tipo==='entrega'?`Lleva ${/a$/.test(OBJETOS_MD[m.obj].n.split(' ')[0])?'una':'un'} ${esc(OBJETOS_MD[m.obj].n)} a ${c}`:`Derrota a ${m.n} enemigos`;
 return`<article class="md-mis ${que}" style="--a:${TM[m.tipo][1]}"><i class="tp">${ic(TM[m.tipo][0])}</i><div class="tx"><b>${t}</b><small>${esc(z.nombre)}${m.tipo==='derrotar'?'':' · Piso '+m.piso}</small></div>${m.tipo==='derrotar'?'':retrato(m.cliente,m.tipo==='rescate'?que==='hecha'?'Happy':'Worried':'Normal')}
  <div class="pr">${estrellas(m.est)}<span>${moneda(p.dinero)}</span>${p.obj?`<span title="${esc(OBJETOS_MD[p.obj].n)}">${obj(p.obj,1.5)}</span>`:''}<span class="pt">${obj('lider',1)}<b>+${p.puntos}</b></span></div>
  ${que==='acepta'?`<button class="rel ver" data-k="acepta:${m.id}">Aceptar</button>`:que==='cancela'?`<button class="rel rojo" data-k="cancela:${m.id}">Cancelar</button>`:''}</article>`}
async function gremio(){
 const G=P().gremio;if(GremioMD.tablon(G))await M.guardar();   // el tablón cambia cada día
 const r=GremioMD.rango(G.puntos),lleno=G.activas.length>=GremioMD.MAX_ACTIVAS;
 const cuerpo=()=>`<div class="md-gre"><div class="md-rango">${medalla(r,4)}<div><h3>Rango ${r.n}</h3>${r.sig?barra(G.puntos-r.p,r.sig.p-r.p,'oro')+`<small>${G.puntos} puntos · ${r.sig.n} a los ${r.sig.p}</small>`:`<small>${G.puntos} puntos · es el rango más alto</small>`}<small>${G.hechas===1?'1 misión cumplida':G.hechas+' misiones cumplidas'}</small></div></div>
   ${dice(441,!G.activas.length?'¡Coge alguna misión del tablón! Luego ve a su mazmorra y cúmplela.':lleno?'Ya llevas 4 misiones. Cumple alguna antes de coger otra.':'¡Ánimo con esas misiones! Mañana habrá otras en el tablón.')}
   <h4 class="md-tit">Tus misiones <small>${G.activas.length} de ${GremioMD.MAX_ACTIVAS}</small></h4><div class="md-miss">${G.activas.length?G.activas.map(m=>carta(m,'cancela')).join(''):'<p class="md-nota">Todavía no has aceptado ninguna.</p>'}</div></div>
  <div class="md-tab"><h4 class="md-tit">Tablón de hoy</h4><div class="md-miss">${G.tablon.lista.length?G.tablon.lista.map(m=>carta(m,'acepta')).join(''):'<p class="md-nota">Ya no quedan misiones hoy. ¡Vuelve mañana!</p>'}</div></div>`;
 const top=M.cajon().classList.contains('md-p-gremio')?M.cajon().scrollTop:0;
 const yo=M.pon({t:'Gremio',c:'gremio',n:'gremio',h:cuerpo(),k:{
  async acepta(id){if(G.activas.length>=GremioMD.MAX_ACTIVAS){suena('nada');return avisa('Solo puedes llevar 4 misiones a la vez.','mal')}const m=G.tablon.lista.find(x=>x.id===id);if(!m)return;G.activas.push(m);G.tablon.lista=G.tablon.lista.filter(x=>x!==m);await M.guardar();suena('pop');await gremio();avisa('¡Misión aceptada!')},
  async cancela(id){if(!await pregunta('¿Cancelar la misión?','No volverá a salir en el tablón.','Cancelar misión','rojo'))return;G.activas=G.activas.filter(x=>x.id!==id);await M.guardar();gremio()}}});M.cajon().scrollTop=top;
 M.nombres([...G.tablon.lista,...G.activas].map(m=>m.cliente)).then(()=>{if(M.vez===yo){const t=M.cajon().scrollTop;M.cajon().innerHTML=cuerpo();M.cajon().scrollTop=t}})}
return{equipo,ficha,tienda,mochila,gremio,carta,cabe};
};
