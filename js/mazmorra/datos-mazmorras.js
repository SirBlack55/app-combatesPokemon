// MUNDO MISTERIOSO · Mazmorras y carga de datos de la PokéAPI (con caché en el navegador). Los Pokémon con los que se empieza están en test-md.js.
// Para añadir una mazmorra: nueva entrada en MAZMORRAS (tileset de TilesMD.TILESETS e imagen de entrada opcional).
//   enemigos: [número de Pokédex, piso desde el que aparece] · niveles: [nivel en el piso 1, nivel en el último piso]
const MAZMORRAS=[
  {id:'valle-yermo',nombre:'Valle Yermo',pisos:5,tileset:'valle-yermo',entrada:'img/mazmorras/entradas/valle-yermo.png',entradaProp:'456/404',   // entradaProp = proporción visible (recorta la firma de abajo)
   niveles:[2,6],agua:.6,enemigos:[[74,1],[27,1],[50,1],[41,1],[246,2],[104,2],[231,3],[328,3],[343,4],[111,5]]},
  // Mazmorra con jefe: el último piso es una sala especial con el jefe (vida = multiplicador de PS, recluta = probabilidad de que se una)
  {id:'pradera-celebi',nombre:'Pradera del Tiempo',pisos:7,tileset:'pradera-celebi',entrada:'img/mazmorras/entradas/praderaCelebi.png',entradaProp:'1402/1122',rango:'Bronce',
   niveles:[8,14],agua:.5,enemigos:[[43,1],[69,1],[46,1],[187,1],[165,2],[48,2],[273,2],[191,3],[167,3],[285,4],[406,4],[415,5],[672,5]],
   jefe:{id:251,nivel:18,vida:4,recluta:.35,texto:'¡Un Pokémon legendario protege la pradera!'}},
];

const DatosMD=(()=>{
  const K='md-datos-v'+AtaquesMD.VERSION;   // al cambiar lo que hace un ataque, sube VERSION en ataques-md.js
  try{for(let i=1;i<AtaquesMD.VERSION;i++)localStorage.removeItem('md-datos-v'+i)}catch(e){}
  let C={esp:{},mov:{}};try{C=JSON.parse(localStorage.getItem(K))||C}catch(e){}
  let pend=null;const guardaCache=()=>{clearTimeout(pend);pend=setTimeout(()=>{try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}},400)};
  // Qué ataques aprende y a qué nivel: js/datos/ataques-por-nivel.js. recuerda = los que no aprende solo, pero se pueden elegir en la base desde ese nivel.
  // Lo que da la PokéAPI (VG: el primer juego que tenga su lista) solo se usa si es una forma que no está ahí
  const conAtaques=e=>{const L=PorNivel.lista(e.id),par=r=>L.filter(a=>a.r===r).map(a=>[a.n,a.k]);return L.length?{...e,aprende:par(false),recuerda:par(true)}:e};
  const VG=['scarlet-violet','sword-shield','ultra-sun-ultra-moon','sun-moon','omega-ruby-alpha-sapphire','x-y','black-2-white-2','black-white','heartgold-soulsilver','platinum','diamond-pearl'];

  async function nombreEs(id){   // los de las 1.025 especies van en pokedex.js; si no está ahí, misma caché de nombres que el gacha y la aventura
    if(typeof DEX!=='undefined'&&DEX[id])return DEX[id].n;
    let N={};try{N=JSON.parse(localStorage.getItem('nombres-es-v1')||'{}')}catch(e){}
    if(N[id])return N[id];
    const s=await jf(API+'pokemon-species/'+id+'/');
    N[id]=(s.names.find(x=>x.language.name==='es')||s.names.find(x=>x.language.name==='en')||{name:s.name}).name;
    try{localStorage.setItem('nombres-es-v1',JSON.stringify(N))}catch(e){}
    return N[id];
  }
  async function especie(id){
    if(C.esp[id])return conAtaques(C.esp[id]);
    const p=await jf(API+'pokemon/'+id),sm={};p.stats.forEach(x=>sm[x.stat.name]=x.base_stat);
    const porVG={};
    for(const m of p.moves)for(const d of m.version_group_details)if(d.move_learn_method.name==='level-up'&&d.level_learned_at>0)
      (porVG[d.version_group.name]=porVG[d.version_group.name]||[]).push([d.level_learned_at,m.move.name]);
    const vg=VG.find(v=>porVG[v])||Object.keys(porVG).pop();
    const aprende=(porVG[vg]||[]).sort((a,b)=>a[0]-b[0]);
    C.esp[id]={id,nombre:await nombreEs(id).catch(()=>p.name),tipos:p.types.map(x=>TN[x.type.name]||'normal'),
      base:{hp:sm.hp,atk:sm.attack,def:sm.defense,spa:sm['special-attack'],spd:sm['special-defense'],spe:sm.speed},
      baseExp:p.base_experience||60,peso:(p.weight||500)/10,grupo:(typeof GRUPO_EXP!=='undefined'&&GRUPO_EXP[id])||'m',aprende};
    guardaCache();return conAtaques(C.esp[id]);
  }
  // Ataque de la PokéAPI → ataque de mazmorra (ataques-md.js). usable=false si depende de algo que aquí no existe.
  async function movimiento(key){
    if(C.mov[key])return C.mov[key];
    const d=await jf(API+'move/'+key);let mv=null;try{mv=conv(d)}catch(e){}
    const m=AtaquesMD.convertir(d,mv);
    C.mov[key]=m;guardaCache();return m;
  }
  // Carga todo lo que necesita una expedición: especies del equipo y de la mazmorra y sus ataques hasta cierto nivel.
  // suyos = los ataques que ya lleva tu equipo: si uno no carga, no se sale, porque al volver lo habría perdido
  async function preparar(ids,nivelMax,progreso,suyos=[]){
    const D={esp:{},mov:{}};
    let hecho=0,total=0;const paso=()=>progreso&&progreso(++hecho,total);   // total = 0 mientras no se sabe cuántos ataques hay que mirar
    await Promise.all(ids.map(async id=>{D.esp[id]=await especie(id);paso()}));
    const keys=new Set(suyos);
    for(const id of ids)for(const[lv,k]of D.esp[id].aprende)if(lv<=(nivelMax[id]||100))keys.add(k);
    const lista=[...keys];total=ids.length+lista.length;
    for(let i=0;i<lista.length;i+=8)await Promise.all(lista.slice(i,i+8).map(async k=>{try{D.mov[k]=await movimiento(k)}catch(e){if(suyos.includes(k))throw e}paso()}));
    return D;
  }
  return{especie,movimiento,preparar,nombreEs};
})();
