// AJUSTES DEL JUEGO: el botón del engranaje, que está en todos los modos, abre una ventana con pestañas (General, Sonido, Rendimiento y una por cada modo de MODOS, menu-modos.js).
// Va justo ANTES de principal.js. Lo elegido se guarda en el navegador. Si hay un combate en marcha, se pausa mientras la ventana está abierta.
// Para añadir un ajuste, desde cualquier archivo que se cargue después (o aquí abajo):
//   Ajustes.añade('gacha',{id:'saltar-tiradas',n:'Saltar animaciones',d:'Explicación corta',tipo:'si',def:false,pon:v=>{…}});
//   · pestaña: 'general', 'sonido', 'rendimiento' o el id de un modo. Un modo sin ajustes lo dice y enseña su dibujo.
//   · tipo 'si' = interruptor; tipo 'lista' = varios botones, con op:{clave:'Texto',…}.
//   · tipo 'accion' = un botón (con el texto de boton, si no "Abrir") que cierra la ventana y llama a pon().
//   · si el nombre empieza por 🧪 es algo para probar el juego (sale con el frasco dibujado)
//   · pon(v) aplica el valor (también al arrancar). Con lee() el valor lo guarda otro archivo: no se guarda aquí.
const Ajustes=(()=>{
const CLAVE='ajustes-v1',L=[];let G={},abierto=false,pest='general',pausado=false,foco=null;
try{G=JSON.parse(localStorage.getItem(CLAVE)||'{}')||{}}catch(e){}
const busca=id=>L.find(a=>a.id===id);
const valor=id=>{const a=busca(id);if(!a)return;if(a.lee)return a.lee();const v=G[id];return v===undefined||(a.tipo==='lista'&&!(v in a.op))?a.def:v};
function pon(id,v){const a=busca(id);if(!a)return;if(!a.lee){G[id]=v;try{localStorage.setItem(CLAVE,JSON.stringify(G))}catch(e){}}a.pon(v);avisa()}
const oyen=[];function avisa(){for(const f of oyen)f();if(abierto)pinta()}
function añade(p,a){a.p=p;L.push(a);if(!a.lee&&a.tipo!=='accion')a.pon(valor(a.id));if(abierto)pinta()}

// ---- La ventana (su aspecto está en css/ajustes.css) ----
// El icono de cada pestaña, en pixel art. Una pestaña nueva sin dibujo lleva un mando
const I=(d,c)=>Pixel.dib(d,{k:'#1d1530',w:'#ffffff',...c}),ICONO={general:Pixel.ajustes,
sonido:I(`....ww......b.
 ...www...b..b.
 wwwwww.b..b..b
 wwwwww..b.b..b
 wwwwww..b.b..b
 wwwwww.b..b..b
 ...www...b..b.
 ....ww......b.`,{b:'#9fd0ff'}),
rendimiento:I(`.....yyyy.
 ....yyyy..
 ...yyyy...
 ..yyyy....
 .yyyyyyyy.
 yyyyyyyy..
 ....yyy...
 ...yyy....
 ..yyy.....
 .yyo......
 .yo.......
 .o........`,{y:'#ffd23f',o:'#e8971f'}),
herramientas:I(`.ww....ww.
 ww......ws
 ww......ws
 www....wws
 .wwwwwwws.
 ..wwwwws..
 ...wwws...
 ...wwws...
 ...wwws...
 ...wwws...
 ...wkws...
 ...wwws...
 ....ws....`,{w:'#e6ebfa',s:'#a3aed0'}),
simulador:I(`...x......x...
 ....x....x....
 .kkkkkkkkkkkk.
 kggwggggwgkokk
 kggwggggwgkkkk
 kgrrrwwbbbkokk
 kgrrrwwbbbkkkk
 kggwggggwgkkkk
 kggwggggwgkkkk
 .kkkkkkkkkkkk.
 ..kk......kk..`,{x:'#e9e2ff',g:'#5fc24a',r:'#ff7a3c',b:'#4f9bff',o:'#ffd23f'}),
gacha:I(`....kkkkk....
 ..kkpppppkk..
 .kppwwppppPk.
 .kpwwpppppPk.
 kppwpppppppPk
 kpppppppppPPk
 kkkkkkkkkkkkk
 kwwwwwwwwwwsk
 kwwwwwwwwwssk
 .kwwwwwwwssk.
 .kwwwwwwsssk.
 ..kksssskkk..
 ....kkkkk....`,{p:'#ff7fc0',P:'#d14c96',s:'#c3b8e6'}),
aventura:I(`kkkkkkkkkkkkkkk
 kobbbbgggbbbbok
 kobbggggggbbbok
 kobgggrgggggbok
 kobggggdggggbok
 kobbgggdddggbok
 kobbbggbbdggbok
 kobbbbbbbggbbok
 kobbbbbbbbbbbok
 kkkkkkkkkkkkkkk`,{o:'#a8693a',b:'#6fd0f5',g:'#7ccb4e',r:'#ff4d4d',d:'#fff6de'}),
mazmorra:I(`kkkkkkkkkkkkkkk
 kssssssssssssSk
 ksskkkkkkkkksSk
 kskkkyyyyykkkSk
 kskkkkkkkkkkkSk
 kskkooooooookSk
 kskkkkkkkkkkkSk
 kskrrrrrrrrrkSk
 kskkkkkkkkkkkSk
 kskmmmmmmmmmkSk
 kkkkkkkkkkkkkkk`,{s:'#b9c2e6',S:'#7f8ac0',y:'#ffe27a',o:'#f0a24a',r:'#c96f5a',m:'#8a5470'}),
idle:I(`..kkkk....kkkk..
 .kggggk..kggggk.
 kggggggkkggggggk
 kggkkgggggGkkGGk
 kggkkkgggGkkkGGk
 kggkkgggGGGkkGGk
 kGgggggkkGGGGGGk
 .kGGGGk..kGGGGk.
 ..kkkk....kkkk..`,{g:'#a5f07a',G:'#5fb53c'}),
torres:I(`kkkk.kkkk.kkkk
 krrk.krrk.krRk
 krrkkkrrkkkrRk
 krrrrrrrrrrrRk
 kkkkkkkkkkkkkk
 .kwwwwwwwwwsk.
 .kwwwkkkkwwsk.
 .kwwwkkkkwwsk.
 .kwwwkkkkwwsk.
 .kwwwwwwwwwsk.
 kwwwwwwwwwwssk
 kwwwwwwwwwsssk
 kkkkkkkkkkkkkk`,{r:'#ff6b78',R:'#c4304f',s:'#c3b8e6'})};
const COL=['#6a57b8','#a797ec','#45367f'];   // el color de las pestañas que no son de un modo; las de un modo llevan el suyo
const f=document.createElement('div');f.id='aj';f.innerHTML=`<div class="v" role="dialog" aria-modal="true" aria-label="Ajustes"><div class="c">Ajustes<button class="r" data-x="1" aria-label="Cerrar">${Pixel.x}</button></div><div class="t" role="tablist"></div><div class="q"></div></div>`;
document.body.append(f);

const pestañas=()=>[{id:'general',nombre:'General'},{id:'sonido',nombre:'Sonido'},{id:'rendimiento',nombre:'Rendimiento'},...(typeof MODOS!=='undefined'?MODOS:[]),...(L.some(a=>a.p==='herramientas')?[{id:'herramientas',nombre:'Herramientas'}]:[])];
const icono=t=>ICONO[t.id]||Pixel.ic('mando'),tono=t=>{const[a,b,c]=t.col||COL;return`--a:${a};--b:${b};--c:${c}`};
// Lo que lleva 🧪 delante es para probar el juego: se enseña con el frasco dibujado
const nombre=a=>/^🧪/.test(a.n)?Pixel.frasco+a.n.replace(/^🧪\s*/,''):a.n;
// Las opciones en el orden en que están escritas; si son números, de menor a mayor (JavaScript pone los enteros delante y x0,5 salía al final)
const OP=a=>{const E=Object.entries(a.op);return E.every(([c])=>c!==''&&!isNaN(c))?E.sort((x,y)=>x[0]-y[0]):E};
function control(a){const v=valor(a.id),s=a.n.replace(/^🧪\s*/,'');
 if(a.tipo==='accion'){const t=a.boton||'Abrir';return`<button class="r ${t==='Borrar'?'mal':''}" data-a="${a.id}" aria-label="${t}: ${s}">${t}</button>`}
 if(a.tipo==='si')return`<button class="si" role="switch" aria-checked="${!!v}" aria-label="${s}" data-a="${a.id}"><i></i><span>${v?'Sí':'No'}</span></button>`;
 const O=OP(a);return`<div class="o${O.length===4&&O.map(o=>o[1]).join('').length>22?' dos':''}" role="group" aria-label="${s}">${O.map(([c,n])=>`<button aria-pressed="${c===v}" data-a="${a.id}" data-v="${c}">${n}</button>`).join('')}</div>`}
function pinta(){const T_=pestañas();if(!T_.some(t=>t.id===pest))pest='general';const yo=T_.find(t=>t.id===pest),act=document.activeElement&&f.contains(document.activeElement)?document.activeElement.dataset:null,k=act&&JSON.stringify(act);
 f.querySelector('.t').innerHTML=T_.map(t=>`<button role="tab" data-p="${t.id}" aria-selected="${t.id===pest}" title="${t.nombre}" style="${tono(t)}">${icono(t)}<span>${t.nombre}</span></button>`).join('');
 const A=L.filter(a=>a.p===pest);
 f.querySelector('.q').innerHTML=`<div class="s" role="heading" aria-level="3" style="${tono(yo)}">${icono(yo)}${yo.nombre}</div>`+(A.map(a=>`<div class="a${a.tipo==='lista'?' li':''}"><div><b>${nombre(a)}</b><small>${a.d||''}</small></div>${control(a)}</div>`).join('')||
  `<div class="p">${yo.dib?`<img alt="" src="${asset(yo.dib)}">`:''}Este modo todavía no tiene ajustes propios</div>`);
 if(k){const e=[...f.querySelectorAll('button')].find(e=>JSON.stringify(e.dataset)===k);if(e)e.focus({preventScroll:true})}}
function abre(p){if(abierto)return;abierto=true;foco=document.activeElement;pest=p||document.body.dataset.modo||'general';
 pausado=inGame&&!paused&&!over||inGame&&!paused&&!!lab;if(pausado)paused=true;
 f.classList.add('on');pinta();const s=f.querySelector('.t [aria-selected=true]');if(s){s.focus();s.scrollIntoView({block:'nearest',inline:'center'})}}
const va=p=>{pest=p;pinta();f.querySelector('.q').scrollTop=0};   // cada pestaña empieza por arriba
function cierra(){if(!abierto)return;abierto=false;f.classList.remove('on');if(pausado)paused=false;pausado=false;if(foco&&foco.focus)foco.focus()}
f.onclick=e=>{const x=e.target.closest('button');if(e.target===f||(x&&x.dataset.x))return cierra();if(!x)return;
 if(x.dataset.p){va(x.dataset.p)}else if(x.dataset.a){const a=busca(x.dataset.a);if(a.tipo==='accion'){cierra();a.pon();return}pon(a.id,a.tipo==='si'?!valor(a.id):x.dataset.v)}};
// Con la ventana abierta el teclado es solo suyo (si no, las flechas moverían al Pokémon o al de la mazmorra)
addEventListener('keydown',e=>{if(!abierto)return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();cierra()}
 else if(/^Arrow/.test(e.key)&&document.activeElement&&document.activeElement.dataset.p){e.preventDefault();const T_=pestañas(),i=T_.findIndex(t=>t.id===pest)+(/Right|Down/.test(e.key)?1:-1);va(T_[(i+T_.length)%T_.length].id);f.querySelector('.t [aria-selected=true]').focus()}
 else if(e.key==='Tab'){const B=[...f.querySelectorAll('button')],i=B.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===B.length-1||i<0){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
return{añade,valor,pon,abre,cierra,alCambiar:g=>oyen.push(g)};
})();

// ---- General ----
// Estilo píxel: un interruptor por tipo de animación
const PIXELES={pixel:['Píxel: ataques normales','Los ataques se ven en pixel art, como el campo y los Pokémon. Mundo Misterioso ya tiene el suyo y no cambia.'],
 max:['Píxel: Maxiataques y Gigamax','Las escenas de los ataques de un Pokémon dinamaxizado.'],z:['Píxel: movimientos Z','La escena del cristal Z y la del ataque.'],
 transf:['Píxel: transformaciones','Mega, Tera, Dinamax, Gigamax y cambios de forma.']};
for(const [k,[n,d]] of Object.entries(PIXELES))Ajustes.añade('general',{id:k==='pixel'?k:'px-'+k,n,d,tipo:'si',def:true,pon:v=>{ESTILO[k]=!!v}});
Ajustes.añade('general',{id:'calidad',n:'Calidad gráfica',d:'En Automática el juego la baja solo si el aparato va justo. Baja quita el resplandor.',tipo:'lista',op:{auto:'Automática',alta:'Alta',media:'Media',baja:'Baja'},def:'auto',pon:ponCalidad});
Ajustes.añade('general',{id:'brillo',n:'Brillo de los ataques',d:'Cuánto deslumbran los golpes y las explosiones.',tipo:'lista',op:{bajo:'Bajo',medio:'Medio',alto:'Alto'},def:'medio',pon:ponBrillo});
Ajustes.añade('general',{id:'temblor',n:'Temblor de pantalla',d:'Cuánto se mueve el campo con los golpes fuertes.',tipo:'lista',op:{nada:'Nada',suave:'Suave',normal:'Normal'},def:'normal',pon:v=>{ESTILO.temblor=v}});
// ---- Rendimiento y velocidad: para todos los modos (las opciones están en js/combate/modo-ligero.js) ----
{const R=(id,o)=>Ajustes.añade('rendimiento',{id:'r-'+id,...o,pon:v=>ponRendi(id,o.num?+v:v)});
 // Perfiles: rellenan todas las opciones de abajo de una vez (menos la velocidad)
 const P={completo:{escenas:'completas',escZ:'completas',escMax:'completas',entradas:false,carteles:true,textos:true,particulas:'todas',destrozos:true,restos:true,fogonazos:true,fps:'0'}};
 P.rapido={...P.completo,escenas:'saltar',escZ:'saltar',escMax:'saltar',entradas:true,carteles:false};
 P.ahorro={...P.rapido,particulas:'pocas',destrozos:false,restos:false,fogonazos:false,fps:'30'};
 Ajustes.añade('rendimiento',{id:'r-perfil',n:'Perfil',d:'Cambia de golpe las opciones de abajo. Después puedes retocar cada una.',tipo:'lista',op:{completo:'Completo',rapido:'Rápido',ahorro:'Ahorro'},
  lee:()=>Object.keys(P).find(p=>Object.entries(P[p]).every(([k,v])=>Ajustes.valor('r-'+k)===v))||'',pon:p=>{for(const [k,v] of Object.entries(P[p]))Ajustes.pon('r-'+k,v)}});
 R('vel',{n:'Velocidad de los combates',d:'Acelera todo por igual, sin cambiar quién gana. El modo Idle tiene la suya.',tipo:'lista',op:{'0.5':'x0,5','1':'x1','2':'x2','3':'x3'},def:'1',num:1});
 R('escenas',{n:'Escenas de transformación',d:'Mega, Tera, Dinamax y cambios de forma. Al saltarlas, la transformación se hace igual.',tipo:'lista',op:{completas:'Enteras',rapidas:'Rápidas',saltar:'Saltar'},def:'completas'});
 {const d=Ajustes.valor('r-escenas');   // quien ya tuviera las escenas rápidas o saltadas las conserva así también en los ataques
 R('escZ',{n:'Movimientos Z',d:'La escena de cada movimiento Z. Al saltarla solo sale el nombre del ataque y llega el golpe.',tipo:'lista',op:{completas:'Enteros',rapidas:'Rápidos',saltar:'Saltar'},def:d});
 R('escMax',{n:'Maxiataques y Gigamax',d:'«Solo el primero»: ves entero el primer ataque de cada Dinamax y los demás, solo su nombre y el golpe.',tipo:'lista',op:{completas:'Enteros',primera:'Solo el primero',rapidas:'Rápidos',saltar:'Saltar'},def:d})}
 R('entradas',{n:'Entradas rápidas',d:'Menos espera al salir un Pokémon y entre relevos.',tipo:'si',def:false});
 R('carteles',{n:'Carteles',d:'«¡A luchar!», «¡K.O.!», nombres de ataque en grande y aros de aviso.',tipo:'si',def:true});
 R('textos',{n:'Números y textos',d:'Daño, «Súper eficaz», fallos y estados sobre los Pokémon.',tipo:'si',def:true});
 R('particulas',{n:'Partículas',d:'Chispas, humo y trozos que sueltan los ataques.',tipo:'lista',op:{todas:'Todas',menos:'Menos',pocas:'Pocas'},def:'todas'});
 R('destrozos',{n:'Suelo que se rompe',d:'Cráteres, grietas y árboles destrozados.',tipo:'si',def:true});
 R('restos',{n:'Restos de los ataques',d:'Fuego, hielo o charcos que se quedan en el campo.',tipo:'si',def:true});
 R('fogonazos',{n:'Fogonazos',d:'Destellos de los golpes fuertes a pantalla completa.',tipo:'si',def:true});
 R('fps',{n:'Fotogramas por segundo',d:'Con 30 se gasta menos batería. En el modo Idle nunca pasa de 60.',tipo:'lista',op:{'0':'Sin tope','60':'60','30':'30'},def:'0',num:1});
 // El botón de velocidad del simulador es el mismo ajuste; el laboratorio lleva la suya (empieza en x1: labEntra, en laboratorio.js)
 $('#bar').addEventListener('click',e=>{if(e.target.id==='sp')Ajustes.pon('r-vel',String(spd))})}
// ---- Idle ----
Ajustes.añade('idle',{id:'idle-vel',n:'Velocidad en las rutas',d:'Se recuerda la última que elijas.',tipo:'lista',op:{'1':'x1','2':'x2','3':'x3'},def:'1',pon:v=>ModoIdle.ajusta('vel',+v)});
Ajustes.añade('idle',{id:'idle-transf',n:'Transformaciones en las rutas',d:'Megaevoluciones, Tera y Dinamax también contra los salvajes, si ya tienes con qué. Los combates duran más.',tipo:'si',def:false,pon:v=>ModoIdle.ajusta('transf',!!v)});
Ajustes.añade('idle',{id:'idle-ligero',n:'Modo ligero',d:'Todo al mínimo solo en las rutas, por encima de lo elegido en Rendimiento. Para dejarlo de fondo o para móviles justos.',tipo:'si',def:false,pon:v=>ModoIdle.ajusta('ligero',!!v)});
{const S=(k,def,n,d)=>Ajustes.añade('idle',{id:'idle-'+k,n,d,tipo:'si',def,pon:v=>ModoIdle.ajusta(k,!!v)}),A=(k,boton,n,d)=>Ajustes.añade('idle',{id:'idle-'+k,n,d,boton,tipo:'accion',pon:()=>ModoIdle.accion(k)});
 S('evo',true,'Evolucionar solos','Al llegar al nivel, si aún no tienes al siguiente. Las evoluciones con objeto las eliges siempre tú.');
 S('escena',true,'Escena al evolucionar','El combate espera unos segundos para verla.');
 S('bola',true,'Poké Ball al atrapar','Se ve la bola cuando atrapas a un salvaje.');
 Ajustes.añade('idle',{id:'idle-papel',n:'Papel del cuaderno',d:'Con «Según la hora», se pone oscuro por la noche.',tipo:'lista',op:{hora:'Según la hora',claro:'Claro',oscuro:'Oscuro'},def:'hora',pon:v=>ModoIdle.ajusta('papel',v)});
 S('luz',false,'No apagar la pantalla','Mientras estés en este modo. Si se apaga no pierdes nada: cuenta como tiempo fuera.');
 A('copia','Guardar copia','Copia de la partida','Descarga un archivo con tu partida, para tenerla a salvo o llevarla a otro aparato.');
 A('recupera','Elegir archivo','Recuperar una copia','Sustituye la partida de este aparato por la del archivo.');
 A('borra','Borrar','Empezar de cero','Borra la partida del modo Idle. Los demás modos no se tocan.');
 // Para probar el modo sin esperar: cuando esté equilibrado se pueden borrar estas tres líneas
 S('xp10',false,'🧪 Experiencia x10','Para probar gimnasios y evoluciones sin esperar.');
 A('hora','Adelantar','🧪 Una hora fuera','Como si hubieras cerrado el juego una hora.');
 A('dinero','Sumar','🧪 50.000 de dinero','Para probar la tienda.')}
// ---- Gacha ----
Ajustes.añade('gacha',{id:'gacha-tirada',n:'Animación de las tiradas',d:'«Rápida»: se gira la manivela y se abren todas a la vez. Siempre se puede saltar.',tipo:'lista',op:{entera:'Entera',rapida:'Rápida',no:'Ninguna'},def:matchMedia('(prefers-reduced-motion:reduce)').matches?'no':'entera',pon:()=>{}});   // quien tiene puesto «Reducir movimiento» en su móvil empieza sin ella
// Para probar sin esperar: cuando esté equilibrado se pueden borrar estas líneas
for(const[k,boton,n,d]of[['ver','Ver','🧪 Ver una tirada','Diez cápsulas de ejemplo, de todas las rarezas. No gasta ni da nada.'],['objetos','Dar','🧪 Pokécoin, caramelos y piedras','30 Pokécoin y un puñado de objetos.'],['evo','Dar','🧪 Cartas para evolucionar','Quince cartas de prueba y los objetos que piden.'],['fusion','Dar','🧪 Cartas para fusionar','Copias de Charmander, Eevee y Ralts.'],['hab','Dar','🧪 Cartas con habilidad y objeto','Tres cartas ya equipadas.'],['tr','Dar','🧪 Cartas Mega, Giga y Tera','Seis cartas que se transforman, al nivel 45.'],['fecha','Cambiar','🧪 Fecha de prueba','Para ver el premio diario, las misiones y las celebraciones de otros días.']])
 Ajustes.añade('gacha',{id:'gacha-'+k,n,d,boton,tipo:'accion',pon:()=>Gacha.prueba(k)});
// ---- Duelo de Torres ----
// Mundo Misterioso
Ajustes.añade('aventura',{id:'av-escenas',n:'Escenas',d:'La presentación de cada combate, el lanzamiento de la Poké Ball y las evoluciones. Siempre se pueden adelantar tocando.',tipo:'lista',op:{entera:'Enteras',rapida:'Rápidas'},def:'entera',pon:()=>{}});
Ajustes.añade('aventura',{id:'av-manual',n:'Control manual',d:'En los combates, manejas tú al Pokémon. Es el mismo ajuste del Simulador.',tipo:'si',lee:()=>modoManual,pon:v=>ponManual(v)});
Ajustes.añade('aventura',{id:'av-claves',n:'🧪 Objetos clave',d:'La Megapulsera, el Orbe Teracristal, la Maximuñequera y todas las megapiedras para esta partida. Sin esto no se consiguen: llegarán con Kalos, Galar y Paldea.',boton:'Dar',tipo:'accion',pon:()=>ModoAventura.prueba()});
Ajustes.añade('mazmorra',{id:'md-zoom',n:'Tamaño del mapa',d:'De cerca se ven menos casillas y más grandes.',tipo:'lista',op:{cerca:'Cerca',normal:'Normal',lejos:'Lejos'},def:'normal',pon:()=>{}});
Ajustes.añade('mazmorra',{id:'md-casillas',n:'Casillas siempre a la vista',d:'Dibuja la cuadrícula y a quién llegan tus ataques. En el ordenador también se quita y se pone con la G.',tipo:'si',def:false,pon:v=>ExpedicionMD.casillas(!!v)});
Ajustes.añade('mazmorra',{id:'md-niebla',n:'Niebla',d:'Los rivales, los objetos y la escalera no aparecen hasta que llegas. En los pasillos ves lo que tienes cerca y cada sala se aclara al entrar.',tipo:'si',def:true,pon:v=>ExpedicionMD.ponNiebla(!!v)});
Ajustes.añade('mazmorra',{id:'md-vivo',n:'Decorado animado',d:'La niebla, el agua, los rayos y las luces se mueven. Con la calidad gráfica en Baja, se quedan quietos.',tipo:'si',def:true,pon:()=>{}});
Ajustes.alCambiar(()=>ExpedicionMD.decorado());   // también al cambiar la calidad gráfica
Ajustes.añade('mazmorra',{id:'md-test',n:'🧪 Test de personalidad',d:'El que sale al empezar una partida. Puedes hacerlo las veces que quieras: la tuya no cambia.',boton:'Hacer',tipo:'accion',pon:()=>ModoMazmorra.prueba('test')});
Ajustes.añade('mazmorra',{id:'md-rango',n:'🧪 Subir de rango',d:'Tu equipo pasa al siguiente rango del gremio.',boton:'Subir',tipo:'accion',pon:()=>ModoMazmorra.prueba('rango')});
Ajustes.añade('torres',{id:'torres-num',n:'Números de daño',d:'El daño de cada golpe y la vida de las torres. En amarillo, los que son eficaces.',tipo:'si',def:true,pon:v=>ModoTorres.ajusta('num',!!v)});
// Para probar sin esperar: cuando esté equilibrado se pueden borrar las dos primeras
for(const[k,boton,n,d]of[['copas','Sumar','🧪 200 copas y 500 monedas','Para llegar antes a otras arenas.'],['bolas','Dar','🧪 Cinco Poké Balls','De tu arena actual, para probar los sorteos.'],['borra','Borrar','Empezar de cero','Borra tu colección, tus copas y tus monedas de este modo.']])
 Ajustes.añade('torres',{id:'torres-'+k,n,d,boton,tipo:'accion',pon:()=>{if(k!=='borra'||confirm('¿Borrar toda tu partida de Duelo de Torres?'))ModoTorres.prueba(k)}});
// ---- Simulador (los guardan sus propios archivos: manual.js y dobles-simulador.js) ----
Ajustes.añade('simulador',{id:'manual',n:'Control manual',d:'Manejas tú al Pokémon azul. También vale en los combates de la aventura.',tipo:'si',lee:()=>modoManual,pon:v=>ponManual(v)});
Ajustes.añade('simulador',{id:'dobles',n:'Combates 2 contra 2',d:'Cada equipo necesita al menos 2 Pokémon. Se aplica en el próximo combate.',tipo:'si',lee:()=>modoDobles,pon:v=>ponDobles(!!v)});
Ajustes.añade('simulador',{id:'campo',n:'Campo de batalla',d:'Al azar o siempre el mismo. Vale también para los eventos del gacha.',tipo:'accion',boton:'Elegir',pon:()=>EligeCampo.abre()});
// ---- Herramientas de desarrollo (js/gacha/herramienta-*.js) ----
// Cada una crea su botón flotante; aquí se recogen todos en una pestaña para que no estorben. Al acabar el juego basta con borrar esos archivos y sus
// <script> de index.html: la pestaña desaparece sola cuando no queda ninguna.
{const D={Kits:'Kits de ataques por arquetipo y ranking de los más usados.',Rareza:'Rareza de cada especie según su línea evolutiva.',Banners:'Crea y simula el banner inicial.',Evoluciones:'Todas las líneas evolutivas y sus requisitos.','Géneros':'Proporción de géneros de cada especie.',
 Experiencia:'Grupo de experiencia de cada especie.',Ataques:'Qué ataques faltan por hacer en el juego.',Habilidades:'Qué habilidades y objetos faltan por hacer.',Megas:'Busca las Megas y megapiedras de la PokéAPI.'};
 for(const b of [...document.querySelectorAll('body>button')])if(b.style.position==='fixed'&&b.style.zIndex==='9998'){const n=b.textContent.trim(),k=n.replace(/^\S+\s+/,'');b.remove();Ajustes.añade('herramientas',{id:'h-'+k,n:k,d:D[k]||'',tipo:'accion',pon:()=>b.click()})}}
