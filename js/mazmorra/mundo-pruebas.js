// MUNDO MISTERIOSO · MUNDO DE PRUEBAS: un piso fijo, siempre igual, para probar los ataques y las mecánicas (código PURO: sin DOM ni red).
// No toca la partida: lo que pase aquí no se guarda. El panel 🧪 está en panel-pruebas.js.
// Se llena solo: los objetos salen de OBJETOS_MD, las trampas de TRAMPAS_MD y los estados de ESTADOS_MD. Si añades uno nuevo, aparece aquí sin tocar nada.
// Para añadir una zona (una mecánica nueva): mete su sala en ZONAS, su pasillo en PASILLOS y, si lleva cosas, colócalas en puebla().
// El motor llama a mapa() y puebla() al entrar y a turno() al acabar cada turno. ops = opciones del panel (motor-md.js las lee como E.pr).
const MundoPruebas=(()=>{
  const W=46,H=41;
  // Un Pokémon de cada tipo (de un solo tipo) para ver las efectividades
  const POR_TIPO={normal:143,fire:58,water:54,elec:25,leaf:114,ice:712,fighting:66,poison:88,ground:104,flying:821,psychic:63,bug:10,rock:185,ghost:353,dragon:147,dark:197,steel:599,fairy:173};
  // Para cada tipo de ATAQUE, un Pokémon de dos tipos que lo recibe x4 (Normal y Dragón no tienen ninguno)
  const POR_X4={fire:212,water:76,elec:130,leaf:260,ice:149,fighting:248,poison:547,ground:306,flying:286,psychic:454,bug:103,rock:6,ghost:720,dark:792,steel:719,fairy:560};
  const MUNECO=185,JEFE=251,RIVALES=[74,41,27],CLIENTES=[172,175],COMPANERO=133;
  const ZONAS={   // x,y,w,h de cada sala · a = casilla a la que lleva el botón «Ir a»
    plaza:   {n:'🏠 Plaza',          x:18,y:12,w:11,h:7, a:[23,15]},
    alcance: {n:'🎯 Alcance',        x:16,y:2, w:15,h:7, a:[17,5]},
    tipos:   {n:'🌈 Tipos',          x:2, y:11,w:13,h:9, a:[8,14]},
    combate: {n:'⚔️ Combate',        x:33,y:11,w:11,h:9, a:[36,15]},
    misiones:{n:'📋 Misiones',       x:3, y:2, w:11,h:6, a:[8,5]},
    jefe:    {n:'👑 Jefe',           x:33,y:2, w:11,h:7, a:[38,7]},
    trampas: {n:'🪤 Trampas',        x:3, y:23,w:12,h:6, a:[9,25]},
    objetos: {n:'🎒 Objetos',        x:18,y:22,w:11,h:7, a:[23,22]},
    x4:      {n:'💥 Reciben x4 de…', x:15,y:32,w:17,h:7, a:[23,37]},
    agua:    {n:'🌊 Agua',           x:33,y:23,w:11,h:6, a:[35,25]},
  };
  const PASILLOS=[[23,9,1,3],[23,19,1,3],[15,15,3,1],[29,15,4,1],[14,5,2,1],[31,5,2,1],[15,25,3,1],[29,25,4,1],[8,8,1,3],[8,20,1,3],[38,9,1,2],[38,20,1,3],[23,29,1,3]];
  const IDS=Object.keys(ZONAS),iz=k=>IDS.indexOf(k);
  const rejilla=(z,i,dx=2,dy=2)=>{const n=Math.floor((z.w-1)/dx)+1;return[z.x+(i%n)*dx,z.y+Math.floor(i/n)*dy]};   // sitio i dentro de una sala

  // Opciones del panel (todas se pueden cambiar en mitad de la prueba)
  const ops={ppInf:true,aciertan:false,criticos:false,sinHambre:true,responden:false,reclutan:false,niebla:false};

  function mapa(){
    const c=new Uint8Array(W*H),sala=new Int16Array(W*H).fill(-1),letreros=[],marcas=[];
    for(const[x,y,w,h]of PASILLOS)for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)c[j*W+i]=1;
    IDS.forEach((k,s)=>{const z=ZONAS[k];for(let j=z.y;j<z.y+z.h;j++)for(let i=z.x;i<z.x+z.w;i++){c[j*W+i]=1;sala[j*W+i]=s}
      letreros.push({x:z.x+(z.w-1)/2,y:z.y-.75,s:z.n})});
    for(const[x,y]of[[20,14],[26,14],[20,16],[26,16]]){c[y*W+x]=0;sala[y*W+x]=-1}   // columnas de la plaza: para probar paredes y esquinas
    for(let y=24;y<=27;y++)for(let x=36;x<=42;x++)if(!(x>=38&&x<=40&&y>=25&&y<=26))c[y*W+x]=2;   // lago con una isla en medio
    const z=ZONAS.alcance;for(const[y,d]of[[3,1],[5,4],[7,10]]){marcas.push([z.x+1,y]);letreros.push({x:z.x+1+d,y:y+.72,s:d===1?'1 casilla':d+' casillas',p:1})}
    Object.keys(POR_TIPO).forEach((t,i)=>{const[x,y]=sitioTipo(i);letreros.push({x,y:y+.72,s:t,tipo:t,p:1})});
    Object.keys(POR_X4).forEach((t,i)=>{const[x,y]=sitioX4(i);letreros.push({x,y:y+.72,s:t,tipo:t,p:1})});
    return{ancho:W,alto:H,c,sala,salas:IDS.map(k=>{const{x,y,w,h}=ZONAS[k];return{x,y,w,h}}),letreros,marcas,
      emblema:[ZONAS.jefe.x+ZONAS.jefe.w/2,ZONAS.jefe.y+ZONAS.jefe.h/2],   // solo sale en los tilesets que lo tienen
      inicio:{x:23,y:15,sala:iz('plaza')},escalera:{x:28,y:18,sala:iz('plaza')}};
  }
  const sitioTipo=i=>[3+(i%6)*2,12+Math.floor(i/6)*3],sitioX4=i=>[16+(i%8)*2,33+Math.floor(i/8)*3];

  // Coloca una unidad. extra: quieto = muñeco (no se mueve ni muere) · casa = sala de la que no sale a por ti
  function pon(E,A,id,x,y,bando,extra={},nivel=E.maz.nivel){
    if(!E.D.esp[id])return null;
    const u=A.crearUnidad(E,{id,nivel},bando);[u.x,u.y]=A.libreCerca(E,x,y,u);Object.assign(u,extra);E.unidades.push(u);return u;
  }
  function puebla(E,A){
    const Z=ZONAS,al=Z.alcance;
    for(const[y,d]of[[3,1],[5,4],[7,10]])pon(E,A,MUNECO,al.x+1+d,y,'enem',{quieto:true,dir:6});
    Object.values(POR_TIPO).forEach((id,i)=>pon(E,A,id,...sitioTipo(i),'enem',{quieto:true}));
    Object.values(POR_X4).forEach((id,i)=>pon(E,A,id,...sitioX4(i),'enem',{quieto:true}));
    pon(E,A,54,39,25,'enem',{quieto:true});   // en la isla: solo se llega nadando, volando o con un ataque a distancia
    ponRivales(E,A);ponJefe(E,A);ponClientes(E,A);
    const ks=Object.keys(TRAMPAS_MD);ks.forEach((k,i)=>{const[x,y]=rejilla({...Z.trampas,x:Z.trampas.x+1,y:Z.trampas.y+1,w:Z.trampas.w-2},i,3,2);E.trampas.push({x,y,k,vista:true})});
    ponObjetos(E);
    E.niebla=ops.niebla;if(!ops.niebla)E.vistos.fill(1);
  }
  const ponRivales=(E,A)=>RIVALES.slice(0,2).map((id,i)=>pon(E,A,id,39,13+i*4,'enem',{casa:iz('combate'),ring:true})).filter(Boolean);
  function ponJefe(E,A){const u=pon(E,A,JEFE,39,4,'enem',{casa:iz('jefe'),jefe:true});if(u){u.st={...u.st,hp:u.st.hp*4};u.hp=u.st.hp}return u}
  function ponClientes(E,A){   // una misión de rescate y otra de entrega, que vuelven a salir al cumplirlas
    E.misiones=[{id:'p1',tipo:'rescate',piso:E.piso,cliente:CLIENTES[0],hecho:false,prog:0},{id:'p2',tipo:'entrega',piso:E.piso,cliente:CLIENTES[1],obj:'manzana',hecho:false,prog:0}];
    return E.misiones.map((m,i)=>pon(E,A,m.cliente,6+i*4,4,'cliente',{mision:m.id},5)).filter(Boolean);
  }
  function ponObjetos(E){   // un objeto de cada; los que falten vuelven a salir
    Object.keys(OBJETOS_MD).forEach((k,i)=>{const[x,y]=rejilla({...ZONAS.objetos,y:ZONAS.objetos.y+1},i);
      if(E.objetos.some(o=>o.x===x&&o.y===y)||E.unidades.some(u=>u.vivo&&u.x===x&&u.y===y))return;
      const o={x,y,k};if(OBJETOS_MD[k].dinero)o.n=100;E.objetos.push(o)});
  }
  function turno(E,A){
    ponObjetos(E);
    const vuelve=(clave,falta,fn)=>{   // lo que falta vuelve a salir a los 5 turnos
      if(!falta){E['_'+clave]=0;return}
      E['_'+clave]=(E['_'+clave]||0)+1;if(E['_'+clave]<5)return;E['_'+clave]=0;
      for(const u of fn(E,A))E.ev.push({k:'nuevo',u:u.uid});
    };
    vuelve('ring',!E.unidades.some(u=>u.ring&&u.vivo&&u.bando==='enem'),ponRivales);
    vuelve('mis',E.misiones.every(m=>m.hecho),ponClientes);
  }

  // ---- lo que usa el panel ----
  const lider=E=>E.equipo.find(u=>u.lider);
  const usosDe=nv=>[0,...MotorMD.USOS_NIVEL][Math.max(1,Math.min(5,nv))-1];
  function ponAtaques(E,claves,nv){const u=lider(E);u.movs=claves.filter(k=>E.D.mov[k]&&E.D.mov[k].alc).slice(0,4).map(k=>MotorMD.nuevoMov(E,k,usosDe(nv)))}
  function cambiaLider(E,id,nivel){   // otra especie u otro nivel, en el mismo sitio y con los mismos ataques
    const u=lider(E),n=MotorMD.crearUnidad(E,{id,nivel},'eq');
    for(const k of['id','nombre','nivel','xp','grupo','tipos','tipos0','peso','base','baseExp','st'])u[k]=n[k];u.orig=u.forma=null;for(const k in u.vol)MotorMD.X.quita(E,u,k);
    u.hp=u.st.hp;u.et={};u.est=null;
    const[x,y]=MotorMD.celda(E,u.x,u.y)===2?(u.x=-9,MotorMD.libreCerca(E,33,25,u)):[u.x,u.y];u.x=x;u.y=y;   // si estaba en el agua y ya no nada, a la orilla
  }
  function irA(E,k){const u=lider(E),[a,b]=ZONAS[k].a;u.x=-9;[u.x,u.y]=MotorMD.libreCerca(E,a,b,u);u.dir=k==='alcance'?2:u.dir;E.enEscalera=false;MotorMD.ver(E)}
  function ponNiebla(E){E.niebla=ops.niebla;E.vistos.fill(ops.niebla?0:1);MotorMD.ver(E)}   // al encenderla se olvida lo visto: así se prueba desde el principio
  function curar(E){for(const u of E.unidades)if(u.vivo){u.hp=u.st.hp;u.et={};u.est=null;u.amedr=u.sinTurno=false;for(const k in u.vol)MotorMD.X.quita(E,u,k);for(const m of u.movs)m.pp=m.ppMax}E.barriga=BARRIGA_MAX}
  function companero(E,A,id=COMPANERO){   // lo pone o, si ya está, lo quita
    const c=E.equipo.filter(u=>!u.lider);
    if(c.length){E.equipo=E.equipo.filter(u=>u.lider);E.unidades=E.unidades.filter(u=>!c.includes(u));return false}
    const L=lider(E),u=pon(E,A,id,L.x,L.y,'eq',{},L.nivel);if(u)E.equipo.push(u);return!!u;
  }
  function rival(E,A){const L=lider(E),[dx,dy]=MotorMD.DIRS[L.dir];let x=L.x+dx*2,y=L.y+dy*2;if(!MotorMD.celda(E,x,y)){x=L.x;y=L.y}
    return pon(E,A,RIVALES[E.sig%RIVALES.length],x,y,'enem',{},L.nivel)}
  // A quién le pone un estado el panel: a ti o al rival más cercano que veas
  function cercano(E){const L=lider(E),d=u=>Math.max(Math.abs(u.x-L.x),Math.abs(u.y-L.y));return MotorMD.vivos(E,'enem').sort((a,b)=>d(a)-d(b))[0]}

  const ids=()=>[...new Set([...Object.values(POR_TIPO),...Object.values(POR_X4),MUNECO,JEFE,...RIVALES,...CLIENTES,COMPANERO])];
  // La «mazmorra» que recibe el motor. pisos infinitos: la escalera solo cambia el decorado.
  const maz=(nivel,deco)=>({id:'pruebas',nombre:'Mundo de Pruebas',pisos:Infinity,tileset:TilesMD.TILESETS[deco]?deco:Object.keys(TilesMD.TILESETS)[0],enemigos:[],niveles:[nivel,nivel],nivel,mundo:MundoPruebas});
  function escalera(E){const l=Object.keys(TilesMD.TILESETS);E.maz.tileset=l[(l.indexOf(E.maz.tileset)+1)%l.length]}
  return{W,H,ZONAS,POR_TIPO,POR_X4,ops,mapa,puebla,turno,escalera,ids,maz,ponAtaques,cambiaLider,irA,ponNiebla,curar,companero,rival,cercano};
})();
if(typeof module!=='undefined')module.exports=MundoPruebas;
