// PANTALLA DE EQUIPOS DEL SIMULADOR, como la de elegir luchador en un juego de pelea: arriba los dos equipos, en medio una pantallita con los mensajes
// y debajo las caras de los 1.025 Pokémon. Estilos y repartos (móvil de pie, móvil girado y ordenador): css/equipos.css.
//  · Quién hay en cada equipo, los filtros y el sorteo: js/ui/seleccion.js. Aquí solo se dibuja y se avisa de lo que se toca.
//  · Tocar a uno de un equipo abre su ficha: js/ui/ficha.js.
//  · Las caras son del PMD Sprite Repository (piden que se les cite: sale al final de la lista). Van juntas en img/caras, una hoja por región:
//    16 por fila, de 40 × 40 píxeles, por número de Pokédex. Las de las formas se cargan de su web (js/datos/retratos.js).
// Va DESPUÉS de menu-modos.js (usa el color del modo), de campos-selector.js y de retratos.js, y ANTES de ficha.js.
const Equipos=(()=>{
const{ic,OSC,mez,trama,talla,TONO}=Pixel,S=$('#setup'),{F}=Selec;
const nodo=(h,p=S)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild},$$=(q,p=S)=>[...p.querySelectorAll(q)];
const clase=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)},html=(e,s)=>{if(e._h!==s){e._h=s;e.innerHTML=s}};
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const suena=(k,n)=>{try{if(Snd.activo('menus'))SFX[k](n)}catch(e){}};

// ---------- Caras ----------
const pos=id=>{const k=id-GEN[DEX[id].g][0];return[k%16,k>>4]},hoja=id=>asset(`img/caras/${DEX[id].g+1}.webp`);
// La cara de un Pokémon, para poner dentro de un hueco con position:relative. Su tamaño lo da --z en el CSS (2 = 80 píxeles). forma: su nombre o número en la PokéAPI
function cara(id,forma){const R=forma&&!DEX[forma]&&Retratos.de(id,forma);if(R)return`<img class="eq-cr" alt="" src="${Retratos.url(R,'normal')}">`;
 if(!DEX[id])return'';const[x,y]=pos(id);return`<i class="eq-cr" style="background-image:url('${hoja(id)}');--x:${x};--y:${y}"></i>`}
const caraDe=o=>{const y=TY[o.t],e=Selec.especie(o.t);return cara(e,y&&y.idp&&y.idp!==e?y.idp:null)};

// Las nueve hojas se dejan descargadas (650 KB en total) en cuanto se entra
let hojas=null;const precarga=()=>{if(!hojas)hojas=GEN.map((g,i)=>Object.assign(new Image(),{src:asset(`img/caras/${i+1}.webp`)}))};

