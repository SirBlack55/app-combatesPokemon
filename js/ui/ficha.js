// FICHA DE UN POKÉMON del equipo (se abre al tocarlo en js/ui/equipos.js): sus estadísticas, sus cuatro ataques, habilidad, objeto, teratipo, forma y Gigamax.
//  · Lo que se toca abre su lista (el panel). Con el móvil de pie, el panel tapa la ficha; en pantallas anchas están los dos a la vez.
//  · Lo elegido se guarda en su casilla del equipo (TM[s][i]: s, hab, obj, tera, gmax) y viaja al combate con start(). Los ataques se añaden a TY[t].pool y en o.s va su posición.
//  · Los datos de los ataques están en js/datos/ataques-datos.js, así que las listas salen al momento y en español. Estilos: css/equipos.css.
// Va DESPUÉS de equipos.js.
const Ficha=(()=>{
const{ic,talla,TONO,OSC}=Pixel,{llano}=Selec,S=$('#setup');
const clase=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)},html=(e,s)=>{if(e._h!==s){e._h=s;e.innerHTML=s;return true}};
const tono=t=>{const T=TONO[t]||['#8d86d8','#cfc9ff','#5b54a6','#2a2550'];return`--a:${T[0]};--b:${T[1]};--c:${T[2]};--d:${T[3]}`};
const CAT={phy:['Físico','fis'],spe:['Especial','esp'],sta:['Estado','est']};

// ---------- Montaje ----------
S.insertAdjacentHTML('beforeend',`<div class="fc"><div class="fc-v" role="dialog" aria-modal="true">
 <div class="fc-car"></div>
 <div class="fc-her"><div class="fc-img"><img alt=""></div><div class="fc-dat"></div></div>
 <div class="eq-bis fc-bis"><i class="eq-led"></i><div class="eq-lcd" role="status"><span></span></div><button class="rel eq-col eq-b" data-k="otro" aria-label="Cambiarlo por otro al azar" title="Cambiarlo por otro al azar">${Pixel.dado}</button><button class="rel eq-col eq-b" data-k="quita" aria-label="Quitarlo del equipo" title="Quitarlo del equipo">${ic('papelera')}</button></div>
 <div class="fc-con"><h4>Ataques</h4><div class="fc-atq"></div><h4>Habilidad y objeto</h4><div class="fc-cam"></div></div>
 <div class="fc-pan"><div class="fc-tit"><button class="rel azul eq-b" data-k="vuelve" aria-label="Volver a la ficha">${ic('izq')}</button><b></b><small></small></div><div class="fc-atq fc-min"></div>
  <div class="fc-bus"></div><div class="fc-fil"></div><div class="fc-lis"></div></div>
</div></div>`);
const FC=S.querySelector('.fc'),q=s=>FC.querySelector(s),V=q('.fc-v'),CAR=q('.fc-car'),DAT=q('.fc-dat'),IMG=q('.fc-img img'),HER=q('.fc-her'),ATQ=[...FC.querySelectorAll('.fc-atq')],CAMPOS_=q('.fc-cam'),PAN=q('.fc-pan'),TIT=q('.fc-tit b'),CTA=q('.fc-tit small'),BUS=q('.fc-bus'),FIL=q('.fc-fil'),LIS=q('.fc-lis'),LCD=q('.fc-bis .eq-lcd span'),LED=q('.fc-bis .eq-led');
let abierta=false,s=0,i=0,hueco=0,foco=null,panel='';     // panel: la lista que se ve ('ataques', 'hab', 'obj', 'tera', 'forma') o '' si ninguna
const ANCHA=matchMedia('(min-width:900px) and (min-height:521px),(orientation:landscape) and (max-height:520px)');   // la ficha y el panel, uno al lado del otro
const act=()=>TM[s]&&TM[s][i];

function abre(s2,i2){if(!abierta)foco=document.activeElement;s=s2;i=i2;abierta=true;hueco=primero();FC.classList.add('on');panel=ANCHA.matches?'ataques':'';sinFiltro();if(Selec.lado!==s)Selec.lado=s;else pinta();
 if(foco&&foco.matches&&foco.matches(':focus-visible'))q('[data-k=cierra]').focus({preventScroll:true})}
