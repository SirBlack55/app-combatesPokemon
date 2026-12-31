// AJUSTES DEL JUEGO: botón ⚙️ visible en todos los modos que abre una ventana con pestañas (General y una por cada modo de MODOS, menu-modos.js).
// Va justo ANTES de principal.js. Lo elegido se guarda en el navegador. Si hay un combate en marcha, se pausa mientras la ventana está abierta.
// Para añadir un ajuste, desde cualquier archivo que se cargue después (o aquí abajo):
//   Ajustes.añade('gacha',{id:'saltar-tiradas',n:'Saltar animaciones',d:'Explicación corta',tipo:'si',def:false,pon:v=>{…}});
//   · pestaña: 'general', 'sonido', 'rendimiento' o el id de un modo. Una pestaña sin ajustes enseña "Próximamente".
//   · tipo 'si' = interruptor; tipo 'lista' = varios botones, con op:{clave:'Texto',…}.
//   · tipo 'accion' = un botón (con el texto de boton, si no "Abrir") que cierra la ventana y llama a pon().
//   · pon(v) aplica el valor (también al arrancar). Con lee() el valor lo guarda otro archivo: no se guarda aquí.
const Ajustes=(()=>{
const CLAVE='ajustes-v1',L=[];let G={},abierto=false,pest='general',pausado=false,foco=null;
try{G=JSON.parse(localStorage.getItem(CLAVE)||'{}')||{}}catch(e){}
const busca=id=>L.find(a=>a.id===id);
const valor=id=>{const a=busca(id);if(!a)return;if(a.lee)return a.lee();const v=G[id];return v===undefined||(a.tipo==='lista'&&!(v in a.op))?a.def:v};
function pon(id,v){const a=busca(id);if(!a)return;if(!a.lee){G[id]=v;try{localStorage.setItem(CLAVE,JSON.stringify(G))}catch(e){}}a.pon(v);avisa()}
const oyen=[];function avisa(){for(const f of oyen)f();if(abierto)pinta()}
function añade(p,a){a.p=p;L.push(a);if(!a.lee&&a.tipo!=='accion')a.pon(valor(a.id));if(abierto)pinta()}

document.head.append(Object.assign(document.createElement('style'),{textContent:`
 main{padding-bottom:66px}
 #aj-b{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9990;width:44px;height:44px;padding:0;border-radius:50%;font-size:21px;line-height:1;opacity:.92}
 #aj{position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(2,6,23,.72)}#aj.on{display:flex}
 #aj .v{width:100%;max-width:660px;max-height:min(86vh,640px);display:flex;flex-direction:column;background:#0f172a;color:#e2e8f0;border:2px solid #475569;border-radius:14px;overflow:hidden}
 #aj .c{display:flex;align-items:center;justify-content:space-between;padding:10px 10px 10px 16px;font-size:18px;font-weight:800;background:#1e293b}
 #aj .c button{padding:6px 12px}
 #aj .t{display:flex;gap:6px;overflow-x:auto;padding:10px;border-bottom:2px solid #1e293b;flex:none}
 #aj .t button{white-space:nowrap;padding:8px 11px;font-size:13px}#aj .t button[aria-selected=true]{background:#7c3aed;border-color:#a78bfa;color:#fff}
 #aj .q{overflow:auto;padding:4px 16px 16px;min-height:230px}
 #aj .a{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 0;border-bottom:1px solid #1e293b}#aj .a:last-of-type{border:0}
 #aj .a>div:first-child{flex:1;min-width:190px}#aj .a b{display:block}#aj .a small{opacity:.75;line-height:1.4;display:block;margin-top:3px}
 #aj .o{display:flex;gap:4px}#aj .o button{padding:8px 11px;font-size:13px}#aj .o button[aria-pressed=true]{background:#7c3aed;border-color:#a78bfa;color:#fff}
 #aj .si{min-width:64px}#aj .si[aria-checked=true]{background:#15803d;border-color:#4ade80;color:#fff}
 #aj .p{text-align:center;padding:48px 10px;opacity:.75;font-size:17px;font-weight:700}#aj .p span{display:block;font-size:38px;margin-bottom:8px}
 #aj button:focus-visible,#aj-b:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}`}));
const b=document.createElement('button');b.id='aj-b';b.textContent='⚙️';b.title='Ajustes';b.setAttribute('aria-label','Ajustes');
const f=document.createElement('div');f.id='aj';f.innerHTML='<div class="v" role="dialog" aria-modal="true" aria-label="Ajustes"><div class="c">⚙️ Ajustes<button data-x="1" aria-label="Cerrar">✕</button></div><div class="t" role="tablist"></div><div class="q"></div></div>';
document.body.append(b,f);

const pestañas=()=>[{id:'general',icono:'🌍',nombre:'General'},{id:'sonido',icono:'🔊',nombre:'Sonido'},{id:'rendimiento',icono:'⚡',nombre:'Rendimiento'},...(typeof MODOS!=='undefined'?MODOS:[]),...(L.some(a=>a.p==='herramientas')?[{id:'herramientas',icono:'🛠️',nombre:'Herramientas'}]:[])];
function pinta(){const T_=pestañas();if(!T_.some(t=>t.id===pest))pest='general';const act=document.activeElement&&f.contains(document.activeElement)?document.activeElement.dataset:null,k=act&&JSON.stringify(act);
 f.querySelector('.t').innerHTML=T_.map(t=>`<button role="tab" data-p="${t.id}" aria-selected="${t.id===pest}">${t.icono} ${t.nombre}</button>`).join('');
 const A=L.filter(a=>a.p===pest);
 f.querySelector('.q').innerHTML=A.map(a=>{const v=valor(a.id);return`<div class="a"><div><b>${a.n}</b><small>${a.d||''}</small></div>`+(a.tipo==='accion'?`<button data-a="${a.id}" aria-label="${a.boton||'Abrir'}: ${a.n}">${a.boton||'Abrir'}</button>`:a.tipo==='si'?`<button class="si" role="switch" aria-checked="${!!v}" aria-label="${a.n}" data-a="${a.id}">${v?'Sí':'No'}</button>`:
  `<div class="o" role="group" aria-label="${a.n}">${Object.entries(a.op).map(([c,s])=>`<button aria-pressed="${c===v}" data-a="${a.id}" data-v="${c}">${s}</button>`).join('')}</div>`)+'</div>'}).join('')||'<div class="p"><span>🚧</span>Próximamente</div>';
 if(k){const e=[...f.querySelectorAll('button')].find(e=>JSON.stringify(e.dataset)===k);if(e)e.focus()}}
function abre(p){if(abierto)return;abierto=true;foco=document.activeElement;pest=p||document.body.dataset.modo||'general';
 pausado=inGame&&!paused&&!over||inGame&&!paused&&!!lab;if(pausado)paused=true;
 f.classList.add('on');pinta();const s=f.querySelector('.t [aria-selected=true]');if(s){s.focus();s.scrollIntoView({block:'nearest',inline:'center'})}}
function cierra(){if(!abierto)return;abierto=false;f.classList.remove('on');if(pausado)paused=false;pausado=false;if(foco&&foco.focus)foco.focus()}
b.onclick=()=>abre();
f.onclick=e=>{const x=e.target.closest('button');if(e.target===f||(x&&x.dataset.x))return cierra();if(!x)return;
 if(x.dataset.p){pest=x.dataset.p;pinta()}else if(x.dataset.a){const a=busca(x.dataset.a);if(a.tipo==='accion'){cierra();a.pon();return}pon(a.id,a.tipo==='si'?!valor(a.id):x.dataset.v)}};
// Con la ventana abierta el teclado es solo suyo (si no, las flechas moverían al Pokémon o al de la mazmorra)
addEventListener('keydown',e=>{if(!abierto)return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();cierra()}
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
 // El botón de velocidad del simulador es el mismo ajuste; el laboratorio lleva la suya (empieza en x1: ver equipos.js)
 $('#bar').addEventListener('click',e=>{if(e.target.id==='sp')Ajustes.pon('r-vel',String(spd))});
 $('#lex').addEventListener('click',()=>ponVelocidad(RENDI.vel))}
// ---- Idle ----
Ajustes.añade('idle',{id:'idle-vel',n:'Velocidad en las rutas',d:'Se recuerda la última que elijas.',tipo:'lista',op:{'1':'x1','2':'x2','3':'x3'},def:'1',pon:v=>ModoIdle.ajusta('vel',+v)});
Ajustes.añade('idle',{id:'idle-transf',n:'Transformaciones en las rutas',d:'Mega, Tera, Dinamax y movimientos Z contra salvajes. Los combates duran más.',tipo:'si',def:false,pon:v=>ModoIdle.ajusta('transf',!!v)});
Ajustes.añade('idle',{id:'idle-ligero',n:'Modo ligero',d:'Todo al mínimo solo en las rutas, por encima de lo elegido en Rendimiento. Para dejarlo de fondo o para móviles justos.',tipo:'si',def:false,pon:v=>ModoIdle.ajusta('ligero',!!v)});
{const S=(k,def,n,d)=>Ajustes.añade('idle',{id:'idle-'+k,n,d,tipo:'si',def,pon:v=>ModoIdle.ajusta(k,!!v)}),A=(k,boton,n,d)=>Ajustes.añade('idle',{id:'idle-'+k,n,d,boton,tipo:'accion',pon:()=>ModoIdle.accion(k)});
 S('evo',true,'Evolucionar solos','Al llegar al nivel, si aún no tienes al siguiente. Las evoluciones con objeto las eliges siempre tú.');
 S('escena',true,'Escena al evolucionar','El combate espera unos segundos para verla.');
 S('bola',true,'Poké Ball al atrapar','Se ve la bola cuando atrapas a un salvaje.');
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
for(const[k,boton,n,d]of[['ver','Ver','🧪 Ver una tirada','Diez cápsulas de ejemplo, de todas las rarezas. No gasta ni da nada.'],['objetos','Dar','🧪 Pokécoin, caramelos y piedras','30 Pokécoin y un puñado de objetos.'],['evo','Dar','🧪 Cartas para evolucionar','Quince cartas de prueba y los objetos que piden.'],['fusion','Dar','🧪 Cartas para fusionar','Copias de Charmander, Eevee y Ralts.'],['hab','Dar','🧪 Cartas con habilidad y objeto','Tres cartas ya equipadas.'],['fecha','Cambiar','🧪 Fecha de prueba','Para ver el premio diario, las misiones y las celebraciones de otros días.']])
 Ajustes.añade('gacha',{id:'gacha-'+k,n,d,boton,tipo:'accion',pon:()=>Gacha.prueba(k)});
// ---- Duelo de Torres ----
// Mundo Misterioso
Ajustes.añade('mazmorra',{id:'md-zoom',n:'Tamaño del mapa',d:'De cerca se ven menos casillas y más grandes.',tipo:'lista',op:{cerca:'Cerca',normal:'Normal',lejos:'Lejos'},def:'normal',pon:()=>{}});
Ajustes.añade('mazmorra',{id:'md-casillas',n:'Casillas siempre a la vista',d:'Dibuja la cuadrícula y a quién llegan tus ataques. En el ordenador también se quita y se pone con la G.',tipo:'si',def:false,pon:v=>ExpedicionMD.casillas(!!v)});
Ajustes.añade('mazmorra',{id:'md-rango',n:'Subir de rango',d:'De prueba: sube tu equipo al siguiente rango del gremio.',boton:'Subir',tipo:'accion',pon:()=>ModoMazmorra.prueba('rango')});
Ajustes.añade('torres',{id:'torres-num',n:'Números de daño',d:'El daño de cada golpe y la vida de las torres. En amarillo, los que son eficaces.',tipo:'si',def:true,pon:v=>ModoTorres.ajusta('num',!!v)});
// Para probar sin esperar: cuando esté equilibrado se pueden borrar las dos primeras
for(const[k,boton,n,d]of[['copas','Sumar','🧪 200 copas y 500 monedas','Para llegar antes a otras arenas.'],['bolas','Dar','🧪 Cinco Poké Balls','De tu arena actual, para probar los sorteos.'],['borra','Borrar','Empezar de cero','Borra tu colección, tus copas y tus monedas de este modo.']])
 Ajustes.añade('torres',{id:'torres-'+k,n,d,boton,tipo:'accion',pon:()=>{if(k!=='borra'||confirm('¿Borrar toda tu partida de Duelo de Torres?'))ModoTorres.prueba(k)}});
// ---- Simulador (los guardan sus propios archivos: manual.js y dobles-simulador.js) ----
Ajustes.añade('simulador',{id:'manual',n:'Control manual',d:'Manejas tú al Pokémon azul. También vale en los combates de la aventura.',tipo:'si',lee:()=>modoManual,pon:v=>ponManual(v)});
Ajustes.añade('simulador',{id:'dobles',n:'Combates 2 contra 2',d:'Cada equipo necesita al menos 2 Pokémon. Se aplica en el próximo combate.',tipo:'si',lee:()=>modoDobles,pon:v=>ponDobles(!!v)});
Ajustes.añade('simulador',{id:'campo',n:'Campo de batalla',d:'Al azar o siempre el mismo. Vale también para los eventos del gacha.',tipo:'accion',boton:'Elegir',pon:()=>EligeCampo.abre()});
// ---- Botón del laboratorio: es el mismo ajuste ----
{const l=document.querySelector('#lauto');if(l){const n=document.createElement('button');n.id='lpix';const p=()=>{n.textContent='🟪 Estilo píxel: '+(Ajustes.valor('pixel')?'sí':'no')};n.title='Compara con y sin pixel art: cambia a la vez las cuatro opciones de ⚙️ General';
 n.onclick=()=>{const v=!Ajustes.valor('pixel');for(const k of ['pixel','px-max','px-z','px-transf'])Ajustes.pon(k,v)};Ajustes.alCambiar(p);p();(document.querySelector('#lter')||l).after(n)}}
// ---- Herramientas de desarrollo (js/gacha/herramienta-*.js) ----
// Cada una crea su botón flotante; aquí se recogen todos en una pestaña para que no estorben. Al acabar el juego basta con borrar esos archivos y sus
// <script> de index.html: la pestaña desaparece sola cuando no queda ninguna.
{const D={Kits:'Kits de ataques por arquetipo y ranking de los más usados.',Rareza:'Rareza de cada especie según su línea evolutiva.',Banners:'Crea y simula el banner inicial.',Evoluciones:'Todas las líneas evolutivas y sus requisitos.','Géneros':'Proporción de géneros de cada especie.',
 Experiencia:'Grupo de experiencia de cada especie.',Ataques:'Qué ataques faltan por hacer en el juego.',Habilidades:'Qué habilidades y objetos faltan por hacer.',Megas:'Busca las Megas y megapiedras de la PokéAPI.'};
 for(const b of [...document.querySelectorAll('body>button')])if(b.style.position==='fixed'&&b.style.zIndex==='9998'){const n=b.textContent.trim(),k=n.replace(/^\S+\s+/,'');b.remove();Ajustes.añade('herramientas',{id:'h-'+k,n,d:D[k]||'',tipo:'accion',pon:()=>b.click()})}}
