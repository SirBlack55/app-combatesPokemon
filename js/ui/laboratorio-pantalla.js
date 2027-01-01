// PANTALLA DEL LABORATORIO, una cámara de pruebas: el campo en su monitor, siempre a la vista; debajo, los dos Pokémon y los mandos; y cuatro páginas:
// Ataques (todos, con buscador y filtros), Choques (los dos a la vez, elegidos o al azar), Transformar (Mega, Dinamax, Tera, Z…) y Campo.
//  · Lo que hace cada cosa está en laboratorio.js, laboratorio-transformaciones.js y choque-random.js. Aquí solo se dibuja y se avisa de lo que se toca.
//  · Repartos: móvil de pie, móvil girado y ordenador o tableta tumbada. Están en css/laboratorio.css. Los dibujos, en docs/dibujos/laboratorio.py.
//  · Se monta la primera vez que se entra. Cuelga de #game, que con la clase «lab» ocupa la pantalla entera.
// Va DESPUÉS de equipos.js (usa sus caras) y de choque-random.js.
const LabPantalla=(()=>{
const{ic,OSC,mez,lienzo,talla,tinta,TONO}=Pixel,{llano}=Selec,G=$('#game'),CW=G.querySelector('.cw');
const clase=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)},html=(e,s)=>{if(e._h!==s){e._h=s;e.innerHTML=s;return true}},texto=(e,s)=>{if(e._h!==s){e._h=s;e.textContent=s}};
const suena=(k,n)=>{try{if(Snd.activo('menus'))SFX[k](n)}catch(e){}};
const visible=()=>G.classList.contains('lab')&&document.body.dataset.modo==='simulador';
const MOVIL=matchMedia('not all and (min-width:900px) and (min-height:521px)'),GIRADO=matchMedia('(orientation:landscape) and (max-height:520px)');

// ---------- Dibujos ----------
// Los iconos de img/lab/iconos.png, en su orden
const HOJA=['ataques','choques','transformar','campo','phy','spe','sta','R','P','E','O','S','X','dos','pixel','escoba','maxi','mira'];
const co=(k,z=2)=>`<i class="lb-co" style="--i:${HOJA.indexOf(k)};--z:${z}"></i>`;
const ASTRAL=['#7fb8d8','#e6f7ff','#4a7fa6','#274a66'],tono=t=>{const T=TONO[t]||ASTRAL;return`--a:${T[0]};--b:${T[1]};--c:${T[2]};--d:${T[3]}`};
const tipo=(t,c='')=>ICO[t]?`<img alt="" class="${c}" src="${ICO[t]}">`:`<span class="lb-ast ${c}">${ic('estrella','#ffffff',2)}</span>`;
const objeto=k=>`<img alt="" class="o" loading="lazy" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${k}.png" onerror="this.outerHTML=Pixel.ic('gema','#ffffff',3)">`;
const CAT={phy:'Físico',spe:'Especial',sta:'Estado'};
// Las baldosas de la pared, la chapa de los mandos y la franja de peligro
function pared(){const t=(f,j,l,s)=>lienzo(32,32,g=>{g.fillStyle=f;g.fillRect(0,0,32,32);g.fillStyle=j;g.fillRect(0,31,32,1);g.fillRect(0,15,32,1);g.fillRect(31,0,1,15);g.fillRect(15,16,1,15);g.fillStyle=l;g.fillRect(0,0,31,1);g.fillRect(0,16,15,1);g.fillRect(16,16,16,1);g.fillRect(0,0,1,15);g.fillRect(16,16,1,15);g.fillStyle=s;g.fillRect(0,14,31,1);g.fillRect(0,30,15,1);g.fillRect(16,30,16,1)});
 const S=G.style;S.setProperty('--pared',t('#dde9f1','#b5c8d7','#f3f9fc','#cfdee8'));
 S.setProperty('--chapa',lienzo(16,16,g=>{g.fillStyle='#a8bccd';g.fillRect(0,0,16,16);g.fillStyle='#b3c5d4';for(const[x,y]of[[2,2],[3,1],[4,0],[10,10],[11,9],[12,8]])g.fillRect(x,y,2,1);g.fillStyle='#9db2c4';for(const[x,y]of[[10,2],[11,3],[12,4],[2,10],[3,11],[4,12]])g.fillRect(x,y,2,1)}));
 S.setProperty('--techo',lienzo(32,16,g=>{g.fillStyle='#34475f';g.fillRect(0,0,32,16);g.fillStyle='#3e546f';g.fillRect(0,0,31,1);g.fillRect(0,0,1,16);g.fillStyle='#2b3b50';g.fillRect(31,0,1,16);g.fillStyle='#4f6785';g.fillRect(3,3,2,1);g.fillRect(27,3,2,1)}));
 S.setProperty('--franja',lienzo(12,4,g=>{g.fillStyle='#ffcb3d';g.fillRect(0,0,12,4);g.fillStyle='#16243a';for(let y=0;y<4;y++)for(let x=0;x<6;x++)g.fillRect((x+12-y)%12,y,1,1)}));
 S.setProperty('--lb-ico',`url(${new URL(asset('img/lab/iconos.png'),document.baseURI).href})`)}

// ---------- Los ataques ----------
const DATOS={},dato=k=>{if(DATOS[k])return DATOS[k];const f=CUSTOM[k]&&CUSTOM[k].fallback?CUSTOM[k].fallback():null,d=AtaquesDatos.api(k),v=d&&conv(d)||f;
 return DATOS[k]=v&&{k,n:v.n,t:v.t,cat:CAT[v.cat]?v.cat:'spe',p:Math.round(v.p||0),d:v.ef&&v.ef.d||'',acc:v.acc||0,propia:!!f,cl:/^zx?-/.test(k)?'z':/^g-max/.test(k)?'gmax':/^max-/.test(k)?'max':'nor',b:llano(v.n),e:llano(k)}};
