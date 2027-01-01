// LABORATORIO DE ATAQUES: prueba cualquier ataque sobre Pokémon que no mueren. Aquí está lo que hace; lo que se ve está en js/ui/laboratorio-pantalla.js,
// que se queda con labPinta() (algo ha cambiado: toca repintar) y con labDice(texto,luz) (un mensaje para la pantallita; luz: 'a' = espera, 'r' = error; sin texto, se quita el que haya).
//  · labEntra() · labSale() · labStart() vuelve a poner a los Pokémon, como recién llegados.
//  · labPrueba('fly') elige un ataque y lo lanza · labChoca() los dos a la vez, para ver los choques de choques.js · labFire() repite lo último · labYa() lo repite en cuanto se pueda.
//  · 2 contra 2 (lab2): cuatro Pokémon. El que ataca puede ser cualquiera y el que lo recibe también, aunque sea su compañero (ataques de apoyo).
//    Los ataques en área se reparten como en un combate 2 contra 2 (dobles-area.js).
let lab=0,labT=null,labAuto=true,labIdle=0,lab2=false;
let labSide=0,labTg=null;              // quién ataca y a quién: su posición en mons (labTg null = el rival de siempre)
let labMv=null,labMv2=null,labChq=false;   // el ataque, el del rival en los choques (null = el mismo) y si se lanzan los dos a la vez
let labCola=false,labVez=0;            // labCola: hay un ataque esperando a que acabe el de ahora
let labEsc=false,labFallo=false;       // labEsc: se está viendo una transformación · labFallo: al entrar no se ha podido cargar a los Pokémon
// Quién está en cada sitio, en el orden de mons: azul, rojo, segundo azul y segundo rojo. Cada uno, su clave de TY: 'p18' · 'p10155' (una forma) · 'p201~unown-b' (una solo de aspecto)
const labPk=['p18','p143','p6','p9'];
function labPinta(){}
function labDice(){}

// ---------- Quién ataca a quién ----------
const labRival=i=>{const m=mons[i];return mons.findIndex(o=>o&&o.side!==m.side)};
const labObjI=()=>!lab2?1-labSide:labTg!=null&&labTg!==labSide&&mons[labTg]?labTg:labRival(labSide);
const labObj=()=>mons[labObjI()];
// La esfera de protección dura 1,5 s pero no es un ataque "en curso": no debe bloquear el siguiente ataque
const labPers=e=>e.cu=='protect'||e.deco;   // deco: restos visuales que se quedan en el campo (hielo, flechas…), no cuentan como ataque en curso
const labBusy=()=>mons.some(m=>m.sc||m.lw>0||m.lunge>0||m.freeze>0)||ents.some(e=>e.k!='v'&&!labPers(e));
// ¿Está ESE Pokémon en mitad de un ataque? (el otro puede lanzar el suyo mientras tanto: así se prueba Protección contra un ataque en marcha)
const labBusyDe=m=>!!(m.sc||m.lw>0||m.lunge>0||m.freeze>0||ents.some(e=>e.o===m&&e.k!='v'&&!labPers(e)));
// El siguiente que ataca. El otro pasa a recibir
function labTurno(i){labSide=i==null?(labSide+1)%(lab2?Math.max(4,mons.length):2):i;labTg=null;labPinta()}

// ---------- Lanzar ----------
function labLanza(m,o,base){if(!m||!o||!base)return;m.tg=o;let mv={...base,acc:100};if(m.dmx)mv=maxDe(m,mv);m.mv=[mv];m.mc=[0];m.pi=0;m.plan=mv;m.freeze=0;m.cd=0;atk(m)}
function labFire(){if(!labMv)return;if(labChq)return labChoque();const m=mons[labSide],o=labObj();if(!m||!o)return;o.tg=m;labLanza(m,o,labMv)}
function labChoque(){const m=mons[labSide],o=labObj();if(!m||!o||!labMv)return;labLanza(m,o,labMv);labLanza(o,m,labMv2||labMv)}
// Los datos de un ataque por su nombre en la PokéAPI: los del juego, los de su animación (movimientos Z y Maxiataques) o, si es uno que no está, los de internet
async function labMove(k){k=String(k).trim().toLowerCase().replace(/\s+/g,'-');
 if(!AtaquesDatos.api(k)&&CUSTOM[k]&&CUSTOM[k].fallback)return CUSTOM[k].fallback();
 let v=null;try{v=await mvData({n:k,u:API+'move/'+k+'/'})}catch(e){}return v||(CUSTOM[k]&&CUSTOM[k].fallback?CUSTOM[k].fallback():null)}
