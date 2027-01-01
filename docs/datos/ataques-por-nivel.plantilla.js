// QUÉ ATAQUE APRENDE CADA POKÉMON Y A QUÉ NIVEL (las 1.025 especies). Lo usan la Aventura y el Mundo Misterioso.
// Generado por docs/datos/ataques-por-nivel.py con las tablas de la PokéAPI. Para cambiar lo que aprende uno se puede tocar su línea, pero al volver a generarlo se pierde.
// Una línea por Pokémon: su número y sus ataques, cada uno con el nivel delante. En la 19 (Rattata), 1tackle = Placaje desde el principio y 31double-edge = Doble Filo al nivel 31.
//   0 = lo aprende al evolucionar a él · * = no lo aprende solo, pero lo puede recordar desde ese nivel
//  · PorNivel.lista(19)          todos, en orden: [{n: nivel, k: clave, r: true si es de recordar}…]
//  · PorNivel.sabe(19,12)        las claves de los que ya puede tener a ese nivel, del más antiguo al más nuevo
//  · PorNivel.salvaje(19,5)      los que lleva uno salvaje, de un entrenador o recién conseguido: los cuatro últimos, sin perder nunca el que más pega de los que sabe
//  · PorNivel.mejores(19,12)     los cuatro que más le convienen de todos los que sabe
//  · PorNivel.nuevos(19,5,8)     los que aprende al pasar del nivel 5 al 8 · PorNivel.alEvolucionar(20) los que aprende al convertirse en Raticate
//  · PorNivel.siguiente(19,5)    el próximo: {n, k}, o null si ya no aprende más · PorNivel.pega('tackle') ¿hace daño por sí solo?
// sabe, salvaje, mejores, nuevos, alEvolucionar y siguiente admiten al final una función vale(clave): los ataques que no existen en un modo, allí no cuentan.
// Va DESPUÉS de pokeapi.js, pokedex.js y ataques-datos.js.
const PorNivel=(()=>{
const F=new Map(),H=new Map();for(const l of `//FILAS`.split('\n')){const i=l.indexOf(' ');F.set(+l.slice(0,i),l.slice(i+1))}
function lista(id){let L=H.get(id);if(!L){L=(F.get(id)||'').split(' ').filter(Boolean).map(s=>{const[,r,n,k]=/^(\*?)(\d+)(.+)$/.exec(s);return{n:+n,k,r:!!r}});H.set(id,L)}return L}
const si=()=>true;
// Los que hacen daño pero dependen de otra cosa (que te peguen, que el rival duerma, haber guardado reservas…) o cuestan la vida: no cuentan como único ataque
const DEPENDE=new Set('counter mirror-coat metal-burst comeuppance bide dream-eater snore spit-up last-resort belch fling natural-gift final-gambit self-destruct explosion misty-explosion focus-punch sucker-punch thunderclap upper-hand fake-out first-impression guillotine horn-drill fissure sheer-cold endeavor future-sight doom-desire beat-up poltergeist'.split(' '));
const pega=k=>{const d=AtaquesDatos.api(k);return!!d&&d.damage_class.name!=='status'&&!DEPENDE.has(k)};
const sabe=(id,nivel,vale=si)=>lista(id).filter(a=>a.n<=nivel&&vale(a.k)).map(a=>a.k);
// Lo que vale un ataque para quien lo lleva: potencia × golpes × precisión, y la mitad más si es de su tipo (los de potencia variable cuentan como 50)
const valor=(id,k)=>{const d=AtaquesDatos.api(k),m=d.meta,t=TN[d.type.name],tipos=(DEX[id]||{t:[]}).t;return(d.power||50)*(m.max_hits?(m.min_hits+m.max_hits)/2:1)*(d.accuracy||100)/100*(tipos.includes(t)?1.5:1)};
function salvaje(id,nivel,vale=si){const L=lista(id).filter(a=>!a.r&&a.n<=nivel&&vale(a.k)).map(a=>a.k),C=L.slice(-4),val=k=>pega(k)?valor(id,k):0,mejor=l=>l.reduce((a,k)=>val(k)>val(a)?k:a,l[0]);
 if(L.length>4){const k=mejor(L);if(val(k)>val(mejor(C))){const i=C.findIndex(x=>!val(x));C.splice(i<0?0:i,1);C.unshift(k)}}return C}
// Los cuatro que más le convienen de los que sabe: los tres que más pegan, sin repetir tipo mientras se pueda, y el último de estado
function mejores(id,nivel,vale=si){const S=sabe(id,nivel,vale),A=S.filter(pega).sort((a,b)=>valor(id,b)-valor(id,a)),E=S.filter(k=>!pega(k)),tipo=k=>AtaquesDatos.api(k).type.name,C=[];
 for(const k of A)if(C.length<3&&!C.some(x=>tipo(x)===tipo(k)))C.push(k);for(const k of A)if(C.length<3&&!C.includes(k))C.push(k);
 if(E.length)C.push(E[E.length-1]);for(const k of[...A,...E.reverse()])if(C.length<4&&!C.includes(k))C.push(k);return C}
const nuevos=(id,de,a,vale=si)=>lista(id).filter(x=>!x.r&&x.n>de&&x.n<=a&&vale(x.k)).map(x=>x.k);
const alEvolucionar=(id,vale=si)=>lista(id).filter(x=>x.n===0&&vale(x.k)).map(x=>x.k);
const siguiente=(id,nivel,vale=si)=>lista(id).find(x=>!x.r&&x.n>nivel&&vale(x.k))||null;
return{lista,sabe,salvaje,mejores,nuevos,alEvolucionar,siguiente,pega};
})();
if(typeof module!=='undefined')module.exports=PorNivel;