// Los que no tienen animación propia también se pueden probar (los Z y los Maxiataques sueltos no: ya están con la suya)
let TOD=null,ULT=null;
const todos=()=>TOD||(TOD=[...labCustom(),...AtaquesDatos.claves.filter(k=>!CUSTOM[k]&&!CUSTOM['zx-'+k]&&!/^max-|--/.test(k))].map(dato).filter(Boolean).sort((a,b)=>a.n.localeCompare(b.n,'es')));
const ultimos=()=>{if(!ULT){const S=new Set(typeof ULTIMOS_ATAQUES!=='undefined'?ULTIMOS_ATAQUES:[]);ULT=todos().filter(a=>a.propia&&S.has(a.k))}return ULT};   // la última tanda de animaciones

// ---------- Montaje ----------
let N=null,pag='ataques',orig='ult',buscando=false,hoja=false,quien=-1,hueco=-1;   // hoja: los filtros · quien: para quién se elige Pokémon · hueco: para qué lado del choque se elige ataque (0 azul, 1 rojo)
const FA={q:'',ty:'',cat:'',cl:'',so:'nom'},FP={q:'',reg:'t'};
const OPC=(k,c,i,t)=>`<button class="rel ${c} lb-b" data-k="${k}" aria-label="${t}" title="${t}">${i}</button>`;
const ENTRADA=(p,l)=>`<input type="search" placeholder="${p}" aria-label="${l}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">`;
const PAG=[['ataques','Ataques','ataques'],['choques','Choques','choques'],['formas','Transformar','transformar'],['campo','Campo','campo']];
function monta(){pared();const C=ChoqueAzar.CLASE;
 const nodo=(h,p=G)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
 const cab=nodo(`<header class="lb lb-cab">${OPC('sale','azul',ic('izq'),'Volver a los equipos')}<h2>${Pixel.frasco}<span>Laboratorio</span></h2>${OPC('ajustes','azul',Pixel.ajustes,'Ajustes')}</header>`);G.prepend(cab);
 const bis=nodo(`<div class="lb lb-bis"><i class="lb-led"></i><div class="lb-lcd" role="status"><span></span></div></div>`);
 const man=nodo(`<div class="lb lb-man"><div class="lb-lado">${[0,2].map(i=>`<button class="lb-cap" data-p="${i}"></button>`).join('')}</div><button class="rel blan lb-fle" data-k="turno" aria-label="Cambiar quién ataca" title="Cambiar quién ataca">${ic('flecha','#1c2c44',2)}</button><div class="lb-lado ro">${[1,3].map(i=>`<button class="lb-cap" data-p="${i}"></button>`).join('')}</div>
 <div class="lb-inf"></div><button class="rel gris lb-vel" data-k="vel"></button><button class="rel gris lb-aut" data-k="auto" role="switch" aria-label="Repetir solo" title="Repetir solo">${ic('bucle','#ffffff',2)}<i></i></button>
 <button class="rel oro lb-lan" data-k="lanza" aria-label="Lanzar otra vez" title="Lanzar otra vez (espacio)">${ic('seguir','#2a1c3c',2)}<span>Lanzar</span><kbd>Espacio</kbd></button></div>`);
 const pes=nodo(`<nav class="lb lb-pes" role="tablist">${PAG.map(([k,n,i])=>`<button role="tab" data-g="${k}">${co(i,2)}<span>${n}</span></button>`).join('')}</nav>`);
 const clases=s=>`<div class="lb-cla ${s?'ro':'az'}" role="group" aria-label="Ataque del ${s?'rojo':'azul'}">${['','R','P','E','O','S'].map(c=>`<button data-c="${s?'b':'a'}:${c}">${co(c||'X',2)}<span>${c?C[c]:'Todos'}</span></button>`).join('')}</div>`;
 // Los filtros van en su ventana y, en el ordenador, también encima de la lista: ahí sin títulos ni «Todos» (se quitan tocándolos otra vez)
 const fila=(t,k,L)=>t+`<div class="lb-seg">${L.filter(([v])=>t||v).map(([v,n])=>`<button data-f="${k}:${v}"${k==='so'?` title="Ordenar ${v==='pot'?'por potencia':'por nombre'}"`:''}>${n}</button>`).join('')}</div>`,filtros=sin=>{const h=t=>sin?'':`<h3>${t}</h3>`;return`${h('Tipo')}<div class="lb-ty">${TERA_TIPOS.slice(0,18).map(t=>`<button data-f="ty:${t}" style="${tono(t)}" aria-label="${NT[t]}" title="${NT[t]}">${tipo(t)}</button>`).join('')}</div>
  ${fila(h('Categoría'),'cat',[['','Todos'],['phy','Físico'],['spe','Especial'],['sta','Estado']])}${fila(h('Clase'),'cl',[['','Todos'],['nor','Normales'],['z','Z'],['max','Maxi'],['gmax','Giga']])}${fila(h('Ordenar'),'so',sin?[['pot','Potencia']]:[['nom','Por nombre'],['pot','Por potencia']])}`};
 const pan=nodo(`<div class="lb lb-pan">
 <section class="lb-pg lb-ata" data-p="ataques"><div class="lb-para"><b></b>${OPC('nohueco','rojo',Pixel.x,'Cancelar')}</div>
  <div class="lb-tit"><div class="lb-seg"><button data-o="ult"></button><button data-o="tod"></button></div>${OPC('buscar','azul',ic('lupa'),'Buscar un ataque')}${OPC('filtros','azul',ic('filtro'),'Filtros')}</div>
  <div class="lb-bus">${ENTRADA('Buscar ataque','Buscar un ataque por su nombre')}${OPC('nobuscar','rojo',Pixel.x,'Dejar de buscar')}</div>
  <div class="lb-fil">${filtros(1)}</div><div class="lb-lis"><div class="lb-g"></div></div></section>
 <section class="lb-pg lb-cho" data-p="choques"><div class="lb-duo"><button class="lb-hue az" data-h="0"></button>${co('choques',3)}<button class="lb-hue ro" data-h="1"></button></div><button class="rel oro lb-gra" data-k="choca">¡Que choquen!</button>
  <div class="lb-dos"><button class="rel lila lb-gra" data-k="azar">${Pixel.dado}Al azar</button><button class="rel gris lb-gra lb-rep" data-k="repite" role="switch">${ic('bucle','#ffffff',2)}<span>Repetir este</span><i></i></button></div>
  <h3>Qué sale al azar</h3>${clases(0)}${clases(1)}<div class="lb-seg lb-cat">${[['','Todos'],['phy-spe','Mixtos'],['phy-phy','Físicos'],['spe-spe','Especiales']].map(([v,n])=>`<button data-t="${v}"${v==='phy-spe'?' title="Físico contra especial"':''}>${n}</button>`).join('')}</div></section>
 <section class="lb-pg lb-for" data-p="formas"><div class="lb-tr"></div><h3>Tipo de la Tera y del Poder Z</h3><div class="lb-ty">${TERA_TIPOS.map(t=>`<button data-y="${t}" style="${tono(t)}" aria-label="${NT[t]}" title="${NT[t]}">${tipo(t)}</button>`).join('')}</div></section>
 <section class="lb-pg lb-cam" data-p="campo"><button class="rel blan lb-mapa" data-k="campo"><i></i><span><small>Campo de batalla</small><b></b><em>Cambiar</em></span></button>
  <button class="rel blan lb-op" data-k="repara">${co('escoba',2)}<span><b>Reparar el campo</b><small>Borra los destrozos del suelo</small></span></button>
  <button class="rel blan lb-op" data-k="dos" role="switch">${co('dos',2)}<span><b>2 contra 2</b><small>Para ataques en área y de apoyo</small></span><i class="lb-si"></i></button>
  <button class="rel blan lb-op" data-k="pixel" role="switch">${co('pixel',2)}<span><b>Estilo píxel</b><small>Compara los ataques con y sin él</small></span><i class="lb-si"></i></button></section></div>`);
 const hj=nodo(`<div class="lb lb-hoja"><div class="lb-v" role="dialog" aria-modal="true" aria-label="Filtros"><div class="lb-hc"><b>Filtros</b>${OPC('filtros','rojo',Pixel.x,'Cerrar')}</div><div class="lb-hq">${filtros()}</div>
  <div class="lb-hp"><button class="rel gris lb-gra" data-k="limpia">Limpiar</button><button class="rel oro lb-gra" data-k="filtros"></button></div></div></div>`);
 const pk=nodo(`<div class="lb lb-pk" role="dialog" aria-modal="true"><div class="lb-hc"><b></b>${OPC('azarpk','lila',Pixel.dado,'Uno al azar')}${OPC('cierrapk','rojo',Pixel.x,'Cerrar')}</div><div class="lb-rol"></div><div class="lb-fos"></div>
  <div class="lb-tit">${OPC('antes','azul',ic('izq'),'Región anterior')}<button class="lb-reg" data-k="despues"></button>${OPC('despues','azul',ic('der'),'Región siguiente')}${OPC('buscarpk','azul',ic('lupa'),'Buscar un Pokémon')}</div>
  <div class="lb-bus">${ENTRADA('Nombre o número','Buscar un Pokémon por su nombre o su número')}${OPC('nobuscar','rojo',Pixel.x,'Dejar de buscar')}</div>
  <div class="lb-lis"><div class="lb-gp"></div><p class="lb-cre">Caras: PMD Sprite Repository (PMDCollab)</p></div></div>`);
 const pau=nodo(`<div class="lb lb-pau"><b>En pausa</b><div><button class="rel azul lb-b" data-k="pausa" aria-label="Pausa" title="Pausa">${ic('pausa')}</button><button class="rel azul lb-b lb-pas" data-k="paso" aria-label="Avanzar un fotograma" title="Avanzar un fotograma">${ic('paso')}</button></div></div>`,CW);
 const q=(s,p=G)=>p.querySelector(s),qq=(s,p=G)=>[...p.querySelectorAll(s)];
 N={cab,bis,man,pes,pan,pk,pau,hoja:hj,led:q('.lb-led'),lcd:q('.lb-lcd span'),cap:qq('.lb-cap').sort((a,b)=>a.dataset.p-b.dataset.p),fle:q('.lb-fle'),vel:q('.lb-vel'),aut:q('.lb-aut'),lan:q('.lb-lan'),inf:q('.lb-inf'),ata:q('.lb-ata'),lis:q('.lb-ata .lb-lis'),g:q('.lb-g'),bus:q('.lb-ata input'),para:q('.lb-para'),
  ult:q('[data-o=ult]'),tod:q('[data-o=tod]'),fil:q('.lb-ata [data-k=filtros]'),ver:q('.lb-hp .oro'),hue:qq('.lb-hue'),cla:qq('[data-c]'),cat:qq('[data-t]'),rep:q('.lb-rep'),tr:q('.lb-tr'),ty:qq('[data-y]'),fa:qq('[data-f]'),
  mapa:q('.lb-mapa'),dos:q('[data-k=dos]'),pix:q('[data-k=pixel]'),pkT:q('.lb-pk .lb-hc b'),rol:q('.lb-rol'),fos:q('.lb-fos'),reg:q('.lb-reg'),busP:q('.lb-pk input'),lisP:q('.lb-pk .lb-lis'),gp:q('.lb-gp'),cre:q('.lb-cre')};
 N.lis.addEventListener('scroll',()=>sigue(LA),{passive:true});N.lisP.addEventListener('scroll',()=>sigue(LP),{passive:true});
 G.addEventListener('click',toca);CW.addEventListener('click',e=>{if(visible()&&e.target===cv&&!MEGA_ANIM)pausa()});
 for(const[e,f]of[[N.bus,FA],[N.busP,FP]]){e.addEventListener('input',()=>{f.q=e.value;f===FA?listaA():listaP()});e.addEventListener('focus',()=>{busca(true)});
  e.addEventListener('keydown',x=>{if(x.key==='Escape'){x.stopPropagation();busca(false)}else if(x.key==='Enter'){const b=(f===FA?N.g:N.gp).querySelector('button');if(f.q&&b)b.click();else e.blur()}})}
 // Con ratón, los botones no se quedan con el teclado: la barra espaciadora siempre lanza el ataque
 G.addEventListener('mousedown',e=>{if(visible()&&e.target.closest('.lb button'))e.preventDefault()});
 // Al girar el móvil o volver a una lista que estaba escondida, los nombres se vuelven a ajustar a su botón
 if(window.ResizeObserver){new ResizeObserver(mide).observe(CW);const o=new ResizeObserver(()=>ancho());for(const e of[N.pan,N.lis,N.pk])o.observe(e)}
 if(document.fonts&&document.fonts.load)document.fonts.load('20px "Jersey 10"').then(()=>{LA.w=LP.w=0;ancho();N.lcd._t=null;guia()}).catch(()=>{})}