// ---------- Montaje ----------
const COL=MODOS.find(m=>m.id==='simulador').col,OPC=(k,c,i,t)=>`<button class="rel ${c} eq-b" data-k="${k}" aria-label="${t}" title="${t}">${i}</button>`;
COL.forEach((c,i)=>S.style.setProperty('--m'+(i+1),c));{const f=mez(COL[2],'#1d1530',.12);S.style.setProperty('--trama',trama('simulador',f,mez(f,COL[0],.3)))}
S.innerHTML=`<header class="eq-cab">${OPC('modos','azul',ic('casa'),'Volver a los modos')}<h2>Simulador</h2>${OPC('lab','azul',Pixel.frasco,'Laboratorio de ataques')}${OPC('ajustes','azul',Pixel.ajustes,'Ajustes')}</header>
<div class="eq-lad">${[0,1].map(s=>`<section class="eq-eq" data-s="${s}" aria-label="Equipo ${Selec.NOM[s]}"><button class="eq-nom" data-l="${s}"><b>${s?'Rojo':'Azul'}</b><span></span></button><div class="eq-ses">${'<button class="eq-c"></button>'.repeat(Selec.NUM)}</div></section>`).join(`<div class="eq-vs"><b aria-hidden="true">VS</b>${OPC('dados','lila',Pixel.dado+'<span>Sortear</span>','Sortear los dos equipos')}</div>`)}</div>
<div class="eq-bis"><i class="eq-led"></i><div class="eq-lcd" role="status"><span></span></div>${OPC('dado','eq-col',Pixel.dado,'')}${OPC('vacia','eq-col',ic('papelera'),'')}</div>
<div class="eq-caj"><div class="eq-tit">${OPC('antes','azul',ic('izq'),'Región anterior')}<button class="eq-reg" data-k="filtros"></button>${OPC('despues','azul',ic('der'),'Región siguiente')}${OPC('buscar','azul',ic('lupa'),'Buscar')}${OPC('filtros','azul',ic('filtro'),'Filtros y sorteo')}</div>
 <div class="eq-bus"><input type="search" placeholder="Nombre o número" aria-label="Buscar Pokémon por nombre o número" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">${OPC('nobuscar','rojo',Pixel.x,'Dejar de buscar')}</div>
 <div class="eq-pan"><div class="eq-g"></div><p class="eq-cre">Caras: PMD Sprite Repository (PMDCollab)</p></div></div>
<footer class="eq-pie"><button class="rel azul eq-dob" data-k="dobles"><b></b><span>Combate</span></button><button class="rel azul eq-cam" data-k="campo"><i></i><span></span></button><button class="rel oro" id="go">¡Combatir!</button></footer>`;
const q=s=>S.querySelector(s),EQ=$$('.eq-eq').map(e=>({e,n:e.querySelector('.eq-nom span'),c:$$('.eq-c',e)})),G=q('.eq-g'),PAN=q('.eq-pan'),LCD=q('.eq-lcd span'),LED=q('.eq-led'),REG=q('.eq-reg'),BUS=q('.eq-bus input'),CRE=q('.eq-cre'),
 DADO=q('[data-k=dado]'),VACIA=q('[data-k=vacia]'),DOB=q('.eq-dob'),CAM=q('.eq-cam'),GO=q('#go');
EQ.forEach((E,s)=>E.c.forEach((c,i)=>{c.dataset.s=s;c.dataset.i=i}));

// ---------- Pantallita ----------
let tMsg=0,msg='';
function escribe(s,luz){LED.className='eq-led '+(luz||'');if(LCD._t===s)return;LCD._t=s;LCD.textContent=s;LCD.className='';const w=LCD.parentNode.clientWidth-20;if(w<=0){LCD._t=null;return}
 LCD.style.fontSize=talla(s,w,[20,18])+'px';const x=LCD.offsetWidth-w;if(x>0){LCD.style.setProperty('--x',-x+'px');LCD.style.setProperty('--d',1.4+x/70+'s');void LCD.offsetWidth;LCD.className='corre'}}
// Lo que toca hacer ahora
function guia(){const V=Selec.viene.flat().length,n=Selec.cuantos(Selec.lado),f=Selec.falta();
 if(V)return[`Cargando… ${TM[0].length+TM[1].length} de ${TM[0].length+TM[1].length+V}`,'a'];
 if(f&&f.foto)return[f.t,'a'];
 if(n<Selec.NUM)return[`Elige para el equipo ${Selec.NOM[Selec.lado]}`,''];
 if(!Selec.cuantos(1-Selec.lado))return[`Ahora, el equipo ${Selec.NOM[1-Selec.lado]}`,''];
 return['Toca a uno para cambiarlo','']}
function dice(s,mal){clearTimeout(tMsg);msg=s;escribe(s,mal?'r':'');if(mal)suena('nada');tMsg=setTimeout(()=>{msg='';escribe(...guia())},Math.max(2600,s.length*75))}

