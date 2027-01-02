// Lógica del modo aventura LIBRE (código PURO: sin red ni DOM). Una partida = tu viaje por una región, con su box propia.
// Lo que se guarda (todo JSON):
//   partida = {version:2, region, nombre, contador, pokes:[{uid,especieId,nivel,xp,genero,movs,tera?,obj?}], equipo:[uid...] (máx. 6),
//              objetos:{pokeball:n,...}, dinero, medallas:[], nodo (dónde estás), visitados:{id:1}, vencidos:{'nodo:e0':1,'nodo:gim':1},
//              hallazgos:{nodo:1}, enc:{id,nv,tera?} (salvaje en curso), pendCaptura:{id,nv,tera?}|null, stats:{combates,capturas,derrotas}, prueba? (1 = con los objetos clave de prueba)}
//   de cada Pokémon: movs = sus ataques (de uno a cuatro claves de la PokéAPI) · tera = su teratipo, si no es el primero de sus tipos · obj = la megapiedra elegida, si tiene varias
// Las funciones que necesitan datos del juego reciben `ctx`:
//   {Experiencia, grupoDe(id), EVOLUCIONES, rateDe(id), rz(id), ataques, piedras(id)}   (rz = rareza 'N'..'LR' · piedras = las megapiedras de una especie)
//   ataques = {salvaje(id,nivel), mejores(id,nivel), sabe(id,nivel), nuevos(id,de,a), alEvolucionar(id)}: PorNivel (js/datos/ataques-por-nivel.js) sin los que no sirven en este modo
const Aventura=(()=>{
  // Todo lo ajustable está aquí (valores de EJEMPLO para probar).
  const CFG={
    inicial:{nivel:5,pokeball:8,dinero:300},
    equipoMax:6,ataques:4,
    escala:{stat:[.05,.95],hp:[.6,.4],igual:6},   // multiplicador = a + b·nivel/100 (a nivel 100, sus stats base completas) · igual = puntos que se suman a cada característica a niveles bajos:
                                            // como en los juegos, al principio las especies se parecen más. Sin eso, uno fuerte tumba de un golpe a uno normal de su mismo nivel
    ritmo:2.5,                              // por cuánto se multiplica la velocidad en combate a nivel 0 (a nivel 100, por 1): marca cada cuánto atacan, y si no, al principio sería cada seis segundos
    salvaje:{ps:.85,atq:.9},                // los salvajes aguantan y pegan algo menos que uno de un entrenador
    xp:{salvaje:1/8,entrenador:1.5/8},      // XP = suma de stats base del rival · su nivel · factor
    dinero:{salvaje:5,entrenador:40},       // salvaje: nivel·5 · entrenador: suma de niveles·40 (o el `dinero` del entrenador)
    captura:{N:.85,R:.7,SR:.5,SSR:.35,UR:.2,LR:.1},   // probabilidad de atrapar según la rareza de la especie
    bolas:{pokeball:1,superball:1.5},       // multiplicador de cada tipo de bola
    huidaFallo:.2,                          // probabilidad de que el Pokémon escape tras fallar una bola
    claves:{megapulsera:'mega','orbe-tera':'tera',maximunequera:'dmx'},   // objeto clave → la mecánica que permite en combate (js/combate/permisos.js)
    tera:{prob:.06,nivel:2,xp:1.5},         // salvajes ya teracristalizados: solo salen si llevas el Orbe. Probabilidad, niveles de más y por cuánto se multiplica su experiencia
  };
  const mult=(c,n)=>c[0]+c[1]*n/100;
  const bst=st=>Object.values(st).reduce((a,b)=>a+b,0);
  function escalar(st,H,nv,cfg=CFG,salvaje=false){   // stats de combate de un Pokémon de cierto nivel
    const k=mult(cfg.escala.stat,nv),q=salvaje?cfg.salvaje:{ps:1,atq:1},out={};
    for(const s in st)out[s]=Math.max(1,Math.round(10*(st[s]*k+cfg.escala.igual*(1-nv/100))*(s==='atk'||s==='spa'?q.atq:1))/10);   // con un decimal: a niveles bajos son números muy pequeños
    return{st:out,H:Math.max(10,Math.round(H*mult(cfg.escala.hp,nv)*q.ps))};
  }
  const ritmo=(nv,cfg=CFG)=>1+(cfg.ritmo-1)*(1-nv/100);
  const xpVictoria=(bstRival,nv,entrenador,cfg=CFG)=>Math.max(1,Math.round(bstRival*nv*(entrenador?cfg.xp.entrenador:cfg.xp.salvaje)));
  const probCaptura=(rareza,bola='pokeball',cfg=CFG)=>Math.min(.95,(cfg.captura[rareza]??.5)*(cfg.bolas[bola]||1));
  const generoPor=r=>r===undefined||r===null?null:r<0?'N':r===0?'M':r>=8?'F':null;
  function sortearGenero(r,rng=Math.random){const g=generoPor(r);return g||(r===undefined||r===null?null:rng()*8<r?'F':'M')}

  const poke=(run,uid)=>run.pokes.find(p=>p.uid===uid);
  const equipo=run=>run.equipo.map(u=>poke(run,u)).filter(Boolean);
  const tengo=(run,k)=>run.objetos[k]||0;
  const dar=(run,pr)=>{for(const[k,n]of Object.entries(pr||{}))run.objetos[k]=(run.objetos[k]||0)+n};
  const gastar=(run,k,n)=>{run.objetos[k]=tengo(run,k)-n;if(run.objetos[k]<=0)delete run.objetos[k]};

  function nuevoPoke(run,especieId,nivel,ctx,rng=Math.random,mas={}){
    const p={uid:'a'+(++run.contador),especieId,nivel,xp:ctx.Experiencia.xpTotal(ctx.grupoDe(especieId),nivel),genero:sortearGenero(ctx.rateDe(especieId),rng),movs:ctx.ataques.salvaje(especieId,nivel),...mas};
    run.pokes.push(p);return p;
  }
  function nuevaPartida(R,inicialId,ctx,nombre='Entrenador',rng=Math.random){
    const run={version:2,region:R.id,nombre,contador:0,pokes:[],equipo:[],objetos:{pokeball:CFG.inicial.pokeball},dinero:CFG.inicial.dinero,medallas:[],
      nodo:R.inicio,visitados:{[R.inicio]:1},vencidos:{},hallazgos:{},enc:null,pendCaptura:null,stats:{combates:0,capturas:0,derrotas:0},creada:Date.now()};
    run.equipo.push(nuevoPoke(run,inicialId,CFG.inicial.nivel,ctx,rng).uid);
    return run;
  }

  // Al abrir una partida: le pone al día lo que le falte si es de una versión anterior. regiones = todas. Devuelve los objetos clave que cambian: {da, quita}
  //  · da: los de los rivales a los que ya había ganado · quita: los que no ha ganado a nadie (en las v1.0.107 y 1.0.108 los daba Kanto). Los de prueba (run.prueba) se quedan
  function alDia(run,regiones,ctx){
    run.stats=run.stats||{combates:0,capturas:0,derrotas:0};
    for(const p of run.pokes)if(!Array.isArray(p.movs)||!p.movs.length)p.movs=ctx.ataques.mejores(p.especieId,p.nivel);   // antes todos llevaban los más fuertes, al nivel que fuera
    const suyos=new Set();
    for(const R of regiones)for(const[id,n]of Object.entries(R.nodos))[...(n.entrenadores||[]).map((t,i)=>['e'+i,t]),...(n.gimnasio?[['gim',n.gimnasio]]:[])].forEach(([k,t])=>{
      if(run.vencidos[id+':'+k])for(const o in t.premio||{})if(CFG.claves[o])suyos.add(o)});
    const da=[...suyos].filter(o=>!tengo(run,o)),quita=run.prueba?[]:Object.keys(CFG.claves).filter(o=>tengo(run,o)&&!suyos.has(o));
    for(const o of da)dar(run,{[o]:1});for(const o of quita)delete run.objetos[o];
    return{da,quita};
  }

  // ---------- Ataques ----------
  // Cada uno lleva hasta cuatro. Al subir de nivel y al evolucionar aprende los suyos: si le queda hueco, se lo queda; si no, hay que elegir cuál olvida (lo pregunta la pantalla)
  function aprende(p,L,pasos){for(const k of L){if(p.movs.includes(k)||pasos.some(x=>x.k===k))continue;const hueco=p.movs.length<CFG.ataques;if(hueco)p.movs.push(k);pasos.push({k,hueco})}}
  const olvida=(p,fuera,k)=>{const i=p.movs.indexOf(fuera);if(i<0||p.movs.includes(k))return false;p.movs[i]=k;return true};
  const puedeLlevar=(p,ctx)=>[...new Set([...ctx.ataques.sabe(p.especieId,p.nivel),...p.movs])];   // todos los que ya ha aprendido: se pueden cambiar cuando se quiera
  function ponAtaques(p,L,ctx){const S=puedeLlevar(p,ctx),M=[...new Set(L)].filter(k=>S.includes(k)).slice(0,CFG.ataques);if(!M.length)return false;p.movs=M;return true}

  // ---------- Megaevolución, Teracristalización y Dinamax ----------
  const mecanicas=run=>{const M={};for(const[o,k]of Object.entries(CFG.claves))M[k]=tengo(run,o)>0;return M};
  // La megapiedra que usaría: la elegida o la primera de su especie que lleves. Sin Megapulsera no sirve de nada
  const misPiedras=(run,p,ctx)=>ctx.piedras(p.especieId).filter(k=>tengo(run,k)>0);
  const megapiedra=(run,p,ctx)=>{if(!mecanicas(run).mega)return null;const L=misPiedras(run,p,ctx);return L.includes(p.obj)?p.obj:L[0]||null};

  // ---------- Mapa libre ----------
  function vecinos(R,id){   // las conexiones valen en los dos sentidos
    const n=R.nodos[id];
    return Object.keys(R.nodos).filter(k=>k!==id&&((n.con||[]).includes(k)||(R.nodos[k].con||[]).includes(id)));
  }
  function acceso(run,R,id){   // {ok, motivo}
    const n=R.nodos[id];
    if(!n)return{ok:false,motivo:'No existe'};
    if(n.proximamente)return{ok:false,motivo:'Próximamente'};
    const q=n.requiere||{};
    if(q.medalla&&!run.medallas.includes(q.medalla))return{ok:false,motivo:'Necesitas la medalla '+q.medalla};
    if(q.medallas&&run.medallas.length<q.medallas)return{ok:false,motivo:'Necesitas '+q.medallas+' medallas'};
    return{ok:true};
  }
  const viajeRapido=(run,R)=>Object.keys(run.visitados).filter(id=>id!==run.nodo&&R.nodos[id]&&['pueblo','ciudad'].includes(R.nodos[id].tipo)&&acceso(run,R,id).ok);
  // Ir a un lugar vecino o, con rapido=true, a una ciudad/pueblo ya visitado. Devuelve {ok,motivo}.
  function ir(run,R,id,rapido=false){
    if(run.pendCaptura)return{ok:false,motivo:'Tienes un Pokémon por capturar'};
    const a=acceso(run,R,id);if(!a.ok)return a;
    if(rapido?!viajeRapido(run,R).includes(id):!vecinos(R,run.nodo).includes(id))return{ok:false,motivo:'No se puede ir allí desde aquí'};
    run.nodo=id;run.visitados[id]=1;run.enc=null;return{ok:true};
  }
  // El camino más corto desde donde estás hasta un lugar, pasando solo por sitios abiertos: ['ruta1','verde',…] (sin el de salida). null si no se puede llegar.
  // Para recorrerlo se va llamando a ir() con cada uno, igual que si se fuera a mano de vecino en vecino.
  function camino(run,R,id,pasa){
    const de={[run.nodo]:null},cola=[run.nodo];
    while(cola.length){
      const a=cola.shift();
      if(a===id){const L=[];for(let k=id;de[k]!=null;k=de[k])L.unshift(k);return L}
      for(const v of vecinos(R,a))if(!(v in de)&&pasa(v)){de[v]=a;cola.push(v)}
    }
    return null;
  }
  const rutaHasta=(run,R,id)=>camino(run,R,id,v=>acceso(run,R,v).ok);
  // Por qué no se puede llegar a un lugar ('' si se puede): lo que pide él mismo o el primer sitio cerrado que hay por el camino
  function bloqueo(run,R,id){
    const a=acceso(run,R,id);if(!a.ok)return a.motivo;
    if(rutaHasta(run,R,id))return'';
    const x=(camino(run,R,id,v=>!R.nodos[v].proximamente)||[]).find(v=>!acceso(run,R,v).ok);
    return x?'Antes hay que pasar por '+R.nodos[x].nombre:'Todavía no hay camino hasta allí';
  }

  // ---------- Evolución ----------
  function puedeEvo(run,p,e){
    if(e.t==='bloqueado'||e.t==='stats')return{ok:false,motivo:'Próximamente'};
    if(e.nivel!=null&&p.nivel<e.nivel)return{ok:false,motivo:'Nivel '+e.nivel};
    if(e.g&&p.genero!==e.g)return{ok:false,motivo:e.g==='M'?'Solo macho':'Solo hembra'};
    if(e.t==='objeto'){
      const cs=[[e.o,e.n],...(e.x||[])];
      if(!cs.every(([k,n])=>tengo(run,k)>=n))return{ok:false,motivo:'Faltan objetos',costes:cs};
      return{ok:true,costes:cs};
    }
    return{ok:true,costes:[]};
  }
  const opcionesEvo=(run,p,ctx)=>(ctx.EVOLUCIONES[p.especieId]||[]).map(e=>({e,...puedeEvo(run,p,e)}));
  function aplicarEvo(run,p,e,ctx){
    for(const[k,n]of puedeEvo(run,p,e).costes||[])gastar(run,k,n);
    const g1=ctx.grupoDe(p.especieId);p.especieId=e.a;
    if(ctx.grupoDe(e.a)!==g1)p.xp=ctx.Experiencia.xpTotal(ctx.grupoDe(e.a),p.nivel);
    const g=generoPor(ctx.rateDe(e.a));if(g)p.genero=g;
  }
  function evolucionar(run,p,e,ctx){   // evolución elegida por el jugador (objeto). Devuelve sus pasos (ver darXp) o false si no se puede
    if(!puedeEvo(run,p,e).ok)return false;
    const de=p.especieId,pasos=[];aplicarEvo(run,p,e,ctx);pasos.push({de,a:p.especieId});aprende(p,ctx.ataques.alEvolucionar(p.especieId),pasos);return pasos;
  }
  function evolucionAuto(run,p,ctx,rng=Math.random){   // las de nivel se hacen solas
    const out=[];
    for(let i=0;i<4;i++){
      const ok=(ctx.EVOLUCIONES[p.especieId]||[]).filter(e=>e.t==='nivel'&&puedeEvo(run,p,e).ok);
      if(!ok.length)break;
      const e=ok[Math.floor(rng()*ok.length)];out.push({de:p.especieId,a:e.a});aplicarEvo(run,p,e,ctx);
    }
    return out;
  }
  // Experiencia para uno. Devuelve {xp, antes, despues, pasos}: pasos = lo que le pasa, en orden: {de,a} evoluciona · {k,hueco} aprende el ataque k (hueco:false = ya tiene cuatro)
  function darXp(run,p,xp,ctx,rng){
    const antes=p.nivel,g0=ctx.grupoDe(p.especieId),pasos=[];p.xp+=xp;
    const fin=Math.max(antes,Math.min(ctx.Experiencia.NIVEL_MAX,ctx.Experiencia.nivelPorXp(g0,p.xp)));
    const evoluciona=n=>{for(const e of evolucionAuto(run,p,ctx,rng)){pasos.push(e);aprende(p,[...ctx.ataques.alEvolucionar(e.a),...(n?ctx.ataques.nuevos(e.a,n-1,n):[])],pasos)}};
    for(let n=antes+1;n<=fin;n++){p.nivel=n;aprende(p,ctx.ataques.nuevos(p.especieId,n-1,n),pasos);evoluciona(n)}
    if(fin===antes)evoluciona(0);
    if(ctx.grupoDe(p.especieId)!==g0)p.xp=ctx.Experiencia.xpTotal(ctx.grupoDe(p.especieId),p.nivel);
    return{xp,antes,despues:p.nivel,pasos};
  }
  // Caramelos: dan XP fija (Experiencia.XP_CARAMELO). Devuelve el resultado de darXp o null.
  function usarCaramelo(run,p,k,n,ctx,rng){
    const xpc=ctx.Experiencia.XP_CARAMELO[k];
    if(!xpc||p.nivel>=ctx.Experiencia.NIVEL_MAX)return null;
    const falta=ctx.Experiencia.xpTotal(ctx.grupoDe(p.especieId),ctx.Experiencia.NIVEL_MAX)-p.xp;
    n=Math.min(n,tengo(run,k),Math.ceil(falta/xpc));if(n<=0)return null;
    gastar(run,k,n);const r=darXp(run,p,n*xpc,ctx,rng);r.n=n;return r;
  }

  // ---------- Combates ----------
  const TERATIPOS='normal fire water elec leaf ice fighting poison ground flying psychic bug rock ghost dragon dark steel fairy'.split(' ');
  function elegirEnc(n,rng,run){
    const t=n.encuentros.reduce((s,e)=>s+e.peso,0);let q=rng()*t,k=0;
    while(k<n.encuentros.length-1&&(q-=n.encuentros[k].peso)>0)k++;
    const e=n.encuentros[k],o={id:e.id,nv:e.min+Math.floor(rng()*(e.max-e.min+1))};
    // Los salvajes no se transforman (no llevan pulsera ni nadie que se la ponga). La excepción: con el Orbe Teracristal, alguno raro sale ya hecho cristal, de cualquier tipo
    if(mecanicas(run).tera&&rng()<CFG.tera.prob){o.tera=TERATIPOS[Math.floor(rng()*TERATIPOS.length)];o.nv+=CFG.tera.nivel}
    return o;
  }
  // Acciones de combate del lugar actual: [{clave, tipo, titulo, enemigos, hecho}]. 'salvaje' fija un encuentro en la partida.
  function acciones(run,R,rng=Math.random){
    const n=R.nodos[run.nodo],out=[];
    if(n.encuentros&&n.encuentros.length){
      if(!run.enc)run.enc=elegirEnc(n,rng,run);
      out.push({clave:'salvaje',tipo:'salvaje',titulo:'Pokémon salvaje',enemigos:[run.enc],hecho:false});
    }
    (n.entrenadores||[]).forEach((t,i)=>out.push({clave:'e'+i,tipo:'entrenador',titulo:(t.titulo?t.titulo+' ':'')+t.nombre,enemigos:t.equipo,hecho:!!run.vencidos[run.nodo+':e'+i]}));
    if(n.gimnasio)out.push({clave:'gim',tipo:'gimnasio',titulo:(n.gimnasio.titulo?n.gimnasio.titulo+' ':'')+n.gimnasio.nombre,enemigos:n.gimnasio.equipo,hecho:!!run.vencidos[run.nodo+':gim']});
    return out;
  }
  const accion=(run,R,clave,rng)=>acciones(run,R,rng).find(a=>a.clave===clave&&!a.hecho&&!run.pendCaptura)||null;
  const datosRival=(R,run,clave)=>{const n=R.nodos[run.nodo];return clave==='gim'?n.gimnasio:clave[0]==='e'?n.entrenadores[+clave.slice(1)]:null};
  // p = {clave, enemigos:[{id,nv,bst}], usados:[uid]}. Devuelve el informe para la pantalla.
  function victoria(run,R,p,ctx,rng=Math.random){
    const esT=p.clave!=='salvaje',rival=esT?datosRival(R,run,p.clave):null;
    const inf={xp:0,dinero:0,subidas:[],medalla:null,premio:null,captura:null};
    inf.xp=Math.round(p.enemigos.reduce((s,e)=>s+xpVictoria(e.bst||300,e.nv,esT),0)*(!esT&&p.enemigos[0].tera?CFG.tera.xp:1));
    inf.dinero=esT?(rival.dinero??p.enemigos.reduce((s,e)=>s+e.nv,0)*CFG.dinero.entrenador):p.enemigos[0].nv*CFG.dinero.salvaje;
    run.dinero+=inf.dinero;
    for(const uid of new Set(p.usados)){const q=poke(run,uid);if(q)inf.subidas.push({uid,...darXp(run,q,inf.xp,ctx,rng)})}
    run.stats.combates++;
    if(esT){
      run.vencidos[run.nodo+':'+p.clave]=1;
      if(rival.medalla&&!run.medallas.includes(rival.medalla)){run.medallas.push(rival.medalla);inf.medalla=rival.medalla}
      if(rival.premio){dar(run,rival.premio);inf.premio=rival.premio}
    }else{const e=p.enemigos[0];run.pendCaptura={id:e.id,nv:e.nv,...(e.tera&&{tera:e.tera})};inf.captura=run.pendCaptura;run.enc=null}
    return inf;
  }
  const derrota=run=>{run.stats.derrotas++;return{}};   // sin castigo: puedes volver a intentarlo

  // ---------- Captura, tienda, hallazgos y equipo ----------
  function lanzarBola(run,ctx,bola='pokeball',rng=Math.random){
    const c=run.pendCaptura;if(!c)return{ok:false,motivo:'nada'};
    if(!(tengo(run,bola)>0))return{ok:false,motivo:'sinBolas'};
    gastar(run,bola,1);
    const prob=probCaptura(ctx.rz(c.id),bola);
    if(rng()<prob){
      const p=nuevoPoke(run,c.id,c.nv,ctx,rng,c.tera?{tera:c.tera}:{}),enEquipo=run.equipo.length<CFG.equipoMax;
      if(enEquipo)run.equipo.push(p.uid);
      run.pendCaptura=null;run.stats.capturas++;
      return{ok:true,capturado:true,poke:p,enEquipo};
    }
    if(rng()<CFG.huidaFallo){run.pendCaptura=null;return{ok:true,capturado:false,huyo:true}}
    return{ok:true,capturado:false,huyo:false,prob};
  }
  const soltarCaptura=run=>{run.pendCaptura=null};
  function comprar(run,o,precio,n=1){
    if(run.dinero<precio*n)return false;
    run.dinero-=precio*n;dar(run,{[o]:n});return true;
  }
  function recogerHallazgo(run,R){
    const n=R.nodos[run.nodo];
    if(!n.hallazgo||run.hallazgos[run.nodo])return null;
    run.hallazgos[run.nodo]=1;dar(run,n.hallazgo);return n.hallazgo;
  }
  function alternarEquipo(run,uid){   // devuelve '' si ok o el motivo
    const i=run.equipo.indexOf(uid);
    if(i>=0){if(run.equipo.length<=1)return'Necesitas al menos un Pokémon en el equipo';run.equipo.splice(i,1);return''}
    if(run.equipo.length>=CFG.equipoMax)return'El equipo ya tiene '+CFG.equipoMax;
    run.equipo.push(uid);return'';
  }
  function ponerPrimero(run,uid){   // el primero es el que sale a pelear y el que anda por el mapa
    const i=run.equipo.indexOf(uid);if(i<0)return false;
    run.equipo.splice(i,1);run.equipo.unshift(uid);return true;
  }
  function liberar(run,uid){
    if(run.pokes.length<=1)return'No puedes liberar a tu último Pokémon';
    if(run.equipo.includes(uid)&&run.equipo.length<=1)return'Necesitas al menos un Pokémon en el equipo';
    run.pokes=run.pokes.filter(p=>p.uid!==uid);run.equipo=run.equipo.filter(u=>u!==uid);return'';
  }
  return{CFG,bst,escalar,ritmo,xpVictoria,probCaptura,sortearGenero,poke,equipo,tengo,nuevaPartida,nuevoPoke,alDia,vecinos,acceso,viajeRapido,ir,rutaHasta,bloqueo,
    olvida,puedeLlevar,ponAtaques,mecanicas,misPiedras,megapiedra,opcionesEvo,evolucionar,darXp,usarCaramelo,acciones,accion,victoria,derrota,lanzarBola,soltarCaptura,comprar,
    recogerHallazgo,alternarEquipo,ponerPrimero,liberar};
})();
if(typeof module!=='undefined')module.exports=Aventura;