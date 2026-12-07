// Guardado LOCAL del modo Mundo Misterioso (su propia box, aparte del gacha y de la aventura).
// Todo async a propósito (igual que los otros guardados): si algún día se guarda en un servidor solo cambia este archivo.
// Partida: {version, pokes:[{uid,id,nivel,xp,movs:[claves]}], equipo:[uid,...] (el primero es el líder, máx. 4), completadas:{idMazmorra:veces}, sigUid}
const GuardadoMazmorra=(()=>{
  const K='mazmorra-partida-v1';
  const leer=()=>{try{const v=localStorage.getItem(K);return v==null?null:JSON.parse(v)}catch(e){return null}};
  const cargar=async()=>{const r=leer();return r&&r.version===1&&Array.isArray(r.pokes)&&r.pokes.length?r:null};
  const guardar=async p=>localStorage.setItem(K,JSON.stringify(p));   // puede lanzar si no queda espacio
  const borrar=async()=>localStorage.removeItem(K);
  return{cargar,guardar,borrar};
})();
if(typeof module!=='undefined')module.exports=GuardadoMazmorra;