function cierra(){if(!abierta)return;abierta=false;FC.classList.remove('on');panel='';escribe.t=0;if(foco&&foco.isConnected)foco.focus({preventScroll:true});Selec.cambia()}
const primero=()=>{const o=act();if(!o)return 0;const k=[0,1,2,3].findIndex(j=>o.s[j]==null);return k<0?0:k};
function va(i2){i=i2;hueco=primero();if(panel&&panel!=='ataques'&&!(CAMPO[panel]&&CAMPO[panel].hay(act())))panel=ANCHA.matches?'ataques':'';LIS.scrollTop=0;pinta()}

// ---------- Pantallita ----------
function escribe(t,luz){LED.className='eq-led '+(luz||'');if(LCD._t===t)return;LCD._t=t;LCD.textContent=t;LCD.className='';const w=LCD.parentNode.clientWidth-20;if(w<=0){LCD._t=null;return}
 LCD.style.fontSize=talla(t,w,[20,18])+'px';const x=LCD.offsetWidth-w;if(x>0){LCD.style.setProperty('--x',-x+'px');LCD.style.setProperty('--d',1.4+x/70+'s');void LCD.offsetWidth;LCD.className='corre'}}
function dice(t,mal){if(!abierta)return;clearTimeout(escribe.t);escribe(t,mal?'r':'');escribe.t=setTimeout(()=>{escribe.t=0;if(abierta)guia()},Math.max(2600,t.length*75))}
function guia(){const o=act();if(!o||escribe.t)return;if(o.gira)return escribe('Cargando a otro…','a');const n=4-o.s.filter(x=>x!=null).length;escribe(n?`Le falta${n>1?'n':''} ${n} ataque${n>1?'s':''}`:'Toca lo que quieras cambiar',n?'a':'')}

// ---------- Cabecera y estadísticas ----------
const EST=[['hp','PS','#5be36a'],['atk','Ataque','#ff9a4d'],['def','Defensa','#ffd447'],['spa','At. esp.','#5fb8ff'],['spd','Def. esp.','#b7e35b'],['spe','Velocidad','#ff86b8']];
function pintaCabeza(o,y){
 html(CAR,TM[s].map((x,j)=>`<button class="fc-c${j===i?' on':''}${Selec.completo(x)?'':' mal'}" data-c="${j}" aria-label="${TY[x.t].n}" aria-pressed="${j===i}">${Equipos.caraDe(x)}</button>`).join('')+'<i></i>'.repeat(Selec.NUM-TM[s].length)+`<button class="rel rojo eq-b" data-k="cierra" aria-label="Cerrar la ficha">${Pixel.x}</button>`);
 V.setAttribute('aria-label','Ficha de '+y.n);clase(FC,'ro',s===1);clase(q('.fc-bis'),'ro',s===1);
 if(IMG._t!==y.img){IMG._t=y.img;IMG.src=y.img;apoya(y.img);IMG.classList.remove('entra');void IMG.offsetWidth;IMG.classList.add('entra')}clase(IMG,'gira',o.gira);
 HER.style.cssText=tono(y.types[0]);const e=Selec.especie(o.t),tot=EST.reduce((a,[k])=>a+y.st[k],0);
 const nom=DEX[e]?DEX[e].n:y.n;
 if(html(DAT,`<h3>${nom}</h3><div class="fc-tip">${y.types.map(t=>`<span style="${tono(t)}"><img alt="" src="${ICO[t]}">${NT[t]}</span>`).join('')}</div>${EST.map(([k,n,c])=>`<div class="fc-est"><span>${n}</span><i style="--q:${Math.min(1,y.st[k]/180).toFixed(3)};--v:${c}"></i><b>${y.st[k]}</b></div>`).join('')}<small>#${String(e).padStart(3,'0')}<span>Total ${tot}</span><span>${y.H} PS en combate</span></small>`)){
  const h=DAT.firstElementChild;h.style.fontSize=talla(nom,DAT.clientWidth-24,[32,28,24,21,18])+'px'}}

