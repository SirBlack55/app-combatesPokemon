// EQUIPOS DEL SIMULADOR: quién hay en cada uno, los filtros para buscar y el sorteo. Aquí no se dibuja nada:
// la pantalla está en js/ui/equipos.js y la ficha de cada Pokémon, en js/ui/ficha.js.
//  · TM = [equipo azul, equipo rojo]. Cada Pokémon: {t: su clave en TY, s: sus 4 ataques (posiciones en TY[t].pool; null = hueco), hab, obj, tera, gmax}
//  · Cada cambio avisa a quien se apunte con Selec.alCambiar(f). Los mensajes para el jugador salen por Selec.alDecir(f).
let TM=[[],[]];
const Selec=(()=>{
const NUM=6,oyen=[],oyenDecir=[];
const cambia=()=>{for(const f of oyen)f();guarda()},di=(s,mal)=>{for(const f of oyenDecir)f(s,mal)};
let lado=0;                 // el equipo al que van los que se eligen
const viene=[[],[]];        // los que están llegando a cada equipo, en orden: {id, azar: si ha salido por sorteo, de: cómo estaba si se recupera, o: su casilla cuando ya se ha cargado}
const NOM=['azul','rojo'];

// ---------- Filtros ----------
// reg: región (posición en NOM_REGION) o 't' = todas · tipos: los elegidos · modo: 'uno' con alguno, 'todos' con todos, 'puro' un solo tipo · num: cuántos por equipo al sortear ('r' = de 3 a 6)
const F={reg:'t',tipos:new Set(),modo:'uno',num:'6'},K='equipos-v1';
try{const g=JSON.parse(localStorage.getItem(K)||'{}');if(g.reg==='t'||NOM_REGION[g.reg])F.reg=g.reg;if(/^[1-6r]$/.test(g.num))F.num=g.num}catch(e){}
function filtra(q){Object.assign(F,q);try{localStorage.setItem(K,JSON.stringify({reg:F.reg,num:F.num}))}catch(e){}cambia()}
const vale=d=>(F.reg==='t'||d.g===F.reg)&&(!F.tipos.size||(F.modo==='puro'?d.t.length===1&&F.tipos.has(d.t[0]):F.modo==='todos'?[...F.tipos].every(t=>d.t.includes(t)):d.t.some(t=>F.tipos.has(t))));
const lista=()=>DEX.filter(vale);
// Buscar por nombre (en español o en inglés) o por número, entre todos. Primero, el que se llama justo así (Mew antes que Mewtwo) y los que empiezan por lo escrito
const llano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9♀♂]/g,'');
const NOMBRES=DEX.map(d=>[llano(d.n),llano(d.en)]);
function busca(q){q=llano(q);if(!q)return lista();if(/^\d+$/.test(q))return DEX.filter(d=>d.id===+q).concat(DEX.filter(d=>d.id!==+q&&String(d.id).startsWith(q)));
 const R=[[],[],[]];DEX.forEach(d=>{const N=NOMBRES[d.id];if(N.includes(q))R[0].push(d);else if(N.some(n=>n.startsWith(q)))R[1].push(d);else if(N.some(n=>n.includes(q)))R[2].push(d)});return R.flat()}