// ---------- Los dos equipos ----------
function pintaEquipos(){const f=Selec.falta(),L=Selec.lado;
 EQ.forEach((E,s)=>{const V=Selec.viene[s],n=Selec.cuantos(s);clase(E.e,'on',s===L);const t=n+'/'+Selec.NUM;if(E.n.textContent!==t)E.n.textContent=t;
  E.c.forEach((c,i)=>{const o=TM[s][i],p=o?null:V[i-TM[s].length],k=o?o.t+(o.gira||''):p?'v'+p.id:'';
   if(c._k!==k){const antes=c._k;c._k=k;c.innerHTML=(o&&!o.gira?caraDe(o):o||p?cara(o?Selec.especie(o.t):p.id):ic('mas','#ffffff',2))+(o||p?`<span class="eq-cn">${o&&!o.gira?TY[o.t].n:'…'}</span>`:'');
    clase(c,'hay',o&&!o.gira);clase(c,'gira',p&&p.azar||o&&o.gira);clase(c,'carga',p&&!p.azar);
    if(o&&!o.gira&&antes&&(antes[0]==='v'||c._gira)){c.classList.remove('cae');void c.offsetWidth;c.classList.add('cae');suena('tic',.4)}c._gira=o&&o.gira;
    c.setAttribute('aria-label',o?TY[o.t].n+': ver su ficha':p?DEX[p.id].n+', cargando':'Hueco libre del equipo '+Selec.NOM[s])}
   clase(c,'sig',!o&&!p&&s===L&&i===n);clase(c,'mal',o&&!o.gira&&!Selec.completo(o))})});
 rueda();const N=Selec.NOM[L];clase(q('.eq-bis'),'ro',L===1);
 DADO.setAttribute('aria-label',DADO.title='Sortear el equipo '+N);const d=Selec.puedeDeshacer,t=d?'Deshacer':'Vaciar el equipo '+N;VACIA.setAttribute('aria-label',VACIA.title=t);html(VACIA,ic(d?'deshacer':'papelera'));
 if(d){clearTimeout(pintaEquipos.t);pintaEquipos.t=setTimeout(pintaEquipos,12200)}
 clase(GO,'no',f);html(DOB.firstElementChild,modoDobles?'2 vs 2':'1 vs 1')}
// Mientras llegan los sorteados, su hueco va pasando caras al azar
let giro=0;
function rueda(){const L=$$('.eq-c.gira');if(!L.length||giro)return;const P=Selec.lista();if(quieto()||!P.length)return;
 giro=setInterval(()=>{const L=$$('.eq-c.gira');if(!L.length||S.hidden){clearInterval(giro);giro=0;return}
  for(const c of L){const e=c.querySelector('.eq-cr'),d=P[Math.random()*P.length|0],[x,y]=pos(d.id);if(!e||e.tagName==='IMG')continue;e.style.backgroundImage=`url('${hoja(d.id)}')`;e.style.setProperty('--x',x);e.style.setProperty('--y',y)}},90)}

// ---------- Las caras de todos ----------
const TONOS=Object.fromEntries(Object.entries(TONO).map(([k,T])=>[k,[T[0],mez(T[0],'#1d1530',.55)]]));
let L=[],puestos=0,ancho=0,visto='';
const losa=d=>{const[a,b]=d.t;return`<button class="eq-p" data-id="${d.id}" title="${d.n}" style="--a:${TONOS[a][0]};--b:${TONOS[b||a][0]};--d:${TONOS[a][1]}"><span class="eq-f">${cara(d.id)}</span><span class="eq-n">${d.n}</span></button>`};
function llena(){const t=buscando?BUS.value:'',k=[t,F.reg,F.modo,...F.tipos].join();if(k===visto)return;visto=k;L=t?Selec.busca(t):Selec.lista();G.textContent='';PAN.scrollTop=0;puestos=0;mas();sigue();
 if(!L.length)G.innerHTML='<p class="eq-no">Ninguno. Prueba con otros filtros.</p>'}