// El campo llena su monitor: la letra, según lo grande que se ve
function mide(){if(!visible()||!N)return;const w=CW.clientWidth;if(!w)return;Consola.letra=w<620?'v':w<1000?'h':'pc';rs();caras();N.lcd._t=null;if(!msg)guia()}
// En el ordenador, las caras tan grandes como quepan (siempre a píxel entero, salvo a 60) y, si sobra sitio, con su nombre. En 2 contra 2, una al lado de la otra o una encima de otra
function caras(){const M=N.man,S=M.style,pon=(c,pila,nom)=>{if(c){S.setProperty('--cara',c+'px');S.setProperty('--zc',c/40)}else{S.removeProperty('--cara');S.removeProperty('--zc')}clase(M,'pila',pila);clase(M,'nom',nom);clase(M,'alta',c&&M.clientHeight>=150);N.inf._w=0};if(MOVIL.matches)return pon(0);
 const h=M.clientHeight-32,w=M.clientWidth-(M.clientWidth<560?270:M.clientWidth<700?360:430),T=[160,120,80,60,40],cabe=(c,n,f)=>n*2*(c+16)<=w&&f*(c+10)<=h,a=T.find(c=>cabe(c,lab2?2:1,1))||40,b=lab2&&T.find(c=>cabe(c,1,2))||0,c=Math.max(a,b);pon(c,b>a,b<=a&&c>=80&&c+34<=h)}