// ---------- Poner, quitar y sortear ----------
const cuantos=s=>TM[s].length+viene[s].length,casilla=t=>({t,s:[...TY[t].ds]});
const especie=t=>{const y=TY[t];return y&&(y.esp||y.idp)||parseInt(String(t).replace(/^\D+/,''))||0};   // número de Pokédex de una clave de TY
const usados=s=>[...TM[s].map(o=>especie(o.t)),...viene[s].map(p=>p.id)];
let antes=null;             // cómo estaban los equipos antes de vaciar o sortear, por si se quiere deshacer
const recuerda=()=>{fallo=false;antes={eq:TM.map(a=>[...a]),t:Date.now()}};
// Van llegando en orden: cada uno ocupa su sitio cuando ya han llegado los de delante
// (espera: milisegundos que tarda como poco, para que los sorteados se vayan parando uno detrás de otro)
function llega(s,p,espera=0){Promise.all([p.de?monta(p.de):loadSp(p.id).then(casilla),new Promise(r=>setTimeout(r,espera))]).then(([o])=>{if(!viene[s].includes(p))return;p.o=o;while(viene[s][0]&&viene[s][0].o)TM[s].push(viene[s].shift().o);cambia()})
 .catch(()=>{const k=viene[s].indexOf(p);if(k<0)return;viene[s].splice(k,1);while(viene[s][0]&&viene[s][0].o)TM[s].push(viene[s].shift().o);if(p.de)fallo=true;cambia();di('No se pudo cargar a '+DEX[p.id].n+'. ¿Hay internet?',1)})}
function mete(id){const s=lado;if(cuantos(s)>=NUM){di(cuantos(1-s)>=NUM?'Los dos equipos están completos':`El equipo ${NOM[s]} ya tiene ${NUM}`,1);return false}
 antes=null;fallo=false;const p={id};viene[s].push(p);if(cuantos(s)>=NUM&&cuantos(1-s)<NUM)lado=1-s;cambia();llega(s,p);return true}
function quita(s,i){antes=null;fallo=false;TM[s].splice(i,1);cambia()}
function vacia(s){if(!cuantos(s))return;recuerda();TM[s]=[];viene[s]=[];lado=s;cambia();di(`Equipo ${NOM[s]} vacío`)}
const muestra=(L,n)=>{const A=[...L];for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(A.length-i));[A[i],A[j]]=[A[j],A[i]]}return A.slice(0,n)};
// Sortea los equipos de L ([0], [1] o los dos) con los filtros puestos, sin repetir ninguno
function sortea(L){const otros=new Set(L.length>1?[]:usados(1-L[0])),P=lista().filter(d=>!otros.has(d.id)),n=Math.min(F.num==='r'?3+Math.floor(Math.random()*4):+F.num,Math.floor(P.length/L.length));
 if(!n){di(P.length?'Con esos filtros no hay bastantes para sortear':'Ningún Pokémon cumple los filtros',1);return}
 recuerda();const E=muestra(P,n*L.length);
 L.forEach((s,j)=>{TM[s]=[];viene[s]=E.slice(j*n,(j+1)*n).map(d=>({id:d.id,azar:1}))});cambia();for(const s of L)[...viene[s]].forEach((p,j)=>llega(s,p,420+j*130))}
// Cambia solo a uno por otro al azar (con los filtros puestos)
async function otro(s,i){const o=TM[s][i];if(!o||o.gira)return;const U=new Set([...usados(0),...usados(1)]),P=lista().filter(d=>!U.has(d.id));
 if(!P.length){di('No quedan otros con esos filtros',1);return}
 const d=muestra(P,1)[0];o.gira=d.id;cambia();
 try{const[t]=await Promise.all([loadSp(d.id),new Promise(r=>setTimeout(r,450))]),k=TM[s].indexOf(o);if(k>=0)TM[s][k]=casilla(t)}catch(e){delete o.gira;di('No se pudo cargar a otro. ¿Hay internet?',1)}cambia()}
function deshaz(){if(!antes)return;TM=antes.eq;antes=null;viene[0]=[];viene[1]=[];cambia();di('Como estaba')}