function mas(){const n=puestos;puestos=Math.min(L.length,n+(n?60:80));G.insertAdjacentHTML('beforeend',L.slice(n,puestos).map(losa).join(''));letras([...G.children].slice(n));marca();clase(CRE,'ya',puestos>=L.length)}
// Se van poniendo por tandas: siempre hay de sobra por debajo de lo que se ve. En un monitor grande la primera tanda cabe entera y no se podría deslizar para pedir más
function sigue(){while(puestos<L.length&&PAN.clientHeight&&PAN.scrollTop+PAN.clientHeight>PAN.scrollHeight-700)mas()}
PAN.addEventListener('scroll',sigue,{passive:true});
// Los nombres largos, con la letra más pequeña para que quepan
function letras(E){if(!ancho)return;const T=ancho<100?[16,15,14,13,12]:[20,18,17,16];for(const e of E){const n=e.lastElementChild;if(n&&n.className==='eq-n'){const t=talla(n.textContent,ancho-2,T);n.style.fontSize=t<T[0]?t+'px':''}}}
// Los que ya están en un equipo llevan su marco
function marca(){const M=[0,1].map(s=>new Set([...TM[s].map(o=>Selec.especie(o.t)),...Selec.viene[s].map(p=>p.id)]));for(const e of G.children)if(e.dataset.id){clase(e,'az',M[0].has(+e.dataset.id));clase(e,'ro',M[1].has(+e.dataset.id))}}
function pintaRegion(){const n=F.reg==='t'?'Todas':NOM_REGION[F.reg],T=[...F.tipos];html(REG,`<b>${n}</b>${T.length&&T.length<4?T.map(t=>`<img alt="" src="${ICO[t]}">`).join(''):T.length?`<i>${T.length} tipos</i>`:''}<small>${Selec.lista().length}</small>`);
 clase(q('.eq-tit [data-k=filtros]:last-child'),'hay',T.length)}
const REGS=['t',...NOM_REGION.keys()],pasa=d=>Selec.filtra({reg:REGS[(REGS.indexOf(F.reg)+d+REGS.length)%REGS.length]});

// Buscar: con el móvil de pie, el buscador sube arriba del todo para que el teclado no tape la lista
let buscando=false;
function busca(v,t=''){buscando=v;BUS.value=t;clase(S,'busca',v);if(v)BUS.focus({preventScroll:true});else BUS.blur();alto();llena()}
BUS.addEventListener('input',()=>{if(!buscando){buscando=true;clase(S,'busca',true)}llena()});
BUS.addEventListener('focus',()=>{buscando=true;clase(S,'busca',true);alto()});
BUS.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();busca(false)}else if(e.key==='Enter'){if(L[0])toca(G.querySelector('.eq-p'));else BUS.blur()}});
// El teclado del móvil tapa la página por abajo: la pantalla se queda en lo que se ve
// (v = true o false: la ficha avisa de que se está escribiendo en su buscador)
let escribiendo=false;const VV=window.visualViewport;function alto(v){if(typeof v==='boolean')escribiendo=v;const h=VV&&(buscando||escribiendo)&&innerHeight-VV.height>120?VV.height+'px':'';if(S.style.height!==h){S.style.height=h;S.style.bottom=h?'auto':''}if(h&&window.scrollY)scrollTo(0,0)}
if(VV)VV.addEventListener('resize',alto);

// Elegir a uno: su cara vuela hasta su hueco
function toca(e){if(!e)return;const id=+e.dataset.id,s=Selec.lado,i=Selec.cuantos(s),a=e.getBoundingClientRect(),b=buscando;if(!Selec.mete(id)){tiembla(e);return}
 if(b)busca(false);const c=EQ[s].c[i],z=c.getBoundingClientRect();if(quieto()||!c.animate||!z.width)return;
 const v=nodo(`<span class="eq-vuela" style="width:${z.width}px;height:${z.height}px">${cara(id)}</span>`,document.body),x=a.left+a.width/2,y=a.top+a.height*.4,X=z.left+z.width/2,Y=z.top+z.height/2,en=(p,q,k)=>`translate(${Math.round(p-z.width/2)}px,${Math.round(q-z.height/2)}px) scale(${k})`;
 c.classList.add('espera');v.animate([{transform:en(x,y,1.35)},{transform:en((x+X)/2,Math.min(y,Y)-34,1.2),offset:.5},{transform:en(X,Y,1)}],{duration:300,easing:'steps(9)'}).onfinish=()=>{v.remove();c.classList.remove('espera')};setTimeout(()=>{v.remove();c.classList.remove('espera')},600)}