// ---------- Pantallita ----------
let msg='',tMsg=0;
function escribe(t,luz){N.led.className='lb-led '+(luz||'');const e=N.lcd;if(e._t===t)return;e._t=t;e.textContent=t;e.className='';const w=e.parentNode.clientWidth-20;if(w<=0){e._t=null;return}
 const T=parseFloat(getComputedStyle(e.parentNode).fontSize)||20;e.style.fontSize=talla(t,w,[T,T*.9])+'px';const x=e.offsetWidth-w;if(x>0){e.style.setProperty('--x',-x+'px');e.style.setProperty('--d',1.4+x/70+'s');void e.offsetWidth;e.className='corre'}}
const calla=()=>{msg='';clearTimeout(tMsg)};
function dice(t,luz){if(!N)monta();calla();if(!t)return guia();msg=t;escribe(t,luz);if(luz==='r')suena('nada');tMsg=setTimeout(()=>{msg='';guia()},luz==='a'?9000:Math.max(2600,t.length*75))}
const nomb=m=>m&&TY[m.t]?TRF.nombre(m)||TY[m.t].n:'';
// Lo que se está viendo ahora mismo
function guia(){if(!N||msg)return;const V=ChoqueAzar.ve,v=labMv;
 if(!lab)return labFallo?escribe('Sin conexión. Toca ▶ para reintentar','r'):escribe('Cargando…','a');const A=MEGA_ANIM;if(A&&!A.propia)return escribe(A.esc==='z'||A.temaObj&&A.temaObj.esc==='z'?`¡${TY[A.m.t].n} usa su Poder Z!`:`¡${TY[A.m.t].n} se transforma!`,'o');
 if(V)return escribe(V.res||`${V.azul.mv.n} contra ${V.rojo.mv.n}`,V.res&&!/^Esta/.test(V.res)?'o':'');
 if(!v)return escribe('Elige un ataque','');
 if(labChq)return escribe(`${v.n} contra ${(labMv2||v).n}`,'');
 escribe(`${nomb(mons[labSide])} usa ${v.n}`,'')}

