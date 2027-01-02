// LAS CARTAS DEL GACHA: todo lo que se calcula de una carta (rareza, género, sus cuatro ataques, estadísticas y qué le falta para evolucionar). Sin pantallas.
//  · Cartas.rz(especie) su rareza · Cartas.kitDe(carta) sus ataques (promesa) · Cartas.stats(carta) sus estadísticas a su nivel · Cartas.estadoEvo(partida,carta,evolución)
//  · Una carta es una instancia de la box: ver guardado.js. La rareza y los ataques no se guardan: se calculan.
// Necesita: pokedex.js, estadisticas-base.js, rarezas.js, evoluciones-datos.js, generos-datos.js, experiencia.js, arquetipos.js, habilidades-carta.js, guardado.js y pokeapi.js.
const Cartas=(()=>{
  const ORD=['N','R','SR','SSR','UR','LR'];
  const ST={hp:'PS',atk:'Ataque',def:'Defensa',spa:'At. esp.',spd:'Def. esp.',spe:'Velocidad'};
  const rz=id=>(typeof RAREZA_POR_ESPECIE!=='undefined'&&RAREZA_POR_ESPECIE[id]||['N'])[0];
  const nombre=id=>DEX[id]?DEX[id].n:'#'+id,tipos=id=>DEX[id]?DEX[id].t:['normal'];
  const nombreArq=a=>(typeof ARQUETIPOS!=='undefined'&&ARQUETIPOS[a]?ARQUETIPOS[a].nombre:a||'');

  // ---------- Género ----------
  // ♂ ♀ o sin género ('N'). Se sortea al conseguir la carta con la proporción de su especie (GENERO_RATE:
  // -1 sin género · 0 siempre macho · 8 siempre hembra · n = octavos de hembra). Al evolucionar se conserva (salvo especies de un solo género).
  const rateDe=id=>typeof GENERO_RATE!=='undefined'?GENERO_RATE[id]:undefined;
  function sortearGenero(id){
    const r=rateDe(id);if(r===undefined)return null;
    return r<0?'N':r===0?'M':r>=8?'F':Math.random()*8<r?'F':'M';
  }
  const grupoDe=id=>(typeof GRUPO_EXP!=='undefined'&&GRUPO_EXP[id])||'m';   // curva de experiencia de la especie
  // Pone al día las cartas: género y experiencia coherente con el nivel (cartas nuevas, de prueba o de partidas antiguas). Devuelve true si cambió algo
  function asegurar(p){
    let cambio=false;
    for(const c of p.box){
      if(!c.genero&&typeof GENERO_RATE!=='undefined'){c.genero=sortearGenero(c.especieId);cambio=true}
      if(typeof Experiencia!=='undefined'){const m=Experiencia.xpTotal(grupoDe(c.especieId),c.nivel);if((c.xp||0)<m){c.xp=m;cambio=true}}
      if(typeof HabCarta!=='undefined'&&HabCarta.dar(c))cambio=true;   // habilidad (sorteada) y objeto equipado
    }
    return cambio;
  }

  // ---------- Los cuatro ataques ----------
  // Se calculan con especie + arquetipo. El resultado se guarda en el navegador, porque la primera vez hay que descargar los datos de la especie.
  const KC='kits-cartas-v4',KE='kits-especies-v1';
  let KITS={};try{KITS=JSON.parse(localStorage.getItem(KC)||'{}')}catch(_){}
  async function datosEsp(id){
    try{const c=JSON.parse(localStorage.getItem(KE)||'{}');if(c[id])return c[id]}catch(_){}   // reutiliza la caché de las herramientas
    const p=await jf(API+'pokemon/'+id),sm={};p.stats.forEach(x=>sm[x.stat.name]=x.base_stat);
    return{id,n:p.name,tipos:p.types.map(x=>TN[x.type.name]||'normal'),
      stats:{hp:sm.hp,atk:sm.attack,def:sm.defense,spa:sm['special-attack'],spd:sm['special-defense'],spe:sm.speed},
      moves:p.moves.map(m=>m.move.name)};
  }
  // SOLO los que su especie aprende por nivel (MT, tutor y huevo no entran: son para los objetos de MT).
  // Mientras la especie pueda evolucionar hay tope: solo hasta el nivel al que evoluciona (Chimchar: 14; Monferno: 36) y sin
  // ataques finales (poder >= 110). La etapa final (o sin evolución) no tiene tope de nivel. Si la evolución no pide nivel
  // (piedra, cable link, bloqueada...) se usa NIVEL_SIN_NIVEL. Si el kit queda con menos de 4, se rellena con ataques normales básicos.
  const NIVEL_SIN_NIVEL=25,KN='ataques-nivel-v1',RELLENO=['tackle','quick-attack','headbutt','take-down'];
  let NIV={};try{NIV=JSON.parse(localStorage.getItem(KN)||'{}')}catch(_){}
  async function nivelesAtaques(id){   // {ataque: nivel más bajo al que lo aprende por nivel}
    if(NIV[id])return NIV[id];
    const p=await jf(API+'pokemon/'+id),o={};
    for(const m of p.moves)for(const d of m.version_group_details)if(d.move_learn_method.name==='level-up'){
      const lv=Math.max(1,d.level_learned_at);if(!(m.move.name in o)||lv<o[m.move.name])o[m.move.name]=lv}
    NIV[id]=o;try{localStorage.setItem(KN,JSON.stringify(NIV))}catch(_){}
    return o;
  }
  function topeEtapa(id){
    const ops=(typeof EVOLUCIONES!=='undefined'&&EVOLUCIONES[id])||[];
    if(!ops.length)return Infinity;
    const lv=ops.filter(o=>o.nivel!=null).map(o=>o.nivel);
    return lv.length?Math.min(...lv):NIVEL_SIN_NIVEL;
  }
  const kitListo=c=>KITS[c.especieId+'/'+(c.arquetipo||'auto')]||null;
  async function kitDe(c,prog){
    const k=c.especieId+'/'+(c.arquetipo||'auto');
    if(KITS[k])return KITS[k];
    const e=await datosEsp(c.especieId),tope=topeEtapa(c.especieId),niv=await nivelesAtaques(c.especieId);
    const nombres=e.moves.filter(n=>niv[n]!==undefined&&niv[n]<=tope);
    const cargar=async lista=>{
      const r=[];
      for(let i=0;i<lista.length;i+=9){
        r.push(...await Promise.all(lista.slice(i,i+9).map(n=>mvData({n,u:API+'move/'+n+'/'}).catch(()=>null))));
        if(prog)prog(Math.min(lista.length,i+9),lista.length);
      }
      return r.filter(Boolean);
    };
    let ms=await cargar(nombres);
    if(tope<Infinity)ms=ms.filter(m=>!(m.u||m.p>=110));   // nada de ataques finales antes de la etapa final
    let arq=c.arquetipo;   // sin arquetipo (rivales de eventos): el primer viable
    if(!arq)arq=arquetiposDistintos(e,ms)[0]||arquetiposViables(e,ms)[0]||'fisico';
    let kit=generarKit(e,arq,ms);
    if(!kit.length)kit=ms.filter(m=>m.cat!=='sta'&&m.p>0).sort((a,b)=>b.p-a.p).slice(0,4);
    if(kit.length<4){   // relleno con ataques normales básicos
      const usados=new Set(kit.map(m=>m.key));
      for(const m of await cargar(RELLENO.filter(n=>!usados.has(n))))if(kit.length<4)kit.push(m);
    }
    kit=kit.map(m=>({...m,est:estiloAtaque(m)}));   // ataque completo (el combate necesita cd, alcance...)
    KITS[k]=kit;try{localStorage.setItem(KC,JSON.stringify(KITS))}catch(_){}
    return kit;
  }

  // ---------- Estadísticas ----------
  // Fórmula de los juegos, sin EVs: PS = ((2·base+IV)·nivel/100)+nivel+10 · resto = (((2·base+IV)·nivel/100)+5) × naturaleza
  function stats(c){
    const b=statsBase(c.especieId),nat=Guardado.NATURALEZAS[c.naturaleza]||{},o={};if(!b)return null;
    for(const s of Object.keys(ST)){
      const v=Math.floor((2*b[s]+c.ivs[s])*c.nivel/100);
      o[s]=s==='hp'?v+c.nivel+10:Math.floor((v+5)*(nat.u===s?110:nat.d===s?90:100)/100);
    }
    return o;
  }

  // ---------- Evolucionar ----------
  const evos=id=>(typeof EVOLUCIONES!=='undefined'&&EVOLUCIONES[id])||[];
  const costes=e=>e.t==='objeto'?[[e.o,e.n],...(e.x||[])]:[];   // objetos que gasta una evolución
  const tengo=(p,k)=>(p.objetos&&p.objetos[k])||0;
  // Los requisitos originales vienen de la PokéAPI a medias en inglés. Aquí, en español
  const REQ_ES={'Usar un ataque muchas veces · used move: rage-fist · min move count: 20':'Usar 20 veces Puño Furia','Conociendo Rollout':'Saber Rodar','Conociendo Ancient power':'Saber Poder Pasado','Conociendo Double hit':'Saber Doble Golpe',
    'Cariño ≥ 2 · conociendo un ataque de tipo Fairy | Felicidad ≥ 160 · conociendo un ataque de tipo Fairy':'Felicidad ≥ 160 y saber un ataque de tipo Hada','Conociendo Twin beam':'Saber Láser Doble','Conociendo Hyper drill':'Saber Hipertaladro',
    'Con Razor fang equipado · de noche':'Llevar Colmillo Agudo, de noche','Con Razor claw equipado · de noche':'Llevar Garra Afilada, de noche','Usar Peat block · full-moon':'Bloque de Turba, con luna llena',
    'Usar un ataque en estilo ágil · used move: psyshield-bash · min move count: 20':'Usar 20 veces Asalto Barrera','Conociendo Mimic':'Saber Mimético','Con Oval stone equipado · de día':'Llevar Piedra Oval, de día','Con Remoraid en el equipo':'Tener a Remoraid en el equipo',
    'Sin datos en la PokéAPI':'Requisito sin decidir','Intercambio · por Shelmet':'Intercambiarlo por Shelmet','Intercambio · por Karrablast':'Intercambiarlo por Karrablast','Nivel 32 · con un Pokémon de tipo Dark en el equipo':'Nivel 32 y uno de tipo Siniestro en el equipo',
    'En Vast poni canyon':'En el Cañón de Poni','En Mount lanakila':'En el Monte Lanakila','Conociendo Stomp':'Saber Pisotón','Conociendo Dragon pulse':'Saber Pulso Dragón','Meltan candies':'400 caramelos de Meltan','Conociendo Taunt':'Saber Mofa',
    'Usar Cracked pot | Usar Chipped pot':'Tetera Agrietada o Tetera Rota','Torre Oscura | Torre Agua | Usar Scroll of darkness | Usar Scroll of waters':'Manuscrito Sombras o Manuscrito Aguas','Min steps: 1000':'Dar 1.000 pasos con él','In battle level up · nivel 25':'Subir al nivel 25 en combate',
    'Nivel 38 · needs multiplayer: true':'Nivel 38, jugando con más gente','Conociendo Dragon cheer':'Saber Bramido Dragón','Usar Unremarkable teacup | Usar Masterpiece teacup':'Cuenco Mediocre o Cuenco Exquisito'};
  const requisito=s=>REQ_ES[s]||(/^Girar con un dulce/.test(s)?'Llevar un confite y girar con él':/^Daño por retroceso/.test(s)?'Recibir 294 de daño por retroceso':s.split(' | ')[0].replace(/ · /g,', '));
  // Devuelve {ok, lock, reqs:[{ok, n (texto), d (lo que tiene la carta), o (objeto)}]}
  function estadoEvo(p,c,e){
    if(e.t==='bloqueado')return{ok:false,lock:true,reqs:[{ok:false,n:requisito(e.req),d:'Próximamente'}]};
    const reqs=[],add=(ok,n,d,o)=>reqs.push({ok,n,d,o});
    if(e.nivel!=null)add(c.nivel>=e.nivel,'Nivel '+e.nivel,'tiene '+c.nivel);
    for(const[k,n]of costes(e))add(tengo(p,k)>=n,`${n>1?n+' × ':''}${objetoNombre(k)}`,'tienes '+tengo(p,k),k);
    if(e.t==='stats'){
      const s=stats(c),rel=s.atk>s.def?'>':s.atk<s.def?'<':'=',Q={'>':'Más Ataque que Defensa','<':'Más Defensa que Ataque','=':'Ataque y Defensa iguales'};
      add(rel===e.cmp,Q[e.cmp],`${s.atk} y ${s.def}`);
    }
    if(e.g)add(c.genero===e.g,e.g==='M'?'Ser macho':'Ser hembra',c.genero==='N'?'sin género':c.genero==='F'?'es hembra':'es macho');
    return{ok:reqs.every(r=>r.ok),reqs};
  }
  const puedeEvo=(p,c)=>evos(c.especieId).some(e=>estadoEvo(p,c,e).ok);
  // Gasta los objetos y cambia la especie: id, IVs, naturaleza, estrellas, nivel y arquetipo se conservan
  function evolucionar(p,c,e){
    if(!estadoEvo(p,c,e).ok)return false;
    for(const[k,n]of costes(e))gasta(p,k,n);
    const g1=grupoDe(c.especieId);c.especieId=e.a;
    if(typeof HabCarta!=='undefined')HabCarta.alEvolucionar(c);   // misma ranura de habilidad en la nueva especie
    if(typeof Experiencia!=='undefined'&&grupoDe(e.a)!==g1)c.xp=Experiencia.xpTotal(grupoDe(e.a),c.nivel);   // otra curva de experiencia: se conserva el nivel
    const r=rateDe(e.a);if(r===-1)c.genero='N';else if(r===0)c.genero='M';else if(r>=8)c.genero='F';   // especies de un solo género
    return true;
  }
  const gasta=(p,k,n)=>{p.objetos[k]=tengo(p,k)-n;if(p.objetos[k]<=0)delete p.objetos[k]};

  // ---------- Fusionar ----------
  // Las que sirven para fusionar con ella y las de su línea que no, con el motivo
  function copias(p,c){const si=[],no=[];
    for(const m of p.box){if(m.id===c.id)continue;const r=Fusion.puedeFusionar(c,m,EVOLUCIONES);if(r.ok)si.push(m);else if(Fusion.mismaLinea(c,m,EVOLUCIONES))no.push([m,r.motivo])}
    si.sort((a,b)=>a.nivel-b.nivel||(a.estrellas||0)-(b.estrellas||0)||a.especieId-b.especieId);return{si,no};
  }

  // [especie, nivel, arquetipo, género?, estrellas?, habilidad?, objeto?, tr?] → cartas de prueba en la box
  function darPrueba(p,lista){
    for(const[sp,nv,aq,gen,est,hab,obj,tr]of lista){const c=Guardado.nuevaCarta(p,{especieId:sp,arquetipo:aq,tr},'prueba');c.nivel=nv;if(gen)c.genero=gen;if(est)c.estrellas=est;
      if(hab){c.habilidad=hab;c.habSlot=HabCarta.slotDe(sp,hab)}if(obj)c.objeto=obj}
  }
  // La mejor de la box: la que acompaña al jugador en el inicio si no ha elegido compañero
  const fuerza=c=>ORD.indexOf(rz(c.especieId))*1000+c.nivel*10+(c.estrellas||0)*60;
  const companero=p=>p.box.find(c=>c.id===p.companero)||[...p.box].sort((a,b)=>fuerza(b)-fuerza(a))[0]||null;

  return{ORD,ST,rz,nombre,tipos,nombreArq,grupoDe,asegurar,datosEsp,kitListo,kitDe,stats,evos,costes,tengo,gasta,estadoEvo,puedeEvo,evolucionar,copias,darPrueba,companero,fuerza};
})();
