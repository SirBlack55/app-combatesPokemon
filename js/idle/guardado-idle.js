// GUARDADO DEL MODO IDLE: una partida en el navegador, con su propia clave (no comparte nada con el gacha ni con la aventura).
//  · guardar(p) no espera a nada: también se llama al cerrar la pestaña. Devuelve false si el navegador no deja guardar.
//  · Al cargar se guarda aparte una copia de esa partida (como mucho una al día), por si la principal se estropea.
//  · exporta(p) → texto para llevársela a otro aparato · importa(texto) → partida (lanza un error si no vale).
//  · completa(p) rellena lo que le falte a una partida de una versión anterior: si añades algo nuevo a Idle.nueva(), aquí no hay que tocar nada.
// Va DESPUÉS de reglas.js.
const GuardadoIdle=(()=>{
 const CLAVE='idle-partida-v1',COPIA='idle-copia-v1',DIA=864e5;
 const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 const vale=p=>!!(p&&typeof p==='object'&&p.v>=1&&Array.isArray(p.pokes)&&p.pokes.length&&Array.isArray(p.equipo));
 function completa(p){const base=Idle.nueva(KANTO_ESP[p.inicial]?p.inicial:1);
  for(const k in base)if(p[k]===undefined||p[k]===null)p[k]=Array.isArray(base[k])?[]:base[k];
  for(const k in base.total)if(typeof p.total[k]!=='number')p.total[k]=0;
  p.pokes=p.pokes.filter(q=>q&&KANTO_ESP[q.e]&&q.u>0);p.dinero=Math.max(0,Math.round(+p.dinero)||0);
  for(const q of p.pokes){q.u=+q.u;q.e=+q.e;q.n=Math.max(1,Math.min(Idle.CFG.nivelMax,q.n|0||1));if(!(q.x>=0))q.x=Idle.xpNivel(q.e,q.n);if(!Array.isArray(q.iv)||q.iv.length!==6)q.iv=[15,15,15,15,15,15];else q.iv=q.iv.map(v=>Math.max(0,Math.min(31,v|0)));q.est=Math.max(0,Math.min(Idle.CFG.caramelos.length,q.est|0));q.sh=q.sh?1:0;
   if(q.mv){q.mv=q.mv.filter(k=>Idle.IX[k]!=null);if(!q.mv.length)q.mv=null}}
  p.cont=Math.max(p.cont|0,...p.pokes.map(q=>q.u));p.equipo=[...new Set(p.equipo.map(Number))].filter(u=>Idle.poke(p,u)).slice(0,Idle.CFG.equipo);if(!p.equipo.length)Idle.equipoAuto(p);
  if(!Idle.zona(p.zona)||!Idle.requisito(p,Idle.zona(p.zona)).ok)p.zona=KANTO.zonas[0].id;return p}
 async function cargar(){let p=lee(CLAVE),c=lee(COPIA);if(vale(p)){if(!c||!(Date.now()-c.hora<DIA))try{localStorage.setItem(COPIA,JSON.stringify(p))}catch(e){}return completa(p)}return vale(c)?completa(c):null}
 const guardar=p=>{try{localStorage.setItem(CLAVE,JSON.stringify(p));return true}catch(e){return false}};
 const borrar=async()=>{for(const k of[CLAVE,COPIA])localStorage.removeItem(k)};
 const exporta=p=>JSON.stringify({modo:'idle',fecha:new Date().toISOString(),partida:p});
 function importa(t){let o;try{o=JSON.parse(t)}catch(e){throw new Error('El archivo no es una copia del modo Idle.')}const p=o&&o.modo==='idle'?o.partida:o;if(!vale(p)||!p.victorias)throw new Error('El archivo no es una copia del modo Idle.');return completa(p)}
 return{cargar,guardar,borrar,exporta,importa,completa};
})();