// Su clave en la lista de ataques: la de su animación ('z-fire') o, si no tiene una propia, su nombre en la PokéAPI
const labClave=v=>v?v.cu&&CUSTOM[v.cu]?v.cu:v.key:'';
const labLibre=()=>{const m=mons[labSide];return!!m&&!paused&&!MEGA_ANIM&&!(labChq?labBusy():labBusyDe(m))};
// Lanza lo elegido ya o, si aún se está viendo otro, en cuanto acabe
function labYa(){labIdle=0;if(!lab||!labMv)return;labCola=!labLibre();if(!labCola)labFire()}
async function labPrueba(k){const v=await labMove(k);if(!v){labDice('No se ha podido cargar ese ataque. ¿Hay internet?','r');return false}labMv=v;labChq=false;labGuarda();labYa();labPinta();return true}
function labChoca(){if(!labMv){labDice('Elige primero un ataque','r');return false}labChq=true;labYa();labPinta();return true}
// Cinco veces por segundo: si no pasa nada en el campo, se repite solo
function labLate(){if(!lab||paused)return;if(labEsc!==!!MEGA_ANIM){labEsc=!labEsc;labPinta()}if(labCola&&labLibre()){labCola=false;labIdle=0;return labFire()}
 if(labBusy()){labIdle=0;return}labIdle+=200;if(labAuto&&labMv&&labIdle>=1400){labIdle=0;labFire()}}

// ---------- Entrar, poner a los Pokémon y salir ----------
async function labCarga(k){const[b,f]=k.split('~'),t=await loadSp(+b.slice(1));return f?formaCosmetica(t,f):t}
async function labStart(){const yo=++labVez;verEquipos(false);$('#game').classList.add('lab');labFallo=false;if(!lab)labDice('Cargando…','a');
 let K;try{K=await Promise.all(labPk.slice(0,lab2?4:2).map(labCarga))}catch(e){if(yo===labVez){labFallo=!lab;labDice('No se han podido cargar. ¿Hay internet?','r')}return false}
 if(yo!==labVez)return false;   // mientras cargaba se ha salido o se ha vuelto a cambiar
 mons=[];ents=[];ps=[];txt=[];rg=[];scars=[];campo=nuevoCampo();logs=[];team=[[],[]];over=true;paused=false;inGame=true;lab=1;labCola=false;labIdle=0;bn=null;MEGA_ANIM=null;$('#ban').style.display='none';rs();
 K.forEach((t,i)=>spawn(i%2,{t,s:[0],used:false}));
 if(typeof enDobles!=='undefined'){enDobles=lab2;teamDobles=lab2?team:null}
 mons.forEach((m,i)=>{const y=(lab2?(i<2?160:300):230)*CAMPO_ESC;m.slot=i<2?0:1;m.lab=1;m.enter=0;m.y=y;m.home={x:m.x,y};m.mv=[];m.mc=[];m.max=m.hp=99999});
 mons.forEach((m,i)=>m.tg=mons[i%2?0:1]);if(labSide>=mons.length)labSide=0;labTg=null;
 clearInterval(labT);labT=setInterval(labLate,200);labDice('');labPinta();return true}
// Cambia al Pokémon de un sitio. Si no se puede cargar, se queda el que estaba
async function labPon(i,k){const antes=labPk[i];labPk[i]=k;labPinta();if(await labStart()){labGuarda();return true}if(labPk[i]===k){labPk[i]=antes;labPinta()}return false}
function ponLab2(v){lab2=!!v;labSide=0;labTg=null;labGuarda();return labStart()}
// Lo último que se ha probado vuelve la próxima vez
const LAB_K='lab-v1';
function labGuarda(){try{localStorage.setItem(LAB_K,JSON.stringify({pk:labPk,dos:lab2,mv:labClave(labMv)}))}catch(e){}}
async function labEntra(){spd=1;let g={};try{g=JSON.parse(localStorage.getItem(LAB_K)||'{}')||{}}catch(e){}
 if(!labMv){if(Array.isArray(g.pk))g.pk.slice(0,4).forEach((k,i)=>{if(/^p\d+(~[a-z0-9-]+)?$/.test(k))labPk[i]=k});lab2=!!g.dos;if(typeof g.mv==='string'&&(CUSTOM[g.mv]||AtaquesDatos.api(g.mv)))labMv=await labMove(g.mv)}
 return labStart()}
function labSale(){const G=$('#game');if(!G.classList.contains('lab'))return;labVez++;lab=0;labCola=false;clearInterval(labT);if(typeof enDobles!=='undefined'){enDobles=false;teamDobles=null}
 MEGA_ANIM=null;paused=false;G.classList.remove('lab');ponVelocidad(RENDI.vel);toSetup()}
// Los ataques con animación propia (los nombres que empiezan por _ son piezas sueltas)
const labCustom=()=>Object.keys(CUSTOM).filter(k=>k[0]!=='_'&&CUSTOM[k].fallback&&CUSTOM[k].fallback());