// ---------- Los Pokémon y los mandos ----------
function pintaMandos(){if(N.man._d!==lab2){N.man._d=lab2;caras()}const at=labSide,ob=mons.length>1?labObjI():-1;
 N.cap.forEach((e,i)=>{const fuera=i>1&&!lab2;e.hidden=fuera;if(fuera)return;const k=labPk[i],m=mons[i],n=nomb(m)||(DEX[+k.slice(1)]||{}).n||'';
  if(e._k!==k+(TY[k]?1:0)){e._k=k+(TY[k]?1:0);e.innerHTML=`<span class="f">${Equipos.caraDe({t:k})}</span><b>${n}</b><em></em>`;e.setAttribute('aria-label',`${i%2?'Rojo':'Azul'}: ${n}. Cambiarlo`);e.title=n;e._w=0}
  const b=e.children[1],w=b.clientWidth;if(w&&e._w!==w){e._w=w;b.style.fontSize=talla(n,w,w>110?[24,22,20,18,16]:[18,16,15,14,13,12])+'px'}
  clase(e,'on',i===at);clase(e,'re',i===ob&&lab2)});
 clase(N.man,'dos',lab2);clase(N.fle,'vu',at%2===1);
 {const t='x'+String(spd).replace('.',',');texto(N.vel,t);N.vel.style.fontSize=talla(t,N.vel.clientWidth-10,[22,20,18,16])+'px'}N.vel.setAttribute('aria-label',`Velocidad x${String(spd).replace('.',',')}. Cambiarla`);clase(N.vel,'on',spd!==1);
 clase(N.aut,'on',labAuto);N.aut.setAttribute('aria-checked',labAuto);clase(N.lan,'no',!labMv);const V=ChoqueAzar.ve;texto(N.lan.querySelector('span'),V?ChoqueAzar.fijo?'Repetir':'Otro':labChq?'Chocar':'Lanzar');
 const d=labMv&&dato(labClave(labMv)),suyo=(v,c='')=>`<h3 class="${c}" style="${tono(v.t)}">${tipo(v.t)}<b>${v.n}</b></h3>`;if(V||labMv&&labChq){const a=V?V.azul.mv:lado()?labMv2||labMv:labMv,b=V?V.rojo.mv:lado()?labMv:labMv2||labMv;if(html(N.inf,`<div>${suyo(a)}<p>contra</p>${suyo(b)}</div>`)||N.inf._w!==N.inf.clientWidth){N.inf._w=N.inf.clientWidth;for(const h of N.inf.querySelectorAll('h3 b'))h.style.fontSize=talla(h.textContent,(N.inf.clientWidth-70)/2-38,[30,26,24,22,20,18,16,15,14])+'px'}return}
 html(N.inf,!labMv?'<p>Elige un ataque de la lista</p>':`<h3 style="${tono(labMv.t)}">${tipo(labMv.t)}<b>${labMv.n}</b></h3><p>${co(CAT[labMv.cat]?labMv.cat:'spe',1)}${CAT[labMv.cat]||'Especial'}${labMv.p?`<u>Potencia <b>${Math.round(labMv.p)}</b></u>`:''}${d&&d.acc?`<u>Precisión <b>${d.acc}</b></u>`:''}</p>${d&&(d.d||!d.propia)?`<small>${d.d||'Aún no tiene animación propia'}</small>`:''}`);
 const h=N.inf.querySelector('h3 b'),W_=N.inf.clientWidth;if(h&&W_&&(N.inf._w!==labMv.n+W_||!h.style.fontSize)){N.inf._w=labMv.n+W_;const p=N.inf.querySelector('p'),al=getComputedStyle(p).display==='flex';h.style.fontSize=talla(labMv.n,W_-38-(al?0:p.offsetWidth+16),al?[34,30,26,22]:[28,26,24,22,20,18])+'px'}}
function pausa(v=!paused){if(!lab)return;paused=v;pintaPausa()}
function pintaPausa(){clase(N.pau,'on',paused&&!document.querySelector('#aj.on,#cps.on'));html(N.pau.querySelector('[data-k=pausa]'),ic(paused?'seguir':'pausa'))}

// ---------- Listas largas: se van poniendo por tandas al bajar ----------
const LA={L:[],n:0,w:0,v:''},LP={L:[],n:0,w:0,v:''};   // los ataques y los Pokémon: todo, cuántos hay puestos, ancho de cada botón y qué lista es
function llena(l,caja,lis,L,v,nada){if(l.v===v)return false;l.v=v;l.L=L;l.n=0;l.caja=caja;l.lis=lis;caja.textContent='';lis.scrollTop=0;mas(l);sigue(l);if(!L.length)caja.innerHTML=`<p class="lb-no">${nada}</p>`;return true}
function mas(l){const n=l.n;l.n=Math.min(l.L.length,n+(n?40:60));l.caja.insertAdjacentHTML('beforeend',l.L.slice(n,l.n).map(l.de).join(''));letras(l,[...l.caja.children].slice(n));l.marca()}
function sigue(l){if(!l.lis)return;while(l.n<l.L.length&&l.lis.clientHeight&&l.lis.scrollTop+l.lis.clientHeight>l.lis.scrollHeight-600)mas(l);if(l===LP)clase(N.cre,'ya',l.n>=l.L.length)}
function letras(l,E){const b=E[0]&&E[0].querySelector('b');if(!b)return;const w=b.clientWidth;if(!w)return;l.w=w;const T=l===LA?[20,18,17,16,15,14,13,12]:w>90?[20,18,17,16]:[16,15,14,13,12];for(const e of E){const x=e.querySelector('b');if(x){const t=talla(x.textContent,w,T);x.style.fontSize=t===T[0]?'':t+'px'}}}
function ancho(){for(const l of[LA,LP]){if(!l.caja)continue;const b=l.caja.querySelector('b');if(b&&b.clientWidth&&b.clientWidth!==l.w)letras(l,[...l.caja.children]);sigue(l)}if(N)pinta()}

