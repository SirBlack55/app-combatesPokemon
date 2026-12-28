// MUNDO MISTERIOSO · Motor por turnos (código PURO: sin DOM ni red; se prueba en Node).
// Cada acción del jugador gasta un turno; después actúan los compañeros (IA) y luego los enemigos (IA).
// Todo lo que pasa se apunta en E.ev (eventos) y la pantalla lo va reproduciendo con animaciones.
// Daño: fórmula de los juegos principales (nivel, potencia, Ataque/Defensa, STAB x1.5, tabla de tipos de tipos.js, crítico 1/16 x1.5).
// Alcance de los ataques: frente (casilla de delante) · proyectil (4 casillas en línea) · rayo (10 en línea) · sala (toda la sala) · yo.
const MotorMD=(()=>{
  const DIRS=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];   // S SE E NE N NO O SO (= filas de los sprites)
  const NORMAL={key:'_normal',n:'Ataque normal',t:null,cat:'phy',p:20,acc:100,alc:'frente',usable:true};
  // Nivel de los ataques: sube al usarlos. Usos necesarios para llegar a Nv 2, 3, 4 y 5 (números de prueba).
  // Cada nivel: +10 % de potencia y +2 PP máximos.
  const USOS_NIVEL=[20,50,100,200],nivelMov=usos=>1+USOS_NIVEL.filter(n=>(usos||0)>=n).length;
  const ALCANCE={proyectil:4,rayo:10},MAX_EQUIPO=4,MAX_ENEMIGOS=10;
  const OBJ=typeof OBJETOS_MD!=='undefined'?OBJETOS_MD:{};
  const EST=typeof ESTADOS_MD!=='undefined'?ESTADOS_MD:{},TRP=typeof TRAMPAS_MD!=='undefined'?TRAMPAS_MD:{};
  const INMUNE={brn:['fire'],par:['elec'],psn:['poison','steel'],tox:['poison','steel'],frz:['ice']};   // objetos-md.js va antes que este archivo
  const ETQ={atk:'el Ataque',def:'la Defensa',spa:'el Ataque Especial',spd:'la Defensa Especial',spe:'la Velocidad',acc:'la Precisión',eva:'la Evasión'};

  // ---- azar con estado dentro de la partida (repetible con la misma semilla) ----
  function rnd(E){E.s=(E.s+0x6D2B79F5)>>>0;let t=E.s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
  const ri=(E,a,b)=>a+Math.floor(rnd(E)*(b-a+1)),elige=(E,l)=>l[Math.floor(rnd(E)*l.length)];

  // ---- stats, tipos y experiencia ----
  const calcStats=(b,L)=>{const f=k=>Math.floor(2*b[k]*L/100)+5;return{hp:Math.floor(2*b.hp*L/100)+L+10,atk:f('atk'),def:f('def'),spa:f('spa'),spd:f('spd'),spe:f('spe')}};
  const mul=n=>n>=0?(2+n)/2:2/(2-n),stat=(u,k)=>u.st[k]*mul(u.et[k]||0);
  const efic=(t,tipos)=>t&&typeof tEff==='function'?tEff(t,tipos):1;
  const xpTotal=(g,n)=>typeof Experiencia!=='undefined'?Experiencia.xpTotal(g,n):Math.floor(n**3);
  const nivelPorXp=(g,xp)=>{if(typeof Experiencia!=='undefined')return Experiencia.nivelPorXp(g,xp);let n=1;while(n<100&&xpTotal(g,n+1)<=xp)n++;return n};
  function movsIniciales(D,id,nivel){   // los 4 últimos ataques aprendidos por nivel (como un Pokémon salvaje de los juegos)
    const k=[];for(const[lv,key]of D.esp[id].aprende)if(lv<=nivel&&D.mov[key]&&D.mov[key].usable&&!k.includes(key))k.push(key);
    return k.slice(-4);
  }

  // ---- mapa ----
  const celda=(E,x,y)=>x<0||y<0||x>=E.mapa.ancho||y>=E.mapa.alto?0:E.mapa.c[y*E.mapa.ancho+x];
  const salaDe=(E,x,y)=>E.mapa.sala[y*E.mapa.ancho+x];
  const pisable=(u,E,x,y)=>{const c=celda(E,x,y);return c===1||(c===2&&(u.tipos.includes('water')||u.tipos.includes('flying')))};
  const diagOk=(E,x,y,d)=>{const[dx,dy]=DIRS[d];return!(dx&&dy)||(celda(E,x+dx,y)!==0&&celda(E,x,y+dy)!==0)};   // no se cortan esquinas de muro
  const ocupante=(E,x,y)=>E.unidades.find(u=>u.vivo&&u.x===x&&u.y===y);
  const cheb=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
  const visible=(E,a,b)=>{const ra=salaDe(E,a.x,a.y);return(ra>=0&&ra===salaDe(E,b.x,b.y))||cheb(a,b)<=2};
  const lider=E=>E.equipo.find(u=>u.lider);
  const rival=(a,b)=>a.bando!==b.bando&&a.bando!=='cliente'&&b.bando!=='cliente';   // los clientes de las misiones no luchan
  const vivos=(E,bando)=>E.unidades.filter(u=>u.vivo&&(!bando||u.bando===bando));

  function crearUnidad(E,p,bando){   // p = {id,nivel,xp?,movs?,uid?}
    const e=E.D.esp[p.id],st=calcStats(e.base,p.nivel);
    const ks=(p.movs&&p.movs.length?p.movs:movsIniciales(E.D,p.id,p.nivel)).filter(k=>E.D.mov[k]&&E.D.mov[k].usable);
    return{uid:E.sig++,guid:p.uid??null,id:p.id,nombre:e.nombre,nivel:p.nivel,xp:p.xp??xpTotal(e.grupo,p.nivel),grupo:e.grupo,
      tipos:e.tipos,base:e.base,baseExp:e.baseExp,st,hp:st.hp,x:0,y:0,dir:0,bando,lider:false,vivo:true,
      movs:ks.map(k=>nuevoMov(E,k,(p.usos||{})[k])),usosG:{...(p.usos||{})},et:{},regen:0,mem:null,destino:null};
  }
  function nuevoMov(E,k,usos){const pp=E.D.mov[k].pp+2*(nivelMov(usos)-1);return{key:k,pp,ppMax:pp,usos:usos||0}}

  // ---- expedición y pisos ----
  function nuevaExpedicion({maz,equipo,D,semilla,mochila,misiones}){
    const E={maz,D,piso:0,s:(semilla??Math.random()*4294967296)>>>0,sig:1,turno:0,unidades:[],ev:[],fin:null,reclutados:[],enEscalera:false,
      mochila:(mochila||[]).filter(k=>OBJ[k]&&!OBJ[k].dinero).slice(0,MOCHILA_MAX),dinero:0,barriga:BARRIGA_MAX,objetos:[]};
    E.pr=maz.mundo?maz.mundo.ops:null;   // Mundo de Pruebas (mundo-pruebas.js): opciones del panel; null en las mazmorras de verdad
    E.misiones=(misiones||[]).map(m=>({...m,hecho:false,prog:0}));
    E.equipo=equipo.map((p,i)=>{const u=crearUnidad(E,p,'eq');u.lider=i===0;return u});
    nuevoPiso(E);return E;
  }
  function libreCerca(E,x0,y0,u){   // casilla libre más cercana (búsqueda en anchura)
    const W=E.mapa.ancho,vist=new Set([y0*W+x0]),cola=[[x0,y0]];
    while(cola.length){const[x,y]=cola.shift();if(pisable(u,E,x,y)&&!ocupante(E,x,y))return[x,y];
      for(const[dx,dy]of DIRS){const nx=x+dx,ny=y+dy,k=ny*W+nx;if(!vist.has(k)&&celda(E,nx,ny)!==0){vist.add(k);cola.push([nx,ny])}}}
    return[x0,y0];
  }
  function salaJefe(){   // piso del jefe: una sola sala grande, sin escalera
    const W=26,H=20,c=new Uint8Array(W*H),sala=new Int16Array(W*H).fill(-1),r={x:4,y:3,w:18,h:13};
    for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){c[y*W+x]=1;sala[y*W+x]=0}
    for(const[x,y]of[[6,5],[19,5],[6,13],[19,13]])c[y*W+x]=2;   // charcos decorativos
    return{ancho:W,alto:H,c,sala,salas:[r],inicio:{x:13,y:14,sala:0},escalera:{x:-5,y:-5,sala:-1}};
  }
  function nuevoPiso(E){
    E.piso++;E.jefeSala=!!(E.maz.jefe&&E.piso===E.maz.pisos);
    E.mapa=E.maz.mundo?E.maz.mundo.mapa():E.jefeSala?salaJefe():GeneradorMD.generar({semilla:ri(E,0,2147483646),agua:E.maz.agua});
    E.vistos=new Uint8Array(E.mapa.ancho*E.mapa.alto);E.enEscalera=false;E.spawn=0;
    E.unidades=E.equipo.filter(u=>u.vivo);
    const L=lider(E);E.unidades=[L,...E.unidades.filter(u=>u!==L)];
    for(const u of E.unidades){u.x=-9;u.y=-9}
    for(const u of E.unidades){[u.x,u.y]=libreCerca(E,E.mapa.inicio.x,E.mapa.inicio.y,u);u.et={};u.dir=0;u.mem=null}
    // Clientes de las misiones de este piso (rescate / entrega)
    for(const m of E.misiones)if(!m.hecho&&(m.tipo==='rescate'||m.tipo==='entrega')&&m.piso===E.piso&&E.D.esp[m.cliente]){
      const s=E.mapa.salas.filter((r,i)=>i!==E.mapa.inicio.sala),r=elige(E,s.length?s:E.mapa.salas);
      const u=crearUnidad(E,{id:m.cliente,nivel:5},'cliente');[u.x,u.y]=libreCerca(E,ri(E,r.x,r.x+r.w-1),ri(E,r.y,r.y+r.h-1),u);u.mision=m.id;E.unidades.push(u);
      E.ev.push({k:'msg',s:`📋 Misión: ¡${u.nombre} está en este piso!`});
    }
    E.objetos=[];E.trampas=[];
    if(E.maz.mundo){E.maz.mundo.puebla(E,API);ver(E);E.ev.push({k:'piso',piso:E.piso});return}
    if(E.jefeSala){   // el jefe espera arriba de la sala
      const j=E.maz.jefe,u=crearUnidad(E,{id:j.id,nivel:j.nivel},'enem');
      u.st={...u.st,hp:Math.round(u.st.hp*(j.vida||3))};u.hp=u.st.hp;u.jefe=true;u.x=13;u.y=5;u.dir=0;E.unidades.push(u);
      ver(E);E.ev.push({k:'piso',piso:E.piso});E.ev.push({k:'jefe',u:u.uid});E.ev.push({k:'msg',s:j.texto||'¡Cuidado!'});E.ev.push({k:'msg',s:`¡${u.nombre} aparece! ¡Derrótalo para superar la mazmorra!`});
      return;
    }
    const n=ri(E,3,5)+Math.floor(E.piso/2);
    for(let i=0;i<n;i++)aparece(E,E.mapa.inicio.sala);
    const no=ri(E,3,6);for(let i=0;i<no;i++)ponObjeto(E);
    const nt=ri(E,2,3)+Math.floor(E.piso/2);for(let i=0;i<nt;i++)ponTrampa(E);
    ver(E);E.ev.push({k:'piso',piso:E.piso});
  }
  function aparece(E,evitaSala){   // un enemigo nuevo en una sala que no sea la del líder
    const L=lider(E),pool=E.maz.enemigos.filter(([,p])=>p<=E.piso).map(([id])=>id).filter(id=>E.D.esp[id]);
    const salas=E.mapa.salas.map((s,i)=>i).filter(i=>i!==evitaSala&&i!==salaDe(E,L.x,L.y));
    if(!pool.length||!salas.length)return null;
    const s=E.mapa.salas[elige(E,salas)],x=ri(E,s.x,s.x+s.w-1),y=ri(E,s.y,s.y+s.h-1);
    if(ocupante(E,x,y)||celda(E,x,y)!==1||(x===E.mapa.escalera.x&&y===E.mapa.escalera.y))return null;
    const[a,b]=E.maz.niveles,nb=a+Math.round((b-a)*(E.piso-1)/Math.max(1,E.maz.pisos-1));
    const u=crearUnidad(E,{id:elige(E,pool),nivel:Math.max(1,nb+ri(E,-1,1))},'enem');
    u.x=x;u.y=y;u.dir=ri(E,0,7);E.unidades.push(u);return u;
  }
  function ponObjeto(E){   // un objeto al azar (según su peso) en el suelo de una sala
    const ks=Object.keys(OBJ),tot=ks.reduce((a,k)=>a+OBJ[k].peso,0);let r=rnd(E)*tot,k=0;while(r>OBJ[ks[k]].peso)r-=OBJ[ks[k++]].peso;
    const s=elige(E,E.mapa.salas),x=ri(E,s.x,s.x+s.w-1),y=ri(E,s.y,s.y+s.h-1);
    if(celda(E,x,y)!==1||(x===E.mapa.escalera.x&&y===E.mapa.escalera.y)||E.objetos.some(o=>o.x===x&&o.y===y))return;
    const o={x,y,k:ks[k]};if(OBJ[o.k].dinero)o.n=ri(E,8,25)*(4+E.piso)*2;   // Poké: más en los pisos de abajo
    E.objetos.push(o);
  }
  function ponTrampa(E){
    const ks=Object.keys(TRP);if(!ks.length)return;const tot=ks.reduce((a,k)=>a+TRP[k].peso,0);let r=rnd(E)*tot,k=0;while(r>TRP[ks[k]].peso)r-=TRP[ks[k++]].peso;
    const s=elige(E,E.mapa.salas),x=ri(E,s.x,s.x+s.w-1),y=ri(E,s.y,s.y+s.h-1);
    const L=lider(E);
    if(celda(E,x,y)!==1||(x===E.mapa.escalera.x&&y===E.mapa.escalera.y)||E.objetos.some(o=>o.x===x&&o.y===y)||E.trampas.some(o=>o.x===x&&o.y===y)||ocupante(E,x,y)||Math.max(Math.abs(x-L.x),Math.abs(y-L.y))<=2)return;
    E.trampas.push({x,y,k:ks[k],vista:false});
  }
  function ver(E){   // casillas descubiertas (minimapa): la sala entera o 2 casillas alrededor en los pasillos
    const L=lider(E),{ancho:W,salas}=E.mapa,s=salaDe(E,L.x,L.y);
    const marca=(x0,y0,x1,y1)=>{for(let y=Math.max(0,y0);y<=Math.min(E.mapa.alto-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(W-1,x1);x++)E.vistos[y*W+x]=1};
    if(s>=0){const r=salas[s];marca(r.x-1,r.y-1,r.x+r.w,r.y+r.h)}else marca(L.x-2,L.y-2,L.x+2,L.y+2);
  }

  // ---- acción del jugador ----
  function accion(E,a){
    if(E.fin)return false;
    const L=lider(E);let gasto=false;
    if(['mover','atacar','mov','esperar','objeto'].includes(a.tipo)&&!puedeActuar(E,L)){finTurno(E);return true}   // dormido, paralizado...
    if(a.tipo==='mover')gasto=mover(E,L,a.dir,true);
    else if(a.tipo==='girar'){if(L.dir!==a.dir){L.dir=a.dir;E.ev.push({k:'gira',u:L.uid,dir:a.dir})}return false}
    else if(a.tipo==='atacar')gasto=usar(E,L,-1,true);
    else if(a.tipo==='mov')gasto=usar(E,L,a.i,true);
    else if(a.tipo==='esperar')gasto=true;
    else if(a.tipo==='objeto')gasto=usarObjeto(E,L,a.i);
    else if(a.tipo==='bajar'){if(!E.enEscalera)return false;if(E.maz.mundo)E.maz.mundo.escalera(E);if(E.piso>=E.maz.pisos){E.fin='victoria';E.ev.push({k:'fin',gana:true})}else nuevoPiso(E);return true}
    if(gasto)finTurno(E);
    return gasto;
  }
  function mover(E,u,dir,jugador){
    if(confuso(E,u))dir=ri(E,0,7);
    const[dx,dy]=DIRS[dir],nx=u.x+dx,ny=u.y+dy;u.dir=dir;
    const gira=()=>{E.ev.push({k:'gira',u:u.uid,dir});return false};
    if(!diagOk(E,u.x,u.y,dir)||!pisable(u,E,nx,ny))return gira();
    const o=ocupante(E,nx,ny);
    if(o&&o.bando==='cliente'){if(jugador)hablaCliente(E,u,o);return gira()}
    if(o){if(!(jugador&&o.bando===u.bando&&pisable(o,E,u.x,u.y)))return gira();
      o.x=u.x;o.y=u.y;o.dir=(dir+4)%8;E.ev.push({k:'mov',u:o.uid,a:[o.x,o.y],dir:o.dir})}   // intercambio con un compañero
    u.x=nx;u.y=ny;E.ev.push({k:'mov',u:u.uid,a:[nx,ny],dir});
    if(u.lider){const es=nx===E.mapa.escalera.x&&ny===E.mapa.escalera.y;if(es&&!E.enEscalera)E.ev.push({k:'escalera'});E.enEscalera=es;recoger(E,u)}
    if(u.bando==='eq')pisaTrampa(E,u);
    return true;
  }
  function finTurno(E){
    for(const u of vivos(E,'eq'))if(!u.lider&&!E.fin)ia(E,u);
    for(const u of vivos(E,'enem'))if(!E.fin)ia(E,u);   // los clientes se quedan quietos
    if(E.fin)return;
    E.turno++;
    // Barriga del líder: baja 1 cada 10 turnos; vacía = no se recuperan PS y se pierde 1 PS por turno
    const L=lider(E);
    if(E.turno%10===0&&E.barriga>0&&!(E.pr&&E.pr.sinHambre)){E.barriga--;E.ev.push({k:'barriga',v:E.barriga});
      if(E.barriga===20)E.ev.push({k:'msg',s:'¡Tienes hambre! Come algo pronto.'});
      if(E.barriga===0)E.ev.push({k:'msg',s:'¡Te mueres de hambre! Vas perdiendo PS.'})}
    if(E.barriga<=0){L.hp=Math.max(0,L.hp-1);E.ev.push({k:'ps',u:L.uid,hp:L.hp});if(L.hp<=0){E.ev.push({k:'msg',s:`${L.nombre} se ha desmayado de hambre...`});debilitar(E,L,null);if(E.fin)return}}
    for(const u of vivos(E)){tickEstado(E,u);if(E.fin)return}
    for(const u of vivos(E))if(u.hp<u.st.hp&&!(u.lider&&E.barriga<=0)){u.regen+=u.st.hp/80;if(u.regen>=1){const n=Math.floor(u.regen);u.regen-=n;u.hp=Math.min(u.st.hp,u.hp+n);E.ev.push({k:'ps',u:u.uid,hp:u.hp})}}
    if(E.maz.mundo)E.maz.mundo.turno(E,API);
    else if(!E.jefeSala&&++E.spawn>=30){E.spawn=0;if(vivos(E,'enem').length<MAX_ENEMIGOS){const n=aparece(E,-1);if(n)E.ev.push({k:'nuevo',u:n.uid})}}
    ver(E);
  }

  // ---- ataques ----
  // Recorrido de un ataque en línea: casillas que cruza, rival al que da (o null) y si lo corta una pared
  function trayecto(E,u,m,dir){
    const[dx,dy]=DIRS[dir],max=m.alc==='frente'?1:ALCANCE[m.alc]||1,casillas=[];
    let x=u.x,y=u.y;
    for(let k=1;k<=max;k++){
      if(!diagOk(E,x,y,dir)||celda(E,x+dx,y+dy)===0)return{casillas,obj:null,pared:true};
      x+=dx;y+=dy;casillas.push([x,y]);
      const o=ocupante(E,x,y);if(o&&o.vivo&&rival(u,o))return{casillas,obj:o,pared:false};   // los proyectiles atraviesan a los aliados
    }
    return{casillas,obj:null,pared:false};
  }
  function objetivosDir(E,u,m,dir){
    const riv=o=>o.vivo&&rival(u,o);
    if(m.alc==='yo')return[u];
    if(m.alc==='sala')return E.unidades.filter(o=>riv(o)&&visible(E,u,o));
    const o=trayecto(E,u,m,dir).obj;return o?[o]:[];
  }
  function apuntar(E,u,m){   // si delante no hay nadie, se gira solo hacia un rival al que pueda dar (apuntado automático)
    if(m.alc==='yo'||m.alc==='sala'||objetivosDir(E,u,m,u.dir).length)return;
    let mejor=-1,dist=99;
    for(let d=0;d<8;d++){const o=objetivosDir(E,u,m,d)[0];if(o&&cheb(u,o)<dist){dist=cheb(u,o);mejor=d}}
    if(mejor>=0){u.dir=mejor;E.ev.push({k:'gira',u:u.uid,dir:mejor})}
  }
  // Eficacia de un ataque ANTES de usarlo: lista (sin repetir, de más a menos) de lo que haría a quien le daría ahora mismo,
  // contando el apuntado automático. Vacía si no le daría a nadie o no es un ataque de daño.
  function prevision(E,u,m){
    if(!m||m.cat==='sta'||m.alc==='yo')return[];
    let bs=objetivosDir(E,u,m,u.dir);
    if(!bs.length&&m.alc!=='sala'){let dist=99;for(let d=0;d<8;d++){const o=objetivosDir(E,u,m,d)[0];if(o&&cheb(u,o)<dist){dist=cheb(u,o);bs=[o]}}}
    return[...new Set(bs.map(b=>efic(m.t,b.tipos)))].sort((a,b)=>b-a);
  }
  // Mejor eficacia de los ataques de u contra b, que está en la dirección dir (null si ninguno le llega)
  function mejorEficacia(E,u,b,dir){
    let r=null;
    for(const x of u.movs){const m=E.D.mov[x.key];if(x.pp<=0||!m||m.cat==='sta'||!objetivosDir(E,u,m,dir).includes(b))continue;const e=efic(m.t,b.tipos);if(r===null||e>r)r=e}
    if(cheb(u,b)<=1&&objetivosDir(E,u,NORMAL,dir).includes(b))r=Math.max(r??0,1);   // el ataque normal no tiene tipo
    return r;
  }
  function usar(E,u,i,jugador){
    let m=i<0?NORMAL:u.movs[i]&&E.D.mov[u.movs[i].key];if(!m)return false;
    const nv=i<0?1:nivelMov(u.movs[i].usos);if(nv>1&&m.p)m={...m,p:Math.round(m.p*(1+.1*(nv-1)))};   // potencia según el nivel del ataque
    if(i>=0&&u.movs[i].pp<=0){if(jugador)E.ev.push({k:'msg',s:`¡No quedan PP de ${m.n}!`});return false}
    if(confuso(E,u)){u.dir=ri(E,0,7);E.ev.push({k:'gira',u:u.uid,dir:u.dir})}
    else if(jugador)apuntar(E,u,m);
    if(i>=0){const x=u.movs[i];if(!(E.pr&&E.pr.ppInf))x.pp--;E.ev.push({k:'msg',s:`${u.nombre} usó ${m.n}${nv>1?' Nv '+nv:''}.`});
      if(u.bando==='eq'){x.usos++;const n2=nivelMov(x.usos);
        if(n2>nv){x.ppMax+=2;x.pp+=2;E.ev.push({k:'texto',u:u.uid,s:`${m.n} Nv ${n2}!`,c:'#fde047',g:1});E.ev.push({k:'msg',s:`✨ ¡${m.n} de ${u.nombre} sube a Nv ${n2}! (+10 % de potencia, +2 PP)`})}}}
    let linea={};   // hasta dónde llega el dibujo: última casilla, rival y si choca con una pared
    if(m.alc!=='yo'&&m.alc!=='sala'){const r=trayecto(E,u,m,u.dir);linea={fin:r.casillas[r.casillas.length-1]||[u.x,u.y],obj:r.obj?r.obj.uid:null,pared:r.pared}}
    E.ev.push({k:'ataque',u:u.uid,dir:u.dir,key:m.key,nv,n:m.n,t:m.t,cat:m.cat,alc:m.alc,normal:i<0,...linea});
    const objs=objetivosDir(E,u,m,u.dir);
    if(m.cat==='sta')estado(E,u,m,objs);else for(const b of objs)golpear(E,u,b,m);
    return true;
  }
  const falla=(E,m)=>m.acc&&!(E.pr&&E.pr.aciertan)&&rnd(E)*100>=m.acc;
  function golpear(E,a,b,m){
    if(!b.vivo||!a.vivo)return;
    if(falla(E,m)){E.ev.push({k:'texto',u:b.uid,s:'Falló',c:'#cbd5e1'});E.ev.push({k:'msg',s:`¡El ataque de ${a.nombre} falló!`});return}
    const e=efic(m.t,b.tipos);
    if(e===0){E.ev.push({k:'texto',u:b.uid,s:'No afecta',c:'#e2e8f0',inm:true});E.ev.push({k:'msg',s:`No afecta a ${b.nombre}...`});return}
    const n=m.hits?ri(E,m.hits[0],m.hits[1]):1;let total=0,g=0;
    for(;g<n&&b.vivo;g++){
      const cr=!!(E.pr&&E.pr.criticos)||rnd(E)<1/16,A=stat(a,m.cat==='phy'?'atk':'spa'),Df=stat(b,m.cat==='phy'?'def':'spd');
      const base=Math.floor(Math.floor((2*a.nivel/5+2)*m.p*A/Df)/50)+2;
      const q=a.est&&a.est.k==='brn'&&m.cat==='phy'?.5:1;   // quemado: la mitad de daño físico
      const d=Math.max(1,Math.floor(base*(m.t&&a.tipos.includes(m.t)?1.5:1)*e*(cr?1.5:1)*q*(.85+rnd(E)*.15)));
      b.hp=Math.max(0,b.hp-d);total+=d;
      E.ev.push({k:'dano',u:b.uid,d,hp:b.hp,ef:e,cr,atq:true,de:a.uid,dx:Math.sign(b.x-a.x),dy:Math.sign(b.y-a.y)});
      if(cr)E.ev.push({k:'msg',s:'¡Golpe crítico!'});
    }
    if(n>1)E.ev.push({k:'msg',s:`¡Le ha dado ${g} veces!`});
    if(e>1)E.ev.push({k:'msg',s:'¡Es súper eficaz!'});else if(e<1)E.ev.push({k:'msg',s:'No es muy eficaz...'});
    E.ev.push({k:'msg',s:`${b.nombre} recibe ${total} de daño.`});
    if(b.hp<=0)debilitar(E,b,a);
    const s=m.sec;if(!s||!total)return;
    if(s.dr>0&&a.vivo)curar(E,a,Math.max(1,Math.floor(total*s.dr/100)));
    if(s.dr<0&&a.vivo){const r=Math.max(1,Math.floor(total*-s.dr/100));a.hp=Math.max(0,a.hp-r);
      E.ev.push({k:'dano',u:a.uid,d:r,hp:a.hp,ef:1});E.ev.push({k:'msg',s:`${a.nombre} se hace daño con el golpe.`});if(a.hp<=0)debilitar(E,a,null)}
    if(s.so&&b.vivo&&rnd(E)*100<(s.ps||100))etapas(E,b,s.so);
    if(s.ss&&a.vivo&&rnd(E)*100<(s.ps||100))etapas(E,a,s.ss);
    if(s.a&&EST[s.a]&&b.vivo&&rnd(E)*100<(s.pa||100))ponEstado(E,b,s.a,false);
    if(s.f&&b.vivo&&rnd(E)*100<s.f){b.amedr=true;E.ev.push({k:'texto',u:b.uid,s:'¡Retrocede!',c:'#e2e8f0'})}
  }
  function estado(E,u,m,objs){
    const ef=m.ef||{};
    if(m.alc==='yo'){if(ef.h)curar(E,u,Math.max(1,Math.floor(u.st.hp*ef.h)));if(ef.s)etapas(E,u,ef.s);if(ef.a&&ef.a.yo){u.est=null;ponEstado(E,u,ef.a.k,true)}return}
    if(!objs.length){E.ev.push({k:'msg',s:'¡Pero no había nadie!'});return}
    for(const b of objs){
      if(falla(E,m)){E.ev.push({k:'texto',u:b.uid,s:'Falló',c:'#cbd5e1'});continue}
      if(ef.o)etapas(E,b,ef.o);
      if(ef.a&&!ef.a.yo)ponEstado(E,b,ef.a.k,true);
    }
    if(ef.s)etapas(E,u,ef.s);
  }
  function etapas(E,u,o){
    for(const[k,v]of Object.entries(o)){
      const a=u.et[k]||0,n=Math.max(-6,Math.min(6,a+v));
      if(n===a){E.ev.push({k:'msg',s:`${ETQ[k]||k} de ${u.nombre} no puede ${v>0?'subir':'bajar'} más.`});continue}
      u.et[k]=n;
      E.ev.push({k:'texto',u:u.uid,s:(v>0?'▲ ':'▼ ')+(ETQ[k]||k).replace(/^(el|la) /,''),c:v>0?'#fca5a5':'#93c5fd'});
      E.ev.push({k:'msg',s:`¡${v>0?'Sube':'Baja'} ${ETQ[k]||k} de ${u.nombre}${Math.abs(v)>1?' mucho':''}!`});
    }
  }
  function curar(E,u,n){const a=u.hp;u.hp=Math.min(u.st.hp,u.hp+n);if(u.hp>a)E.ev.push({k:'cura',u:u.uid,d:u.hp-a,hp:u.hp})}
  function debilitar(E,b,a){
    if(!b.vivo)return;
    const sr=b.bando==='eq'?E.mochila.indexOf('revivir'):-1;
    if(sr>=0){E.mochila.splice(sr,1);b.hp=b.st.hp;b.et={};   // Semilla Revivir: se usa sola
      E.ev.push({k:'msg',s:`¡${b.nombre} se ha debilitado... pero la Semilla Revivir lo levanta!`});E.ev.push({k:'cura',u:b.uid,d:b.hp,hp:b.hp});E.ev.push({k:'mochila'});return}
    if(E.pr&&(b.bando==='eq'||b.quieto||b.jefe)){b.hp=b.st.hp;b.et={};b.est=null;   // Mundo de Pruebas: tu equipo, los muñecos y el jefe se levantan
      E.ev.push({k:'estado',u:b.uid,e:null});E.ev.push({k:'cura',u:b.uid,d:b.hp,hp:b.hp});E.ev.push({k:'msg',s:`🧪 ${b.nombre} se queda sin PS y se levanta para seguir probando.`});return}
    b.vivo=false;b.hp=0;E.ev.push({k:'cae',u:b.uid});E.ev.push({k:'msg',s:`¡${b.nombre} se ha debilitado!`});
    if(b.bando==='enem'){
      if(!a||a.bando!=='eq')return;
      for(const m of E.misiones)if(m.tipo==='derrotar'&&!m.hecho){m.prog++;
        if(m.prog>=m.n){m.hecho=true;E.ev.push({k:'msg',s:`📋 ¡Misión cumplida! Has derrotado a ${m.n} enemigos.`})}}
      const xp=Math.max(1,Math.floor(b.baseExp*b.nivel/7));
      E.ev.push({k:'msg',s:`¡El equipo gana ${xp} puntos de experiencia!`});
      for(const u of vivos(E,'eq'))ganarXp(E,u,xp);
      if(b.jefe){   // jefe derrotado: puede unirse y se supera la mazmorra
        if(rnd(E)<(E.maz.jefe.recluta||0)){b.st={...calcStats(b.base,b.nivel)};reclutar(E,b)}
        else E.ev.push({k:'msg',s:`${b.nombre} se marcha volando...`});
        E.fin='victoria';E.ev.push({k:'fin',gana:true});return;
      }
      if((E.pr&&E.pr.reclutan)||rnd(E)<Math.max(.04,.15-b.baseExp/1500))reclutar(E,b);
    }else if(b.lider){E.fin='derrota';E.ev.push({k:'fin',gana:false})}
    else E.ev.push({k:'msg',s:`${b.nombre} vuelve a la base.`});
  }
  function ganarXp(E,u,xp){
    u.xp+=xp;const n=nivelPorXp(u.grupo,u.xp);
    while(u.nivel<n){
      u.nivel++;const st=calcStats(u.base,u.nivel);u.hp+=st.hp-u.st.hp;u.st=st;
      E.ev.push({k:'nivel',u:u.uid,nivel:u.nivel,hp:u.hp});E.ev.push({k:'msg',s:`¡${u.nombre} sube al nivel ${u.nivel}!`});
      for(const[lv,k]of E.D.esp[u.id].aprende){
        const m=E.D.mov[k];if(lv!==u.nivel||!m||!m.usable||u.movs.some(x=>x.key===k))continue;
        if(u.movs.length<4){u.movs.push(nuevoMov(E,k,u.usosG[k]));E.ev.push({k:'msg',s:`¡${u.nombre} aprende ${m.n}!`})}
        else E.ev.push({k:'msg',s:`${u.nombre} puede aprender ${m.n}: cámbialo en la base (Ataques).`});
      }
    }
  }
  function reclutar(E,b){
    b.reclutado=true;E.reclutados.push(b);
    if(vivos(E,'eq').length<MAX_EQUIPO){
      Object.assign(b,{vivo:true,bando:'eq',hp:b.st.hp,et:{},mem:null,destino:null});E.equipo.push(b);
      E.ev.push({k:'recluta',u:b.uid,hp:b.hp});E.ev.push({k:'msg',s:`¡${b.nombre} se une a tu equipo!`});
    }else E.ev.push({k:'msg',s:`¡${b.nombre} quiere unirse! Como el equipo está lleno, te espera en la base.`});
  }

  // ---- objetos ----
  function recoger(E,u){
    const i=E.objetos.findIndex(o=>o.x===u.x&&o.y===u.y);if(i<0)return;
    const o=E.objetos[i],d=OBJ[o.k];
    if(d.dinero){E.objetos.splice(i,1);E.dinero+=o.n;E.ev.push({k:'dinero',v:E.dinero});E.ev.push({k:'texto',u:u.uid,s:`💰 +${o.n}`,c:'#fde047'});E.ev.push({k:'msg',s:`¡${u.nombre} recoge ${o.n} Poké!`});return}
    if(E.mochila.length>=MOCHILA_MAX){E.ev.push({k:'msg',s:`Hay ${d.n} en el suelo, pero la mochila está llena.`});return}
    E.objetos.splice(i,1);E.mochila.push(o.k);E.ev.push({k:'msg',s:`¡${u.nombre} recoge ${d.n}!`});E.ev.push({k:'texto',u:u.uid,s:d.icono+' '+d.n,c:'#fde68a'});E.ev.push({k:'mochila'});
  }
  function usarObjeto(E,u,i){
    const k=E.mochila[i],d=OBJ[k];if(!d)return false;const ef=d.ef;
    if(ef.revivir){E.ev.push({k:'msg',s:'La Semilla Revivir se usa sola cuando alguien de tu equipo se debilita.'});return false}
    E.mochila.splice(i,1);E.ev.push({k:'mochila'});
    if(ef.lanzar){
      const m={alc:'rayo'};apuntar(E,u,m);const b=objetivosDir(E,u,m,u.dir)[0],[dx,dy]=DIRS[u.dir];
      E.ev.push({k:'msg',s:`${u.nombre} lanza ${d.n}.`});E.ev.push({k:'lanza',u:u.uid,dir:u.dir,a:b?[b.x,b.y]:trayecto(E,u,{alc:'proyectil'},u.dir).casillas.pop()||[u.x+dx*.5,u.y+dy*.5],icono:d.icono});
      if(b){b.hp=Math.max(0,b.hp-ef.lanzar);E.ev.push({k:'dano',u:b.uid,d:ef.lanzar,hp:b.hp,ef:1});E.ev.push({k:'msg',s:`${b.nombre} recibe ${ef.lanzar} de daño.`});if(b.hp<=0)debilitar(E,b,u)}
      else E.ev.push({k:'msg',s:'No le ha dado a nadie.'});
      return true;
    }
    E.ev.push({k:'msg',s:`${u.nombre} usa ${d.n}.`});
    if(ef.explota){
      E.ev.push({k:'ataque',u:u.uid,dir:u.dir,n:d.n,t:'fire',cat:'spe',alc:'sala'});
      const bs=vivos(E).filter(o=>rival(u,o)&&cheb(u,o)<=1);
      if(!bs.length)E.ev.push({k:'msg',s:'¡Pum! Pero no había nadie cerca.'});
      for(const b of bs){const n=Math.max(1,Math.floor(b.st.hp*ef.explota/100));b.hp=Math.max(0,b.hp-n);
        E.ev.push({k:'dano',u:b.uid,d:n,hp:b.hp,ef:1});E.ev.push({k:'msg',s:`${b.nombre} recibe ${n} de daño.`});if(b.hp<=0)debilitar(E,b,u)}
      return true;
    }
    if(ef.barriga){const a=E.barriga;E.barriga=ef.barriga==='max'?BARRIGA_MAX:Math.min(BARRIGA_MAX,E.barriga+ef.barriga);
      E.ev.push({k:'barriga',v:E.barriga});E.ev.push({k:'texto',u:u.uid,s:'🍎 +'+(E.barriga-a),c:'#fca5a5'});E.ev.push({k:'msg',s:E.barriga>=BARRIGA_MAX?'¡La barriga está llena!':'¡Qué rica! La barriga se llena un poco.'})}
    if(ef.curaPct){const a=u.hp;curar(E,u,Math.max(1,Math.ceil(u.st.hp*ef.curaPct/100)));if(u.hp===a)E.ev.push({k:'msg',s:'Pero ya tenía todos los PS.'})}
    if(ef.curaEstado){if(u.est)curaEstado(E,u);else E.ev.push({k:'msg',s:'Pero no tenía ningún estado alterado.'})}
    if(ef.pp){for(const m of u.movs)m.pp=m.ppMax;E.ev.push({k:'texto',u:u.uid,s:'PP al máximo',c:'#93c5fd'});E.ev.push({k:'msg',s:'¡Los PP de sus ataques están al máximo!'})}
    return true;
  }

  // ---- estados alterados ----
  function ponEstado(E,b,k,avisa){
    const d=EST[k];if(!d)return false;
    if(b.est){if(avisa)E.ev.push({k:'msg',s:`${b.nombre} ya está ${EST[b.est.k].n.toLowerCase()}.`});return false}
    if((INMUNE[k]||[]).some(t=>b.tipos.includes(t))){if(avisa)E.ev.push({k:'msg',s:`No afecta a ${b.nombre}...`});return false}
    b.est={k,t:ri(E,d.dur[0],d.dur[1]),n:0};
    E.ev.push({k:'estado',u:b.uid,e:k});E.ev.push({k:'texto',u:b.uid,s:d.ic+' '+d.n,c:d.c});E.ev.push({k:'msg',s:`¡${b.nombre} está ${d.n.toLowerCase()}!`});
    return true;
  }
  function curaEstado(E,u){const d=EST[u.est.k];u.est=null;E.ev.push({k:'estado',u:u.uid,e:null});E.ev.push({k:'msg',s:`¡${u.nombre} ya no está ${d.n.toLowerCase()}!`})}
  const confuso=(E,u)=>u.est&&u.est.k==='cnf'&&rnd(E)<.4;
  function puedeActuar(E,u){   // al empezar su turno
    if(u.amedr){u.amedr=false;E.ev.push({k:'msg',s:`${u.nombre} retrocede y no puede moverse.`});return false}
    const e=u.est;if(!e)return true;
    if(e.k==='slp'||e.k==='frz'){
      if(--e.t<=0){curaEstado(E,u);return false}
      E.ev.push({k:'texto',u:u.uid,s:EST[e.k].ic,c:EST[e.k].c});return false}
    if(e.k==='par'&&rnd(E)<.25){E.ev.push({k:'texto',u:u.uid,s:'⚡',c:'#fde047'});E.ev.push({k:'msg',s:`${u.nombre} está paralizado y no se puede mover.`});return false}
    return true;
  }
  function tickEstado(E,u){   // al acabar cada turno: daño de veneno/quemadura y cuenta atrás
    const e=u.est;if(!e||e.k==='slp'||e.k==='frz')return;
    e.n++;let d=0;
    if(e.k==='psn'&&e.n%2===0)d=Math.max(1,Math.floor(u.st.hp/12));
    if(e.k==='tox'&&e.n%2===0)d=Math.max(1,Math.floor(u.st.hp*Math.min(8,e.n/2)/24));
    if(e.k==='brn'&&e.n%3===0)d=Math.max(1,Math.floor(u.st.hp/16));
    if(d){u.hp=Math.max(0,u.hp-d);E.ev.push({k:'dano',u:u.uid,d,hp:u.hp,ef:1});E.ev.push({k:'msg',s:`${u.nombre} sufre por ${e.k==='brn'?'la quemadura':'el veneno'}.`});
      if(u.hp<=0){debilitar(E,u,null);return}}
    if(--e.t<=0)curaEstado(E,u);
  }
  // ---- trampas ----
  function pisaTrampa(E,u){
    const t=E.trampas.find(t=>t.x===u.x&&t.y===u.y);if(!t)return;
    const d=TRP[t.k];t.vista=true;
    E.ev.push({k:'trampa',x:t.x,y:t.y});E.ev.push({k:'msg',s:`¡${u.nombre} ha pisado una ${d.n}!`});
    if(t.k==='veneno')ponEstado(E,u,'psn',true);
    else if(t.k==='sueno')ponEstado(E,u,'slp',true);
    else if(t.k==='paralisis')ponEstado(E,u,'par',true);
    else if(t.k==='hambre'){E.barriga=Math.max(0,E.barriga-20);E.ev.push({k:'barriga',v:E.barriga});E.ev.push({k:'texto',u:u.uid,s:'🍽️ −20',c:'#fca5a5'})}
    else if(t.k==='bomba'){
      E.ev.push({k:'ataque',u:u.uid,dir:u.dir,n:d.n,t:'fire',cat:'spe',alc:'sala'});
      for(const b of vivos(E).filter(o=>o.bando!=='cliente'&&cheb(o,u)<=1)){const n=Math.max(1,Math.floor(b.st.hp/5));b.hp=Math.max(0,b.hp-n);
        E.ev.push({k:'dano',u:b.uid,d:n,hp:b.hp,ef:1});if(b.hp<=0)debilitar(E,b,b.bando==='enem'?u:null)}
    }else if(t.k==='tele'){
      const s=elige(E,E.mapa.salas),[x,y]=libreCerca(E,ri(E,s.x,s.x+s.w-1),ri(E,s.y,s.y+s.h-1),u);
      u.x=x;u.y=y;E.ev.push({k:'tele',u:u.uid,a:[x,y]});
      if(u.lider){const es=x===E.mapa.escalera.x&&y===E.mapa.escalera.y;E.enEscalera=es;if(es)E.ev.push({k:'escalera'});ver(E)}
    }
  }

  // ---- misiones ----
  function hablaCliente(E,L,c){
    const m=E.misiones.find(x=>x.id===c.mision);if(!m||m.hecho)return;
    if(m.tipo==='entrega'){
      const i=E.mochila.indexOf(m.obj),d=OBJ[m.obj];
      if(i<0){E.ev.push({k:'msg',s:`${c.nombre}: «¿Me traes ${d?d.n:'el objeto'}? ¡Lo necesito!»`});return}
      E.mochila.splice(i,1);E.ev.push({k:'mochila'});E.ev.push({k:'msg',s:`${L.nombre} le da ${d.n} a ${c.nombre}.`});
    }
    m.hecho=true;
    E.ev.push({k:'msg',s:`${c.nombre}: «¡Muchas gracias! Vuelvo a la ciudad.»`});E.ev.push({k:'msg',s:'📋 ¡Misión cumplida! Recibirás la recompensa al volver.'});
    E.ev.push({k:'texto',u:c.uid,s:'¡Gracias!',c:'#86efac'});
    c.vivo=false;E.ev.push({k:'cae',u:c.uid});
  }

  // ---- IA (compañeros y enemigos) ----
  function ia(E,u){
    if(!puedeActuar(E,u))return;
    if(u.quieto&&!E.pr.responden)return;   // muñecos del Mundo de Pruebas
    if(u.casa!=null&&u.bando==='enem'&&salaDe(E,lider(E).x,lider(E).y)!==u.casa)return;   // espera en su sala
    const riv=vivos(E).filter(o=>rival(u,o)),L=lider(E);
    if(atacaIA(E,u,riv)||u.quieto)return;
    const vis=riv.filter(o=>visible(E,u,o)).sort((a,b)=>cheb(u,a)-cheb(u,b));
    let obj=null;
    if(u.bando==='enem'){
      if(vis.length){obj=vis[0];u.mem={x:obj.x,y:obj.y,t:6}}
      else if(u.mem&&u.mem.t-->0&&!(u.x===u.mem.x&&u.y===u.mem.y))obj=u.mem;
    }else if(vis.length&&cheb(u,vis[0])<=4&&cheb(L,vis[0])<=6)obj=vis[0];
    else if(cheb(u,L)>1)obj=L;
    if(obj){paso(E,u,obj.x,obj.y);return}
    if(u.bando==='enem')deambula(E,u);
  }
  function atacaIA(E,u,riv){
    const ops=u.movs.map((x,i)=>({i,m:E.D.mov[x.key],pp:x.pp})).filter(o=>o.m&&o.pp>0);
    const valor=(m,b)=>m.cat==='sta'?0:m.p*(m.t&&u.tipos.includes(m.t)?1.5:1)*efic(m.t,b.tipos);
    // ¿Qué se puede hacer desde aquí? (para cada dirección y cada ataque, a quién le daría)
    const cands=[];
    for(let d=0;d<8;d++)for(const o of [{i:-1,m:NORMAL},...ops]){
      if(o.m.alc==='yo'||o.m.alc==='sala')continue;
      const b=objetivosDir(E,u,o.m,d)[0];if(b&&o.m.cat==='sta'&&o.m.ef&&o.m.ef.a&&!o.m.ef.o&&b.est)continue;   // no repite un estado que ya tiene
      if(b)cands.push({d,i:o.i,m:o.m,b,v:o.m.cat==='sta'?8:valor(o.m,b)});
    }
    for(const o of ops)if(o.m.alc==='sala'){const bs=objetivosDir(E,u,o.m,u.dir);if(bs.length)cands.push({d:u.dir,i:o.i,m:o.m,b:bs[0],v:o.m.cat==='sta'?6:bs.reduce((s,b)=>s+valor(o.m,b),0)})}
    if(!cands.length)return false;
    let c;
    if(u.bando==='eq')c=cands.sort((a,b)=>b.v-a.v||a.b.hp-b.b.hp)[0];   // compañero: el ataque que más daño hace
    else{   // enemigo: a veces ataque normal, a veces un ataque al azar (los fuertes, más a menudo)
      const pesos=cands.map(x=>x.i<0?14:Math.max(4,x.v));let r=rnd(E)*pesos.reduce((a,b)=>a+b,0),k=0;
      while(r>pesos[k])r-=pesos[k++];c=cands[k];
      if(c.m.alc!=='frente'&&cheb(u,c.b)>1&&rnd(E)<.4)return false;   // de lejos no siempre dispara: a veces se acerca
    }
    if(u.dir!==c.d){u.dir=c.d;E.ev.push({k:'gira',u:u.uid,dir:c.d})}
    return usar(E,u,c.i,false);
  }
  function paso(E,u,tx,ty){   // un paso hacia (tx,ty) por el camino más corto
    const{ancho:W,alto:H}=E.mapa,dist=new Int16Array(W*H).fill(-1),cola=[[tx,ty]];dist[ty*W+tx]=0;
    for(let q=0;q<cola.length;q++){const[x,y]=cola[q],dd=dist[y*W+x];if(dd>90)break;
      for(let d=0;d<8;d++){const nx=x+DIRS[d][0],ny=y+DIRS[d][1],k=ny*W+nx;
        if(nx<0||ny<0||nx>=W||ny>=H||dist[k]>=0||!pisable(u,E,nx,ny)||!diagOk(E,x,y,d))continue;dist[k]=dd+1;cola.push([nx,ny])}}
    const yo=dist[u.y*W+u.x];let mejor=-1,md=yo<0?999:yo;
    for(let d=0;d<8;d++){const nx=u.x+DIRS[d][0],ny=u.y+DIRS[d][1],k=ny*W+nx;
      if(nx<0||ny<0||nx>=W||ny>=H||dist[k]<0||dist[k]>=md||ocupante(E,nx,ny)||!diagOk(E,u.x,u.y,d))continue;
      if(u.bando==='eq'&&E.trampas.some(t=>t.vista&&t.x===nx&&t.y===ny))continue;   // los compañeros esquivan las trampas que ya se ven
      md=dist[k];mejor=d}
    if(mejor>=0)return mover(E,u,mejor,false);
    return false;
  }
  function deambula(E,u){
    if(!u.destino||(u.x===u.destino.x&&u.y===u.destino.y)||rnd(E)<.05){
      const s=elige(E,E.mapa.salas);u.destino={x:ri(E,s.x,s.x+s.w-1),y:ri(E,s.y,s.y+s.h-1)}}
    if(!paso(E,u,u.destino.x,u.destino.y))u.destino=null;
  }

  const API={rival,nivelMov,USOS_NIVEL,DIRS,NORMAL,ALCANCE,MAX_EQUIPO,nuevaExpedicion,accion,lider,vivos,movsIniciales,calcStats,objetivosDir,trayecto,prevision,mejorEficacia,xpTotal,nivelPorXp,celda,crearUnidad,nuevoMov,libreCerca,ponEstado};
  return API;
})();
if(typeof module!=='undefined')module.exports=MotorMD;