// ---------- Recordar los equipos de una vez para otra ----------
// Cada Pokémon: {t: su clave, e: su especie, s: los nombres de sus ataques en la PokéAPI (o su posición, si es uno de relleno), hab, obj, tera, gmax}
const KE='equipos-puestos-v1';let fallo=false,tG=0;   // fallo: no se pudo recuperar a alguno; hasta que se toque algo no se guarda, para no perderlo
const enPapel=o=>({t:o.t,e:especie(o.t),s:o.s.map(p=>p==null?null:mkmv(o.t,TY[o.t].pool[p]).key||p),hab:o.hab||undefined,obj:o.obj||undefined,tera:o.tera||undefined,gmax:o.gmax||undefined});
function guarda(){clearTimeout(tG);tG=setTimeout(()=>{if(document.body.dataset.modo!=='simulador'||$('#setup').hidden||viene[0].length||viene[1].length||fallo)return;try{localStorage.setItem(KE,JSON.stringify(TM.map(a=>a.map(enPapel))))}catch(e){}},400)}
async function monta(d){const[base,forma]=String(d.t).split('~');let t=await loadSp(+base.slice(1));if(forma)t=await formaCosmetica(t,forma);const y=TY[t],o=casilla(t);
 if(Array.isArray(d.s))o.s=d.s.slice(0,4).map(k=>{if(typeof k!=='string')return y.pool[k]?k:null;let p=y.pool.findIndex(x=>x&&x.key===k);if(p<0){const v=AtaquesDatos.api(k),c=v&&conv(v);if(!c)return null;y.pool.push(c);p=y.pool.length-1}return p});
 if(d.hab&&HAB[d.hab])o.hab=d.hab;if(d.obj&&OBJ_EQ[d.obj])o.obj=d.obj;if(TERA_TIPOS.includes(d.tera))o.tera=d.tera;if(d.gmax)o.gmax=true;return o}
// Si no hay nadie puesto, vuelven los de la última vez
function recupera(){if(cuantos(0)||cuantos(1))return;let G;try{G=JSON.parse(localStorage.getItem(KE))}catch(e){}if(!Array.isArray(G))return;
 for(const s of[0,1])viene[s]=(Array.isArray(G[s])?G[s]:[]).filter(d=>d&&/^p\d+/.test(d.t)&&DEX[d.e]).slice(0,NUM).map(d=>({id:d.e,de:d}));
 if(!viene[0].length&&!viene[1].length)return;cambia();for(const s of[0,1])for(const p of[...viene[s]])llega(s,p)}

// ---------- ¿Se puede empezar? ----------
const completo=o=>o.s.length===4&&o.s.every(x=>x!=null);
// Lo que falta para combatir, o '' si está todo. foto: a quién le falta [equipo, posición]
function falta(){
 if(viene[0].length||viene[1].length||TM.some(a=>a.some(o=>o.gira)))return{t:'Espera, que aún están llegando'};
 if(!TM[0].length&&!TM[1].length)return{t:'Elige a tus luchadores'};
 for(const s of[0,1])if(!TM[s].length)return{t:`Falta el equipo ${NOM[s]}`,lado:s};
 for(const s of[0,1]){const i=TM[s].findIndex(o=>!completo(o));if(i>=0)return{t:`A ${TY[TM[s][i].t].n} le faltan ataques`,foto:[s,i]}}
 if(modoDobles)for(const s of[0,1])if(TM[s].length<2)return{t:`Para 2 contra 2, pon a otro en el equipo ${NOM[s]}`,lado:s};
 return null}

return{F,NUM,NOM,viene,lista,busca,llano,filtra,cuantos,especie,mete,quita,vacia,sortea,otro,deshaz,recupera,falta,completo,cambia,di,
 get lado(){return lado},set lado(s){lado=s;cambia()},get puedeDeshacer(){return!!antes&&Date.now()-antes.t<12000},alCambiar:f=>oyen.push(f),alDecir:f=>oyenDecir.push(f)};
})();
// Quien quiera repintar la pantalla de equipos (toSetup, al volver de un combate) llama a esto
function rend(){Selec.cambia()}
// La lista de siempre, con el nombre en minúsculas y sin acentos: la usa el Mundo de Pruebas (js/mazmorra/panel-pruebas.js)
const ALL=DEX.filter(Boolean).map(d=>({id:d.id,name:d.n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}));