function tiembla(e){if(!quieto()&&e.animate)e.animate([{translate:'0'},{translate:'-6px'},{translate:'6px'},{translate:'-4px'},{translate:'0'}],{duration:240,easing:'steps(5)'})}

// ---------- Filtros y sorteo ----------
const FIL=nodo('<div class="eq-hoja"><div class="eq-v" role="dialog" aria-modal="true" aria-label="Filtros y sorteo"></div></div>');let abierto=false;
FIL.firstElementChild.innerHTML=`<div class="eq-hc"><b>Filtros y sorteo</b>${OPC('cierra','rojo',Pixel.x,'Cerrar')}</div><div class="eq-hq">
 <h3>Región</h3><div class="eq-o" style="--n:5">${REGS.map(r=>`<button data-r="${r}">${r==='t'?'Todas':NOM_REGION[r]}</button>`).join('')}</div>
 <h3>Tipo</h3><div class="eq-ti">${TERA_TIPOS.slice(0,18).map(t=>`<button data-t="${t}" style="--a:${TONO[t][0]};--b:${TONO[t][1]};--c:${TONO[t][2]}"><img alt="" src="${ICO[t]}"><span>${NT[t]}</span></button>`).join('')}</div>
 <h3>Si eliges varios tipos</h3><div class="eq-o" style="--n:3"><button data-m="uno">Con alguno</button><button data-m="todos">Con todos</button><button data-m="puro">De un solo tipo</button></div>
 <h3>Pokémon por equipo al sortear</h3><div class="eq-o" style="--n:7">${['1','2','3','4','5','6','r'].map(n=>`<button data-n="${n}">${n==='r'?'3-6':n}</button>`).join('')}</div></div>
 <div class="eq-hp"><button class="rel azul" data-k="limpia">Limpiar</button><button class="rel lila" data-k="dadosf">${Pixel.dado}Sortear</button><button class="rel oro" data-k="cierra"></button></div>`;
const VER=FIL.querySelector('.eq-hp .oro');
function pintaFiltros(){if(!abierto)return;const p=(k,f)=>{for(const b of FIL.querySelectorAll(`[data-${k}]`))b.setAttribute('aria-pressed',f(b.dataset[k]))};p('r',r=>r===String(F.reg));p('t',t=>F.tipos.has(t));p('m',m=>m===F.modo);p('n',n=>n===F.num);const n=Selec.lista().length;VER.textContent=n?'Ver '+n:'Ninguno'}
let foco=null;
function filtros(v){if(v===abierto)return;abierto=v;clase(FIL,'on',v);if(v){foco=document.activeElement;pintaFiltros();if(foco.matches(':focus-visible'))FIL.querySelector('.eq-hc .rel').focus({preventScroll:true})}else if(foco&&foco.focus)foco.focus({preventScroll:true})}

// ---------- Botones ----------
const HACE={modos:()=>irA('menu'),lab:()=>{spd=1;labStart()},ajustes:()=>Ajustes.abre('simulador'),dados:()=>Selec.sortea([0,1]),dadosf:()=>{filtros(false);Selec.sortea([0,1])},dado:()=>Selec.sortea([Selec.lado]),vacia:()=>Selec.puedeDeshacer?Selec.deshaz():Selec.vacia(Selec.lado),
 antes:()=>pasa(-1),despues:()=>pasa(1),buscar:()=>busca(true),nobuscar:()=>busca(false),filtros:()=>filtros(true),cierra:()=>filtros(false),limpia:()=>{F.tipos.clear();Selec.filtra({reg:'t',modo:'uno'})},
 dobles:()=>ponDobles(!modoDobles),campo:()=>EligeCampo.abre()};