// ---------- Página de ataques ----------
LA.de=a=>`<button class="rel lb-a" data-a="${a.k}" style="${tono(a.t)}" title="${[a.n,CAT[a.cat].toLowerCase(),a.p?'potencia '+a.p:'',a.d,a.propia?'':'sin animación propia'].filter(Boolean).join(' · ')}">${tipo(a.t)}<span><b>${a.n}</b><small>${!a.propia?'Sin animación propia':CAT[a.cat]+(a.p?' · '+a.p:'')}</small></span></button>`;
LA.marca=()=>{const k=hueco<0?labClave(labMv):labClave(del(hueco));for(const e of N.g.children)if(e.dataset.a)clase(e,'on',e.dataset.a===k)};
const pasa=a=>(!FA.ty||a.t===FA.ty)&&(!FA.cat||a.cat===FA.cat)&&(!FA.cl||a.cl===FA.cl);
function lista(){const q=buscando?llano(FA.q):'';let L=(orig==='ult'&&!q?ultimos():todos()).filter(pasa);
 if(q){const R=[[],[],[]];for(const a of L)if(a.b.startsWith(q))R[0].push(a);else if(a.b.includes(q))R[1].push(a);else if(a.e.includes(q))R[2].push(a);L=R.flat()}
 if(FA.so==='pot')L=[...L].sort((a,b)=>b.p-a.p);return L}
function listaA(){const L=lista(),f=FA.ty||FA.cat||FA.cl||FA.so!=='nom';clase(N.fil,'hay',f);
 html(N.ult,`Últimos<small>${ultimos().length}</small>`);html(N.tod,`Todos<small>${todos().length}</small>`);for(const[e,k]of[[N.ult,'ult'],[N.tod,'tod']])e.setAttribute('aria-pressed',orig===k);
 for(const e of N.fa){const[k,v]=e.dataset.f.split(':');e.setAttribute('aria-pressed',FA[k]===v)}texto(N.ver,L.length?'Ver '+L.length:'Ninguno');
 if(!llena(LA,N.g,N.lis,L,[orig,buscando?FA.q:'',FA.ty,FA.cat,FA.cl,FA.so].join('|'),'Ninguno. Prueba con otros filtros'))LA.marca();
 clase(N.ata,'para',hueco>=0);if(hueco>=0){texto(N.para.firstElementChild,`Ataque del ${hueco?'rojo':'azul'}`);clase(N.para,'ro',hueco===1)}}
// Buscar: con el móvil, el buscador y la lista se quedan solos en la pantalla para que el teclado no la tape
function busca(v){buscando=v;const pk=quien>=0;clase(G,'lb-busca',v);if(v)(pk?N.busP:N.bus).focus({preventScroll:true});else{FA.q=FP.q='';N.bus.value=N.busP.value='';N.bus.blur();N.busP.blur()}alto();pk?listaP():listaA()}
const VV=window.visualViewport;function alto(){const h=VV&&visible()&&buscando&&innerHeight-VV.height>120?VV.height+'px':'';if(G.style.height!==h){G.style.height=h;G.style.bottom=h?'auto':''}if(h&&window.scrollY)scrollTo(0,0)}
if(VV)VV.addEventListener('resize',()=>{if(N)alto()});

// ---------- Página de choques ----------
// El ataque de cada lado (0 azul, 1 rojo): el que ataca lleva el elegido y el otro, el del rival
const lado=()=>mons[labSide]?mons[labSide].side:labSide%2,del=s=>s===lado()?labMv:labMv2;
function pintaChoques(){const V=ChoqueAzar.ve;
 N.hue.forEach((e,s)=>{const a=V?(s?V.rojo:V.azul).mv:del(s),c=V&&(s?V.rojo:V.azul).c;e.style.cssText=a?tono(a.t):'';clase(e,'sin',!a);
  if(html(e,a?`<span class="c">${c?co(c,2):tipo(a.t)}</span><b>${a.n}</b><small>${CAT[a.cat]||CAT.spe}${a.p?' · '+Math.round(a.p):''}</small>`:`<span class="c">${ic('mas','#ffffff',2)}</span><b>${s!==lado()&&labMv?'El mismo':'Elegir'}</b><small>${s!==lado()&&labMv?'Cambiar':'Un ataque'}</small>`)||e._w!==e.clientWidth){e._w=e.clientWidth;const b=e.children[1];b.style.fontSize=talla(b.textContent,b.clientWidth,[22,20,18,16,15,14,13])+'px'}
  e.setAttribute('aria-label',`Ataque del ${s?'rojo':'azul'}: ${a?a.n:'sin elegir'}. Cambiarlo`)});
 const F=ChoqueAzar.F;for(const e of N.cla){const[l,c]=e.dataset.c.split(':');e.setAttribute('aria-pressed',F[l]===c)}for(const e of N.cat)e.setAttribute('aria-pressed',F.cat===e.dataset.t);
 clase(N.rep,'on',ChoqueAzar.fijo);N.rep.setAttribute('aria-checked',ChoqueAzar.fijo);N.rep.disabled=!V}