// Los sprites pequeños traen mucho hueco alrededor: se mide para ponerlos en el centro y con los pies en el suelo
const HUECO=new Map();
function apoya(u){const pon=h=>{if(IMG._t===u){IMG.style.setProperty('--pie',h[0]);IMG.style.setProperty('--lado',h[1])}};if(HUECO.has(u))return pon(HUECO.get(u));pon([0,0]);
 const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{let h=[0,0];try{const w=im.naturalWidth,a=im.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=a;const g=c.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,w,a).data;
   let x0=w,x1=0,y1=0;for(let y=0;y<a;y++)for(let x=0;x<w;x++)if(D[(y*w+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;y1=y}h=[(a-1-y1)/a,((w-1-x1)-x0)/2/w]}catch(e){}HUECO.set(u,h);pon(h)};im.src=u}

// Un nombre largo, con la letra más pequeña; si ni así cabe, en dos líneas
function ajusta(b){const w=b.clientWidth;if(!w)return;b.className='';b.style.fontSize=talla(b.textContent,w,[22,20,18,16])+'px';if(b.scrollWidth>w+1){b.style.fontSize='';b.className='dos'}}

// ---------- Los cuatro ataques ----------
const ataque=(o,k)=>{const p=o.s[k];return p==null?null:mkmv(o.t,TY[o.t].pool[p])};
function pintaAtaques(o){const h=[0,1,2,3].map(k=>{const v=ataque(o,k),on=panel==='ataques'&&k===hueco?' on':'';
  return v?`<button class="rel fc-a${on}" data-h="${k}" style="${tono(v.t)}" aria-label="${v.n}. Cambiarlo"><img alt="" src="${ICO[v.t]}"><span><b>${v.n}</b><small>${(CAT[v.cat]||CAT.spe)[0]}${v.p?' · '+Math.round(v.p):''}</small></span></button>`
   :`<button class="fc-a hueco${on}" data-h="${k}">${ic('mas','#c9bbee',2)}<span><b>Elegir</b></span></button>`}).join('');
 for(const e of ATQ)if(html(e,h)||e._w!==e.clientWidth){e._w=e.clientWidth;for(const b of e.querySelectorAll('.fc-a:not(.hueco) b'))ajusta(b)}}
// Datos de un ataque, ya convertido por el juego (null si aún no lo sabe hacer)
const CONV={},conv1=k=>{if(k in CONV)return CONV[k];const d=AtaquesDatos.api(k);return CONV[k]=d?conv(d):null};
function ponAtaque(k,p){const o=act();if(!o||o.gira)return;const y=TY[o.t];if(p==null){p=y.pool.findIndex(x=>x&&!Array.isArray(x)&&x.key===k);if(p<0){y.pool.push(conv1(k));p=y.pool.length-1}}
 while(o.s.length<4)o.s.push(null);const ya=o.s.indexOf(p),v=mkmv(o.t,y.pool[p]);
 // Tocar uno que ya tiene lo señala; otra vez, lo quita
 if(ya>=0&&ya!==hueco){hueco=ya;pinta();return dice('Ya lo tiene. Tócalo otra vez para quitarlo')}
 if(ya>=0){o.s[ya]=null;dice(v.n+' fuera')}else{o.s[hueco]=p;const l=o.s.indexOf(null);if(l>=0)hueco=l;dice(v.ef&&v.ef.d?`${v.n}: ${v.ef.d}`:v.n+(v.p?`, potencia ${Math.round(v.p)}`:''))}
 Selec.cambia()}

// ---------- Lo demás: habilidad, objeto, teratipo, forma y Gigamax ----------
const infoHab=k=>typeof HabCarta!=='undefined'?HabCarta.infoHab(k):{n:HAB[k].n,d:HAB[k].d};
const dibObj=k=>{const g=/^gem-(.+)$/.exec(k);return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${g?TNR[g[1]]+'-gem':/ium-z$/.test(k)?k+'--bag':k}.png`};
const imgObj=k=>`<img alt="" class="o" loading="lazy" src="${dibObj(k)}" onerror="this.replaceWith('${OBJ_EQ[k].i||'📦'}')">`;
const teraFijo=o=>{const e=Selec.especie(o.t);return e===1024?'Astral':e===1017?'Según su máscara':''};
const gmax=o=>{try{return typeof gmaxDe==='function'&&gmaxDe({t:o.t,u:{}})}catch(e){return null}};
const FORMAS_DE={};   // formas de cada clave de TY, según se van pidiendo
function formas(o){const L=FORMAS_DE[o.t];if(L)return L;if(L===undefined){FORMAS_DE[o.t]=null;formasDe(o).then(l=>{FORMAS_DE[o.t]=l;if(abierta)pinta()}).catch(()=>{delete FORMAS_DE[o.t]})}return[]}
const CAMPO={
 hab:{n:'Habilidad',hay:()=>1,ic:()=>ic('estrella'),v:o=>o.hab?infoHab(o.hab).n:''},
 obj:{n:'Objeto',hay:()=>1,ic:o=>o.obj&&OBJ_EQ[o.obj]?imgObj(o.obj):ic('bolsa'),v:o=>o.obj&&OBJ_EQ[o.obj]?OBJ_EQ[o.obj].n:''},
 tera:{n:'Teratipo',hay:o=>o&&!teraFijo(o),ic:o=>{const t=o.tera||TY[o.t].types[0];return ICO[t]?`<img alt="" class="t" src="${ICO[t]}">`:ic('gema')},v:o=>teraFijo(o)||NT[o.tera||TY[o.t].types[0]]},
 forma:{n:'Forma',hay:o=>o&&formas(o).length>1,ic:()=>ic('cambio'),v:o=>{const f=formas(o).find(f=>f.act);return f?nomForma(f,o):'Normal'}},
 gmax:{n:'Gigamax',hay:o=>o&&gmax(o),ic:o=>`<i class="fc-si${o.gmax?' on':''}"></i>`,v:o=>o.gmax?'Sí':'No'}};
function pintaCampos(o){const K=Object.keys(CAMPO).filter(k=>k==='tera'||CAMPO[k].hay(o));
 if(html(CAMPOS_,K.map(k=>{const C=CAMPO[k],v=C.v(o);return`<button class="rel fc-d${panel===k?' on':''}${v?'':' sin'}" data-p="${k}"${k==='gmax'?` role="switch" aria-checked="${!!o.gmax}"`:''}><span class="i">${C.ic(o)}</span><span class="x"><small>${C.n}</small><b>${v||(k==='obj'?'Ninguno':'Ninguna')}</b></span></button>`}).join(''))||CAMPOS_._w!==CAMPOS_.clientWidth){
  CAMPOS_._w=CAMPOS_.clientWidth;for(const b of CAMPOS_.querySelectorAll('b'))ajusta(b)}}
// Nombre de una forma para su lista: «Forma de Alola»; la de siempre, «Normal»
const nomForma=(f,o)=>nombreForma(f.n)||(f.n===TY[String(o.t).split('~')[0]].apiN&&!f.cos||f.def?'Normal':bonito(f.n));

// ---------- El panel: buscador, filtros y lista ----------
let orig='sug',conFil=false,L=[],puestos=0,visto='';   // orig: de dónde salen los ataques ('sug' sugeridos, 'apr' los que aprende, 'tod' todos)
const F={q:'',ty:'',cat:'',me:'',so:'nivel'};
function sinFiltro(){F.q='';visto=''}
const titulo={ataques:'Ataques',hab:'Habilidad',obj:'Objeto',tera:'Teratipo',forma:'Forma'};
function pintaPanel(o,y){clase(FC,'abre',panel);if(!panel)return;TIT.textContent=titulo[panel];const n=o.s.filter(x=>x!=null).length;CTA.textContent=panel==='ataques'?n+' de 4':'';clase(PAN,'at',panel==='ataques');
 if(orig==='apr'&&!y.learn)orig='sug';const A=panel==='ataques',B=A?orig!=='sug':panel==='hab'||panel==='obj';
 html(BUS,(A?`<div class="eq-o" style="--n:3">${[['sug','Sugeridos'],['apr','Aprende'],['tod','Todos']].map(([k,t])=>`<button data-g="${k}" aria-pressed="${orig===k}"${k==='apr'&&!y.learn?' disabled':''}>${t}</button>`).join('')}</div>`:'')+(B?`<div class="fc-bu"><input type="search" placeholder="${A?'Buscar ataque':panel==='hab'?'Buscar habilidad':'Buscar objeto'}" aria-label="Buscar" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">${A?`<button class="rel azul eq-b" data-k="filtros" aria-label="Filtros" aria-expanded="${conFil}">${ic('filtro')}</button>`:''}</div>`:''));
 const I=BUS.querySelector('input');if(I&&I.value!==F.q&&document.activeElement!==I)I.value=F.q;const h=BUS.querySelector('[data-k=filtros]');if(h)clase(h,'hay',F.ty||F.cat||F.me||F.so!=='nivel');
 const O=(k,T)=>`<div class="eq-o" style="--n:${T.length}">${T.map(([v,t])=>`<button data-f="${k}" data-v="${v}" aria-pressed="${F[k]===v}">${t}</button>`).join('')}</div>`;
 html(FIL,A&&B&&conFil?`<div class="fc-ty">${TERA_TIPOS.slice(0,18).map(t=>`<button data-f="ty" data-v="${t}" aria-pressed="${F.ty===t}" aria-label="${NT[t]}" title="${NT[t]}" style="${tono(t)}"><img alt="" src="${ICO[t]}"></button>`).join('')}</div>${O('cat',[['','Todos'],['phy','Físico'],['spe','Especial'],['sta','Estado']])}${orig==='apr'?O('me',[['','Todos'],['nivel','Nivel'],['mt','MT'],['tutor','Tutor'],['egg','Huevo']]):''}${O('so',[...(orig==='apr'?[['nivel','Por nivel']]:[['nivel','Por nombre']]),['poder','Por potencia'],...(orig==='apr'?[['nombre','Por nombre']]:[])])}`:'');
 lista(o,y)}
// Prepara la lista entera y la va poniendo por tandas al deslizar
function lista(o,y){const k=[panel,o.t,orig,...Object.values(F),panel==='forma'?formas(o).length:''].join('|');if(k!==visto){visto=k;L=LISTA[panel](o,y);LIS.textContent='';LIS.scrollTop=0;puestos=0;mas();sigue();if(!L.length)LIS.innerHTML='<p class="eq-no">Nada con ese nombre</p>'}marcaLista(o,y)}
function mas(){const n=puestos;puestos=Math.min(L.length,n+40);LIS.insertAdjacentHTML('beforeend',L.slice(n,puestos).map(x=>x.h).join(''))}
function sigue(){const n=puestos;while(puestos<L.length&&LIS.clientHeight&&LIS.scrollTop+LIS.clientHeight>LIS.scrollHeight-500)mas();return puestos>n}
LIS.addEventListener('scroll',()=>{const o=sigue()&&act();if(o)marcaLista(o,TY[o.t])},{passive:true});
// Señala lo que ya tiene puesto, sin rehacer la lista
function marcaLista(o,y){const at=new Set(o.s.filter(p=>p!=null).map(p=>{const v=mkmv(o.t,y.pool[p]);return v.key||v.n}));
 for(const e of LIS.children){const d=e.dataset;if(d.a!=null)clase(e,'on',at.has(d.a));else if(d.e!=null)clase(e,'on',panel==='hab'?d.e===(o.hab||''):panel==='obj'?d.e===(o.obj||''):panel==='tera'?d.e===(o.tera||''):(formas(o).find(f=>f.act)||{}).v===d.e)}}
const etiq=e=>[e.m.nivel?e.lv>0?'Nv '+e.lv:'Evolución':'',e.m.mt?'MT':'',e.m.tutor?'Tutor':'',e.m.egg?'Huevo':'',e.m.otro&&!e.m.nivel&&!e.m.mt&&!e.m.tutor&&!e.m.egg?'Especial':''].filter(Boolean).join(' · ');
const filaAtq=(v,k,p,tag)=>{const[c,cl]=CAT[v.cat]||CAT.spe;return{h:`<button class="fc-f" data-a="${k}"${p!=null?` data-i="${p}"`:''} style="${tono(v.t)}"><span class="t"><img alt="" src="${ICO[v.t]}"></span><span class="x"><b>${v.n}${v.u?'<em>Final</em>':''}</b><small><i class="${cl}">${c}</i>${v.acc?` · ${v.acc} %`:''} · ${v.cd.toFixed(1).replace('.',',')} s${tag?` · ${tag}`:''}</small>${v.ef&&v.ef.d?`<small class="d">${v.ef.d}</small>`:''}</span>${v.p?`<u>${Math.round(v.p)}</u>`:''}</button>`}};
const fila=(e,n,d,dib,tag)=>({h:`<button class="fc-f" data-e="${e}"><span class="t">${dib}</span><span class="x"><b>${n}${tag?`<em>${tag}</em>`:''}</b>${d?`<small class="d">${d}</small>`:''}</span></button>`}),sep=t=>({h:`<h4>${t}</h4>`});
const LISTA={
 ataques(o,y){if(orig==='sug')return y.pool.slice(0,y.sg||y.pool.length).map((a,p)=>{const v=mkmv(o.t,a);return filaAtq(v,v.key||v.n,p)});
  const T=F.q&&llano(F.q);let A=orig==='apr'?Object.values(y.learn).map(e=>({k:e.n,e,v:conv1(e.n)})):AtaquesDatos.claves.map(k=>({k,v:conv1(k)}));
  A=A.filter(({k,e,v})=>v&&(!T||llano(v.n).includes(T)||llano(k).includes(T))&&(!F.ty||v.t===F.ty)&&(!F.cat||v.cat===F.cat)&&(!e||!F.me||e.m[F.me]));
  const nom=(a,b)=>a.v.n.localeCompare(b.v.n,'es'),nv=x=>x.e.m.nivel?x.e.lv||0:999;
  A.sort(F.so==='poder'?(a,b)=>b.v.p-a.v.p||nom(a,b):orig==='apr'&&F.so==='nivel'?(a,b)=>nv(a)-nv(b)||nom(a,b):nom);
  if(T){const va=x=>llano(x.v.n).startsWith(T)?0:1;A.sort((a,b)=>va(a)-va(b))}   // primero, los que empiezan por lo escrito
  return A.map(({k,e,v})=>filaAtq(v,k,null,e&&etiq(e)))},
 hab(o){const T=F.q&&llano(F.q),E=typeof HabCarta!=='undefined'?HabCarta.opciones(parseInt(String(o.t).replace(/^\D+/,''))):null,D=E?[...E.n,E.o].filter(Boolean):[],va=k=>!T||llano(infoHab(k).n).includes(T),f=(k,t)=>fila(k,infoHab(k).n,infoHab(k).d+(HAB[k]?'':' (sin efecto aún)'),ic('estrella'),t),
   A=D.filter(va),B=Object.keys(HAB).filter(k=>!D.includes(k)&&va(k)).sort((a,b)=>infoHab(a).n.localeCompare(infoHab(b).n,'es'));
  return[...(T?[]:[fila('','Ninguna','',Pixel.x)]),...(A.length?[sep('De '+TY[o.t].n),...A.map(k=>f(k,k===E.o?'Oculta':''))]:[]),...(B.length?[sep('Las demás, para probar'),...B.map(k=>f(k))]:[])]},
 obj(o){const T=F.q&&llano(F.q),e=Selec.especie(o.t),m={t:o.t,u:{},types:TY[o.t].types},suyo=k=>MEGA[k]&&MEGA[k][0]===e||PRIMAL[k]&&PRIMAL[k][0]===e||ZX[k]&&(()=>{try{return ZX[k].es(m)}catch(x){return false}})(),
   K=Object.keys(OBJ_EQ).filter(k=>!T||llano(OBJ_EQ[k].n).includes(T)),A=K.filter(suyo),B=K.filter(k=>!A.includes(k)),f=k=>fila(k,OBJ_EQ[k].n,OBJ_EQ[k].d||'',imgObj(k));
  return[...(T?[]:[fila('','Ninguno','',Pixel.x)]),...(A.length?[sep('Solo para '+TY[o.t].n),...A.map(f)]:[]),...(A.length&&B.length?[sep('Para cualquiera')]:[]),...B.map(f)]},
 tera(o){const t0=TY[o.t].types[0];return[fila('','Su tipo',NT[t0],`<img alt="" src="${ICO[t0]}">`),...TERA_TIPOS.map(t=>({h:`<button class="fc-f" data-e="${t}" style="${tono(t)}"><span class="t">${ICO[t]?`<img alt="" src="${ICO[t]}">`:ic('gema')}</span><span class="x"><b>${NT[t]}</b></span></button>`}))]},
 forma(o){const A=formas(o),f=x=>fila(x.v,nomForma(x,o),x.pelea?'En los juegos, solo en combate':'',`<img alt="" class="p" loading="lazy" src="${x.img}" onerror="this.remove()">`),X=A.filter(x=>!x.cos),Y=A.filter(x=>x.cos);return[...(Y.length&&X.length>1?[sep('Cambian tipos, estadísticas o ataques')]:[]),...X.map(f),...(Y.length&&X.length>1?[sep('Solo de aspecto')]:[]),...Y.map(f)]}};
function elige(v){const o=act();if(!o||o.gira)return;
 if(panel==='hab'){o.hab=v||null;if(v)dice(`${infoHab(v).n}: ${infoHab(v).d}`)}
 else if(panel==='obj'){o.obj=v||null;if(v)dice(`${OBJ_EQ[v].n}: ${OBJ_EQ[v].d||''}`)}
 else if(panel==='tera')o.tera=v||null;
 else if(panel==='forma'){const f=formas(o).find(x=>x.v===v);if(!f||f.act)return;o.gira=Selec.especie(o.t);dice('Cargando la forma…');
  conForma(o,v).then(r=>{delete r.gira;const k=TM[s].indexOf(o);if(k>=0)TM[s][k]=r;dice(TY[r.t].n);cerrarPanel()}).catch(()=>{delete o.gira;dice('No se pudo cargar. ¿Hay internet?',1)}).finally(()=>Selec.cambia());return Selec.cambia()}
 cerrarPanel();Selec.cambia()}
function cerrarPanel(){if(!ANCHA.matches)panel=''}
function abrePanel(p){const o=act();if(!o||o.gira)return;if(p==='gmax'){o.gmax=!o.gmax;Selec.cambia();dice(o.gmax?`Al dinamaxizarse usará ${gmax(o).n}`:'Sin Gigamax');return}
 if(p==='tera'&&teraFijo(o))return dice('Su teratipo no se puede cambiar');if(panel!==p)sinFiltro();panel=p;LIS.scrollTop=0;pinta();const e=LIS.querySelector('.on');if(e&&panel!=='ataques')e.scrollIntoView({block:'center'})}

// ---------- Botones ----------
const HACE={cierra,vuelve(){panel='';pinta()},otro(){Selec.otro(s,i)},quita(){const n=TY[act().t].n;Selec.quita(s,i);if(!TM[s].length)return cierra();if(i>=TM[s].length)i--;hueco=primero();pinta();dice(n+' ya no está')},filtros(){conFil=!conFil;pinta()}};
FC.addEventListener('click',e=>{e.stopPropagation();if(e.target===FC)return cierra();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.k)HACE[d.k]();else if(d.c)va(+d.c);else if(d.h){hueco=+d.h;if(panel==='ataques')pinta();else abrePanel('ataques')}else if(d.p)abrePanel(d.p);else if(d.g){orig=d.g;pinta()}
 else if(d.f){F[d.f]=F[d.f]===d.v&&d.f==='ty'?'':d.v;pinta()}else if(d.a!=null)ponAtaque(d.a,d.i!=null?+d.i:null);else if(d.e!=null)elige(d.e)});