function combate(){const f=Selec.falta();if(!f)return start();dice(f.t,1);if(f.lado!=null)Selec.lado=f.lado;if(f.foto)tiembla(EQ[f.foto[0]].c[f.foto[1]]);else if(f.lado!=null)tiembla(EQ[f.lado].e)}
S.addEventListener('click',e=>{if(e.target===FIL)return filtros(false);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b===GO)combate();else if(d.k)HACE[d.k]();else if(b.classList.contains('eq-p'))toca(b);
 else if(b.classList.contains('eq-c')){const s=+d.s,i=+d.i,o=TM[s][i];if(o&&!o.gira)Ficha.abre(s,i);else if(!o)Selec.lado=s}
 else if(d.l)Selec.lado=+d.l;else if(d.r)Selec.filtra({reg:d.r==='t'?'t':+d.r});else if(d.m)Selec.filtra({modo:d.m});else if(d.n)Selec.filtra({num:d.n});
 else if(d.t){F.tipos.has(d.t)?F.tipos.delete(d.t):F.tipos.add(d.t);Selec.cambia()}});
// Teclado: Escape cierra lo que haya abierto y, al escribir una letra, se busca
addEventListener('keydown',e=>{if(!visible()||document.querySelector('#aj.on,#cps.on')||Ficha.abierta)return;if(e.key==='Escape'){if(abierto)filtros(false);else if(buscando)busca(false);return}
 if(!abierto&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\p{L}\d]$/u.test(e.key)&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName))busca(true)});

// ---------- Pintar ----------
const visible=()=>!S.hidden&&document.body.dataset.modo==='simulador';
function campo(){const i=CAMPOS.findIndex(c=>c.id===Campos.elegido),e=CAM.firstElementChild;clase(CAM,'azar',i<0);CAM.lastElementChild.textContent=i<0?'Al azar':'Campo';CAM.title=i<0?'Campo de batalla: al azar':'Campo de batalla: '+CAMPOS[i].n;CAM.setAttribute('aria-label',CAM.title);
 if(i<0){e.style.backgroundImage='';e.textContent='?'}else{e.textContent='';e.style.backgroundImage=`url('${asset('img/campos/_miniaturas.webp')}')`;e.style.backgroundPosition=`${i%4/3*100}% ${(i>>2)/4*100}%`}}
function pinta(){if(!visible())return;pintaEquipos();pintaRegion();llena();marca();pintaFiltros();campo();if(!msg)escribe(...guia());if(typeof Ficha!=='undefined')Ficha.pinta()}
Selec.alCambiar(pinta);Selec.alDecir((s,mal)=>{dice(s,mal);if(typeof Ficha!=='undefined')Ficha.dice(s,mal)});
// Al entrar en el modo (o al volver de un combate) y al cambiar el tamaño
new MutationObserver(()=>{if(visible()){Selec.recupera();pinta();setTimeout(precarga,300)}pintaBarra()}).observe(document.body,{attributes:true,attributeFilter:['data-modo']});
new MutationObserver(pintaBarra).observe(S,{attributes:true,attributeFilter:['hidden']});
if(window.ResizeObserver)new ResizeObserver(()=>{sigue();const e=G.querySelector('.eq-n');if(!e)return;const w=e.clientWidth;if(w&&w!==ancho){ancho=w;letras(G.children)}LCD._t=null;if(!msg&&visible())escribe(...guia())}).observe(PAN);
if(document.fonts&&document.fonts.load)document.fonts.load('20px "Jersey 10"').then(()=>{letras(G.children)}).catch(()=>{});
return{pinta,cara,caraDe,tiembla,visible,suena,alto};
})();