// ---------- Página de transformar ----------
function pintaFormas(){const L=LabTransf.lista(),p=LabTransf.puesta;
 html(N.tr,(L.length?L.map(x=>`<button class="rel lb-t${x.k===p?' on':''}" data-r="${x.k}"${x.t?` style="${tono(x.t)}"`:x.k==='z'?` style="${tono(LabTransf.tipo)}"`:''}><span class="d">${x.obj?objeto(x.obj):x.t?ic('gema','#ffffff',3):co(x.ic,2)}</span><span><b>${x.n}</b>${x.d?`<small>${x.d}</small>`:''}</span></button>`).join(''):'')+(p?`<button class="rel gris lb-t lb-qui" data-r="quitar"><span class="d">${ic('deshacer','#ffffff',2)}</span><span><b>Como estaba</b></span></button>`:''));
 for(const b of N.tr.querySelectorAll('b,small')){const w=b.clientWidth;if(w&&b._w!==w){b._w=w;b.style.fontSize=talla(b.textContent,w,b.tagName==='B'?[22,20,18,17,16,15,14]:[16,15,14,13,12,11])+'px'}}
 for(const e of N.ty)e.setAttribute('aria-pressed',e.dataset.y===LabTransf.tipo)}

// ---------- Página del campo ----------
const PX=['pixel','px-max','px-z','px-transf'];   // los cuatro ajustes del estilo píxel (js/ui/ajustes.js)
function pintaCampo(){const A=Campos.act,i=CAMPOS.findIndex(c=>c.id===A.id),e=N.mapa.firstElementChild;e.style.backgroundImage=`url('${asset('img/campos/_miniaturas.webp')}')`;e.style.backgroundPosition=`${i%4/3*100}% ${(i>>2)/4*100}%`;texto(N.mapa.querySelector('b'),A.n);
 for(const[e,v]of[[N.dos,lab2],[N.pix,Ajustes.valor('pixel')]]){clase(e,'on',v);e.setAttribute('aria-checked',!!v)}}

// ---------- Elegir un Pokémon ----------
const REGS=['t',...NOM_REGION.keys()],FORMAS_DE={};
LP.de=d=>{const[a,b]=d.t,T=TONO[a],U=TONO[b||a];return`<button class="lb-p" data-i="${d.id}" title="${d.n}" style="--a:${T[0]};--b:${U[0]};--d:${mez(T[0],'#1d1530',.55)}"><span class="f">${Equipos.cara(d.id)}</span><b>${d.n}</b></button>`};
LP.marca=()=>{const k=quien<0?0:Selec.especie(labPk[quien]);for(const e of N.gp.children)clase(e,'on',+e.dataset.i===k)};
const especies=()=>{const q=buscando&&llano(FP.q);return q?Selec.busca(FP.q):DEX.filter(d=>d&&(FP.reg==='t'||d.g===FP.reg))};
function listaP(){if(quien<0)return;const L=especies();html(N.reg,`<b>${FP.reg==='t'?'Todas':NOM_REGION[FP.reg]}</b><small>${L.length}</small>`);if(!llena(LP,N.gp,N.lisP,L,[FP.reg,buscando?FP.q:''].join('|'),'Ninguno con ese nombre'))LP.marca()}
// Las formas del que hay puesto (Alola, Rotom, Necrozma…). Se piden a internet la primera vez
function formas(){const t=labPk[quien];if(!TY[t])return[];const L=FORMAS_DE[t];if(L)return L;if(L===undefined){FORMAS_DE[t]=null;formasDe({t}).then(l=>{FORMAS_DE[t]=l;if(quien>=0)pintaPk()}).catch(()=>{delete FORMAS_DE[t]})}return[]}
function pintaPk(){clase(N.pk,'on',quien>=0);inertes();if(quien<0)return;
 const t=labPk[quien],y=TY[t],e=Selec.especie(t),F=formas(),n=F.length;clase(N.pk,'ro',quien%2===1);texto(N.pkT,`${quien%2?'Rojo':'Azul'}${lab2?quien>1?' 2':' 1':''}: ${y?y.n:(DEX[e]||{}).n||''}`);
 html(N.rol,lab2?`<button data-e="ata" aria-pressed="${labSide===quien}">${ic('seguir','currentColor',2)}Ataca</button><button data-e="rec" aria-pressed="${mons.length>1&&labObjI()===quien}"${labSide===quien?' disabled':''}>${co('mira',1)}Recibe</button>`:'');
 html(N.fos,n>1?F.map(f=>`<button class="lb-fo" data-v="${f.v}" aria-pressed="${!!f.act}" title="${nomForma(f,t)}"><img alt="" loading="lazy" src="${f.img}" onerror="this.onerror=null;this.src='${SPR+e}.png'"><b>${nomForma(f,t)}</b></button>`).join(''):'');listaP()}
// Con una ventana delante, lo de detrás no se puede tocar ni con el teclado
function inertes(){const pk=quien>=0,todo=hoja||pk&&MOVIL.matches&&!GIRADO.matches;for(const e of[N.pan,N.pes])e.inert=hoja||pk;for(const e of[N.cab,N.man,CW])e.inert=todo}
const nomForma=(f,t)=>nombreForma(f.n)||(f.def||f.n===TY[t.split('~')[0]].apiN&&!f.cos?'Normal':bonito(f.n));
function abrePk(i){quien=quien===i?-1:i;if(buscando)busca(false);FP.q='';pintaPk();if(quien>=0){const k=LP.L.findIndex(d=>d.id===Selec.especie(labPk[quien]));if(k>=0&&!buscando){while(LP.n<=k&&LP.n<LP.L.length)mas(LP);const e=N.gp.children[k];if(e)e.scrollIntoView({block:'center'})}}}
async function ponPk(k,sigue){const i=quien;if(i<0)return;if(buscando)busca(false);if(!sigue)quien=-1;dice('Cargando…','a');await labPon(i,k);pinta()}

