// MUNDO MISTERIOSO · Mazmorras, iniciales y carga de datos de la PokéAPI (con caché en el navegador).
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
// Iniciales que se pueden elegir al empezar (todas las generaciones + Pikachu y Eevee, como en Exploradores)
const INICIALES_MD=[1,4,7,25,133,152,155,158,252,255,258,387,390,393,495,498,501,650,653,656,722,725,728,810,813,816,906,909,912];

const DatosMD=(()=>{
  const K='md-datos-v2';   // v2: ataques con estados alterados
  try{localStorage.removeItem('md-datos-v1')}catch(e){}
  let C={esp:{},mov:{}};try{C=JSON.parse(localStorage.getItem(K))||C}catch(e){}
  let pend=null;const guardaCache=()=>{clearTimeout(pend);pend=setTimeout(()=>{try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}},400)};
  // Orden de preferencia para la lista de ataques por nivel (el primer juego que tenga datos de ese Pokémon)
  const VG=['scarlet-violet','sword-shield','ultra-sun-ultra-moon','sun-moon','omega-ruby-alpha-sapphire','x-y','black-2-white-2','black-white','heartgold-soulsilver','platinum','diamond-pearl'];
  const YO=['user','users-field','user-or-ally','user-and-allies','ally','all-allies'],
        SALA=['all-opponents','all-other-pokemon','opponents-field','entire-field','all-pokemon'];
  const MELEE=['slash','bite','punch','kick','whip','hit'];

  async function nombreEs(id){   // misma caché de nombres que el gacha y la aventura
    let N={};try{N=JSON.parse(localStorage.getItem('nombres-es-v1')||'{}')}catch(e){}
    if(N[id])return N[id];
    const s=await jf(API+'pokemon-species/'+id+'/');
    N[id]=(s.names.find(x=>x.language.name==='es')||s.names.find(x=>x.language.name==='en')||{name:s.name}).name;
    try{localStorage.setItem('nombres-es-v1',JSON.stringify(N))}catch(e){}
    return N[id];
  }
  async function especie(id){
    if(C.esp[id])return C.esp[id];
    const p=await jf(API+'pokemon/'+id),sm={};p.stats.forEach(x=>sm[x.stat.name]=x.base_stat);
    const porVG={};
    for(const m of p.moves)for(const d of m.version_group_details)if(d.move_learn_method.name==='level-up'&&d.level_learned_at>0)
      (porVG[d.version_group.name]=porVG[d.version_group.name]||[]).push([d.level_learned_at,m.move.name]);
    const vg=VG.find(v=>porVG[v])||Object.keys(porVG).pop();
    const aprende=(porVG[vg]||[]).sort((a,b)=>a[0]-b[0]);
    C.esp[id]={id,nombre:await nombreEs(id).catch(()=>p.name),tipos:p.types.map(x=>TN[x.type.name]||'normal'),
      base:{hp:sm.hp,atk:sm.attack,def:sm.defense,spa:sm['special-attack'],spd:sm['special-defense'],spe:sm.speed},
      baseExp:p.base_experience||60,grupo:(typeof GRUPO_EXP!=='undefined'&&GRUPO_EXP[id])||'m',aprende};
    guardaCache();return C.esp[id];
  }
  // Ataque de la PokéAPI → ataque de mazmorra. usable=false si su efecto aún no funciona en este modo.
  async function movimiento(key){
    if(C.mov[key])return C.mov[key];
    const d=await jf(API+'move/'+key);let mv=null;try{mv=conv(d)}catch(e){}
    const tgt=(d.target||{}).name||'',m={key,n:(d.names.find(x=>x.language.name==='es')||{name:key}).name,pp:d.pp||10,usable:false};
    if(mv){
      Object.assign(m,{t:mv.t,cat:mv.cat,p:d.power||mv.p||0,acc:d.accuracy||0});   // potencia real de los juegos (el conversor la retoca para la arena)
      if(mv.cat!=='sta'){
        m.usable=m.p>0&&(!mv.fx||!mv.fx.k||mv.fx.k==='pot');
        m.alc=SALA.includes(tgt)?'sala':mv.cat==='phy'&&MELEE.includes(mv.sty)?'frente':mv.sty==='beam'?'rayo':'proyectil';
        if(mv.sec)m.sec=mv.sec;if(mv.hits)m.hits=mv.hits;
      }else{
        const ef=mv.ef||{};
        const a=ef.a&&typeof ESTADOS_MD!=='undefined'&&ESTADOS_MD[ef.a.k]?{k:ef.a.k,yo:ef.a.yo}:null;   // estados que ya funcionan aquí
        m.usable=!(typeof EFX!=='undefined'&&EFX[key])&&!!(ef.h||ef.s||ef.o||a);
        m.alc=YO.includes(tgt)?'yo':SALA.includes(tgt)?'sala':'frente';
        m.ef={h:ef.h,s:ef.s,o:ef.o,a,d:ef.d};
      }
    }
    C.mov[key]=m;guardaCache();return m;
  }
  // Carga todo lo que necesita una expedición: especies del equipo y de la mazmorra y sus ataques hasta cierto nivel.
  async function preparar(ids,nivelMax,progreso){
    const D={esp:{},mov:{}};
    let hecho=0;const paso=()=>progreso&&progreso(++hecho);
    await Promise.all(ids.map(async id=>{D.esp[id]=await especie(id);paso()}));
    const keys=new Set();
    for(const id of ids)for(const[lv,k]of D.esp[id].aprende)if(lv<=(nivelMax[id]||100))keys.add(k);
    const lista=[...keys];
    for(let i=0;i<lista.length;i+=8)await Promise.all(lista.slice(i,i+8).map(async k=>{try{D.mov[k]=await movimiento(k)}catch(e){}paso()}));
    return D;
  }
  return{especie,movimiento,preparar,nombreEs};
})();