BUS.addEventListener('input',e=>{F.q=e.target.value;pinta()});
for(const[ev,v]of[['focusin',true],['focusout',false]])BUS.addEventListener(ev,e=>{if(e.target.tagName==='INPUT'){clase(FC,'busca',v);Equipos.alto(v)}});
BUS.addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
addEventListener('keydown',e=>{if(!abierta||!Equipos.visible()||document.querySelector('#aj.on,#cps.on'))return;
 if(e.key==='Escape'){e.preventDefault();if(document.activeElement.tagName==='INPUT')document.activeElement.blur();else if(panel&&!ANCHA.matches)HACE.vuelve();else cierra()}
 else if(/^Arrow(Left|Right)$/.test(e.key)&&document.activeElement.tagName!=='INPUT'){const n=TM[s].length;e.preventDefault();va((i+(e.key==='ArrowLeft'?n-1:1))%n)}});
ANCHA.addEventListener&&ANCHA.addEventListener('change',()=>{if(abierta){if(ANCHA.matches&&!panel)panel='ataques';pinta()}});

function pinta(){if(!abierta)return;const o=act();if(!o)return cierra();const y=TY[o.t];pintaCabeza(o,y);pintaAtaques(o);pintaCampos(o);pintaPanel(o,y);guia()}
return{abre,pinta,dice,get abierta(){return abierta}};
})();