// ---------- Lo que se toca ----------
const HACE={sale(){if(quien>=0)abrePk(quien);labSale()},ajustes:()=>Ajustes.abre('general'),turno(){labTurno();ya()},vel(){spd=spd===1?.5:spd===.5?.25:1;pinta()},auto(){labAuto=!labAuto;pinta()},
 lanza(){if(!lab){if(labFallo)labStart();return}if(!labMv)return dice('Elige primero un ataque','r');if(paused)pausa(false);ya()},pausa:()=>pausa(),paso(){if(!lab)return;paused=true;step(PASO);pintaPausa()},
 buscar:()=>busca(true),buscarpk:()=>busca(true),nobuscar:()=>busca(false),filtros(){hoja=!hoja;clase(N.hoja,'on',hoja);inertes();listaA()},limpia(){Object.assign(FA,{ty:'',cat:'',cl:'',so:'nom'});listaA()},nohueco(){hueco=-1;ve('choques')},
 choca(){if(paused)pausa(false);if(!labMv)return elige(lado());labChoca()},azar(){if(paused)pausa(false);ChoqueAzar.nuevo()},repite:()=>ChoqueAzar.repite(!ChoqueAzar.fijo),
 campo:()=>EligeCampo.abre(),repara(){Terreno.limpia();dice('El campo está como nuevo')},dos(){ponLab2(!lab2)},pixel(){const v=!Ajustes.valor('pixel');for(const k of PX)Ajustes.pon(k,v);pinta()},
 cierrapk(){abrePk(quien)},azarpk(){const L=especies().length?especies():DEX.filter(Boolean);ponPk('p'+L[Math.random()*L.length|0].id,true)},antes:()=>region(-1),despues:()=>region(1)};
const ya=()=>{calla();if(labMv)labYa();pinta()};
const region=d=>{FP.reg=REGS[(REGS.indexOf(FP.reg)+d+REGS.length)%REGS.length];listaP()};
function ve(p){pag=p;if(p!=='ataques')hueco=-1;if(hoja)HACE.filtros();pinta()}
function elige(s){hueco=s;pag='ataques';pinta()}
async function ataque(k){if(buscando)busca(false);if(paused)pausa(false);calla();
 if(hueco<0)return labPrueba(k);const s=hueco,v=await labMove(k);hueco=-1;pag='choques';if(v){ChoqueAzar.para();if(s===lado())labMv=v;else labMv2=v;if(labMv)labChoca()}pinta()}
function toca(e){if(!visible())return;if(e.target===N.hoja)return HACE.filtros();const b=e.target.closest('button');if(!b||b.disabled||!b.closest('.lb'))return;const d=b.dataset;
 if(d.k)HACE[d.k]();else if(d.a)ataque(d.a);else if(d.p)abrePk(+d.p);else if(d.g)ve(d.g);else if(d.o){orig=d.o;listaA()}
 else if(d.f){const[k,v]=d.f.split(':');FA[k]=FA[k]!==v?v:k==='so'?'nom':'';listaA()}
 else if(d.h)elige(+d.h);else if(d.c){const[l,c]=d.c.split(':');ChoqueAzar.elige({[l]:c})}else if(d.t!=null)ChoqueAzar.elige({cat:d.t})
 else if(d.r){if(paused)pausa(false);calla();LabTransf.haz(d.r)}else if(d.y)LabTransf.tipo=d.y
 else if(d.i)ponPk('p'+d.i);else if(d.v){const[k,x]=d.v.split(/:(.+)/),t=labPk[quien].split('~')[0];ponPk(k==='v'?'p'+x:t+'~'+x,true)}else if(d.e){if(d.e==='ata')labTurno(quien);else{labTg=quien;labPinta()}pintaPk()}}
// Teclado: la barra espaciadora lanza, Escape cierra lo que haya abierto y al escribir una letra se busca
addEventListener('keydown',e=>{if(!visible()||!N||document.querySelector('#aj.on,#cps.on')||/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName))return;
 if(e.key==='Escape'){if(hoja)HACE.filtros();else if(buscando)busca(false);else if(quien>=0)abrePk(quien);else if(hueco>=0)HACE.nohueco();else if(paused)pausa(false);return}
 if(e.code==='Space'){if(MEGA_ANIM||document.activeElement.closest&&document.activeElement.closest('button'))return;e.preventDefault();if(!e.repeat)HACE.lanza();return}
 if(!hoja&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\p{L}\d]$/u.test(e.key)){if(quien<0&&pag!=='ataques')ve('ataques');busca(true)}});

// ---------- Pintar ----------
function pinta(){if(!visible()||!N)return;G.dataset.pag=pag;clase(G,'lb-esc',!!MEGA_ANIM);for(const e of N.pes.children){const v=e.dataset.g===pag;e.setAttribute('aria-selected',v)}for(const e of N.pan.children)if(e.dataset.p)e.hidden=e.dataset.p!==pag;
 pintaMandos();pintaPausa();({ataques:listaA,choques:pintaChoques,formas:pintaFormas,campo:pintaCampo})[pag]();pintaPk();guia()}
labPinta=pinta;labDice=dice;
// Al entrar y al salir
let dentro=false;function revisa(){const v=visible();if(v===dentro)return;dentro=v;if(v){if(!N)monta();mide();pinta()}else{if(document.body.dataset.modo==='simulador')Consola.letra='';if(N){quien=-1;hueco=-1;hoja=false;N.hoja.classList.remove('on');if(buscando)busca(false);calla();for(const e of[N.pan,N.pes,N.cab,N.man,CW])e.inert=false}}pintaBarra()}
for(const e of[G,document.body])new MutationObserver(revisa).observe(e,{attributes:true,attributeFilter:['class','data-modo','style']});
MOVIL.addEventListener&&MOVIL.addEventListener('change',()=>pinta());
return{visible,pinta,dice,get pag(){return pag}};
})();
