// MUNDO MISTERIOSO · Efectos de los ataques por turnos (código PURO: sin DOM ni red). Los datos están en ataques-md.js.
// motor-md.js lo crea con EfectosMD(M), donde M son las funciones del motor que hacen falta aquí.
//   u.vol = efectos pasajeros de un Pokémon {clave:{t:turnos que quedan,...}} · E.campo = {cl clima, te terreno, sa salas, dep deportes}
//   E.puas = púas, rocas y redes del suelo [{x,y,k,n:capas,bando que las puso}] · u.ult = último ataque {key,cat,turno,fallo}
const EfectosMD=M=>{
  const{DIRS,rnd,ri,elige,cheb,visible,rival,vivos,efic,ocupante,pisable,diagOk,celda,salaDe,lider}=M;
  // Iconos que salen encima del Pokémon (los que no tienen icono no se ven)
  const VOL={cnf:'💫',sub:'🧸',seed:'🌱',trap:'⛓️',net:'🕸️',octo:'🐙',yawn:'🥱',inf:'💕',nmare:'👻',taunt:'💢',torment:'😖',encore:'🔁',disable:'🚫',hblock:'💔',perish:'🎵',regen:'💧',raiz:'🌿',
    safe:'✨',mist:'🌫️',lucky:'🍀',reflect:'🛡️',lscreen:'🔮',aveil:'🌈',tail:'🌬️',prot:'🛡️',guarda:'🛡️',carga:'⏳',levit:'🎈',maldito:'🕯️',sil:'🔇',critico:'🎯',lf:'🎯',lk:'🎯',contra:'↩️',venga:'✊',dbond:'💀',
    cargado:'🔋',mano:'🤝',foco:'📣',sal:'🧂',brea:'🛢️',vulnerable:'❗',recarga:'😮‍💨',sello:'🔒',polvora:'🧨',furia:'😡',wish:'🌠',mcoat:'🪞'};
  const N={cnf:'confuso',taunt:'provocado',net:'atrapado',levit:'flotando'};
  const FIN={cnf:'ya no está confuso',sub:'',seed:'se libra de las drenadoras',trap:'se suelta',net:'ya puede moverse',octo:'ya puede moverse',inf:'ya no está enamorado',taunt:'se calma',encore:'ya puede cambiar de ataque',disable:'recupera su ataque',
    hblock:'ya puede recuperar PS',safe:'pierde el Velo Sagrado',mist:'pierde la Neblina',reflect:'pierde el Reflejo',lscreen:'pierde la Pantalla de Luz',aveil:'pierde el Velo Aurora',tail:'pierde el Viento Afín',levit:'vuelve al suelo',critico:'pierde la concentración',torment:'se olvida del tormento'};
  const msg=(E,s)=>E.ev.push({k:'msg',s}),texto=(E,u,s,c='#e2e8f0')=>E.ev.push({k:'texto',u:u.uid,s,c});
  const v=(u,k)=>u.vol&&u.vol[k];
  function pinta(E,u){const l=Object.keys(u.vol).filter(k=>VOL[k]).map(k=>VOL[k]),s=[...new Set(l)].slice(-3).join('');if(s!==(u._vi||'')){u._vi=s;E.ev.push({k:'vol',u:u.uid,s})}}
  function pon(E,u,k,o={}){u.vol[k]={...o};if(k==='carga'&&o.v)E.ev.push({k:'inv',u:u.uid,on:true});pinta(E,u)}
  function quita(E,u,k){const x=u.vol[k];if(!x)return;delete u.vol[k];if(k==='carga'&&x.v)E.ev.push({k:'inv',u:u.uid,on:false});pinta(E,u)}
  const grupo=(E,u)=>vivos(E,u.bando).filter(o=>o===u||visible(E,u,o));
  const rivales=(E,u)=>vivos(E).filter(o=>rival(u,o)&&visible(E,u,o));
  const compas=(E,u)=>grupo(E,u).filter(o=>o!==u).sort((a,b)=>cheb(u,a)-cheb(u,b));
  const cercano=(E,u)=>rivales(E,u).sort((a,b)=>cheb(u,a)-cheb(u,b))[0];

  // ---------- Campo ----------
  const NCL={sun:'☀️ Sol',rain:'🌧️ Lluvia',sand:'🏜️ Arena',hail:'🌨️ Granizo',snow:'❄️ Nieve'},NTE={elec:'⚡ Campo eléctrico',leaf:'🌿 Campo de hierba',mist:'🌫️ Campo de niebla',psy:'🔮 Campo psíquico'},
    NSA={trick:'🔀 Espacio Raro',wonder:'🔃 Zona Extraña',grave:'⬇️ Gravedad',plasma:'⚡ Diluvio Plasma'},NDE={water:'💦 Hidrochorro',mud:'🟤 Chapoteo Lodo'};
  const nuevoCampo=()=>({cl:null,te:null,sa:{},dep:{}});
  function avisaCampo(E){const c=E.campo,l=[];if(c.cl)l.push(NCL[c.cl.k]+' '+c.cl.t);if(c.te)l.push(NTE[c.te.k]+' '+c.te.t);for(const k in c.sa)l.push(NSA[k]+' '+c.sa[k]);for(const k in c.dep)l.push(NDE[k]+' '+c.dep[k]);
    E.ev.push({k:'campo',l,cl:c.cl&&c.cl.k,te:c.te&&c.te.k})}
  const cl=E=>E.campo&&E.campo.cl&&E.campo.cl.k,te=E=>E.campo&&E.campo.te&&E.campo.te.k,sa=(E,k)=>!!(E.campo&&E.campo.sa[k]),nieva=E=>cl(E)==='hail'||cl(E)==='snow';
  function ponCampo(E,q,k,t=20){
    const c=E.campo;
    if(q==='cl'){if(cl(E)===k)return msg(E,'¡Pero ya hace ese tiempo!');c.cl={k,t};msg(E,{sun:'¡El sol pega fuerte!',rain:'¡Empieza a llover!',sand:'¡Se levanta una tormenta de arena!',hail:'¡Empieza a granizar!',snow:'¡Empieza a nevar!'}[k])}
    else if(q==='te'){if(te(E)===k)return msg(E,'¡Pero ese campo ya está activo!');c.te={k,t};msg(E,'¡'+NTE[k].replace(/^\S+ /,'')+' activado!')}
    else if(q==='sa'){if(c.sa[k]&&k==='trick'){delete c.sa[k];msg(E,'¡Todo vuelve a la normalidad!')}else{c.sa[k]=t;msg(E,'¡'+NSA[k].replace(/^\S+ /,'')+'!')}}
    else{c.dep[k]=t;msg(E,k==='water'?'¡El fuego pierde fuerza!':'¡La electricidad pierde fuerza!')}
    avisaCampo(E);
  }
  const vuela=(E,u)=>!sa(E,'grave')&&!v(u,'suelo')&&!v(u,'raiz')&&(u.tipos.includes('flying')||!!v(u,'levit'));

  // ---------- Suelo: púas, rocas y redes ----------
  const avisaPuas=E=>E.ev.push({k:'puas',l:E.puas.map(p=>[p.x,p.y,p.k,p.n])});
  function ponPuas(E,bando,x0,y0,k){
    const max={puas:3,toxicas:2}[k]||1;let hay=false;
    for(const[dx,dy]of DIRS){const x=x0+dx,y=y0+dy;if(celda(E,x,y)!==1||(x===E.mapa.escalera.x&&y===E.mapa.escalera.y))continue;
      const p=E.puas.find(p=>p.x===x&&p.y===y&&p.k===k&&p.bando===bando);if(p){if(p.n<max){p.n++;hay=true}}else{E.puas.push({x,y,k,n:1,bando});hay=true}}
    if(hay)avisaPuas(E);msg(E,hay?{puas:'¡El suelo se llena de púas!',toxicas:'¡El suelo se llena de púas tóxicas!',rocas:'¡Hay rocas puntiagudas flotando!',red:'¡El suelo se cubre de una red viscosa!'}[k]:'¡No caben más!');
  }
  function limpiaPuas(E,cond){const n=E.puas.length;E.puas=E.puas.filter(p=>!cond(p));if(E.puas.length!==n){avisaPuas(E);msg(E,'¡El suelo queda limpio!')}}
  function pisa(E,u){   // al llegar a una casilla
    for(const p of E.puas.filter(p=>p.x===u.x&&p.y===u.y&&p.bando!==u.bando)){
      if(!u.vivo||u.bando==='cliente')return;
      if(p.k==='rocas')resta(E,u,u.st.hp/8*efic('rock',u.tipos),`Las rocas hieren a ${u.nombre}.`);
      else if(vuela(E,u))continue;
      else if(p.k==='puas')resta(E,u,u.st.hp/[8,6,4][p.n-1],`Las púas hieren a ${u.nombre}.`);
      else if(p.k==='toxicas'){if(u.tipos.includes('poison'))limpiaPuas(E,q=>q===p);else M.ponEstado(E,u,p.n>1?'tox':'psn',false)}
      else M.etapas(E,u,{spe:-1},null);
    }
  }

  // ---------- PS ----------
  function resta(E,u,d,s,por){   // daño que no viene de un golpe (púas, clima, maldiciones...)
    if(!u.vivo||E.fin)return 0;d=Math.max(1,Math.floor(d));u.hp=Math.max(0,u.hp-d);
    E.ev.push({k:'dano',u:u.uid,d,hp:u.hp,ef:1});if(s)msg(E,s);if(u.hp<=0)M.debilitar(E,u,por||null);return d;
  }
  const gasta=(E,u,f)=>{const n=Math.max(1,Math.floor(u.st.hp*f));if(u.hp<=n)return false;u.hp-=n;E.ev.push({k:'dano',u:u.uid,d:n,hp:u.hp,ef:1});return true};

  // ---------- Moverse sin andar ----------
  function coloca(E,us){for(const u of us)E.ev.push({k:'desliza',u:u.uid,a:[u.x,u.y]});for(const u of us)if(u.vivo&&!E.fin)M.llega(E,u)}
  function cambiaSitio(E,u,releva){   // el atacante y un compañero se cambian el sitio; si está solo, salta hacia atrás
    if(!u.vivo||E.fin)return;
    const c=compas(E,u).find(o=>pisable(o,E,u.x,u.y)&&pisable(u,E,o.x,o.y)&&!o.quieto);
    if(c){[u.x,u.y,c.x,c.y]=[c.x,c.y,u.x,u.y];c.dir=u.dir;msg(E,`¡${u.nombre} y ${c.nombre} cambian de sitio!`);
      if(releva){for(const[k,n]of Object.entries(u.et))if(n)c.et[k]=Math.max(-6,Math.min(6,(c.et[k]||0)+n));u.et={};texto(E,c,'¡Relevo!','#fde047');if(v(u,'sub')){pon(E,c,'sub',u.vol.sub);quita(E,u,'sub')}}
      coloca(E,[u,c]);return c}
    if(empuja(E,u,(u.dir+4)%8,3))msg(E,`¡${u.nombre} salta hacia atrás!`);
  }
  function empuja(E,u,dir,n){const[dx,dy]=DIRS[dir];let k=0;
    while(k<n&&diagOk(E,u.x,u.y,dir)&&pisable(u,E,u.x+dx,u.y+dy)&&!ocupante(E,u.x+dx,u.y+dy)){u.x+=dx;u.y+=dy;k++}
    if(k)coloca(E,[u]);return k}
  const haciaFuera=(a,b)=>{const dx=Math.sign(b.x-a.x),dy=Math.sign(b.y-a.y),i=DIRS.findIndex(d=>d[0]===dx&&d[1]===dy);return i<0?a.dir:i};
  function lanza(E,a,b,n){if(!b.vivo||E.fin)return;if(v(b,'raiz'))return msg(E,`¡${b.nombre} está bien agarrado al suelo!`);
    if(empuja(E,b,haciaFuera(a,b),n)){msg(E,`¡${b.nombre} sale volando!`);quita(E,b,'carga')}else msg(E,`${b.nombre} no tiene hacia dónde salir volando.`)}

  // ---------- Velocidad: cuántas acciones hace por cada turno normal ----------
  function ritmo(E,u){
    const e=u.et.spe||0;let r=e>=0?(2+e)/2:2/(2-e);if(v(u,'tail'))r*=2;
    if(sa(E,'trick'))r=(u.st.spe<lentitud(E,u)?1.5:u.st.spe>lentitud(E,u)?2/3:1)/r;
    return Math.max(.5,Math.min(3,r));
  }
  const lentitud=(E,u)=>{const l=vivos(E).filter(o=>o.bando!=='cliente'&&(o===u||visible(E,u,o))).map(o=>o.st.spe);return l.reduce((a,b)=>a+b,0)/l.length};

  // ---------- Turno de cada uno ----------
  function empieza(E,u){   // al empezar SU turno: se acaba lo que duraba «hasta tu próximo turno»
    const p=v(u,'prot');u.protAntes=!!p;
    for(const k of['prot','guarda','vulnerable','contra','dbond','grudge'])quita(E,u,k);
    if(v(u,'mcoat')&&u.vol.mcoat.t<2)quita(E,u,'mcoat');if(v(u,'foco')&&u.vol.foco.t<2)quita(E,u,'foco');
  }
  // Turno que no elige: descansar, soltar un ataque cargado o repetir una furia. Devuelve true si ya ha gastado el turno.
  function forzado(E,u,jugador){
    if(v(u,'recarga')){quita(E,u,'recarga');texto(E,u,'😮‍💨');msg(E,`${u.nombre} tiene que descansar.`);return true}
    if(v(u,'venga')){const x=u.vol.venga;if(--x.quedan>0){texto(E,u,'✊');msg(E,`${u.nombre} aguanta...`);return true}
      quita(E,u,'venga');const b=x.de&&E.unidades.find(o=>o.uid===x.de&&o.vivo);
      if(x.d&&b&&visible(E,u,b)){msg(E,`¡${u.nombre} devuelve el golpe!`);M.golpeFijo(E,u,b,x.d*2)}else msg(E,`${u.nombre} no tiene a quién devolver el golpe.`);return true}
    const c=v(u,'carga');
    if(c){const m=c.m;if(!jugador)apunta(E,u,m);quita(E,u,'carga');
      if(c.trampa&&!c.ok){msg(E,`¡La trampa de ${u.nombre} no ha saltado!`);return true}
      M.ejecuta(E,u,m,{nv:c.nv,i:c.i,jugador});return true}
    const f=v(u,'furia');
    if(f){if(!jugador)apunta(E,u,f.m);f.u++;M.ejecuta(E,u,f.m,{nv:f.nv,i:f.i,jugador});
      if(v(u,'furia')&&(--f.n<=0||(f.acierta&&u.ult&&u.ult.fallo)))finFuria(E,u);return true}
    return false;
  }
  function finFuria(E,u){const f=v(u,'furia');if(!f)return;quita(E,u,'furia');if(f.conf&&u.vivo&&!E.fin){msg(E,`${u.nombre} está agotado.`);M.ponEstado(E,u,'cnf',false)}}
  function apunta(E,u,m){m={...m,soloVe:true};if(M.objetivosDir(E,u,m,u.dir).length)return;for(let d=0;d<8;d++)if(M.objetivosDir(E,u,m,d).length){u.dir=d;E.ev.push({k:'gira',u:u.uid,dir:d});return}}
  function noActua(E,u){   // enamorado: la mitad de las veces no ataca
    if(v(u,'inf')&&rnd(E)<.5){texto(E,u,'💕','#f9a8d4');msg(E,`${u.nombre} está enamorado y no ataca.`);return true}
    if(u.sinTurno){u.sinTurno=false;msg(E,`${u.nombre} pierde el turno.`);return true}
    return false}
  const atado=u=>v(u,'net')||v(u,'trap')||v(u,'octo')||v(u,'raiz');

  // ¿Puede usar este ataque? Devuelve el motivo si no puede (no gasta turno)
  function impide(E,u,x,m,i){
    const n=u.nombre;
    if(v(u,'taunt')&&m.cat==='sta')return`${n} está provocado: no puede usar ataques de estado.`;
    if(v(u,'disable')&&u.vol.disable.key===m.key)return`${m.n} está anulado.`;
    if(v(u,'encore')&&u.vol.encore.key!==m.key&&u.movs.some(q=>q.key===u.vol.encore.key&&q.pp>0))return`${n} solo puede repetir ${E.D.mov[u.vol.encore.key].n}.`;
    if(v(u,'torment')&&u.ult&&u.ult.key===m.key)return`${n} no puede usar dos veces seguidas el mismo ataque.`;
    if(v(u,'sil')&&m.son)return`${n} no puede usar ataques de sonido.`;
    if(v(u,'hblock')&&(m.ef&&(m.ef.h||m.ef.swl||m.ef.savia)))return`${n} no puede recuperar PS.`;
    if(m.x&&m.x.noSeguido&&u.ult&&u.ult.key===m.key)return`${m.n} no se puede usar dos veces seguidas.`;
    if(m.ef&&m.ef.comeBaya&&!(u.bando==='eq'&&E.mochila.some(k=>k==='aranja'||k==='zidra')))return'No hay ninguna Baya en la mochila.';
    if(E.unidades.some(o=>o.vivo&&rival(u,o)&&v(o,'sello')&&visible(E,u,o)&&o.movs.some(q=>q.key===m.key)))return`${m.n} está sellado.`;
    return null;
  }
  // ¿Falla el ataque entero? (devuelve el motivo; el turno se gasta)
  function condicion(E,u,m){
    const x=m.x||{},f=m.fx||{};
    if((x.dormido||m.ef&&m.ef.st)&&!(u.est&&u.est.k==='slp'))return'Solo funciona estando dormido.';
    if(x.pierde&&!u.tipos.includes(x.pierde))return`¡Pero ${u.nombre} no es de ese tipo!`;
    if(x.baya&&!(u.bando==='eq'&&E.baya))return'Todavía no se ha comido ninguna Baya.';
    if(m.sec&&m.sec.x==='terreno'&&m.key==='steel-roller'&&!te(E))return'¡Pero no hay ningún campo activo!';
    if(f.k==='ultimo'&&(u.movs.length<2||u.movs.some(q=>q.key!==m.key&&!(u.usados||[]).includes(q.key))))return'Antes tiene que usar todos sus otros ataques.';
    if(f.f==='stk'&&!u.reserva)return'¡Pero no tiene ninguna reserva!';
    if(v(u,'polvora')&&m.t==='fire'){quita(E,u,'polvora');resta(E,u,u.st.hp/4,`¡El polvo explota y hiere a ${u.nombre}!`);return'El ataque se ha quedado en nada.'}
    if(m.pr>0&&m.cat!=='sta'&&te(E)==='psy')return'¡El campo psíquico frena los ataques con prioridad!';
    return null;
  }
  // Tipo con el que sale el ataque
  function tipo(E,u,m){
    let t=m.t;const x=m.x||{},f=m.fx||{};
    if(x.miTipo)t=u.tipos[0];
    if(f.k==='wb')t=f.tipo==='clima'?({sun:'fire',rain:'water',sand:'rock',hail:'ice',snow:'ice'}[cl(E)]||t):({elec:'elec',leaf:'leaf',mist:'fairy',psy:'psychic'}[te(E)]||t);
    if(sa(E,'plasma')&&t==='normal')t='elec';if(v(u,'elect'))t='elec';
    return t;
  }
  function eficacia(E,a,b,m){
    const x=m.x||{},f=m.fx||{},t=m.t;if(!t)return 1;
    if(f.k==='sinc'&&!b.tipos.some(q=>a.tipos.includes(q)))return 0;
    let e=1;
    for(const q of b.tipos){let r=efic(t,[q]);
      if(r===0&&(v(b,'ident')||(t==='ground'&&q==='flying'&&(!vuela(E,b)||m.key==='thousand-arrows'))))r=1;
      if(x.fuerte===q)r=2;e*=r}
    if(x.tipo2)e*=efic(x.tipo2,b.tipos);
    if(t==='ground'&&m.key!=='thousand-arrows'&&v(b,'levit')&&vuela(E,b))e=0;
    if(t==='fire'&&v(b,'brea'))e*=2;
    if(['fijo','mitad','igualar','ohko','gambito'].includes(f.k))return e===0&&!f.ig?0:1;
    return e;
  }
  const mulP=n=>n>=0?(3+n)/3:3/(3-n);
  function falla(E,a,b,m){
    if(E.pr&&E.pr.aciertan)return false;
    if(v(a,'lk')){quita(E,a,'lk');return false}
    let p=m.acc;const f=m.fx||{};
    if(f.k==='ohko')return a.nivel<b.nivel||rnd(E)*100>=30+a.nivel-b.nivel;
    if(m.key==='thunder'||m.key==='hurricane'){if(cl(E)==='rain')return false;if(cl(E)==='sun')p=50}
    if(m.key==='blizzard'&&nieva(E))return false;
    if(!p||v(b,'levit')&&u_tele(b))return false;
    const eva=v(b,'ident')||(m.x||{}).ignora?Math.min(0,b.et.eva||0):b.et.eva||0,n=Math.max(-6,Math.min(6,(a.et.acc||0)-eva));
    return rnd(E)*100>=p*mulP(n)*(sa(E,'grave')?5/3:1);
  }
  const u_tele=b=>b.vol.levit.tele;

  // ---------- Protecciones ----------
  const contacto=m=>m.cat==='phy'&&m.alc==='frente';
  function protegido(E,a,b,m){
    const c=v(b,'carga');
    if(c&&c.v&&!((AtaquesMD.ESCONDIDO[c.v]||[]).includes(m.key))&&!v(a,'lk')){texto(E,b,'Falló','#cbd5e1');msg(E,`¡${b.nombre} no está a su alcance!`);return true}
    if((m.x||{}).rompeProt){if(v(b,'prot')||v(b,'guarda')){quita(E,b,'prot');quita(E,b,'guarda');msg(E,`¡Atraviesa la protección de ${b.nombre}!`)}return false}
    const g=v(b,'guarda');
    if(g&&(g.k==='wide'&&m.alc==='sala'||g.k==='quick'&&m.pr>0||g.k==='mat'&&m.cat!=='sta'||g.k==='crafty'&&m.cat==='sta')){texto(E,b,'🛡️ Protegido','#93c5fd');return true}
    const p=v(b,'prot');if(!p||p.k==='endure')return false;
    if(m.cat==='sta'&&['king','obstruct','silk','bulwark'].includes(p.k))return false;
    texto(E,b,'🛡️ Protegido','#93c5fd');msg(E,`¡${b.nombre} se protege!`);
    if(contacto(m)&&cheb(a,b)<=1){
      if(p.k==='king')M.etapas(E,a,{atk:-1},b);else if(p.k==='obstruct')M.etapas(E,a,{def:-2},b);else if(p.k==='silk')M.etapas(E,a,{spe:-1},b);
      else if(p.k==='spiky')resta(E,a,a.st.hp/8,`¡Los pinchos hieren a ${a.nombre}!`,b);else if(p.k==='bunker')M.ponEstado(E,a,'psn',false);else if(p.k==='bulwark')M.ponEstado(E,a,'brn',false)}
    return true;
  }
  // Condiciones contra un rival en concreto
  function noLeSirve(E,a,b,m){
    const x=m.x||{},f=m.fx||{},reciente=b.ult&&b.ult.turno>=E.turno-1;
    if(f.k==='dormido'&&!(b.est&&b.est.k==='slp'))return`¡${b.nombre} no está dormido!`;
    if(f.k==='ohko'&&a.nivel<b.nivel)return`¡${b.nombre} tiene demasiado nivel!`;
    if(f.k==='igualar'&&b.hp<=a.hp)return`¡${b.nombre} ya tiene menos PS!`;
    if(x.primero&&(b.tocados||[]).includes(a.uid))return`¡${b.nombre} ya no se deja sorprender!`;
    if(x.siAtaca&&!(reciente&&b.ult.cat!=='sta'||v(b,'carga')))return`¡${b.nombre} no estaba atacando!`;
    if(x.siPrioridad&&!(reciente&&b.ult.pr))return`¡${b.nombre} no ha usado un ataque con prioridad!`;
    return null;
  }

  // ---------- Daño ----------
  function danoFijo(E,a,b,m){const f=m.fx||{};
    switch(f.k){
      case'fijo':return m.key==='sonic-boom'?20:m.key==='dragon-rage'?40:m.key==='psywave'?Math.max(1,Math.floor(a.nivel*(.5+rnd(E)))):a.nivel;
      case'mitad':return Math.max(1,Math.floor(b.hp/2));case'igualar':return b.hp-a.hp;case'ohko':return b.hp;case'gambito':return a.hp}
    return null}
  const subidas=u=>Object.values(u.et).reduce((s,n)=>s+Math.max(0,n),0);
  function sorteo(E,vs,ws){let r=rnd(E)*ws.reduce((a,b)=>a+b,0),i=0;while(i<vs.length-1&&(r-=ws[i])>0)i++;return vs[i]}
  function potencia(E,a,b,m,op){
    const f=m.fx||{},x=m.x||{},K=m.p0?m.p/m.p0:1;let p=m.p0||m.p;   // K = extra por el nivel del ataque
    if(f.k==='pot'){const q=a.hp/a.st.hp,r=(E,u)=>u.ult&&u.ult.turno>=E.turno-1,pes=a.peso/b.peso;
      switch(f.f){
        case'peso':p=b.peso<10?20:b.peso<25?40:b.peso<50?60:b.peso<100?80:b.peso<200?100:120;break;
        case'pesoRel':p=pes>=5?120:pes>=4?100:pes>=3?80:pes>=2?60:40;break;
        case'gyro':p=Math.min(150,Math.floor(25*M.stat(b,'spe')/M.stat(a,'spe'))+1);break;
        case'electro':{const z=M.stat(a,'spe')/M.stat(b,'spe');p=z>=4?150:z>=3?120:z>=2?80:z>=1?60:40;break}
        case'flail':p=q<.0417?200:q<.104?150:q<.208?100:q<.354?80:q<.688?40:20;break;
        case'castigo':p=Math.min(200,60+20*subidas(b));break;
        case'psRival':p=Math.max(1,Math.floor(120*b.hp/b.st.hp));break;case'hardpress':p=Math.max(1,Math.floor(100*b.hp/b.st.hp));break;
        case'psAtq':p=Math.max(1,Math.floor(150*q));break;
        case'magnitud':p=op.mag=op.mag||sorteo(E,[10,30,50,70,90,110,150],[5,10,20,30,20,10,5]);break;
        case'presente':p=sorteo(E,[40,80,120],[40,30,10]);break;
        case'stk':p=100*op.stk;break;
        case'estado':{const s=f.req==='self'?a.est:b.est,ok=s&&(f.req==='any'||f.req==='self'&&['brn','par','psn','tox'].includes(s.k)||f.req==='psn'&&(s.k==='psn'||s.k==='tox')||s.k===f.req);p=ok?f.b*2:f.b;break}
        case'brine':p=b.hp<=b.st.hp/2?130:65;break;
        case'danado':p=(f.qui==='yo'?a.tDano>=E.turno-1:b.tDano>=E.turno&&b.tDanoDe!==a.uid)?f.b*2:f.b;break;
        case'fija':p=f.v;break;case'poder':p=20+20*subidas(a);break;
        case'cutter':p=Math.min(160,40*2**(op.racha-1));break;case'eco':p=Math.min(200,40*op.racha);break;
        case'lash':p=a.tBaja>=E.turno-1?150:75;break;case'ira':p=Math.min(350,50+50*(a.nGolpes||0));break;
        case'respetos':p=50+50*(a.bando==='eq'?E.equipo.filter(u=>!u.vivo).length:0);break;
        case'terreno':p=te(E)===f.te&&!vuela(E,f.te==='elec'?b:a)?f.p*f.mul:f.p;break;
        case'primero':p=r(E,b)?f.b:f.b*2;break;case'despues':p=r(E,b)?f.b*2:f.b;break;
        case'fallo':p=op.antesFallo?f.b*2:f.b;break;case'aliado':p=E.cayo&&E.cayo[a.bando]>=E.turno-1?f.b*2:f.b;break;
        case'eficaz':p=op.e>1?f.b*4/3:f.b;break;case'rollout':p=30*2**Math.min(4,v(a,'furia')?a.vol.furia.u:0)*(a.ovillo?2:1);break;
        case'pp':p=op.pp<=0?200:op.pp===1?80:op.pp===2?60:op.pp===3?50:40;break;
      }}
    if(f.k==='wb'&&(f.tipo==='clima'?cl(E):te(E)))p*=2;
    if(m.ramp)p*=op.g+1;
    if(x.huye&&b.tMovio>=E.turno-1)p*=2;if(x.coro&&E.usos.round&&E.usos.round[1]===E.turno&&E.usos.round[0]!==a.uid)p*=2;
    if(x.pareja&&E.usos[x.pareja]&&E.usos[x.pareja][1]>=E.turno-1)p*=2;
    if(x.campo&&te(E)===x.campo)p*=x.mul;if(x.gravedad&&sa(E,'grave'))p*=x.gravedad;if(op.doble)p*=2;
    return p*K;
  }
  // Ataque y Defensa que cuentan. ST(u,k,modo): modo 'max0' = sin bajadas propias, 'min0' = sin subidas del rival
  function atqDef(E,a,b,m,cr){
    const f=m.fx||{},x=m.x||{};let ka=m.cat==='phy'?'atk':'spa',kd=m.cat==='phy'?'def':'spd',quien=a;
    if(f.k==='stat'){if(f.od)kd=f.od;if(f.as)ka=f.as;if(f.ua)quien=b;if(f.mx&&M.stat(a,'atk')>M.stat(a,'spa')){ka='atk';kd='def'}else if(f.mx){ka='spa';kd='spd'}}
    const ea=quien.et[ka]||0,ed=x.ignora?0:b.et[kd]||0;
    if(sa(E,'wonder')&&!f.od)kd=kd==='def'?'spd':'def';
    const A=quien.st[ka]*M.mul(cr?Math.max(0,ea):ea);let D=b.st[kd]*M.mul(cr?Math.min(0,ed):ed);
    if(cl(E)==='sand'&&kd==='spd'&&b.tipos.includes('rock'))D*=1.5;if(cl(E)==='snow'&&kd==='def'&&b.tipos.includes('ice'))D*=1.5;
    return[A,D];
  }
  const critico=(E,a,b,m)=>{if(v(b,'lucky'))return false;if(E.pr&&E.pr.criticos||(m.x||{}).critico||v(a,'lf'))return true;const n=(m.cr||0)+(v(a,'critico')?2:0);return rnd(E)<[1/16,1/8,1/2,1][Math.min(3,n)]};
  function mult(E,a,b,m,cr,op){
    let q=1;const t=m.t,c=cl(E),T=te(E);
    if(c==='sun')q*=t==='fire'||m.key==='hydro-steam'?1.5:t==='water'?.5:1;if(c==='rain')q*=t==='water'?1.5:t==='fire'?.5:1;
    if(T&&!vuela(E,a)&&(T==='elec'&&t==='elec'||T==='leaf'&&t==='leaf'||T==='psy'&&t==='psychic'))q*=1.3;if(T==='mist'&&t==='dragon'&&!vuela(E,b))q*=.5;
    if(E.campo.dep.water&&t==='fire'||E.campo.dep.mud&&t==='elec')q/=3;
    if(!cr&&!(m.sec&&m.sec.x==='rompe')&&(v(b,'aveil')||v(b,m.cat==='phy'?'reflect':'lscreen')))q*=.5;
    if(op.mano)q*=1.5;if(op.cargado&&t==='elec')q*=2;if(v(b,'vulnerable'))q*=2;if(op.mf)q*=1.5;
    const k=v(b,'carga');if(k&&k.v&&AtaquesMD.DOBLE_ESC.includes(m.key))q*=2;
    return q;
  }
  // Quita PS por un golpe contando sustituto, Aguante, Falso Tortazo... Devuelve lo que ha quitado de verdad
  function aplica(E,a,b,d,m,e,cr,op){
    const s=v(b,'sub'),ev={k:'dano',u:b.uid,d,ef:e,cr,atq:true,de:a.uid,dx:Math.sign(b.x-a.x),dy:Math.sign(b.y-a.y)};
    if(s&&!m.son&&!(m.key||'').startsWith('hyperspace')){op.sub=true;d=Math.min(d,s.hp);s.hp-=d;E.ev.push({...ev,d,hp:b.hp});
      if(s.hp<=0){quita(E,b,'sub');msg(E,`¡El señuelo de ${b.nombre} se ha roto!`)}else msg(E,`El señuelo recibe el golpe por ${b.nombre}.`);return d}
    const p=v(b,'prot');
    if(d>=b.hp&&((m.x||{}).deja1||p&&p.k==='endure')){d=b.hp-1;if(p&&p.k==='endure')texto(E,b,'¡Aguanta!','#fde047')}
    b.hp=Math.max(0,b.hp-d);E.ev.push({...ev,d,hp:b.hp});
    b.tDano=E.turno;b.tDanoDe=a.uid;b.nGolpes=(b.nGolpes||0)+1;b.golpe={t:m.t,cat:m.cat};
    const c=v(b,'carga');if(c&&c.foco&&d>0){quita(E,b,'carga');msg(E,`¡${b.nombre} pierde la concentración!`)}
    if(c&&c.trampa&&m.cat==='phy')c.ok=1;if(c&&c.quema&&contacto(m))op.quema=1;
    const w=v(b,'venga');if(w){w.d=(w.d||0)+d;w.de=a.uid}
    if(b.rabia&&b.ult&&b.ult.key==='rage'&&b.hp>0)M.etapas(E,b,{atk:1},b);
    return d;
  }
  // Lo que pasa después de que un ataque haga daño a b (además de m.sec, que lo hace el motor)
  function trasGolpe(E,a,b,m,total,op){
    const x=m.x||{},s=m.sec||{},pasa=b.vivo&&!op.sub;
    (b.tocados=b.tocados||[]).includes(a.uid)||b.tocados.push(a.uid);
    if(b.vivo&&b.est&&b.est.k==='frz'&&m.t==='fire')M.curaEstado(E,b);
    if(b.vivo&&b.est){const q={'wake-up-slap':'slp','smelling-salts':'par','sparkling-aria':'brn'}[m.key];if(q===b.est.k)M.curaEstado(E,b)}
    const c=v(b,'contra');if(c&&a.vivo&&b.vivo&&!op.sub&&(c.cat==='any'||c.cat===m.cat)){msg(E,`¡${b.nombre} devuelve el golpe!`);M.golpeFijo(E,b,a,Math.floor(total*c.m))}
    if(op.quema&&a.vivo)M.ponEstado(E,a,'brn',false);
    if(pasa&&s.a&&['trap','net','sil','seed'].includes(s.a)&&rnd(E)*100<(s.pa||100)){
      if(s.a==='trap')volatil(E,a,b,'trap',{t:5});else if(s.a==='net'){volatil(E,a,b,'net',{t:5});if(x.losDos)volatil(E,a,a,'net',{t:5})}else if(s.a==='sil')volatil(E,a,b,'sil',{t:2})}
    if(pasa&&x.azar&&rnd(E)*100<x.pct)M.ponEstado(E,b,elige(E,x.azar),false);
    if(pasa&&x.vol)volatil(E,a,b,x.vol,{t:x.t||20});
    if(pasa&&x.sal&&!v(b,'sal'))volatil(E,a,b,'sal',{t:20});
    if(pasa&&x.siSubio&&b.tSube>=E.turno-1)M.ponEstado(E,b,x.siSubio,false);
    if(pasa&&x.pp&&b.ult){const q=b.movs.find(z=>z.key===b.ult.key);if(q&&q.pp>0){q.pp=Math.max(0,q.pp-x.pp);msg(E,`¡${b.nombre} pierde PP de ${E.D.mov[q.key].n}!`)}}
    if(x.pon)ponPuas(E,a.bando,b.x,b.y,x.pon);
    if(x.salpica)for(const o of vivos(E).filter(o=>o!==b&&rival(a,o)&&cheb(o,b)<=1))resta(E,o,o.st.hp/x.salpica,`¡El ataque salpica a ${o.nombre}!`,a);
    if(x.roba&&b.vivo&&a.bando==='eq'&&b.bando==='enem'){if(b.robado||E.mochila.length>=MOCHILA_MAX)msg(E,b.robado?`${b.nombre} no lleva nada.`:'La mochila está llena.');
      else{b.robado=1;const ks=Object.keys(OBJETOS_MD).filter(k=>!OBJETOS_MD[k].dinero);
        if(rnd(E)<.4){const k=ks[sorteo(E,ks.map((_,i)=>i),ks.map(k=>OBJETOS_MD[k].peso))];E.mochila.push(k);E.ev.push({k:'mochila'});msg(E,`¡${a.nombre} le roba ${OBJETOS_MD[k].n} a ${b.nombre}!`)}else msg(E,`${b.nombre} no llevaba nada.`)}}
    if(s.x==='rompe')for(const k of['reflect','lscreen','aveil'])quita(E,b,k);
    if(s.x==='smog'&&pasa){b.et={};texto(E,b,'Estadísticas a 0')}
    if(s.x==='baja'&&pasa){quita(E,b,'levit');pon(E,b,'suelo',{t:20});const k=v(b,'carga');if(k&&k.v==='sky')quita(E,b,'carga');msg(E,`¡${b.nombre} cae al suelo!`)}
    if(!b.vivo){if(x.alMatar&&a.vivo&&!E.fin)M.etapas(E,a,x.alMatar,a)}
    if(s.sw==='rival'&&pasa)lanza(E,a,b,5);
  }
  // Una vez por ataque, cuando ya ha golpeado a todos (dio = le ha dado a alguien)
  function trasAtaque(E,a,m,dio,op){
    const x=m.x||{},s=m.sec||{},f=m.fx||{};
    if((f.k==='kamik'||f.k==='gambito'&&dio)&&a.vivo){a.hp=0;msg(E,`¡${a.nombre} se debilita con el esfuerzo!`);M.debilitar(E,a,null);return}
    if(x.gasta&&a.vivo&&!E.fin)resta(E,a,a.st.hp*x.gasta,`${a.nombre} se hace daño con el esfuerzo.`);
    if(!a.vivo||E.fin)return;
    if(m.rep&&!v(a,'furia')&&dio){const[n0,n1]=m.rep.n;pon(E,a,'furia',{m,nv:op.nv,i:op.i,n:ri(E,n0,n1)-1,u:0,conf:m.rep.conf,acierta:m.fx&&m.fx.f==='rollout'?1:0})}
    if(x.recarga&&dio)pon(E,a,'recarga',{});
    if(!dio)return;
    if(x.pierde){a.tipos=a.tipos.filter(t=>t!==x.pierde);if(!a.tipos.length)a.tipos=['normal'];msg(E,`${a.nombre} pierde su tipo.`)}
    if(x.dinero&&a.bando==='eq'){const n=x.dinero*a.nivel;E.dinero+=n;E.ev.push({k:'dinero',v:E.dinero});texto(E,a,`💰 +${n}`,'#fde047')}
    if(x.vulnerable)pon(E,a,'vulnerable',{});a.rabia=!!x.rabia;
    if(x.plasma)ponCampo(E,'sa','plasma',2);if(x.cl)ponCampo(E,'cl',x.cl);if(x.te)ponCampo(E,'te',x.te);
    if((x.quitaCampo||s.x==='terreno')&&te(E)){E.campo.te=null;msg(E,'¡El campo desaparece!');avisaCampo(E)}
    if(x.subeGrupo)for(const o of grupo(E,a))M.etapas(E,o,x.subeGrupo,a);if(x.bajaTodos)for(const o of rivales(E,a))M.etapas(E,o,x.bajaTodos,a);
    if(x.pone)for(const o of grupo(E,a))pon(E,o,x.pone,{t:10});
    if(x.reinicia)for(const o of[a,...rivales(E,a),...compas(E,a)])o.et={};
    if(x.curaGrupo)for(const o of grupo(E,a))limpia(E,o);
    if(s.x==='spin'){for(const k of['trap','seed','net'])quita(E,a,k);limpiaPuas(E,p=>p.bando!==a.bando&&cheb(p,a)<=6)}
    if(s.sw==='yo')cambiaSitio(E,a);
  }
  function alFallar(E,a,m){const x=m.x||{};if(x.choca&&a.vivo)resta(E,a,a.st.hp*x.choca,`¡${a.nombre} falla y se estrella!`)}

  // ---------- Efectos pasajeros ----------
  const TXT={trap:'¡Atrapado!',net:'¡No puede moverse!',octo:'¡Atrapado!',seed:'¡Drenadoras!',yawn:'Tiene sueño…',inf:'¡Enamorado!',taunt:'¡Provocado!',torment:'¡Atormentado!',hblock:'No puede curarse',nmare:'¡Pesadilla!',sil:'¡Sin voz!',sal:'¡Salado!',brea:'¡Alquitranado!',perish:'¡Canto Mortal!',levit:'¡Flota!',ident:'¡Identificado!',cnf:'¡Confuso!'};
  function volatil(E,a,b,k,o){   // pone un efecto pasajero a b si se puede
    if(!b.vivo)return false;const no=s=>{msg(E,s);return false};
    if(k==='seed'&&b.tipos.includes('leaf')||(k==='net'||k==='trap')&&a!==b&&b.tipos.includes('ghost'))return no(`No afecta a ${b.nombre}...`);
    if(k==='perish'&&b.jefe)return no(`¡${b.nombre} ni se inmuta!`);
    if(k==='nmare'&&!(b.est&&b.est.k==='slp'))return no(`¡${b.nombre} no está dormido!`);
    if(k==='yawn'&&(b.est||noDuerme(E,b)))return no(`No afecta a ${b.nombre}...`);
    if((k==='encore'||k==='disable')){const q=b.ult&&b.movs.find(z=>z.key===b.ult.key);if(!q)return no(`¡${b.nombre} no ha usado ningún ataque!`);o={...o,key:q.key}}
    if(v(b,k)&&!['levit','critico','ident'].includes(k))return no(`¡${b.nombre} ya está así!`);
    if(k==='ident'&&(b.et.eva||0)>0)b.et.eva=0;
    if(k==='seed')o={...o,de:a.uid};if(k==='octo')o={...o,de:a.uid};
    pon(E,b,k,{...o});if(TXT[k])texto(E,b,TXT[k],'#f0abfc');
    if(k==='encore'||k==='disable')msg(E,`${E.D.mov[o.key].n} de ${b.nombre} ${k==='encore'?'se tiene que repetir':'queda anulado'}.`);
    return true;
  }
  const noDuerme=(E,b)=>te(E)==='elec'&&!vuela(E,b)||vivos(E).some(o=>v(o,'furia')&&o.vol.furia.m.key==='uproar'&&visible(E,b,o));
  // ¿Algo impide que b sufra el estado k? (avisa con un mensaje)
  function sinEstado(E,b,k){
    if(v(b,'safe')){msg(E,`¡El Velo Sagrado protege a ${b.nombre}!`);return true}
    if(te(E)==='mist'&&!vuela(E,b)){msg(E,`¡La niebla protege a ${b.nombre}!`);return true}
    if(k==='slp'&&noDuerme(E,b)){msg(E,`¡${b.nombre} no se puede dormir!`);return true}
    if(k==='frz'&&cl(E)==='sun')return true;
    return false;
  }
  function limpia(E,u){if(u.est)M.curaEstado(E,u);quita(E,u,'cnf')}
  function tic(E){   // al final de cada turno
    if(E.campo){const c=E.campo;let cambia=false;
      const baja=(o,k,s)=>{if(--o[k]<=0){delete o[k];msg(E,s)}cambia=true};
      if(c.cl){cambia=true;if(--c.cl.t<=0){msg(E,{sun:'El sol vuelve a la normalidad.',rain:'Deja de llover.',sand:'La tormenta de arena amaina.',hail:'Deja de granizar.',snow:'Deja de nevar.'}[c.cl.k]);c.cl=null}}
      if(c.te){cambia=true;if(--c.te.t<=0){msg(E,'El campo desaparece.');c.te=null}}
      for(const k in c.sa)baja(c.sa,k,NSA[k].replace(/^\S+ /,'')+' termina.');for(const k in c.dep)baja(c.dep,k,NDE[k].replace(/^\S+ /,'')+' termina.');
      if(cambia)avisaCampo(E);
      if((c.cl&&(c.cl.k==='sand'||c.cl.k==='hail')||c.te&&c.te.k==='leaf')&&E.turno%3===0){const L=lider(E);   // solo a los que se ven: nadie cae fuera de la pantalla
        for(const u of vivos(E).filter(u=>u.bando!=='cliente'&&(u===L||visible(E,L,u)))){
          if(c.cl&&!v(u,'carga')){const k=c.cl.k;if((k==='sand'&&!u.tipos.some(t=>['rock','ground','steel'].includes(t)))||(k==='hail'&&!u.tipos.includes('ice')))resta(E,u,u.st.hp/16,`${k==='sand'?'La arena':'El granizo'} hiere a ${u.nombre}.`);if(E.fin)return}
          if(u.vivo&&c.te&&c.te.k==='leaf'&&!vuela(E,u)&&u.hp<u.st.hp)M.curar(E,u,Math.max(1,Math.floor(u.st.hp/16)))}}}
    for(const u of vivos(E)){
      for(const k of Object.keys(u.vol)){const x=u.vol[k];if(!x||!u.vivo||E.fin)continue;x.pasa=(x.pasa||0)+1;const par=x.pasa%2===0,hp=u.st.hp,n=u.nombre;
        if(k==='seed'&&par){const o=E.unidades.find(o=>o.uid===x.de&&o.vivo),d=resta(E,u,hp/12,`Las drenadoras quitan PS a ${n}.`,o);if(o)M.curar(E,o,d)}
        else if(k==='trap'&&par)resta(E,u,hp/12,`${n} sufre por estar atrapado.`);
        else if(k==='sal'&&par)resta(E,u,hp/(u.tipos.some(t=>t==='water'||t==='steel')?8:16),`${n} sufre por la sal.`);
        else if(k==='maldito')resta(E,u,hp/4,`¡${n} sufre la maldición!`);
        else if(k==='nmare'){if(u.est&&u.est.k==='slp')resta(E,u,hp/4,`¡${n} tiene una pesadilla!`);else quita(E,u,k)}
        else if(k==='octo')M.etapas(E,u,{def:-1,spd:-1},null);
        else if((k==='regen'||k==='raiz')&&u.hp<hp)M.curar(E,u,Math.max(1,Math.floor(hp/16)));
        if(!u.vivo||E.fin||u.vol[k]!==x)continue;
        if(k==='perish')texto(E,u,'🎵 '+Math.max(0,x.t-1),'#f0abfc');
        if(x.t!=null&&--x.t<=0){quita(E,u,k);
          if(k==='yawn')M.ponEstado(E,u,'slp',true);else if(k==='wish')M.curar(E,u,Math.floor(hp/2));
          else if(k==='perish'){u.hp=0;msg(E,`¡A ${n} se le acaba el tiempo!`);M.debilitar(E,u,null)}
          else if(FIN[k])msg(E,`${n} ${FIN[k]}.`)}}
      if(E.fin)return;
    }
    for(const r of E.retraso.filter(r=>--r.t<=0)){const a=E.unidades.find(o=>o.uid===r.a),b=E.unidades.find(o=>o.uid===r.b);
      if(a&&b&&b.vivo&&!E.fin){msg(E,`¡${b.nombre} recibe ${r.m.n}!`);E.ev.push({k:'ataque',u:b.uid,dir:b.dir,n:r.m.n,t:r.m.t,cat:'sta',alc:'yo'});M.golpear(E,a,b,{...r.m,x:{}},{nv:1})}}
    E.retraso=E.retraso.filter(r=>r.t>0);
  }

  // ---------- Transformarse / copiar ataques ----------
  function guardaOrig(u){if(!u.orig)u.orig={tipos:u.tipos,movs:u.movs,peso:u.peso}}
  function restaura(E,u){   // al cambiar de piso, al acabar la expedición o al unirse al equipo
    if(u.orig){u.movs=u.orig.movs;u.peso=u.orig.peso;u.orig=null}
    u.tipos=u.tipos0;u.st={...M.calcStats(u.base,u.nivel),hp:u.st.hp};
    if(u.forma){u.forma=null;E.ev.push({k:'forma',u:u.uid,id:u.id})}
  }
  const propio=(E,u,k)=>{const x=M.nuevoMov(E,k,0);x.pp=x.ppMax=Math.min(5,x.pp);return x};

  // ---------- Ataques de estado ----------
  const RETO='¡Pero ha fallado!';
  function estado(E,u,m,objs,op){
    const e=m.ef||{},yo=m.alc==='yo';
    if(e.nada){msg(E,'¡Pero no pasa nada!');return}
    if(e.cost&&!(u.hp>Math.floor(u.st.hp*e.cost)&&gasta(E,u,e.cost))){msg(E,`¡A ${u.nombre} no le quedan PS suficientes!`);return}
    if(e.comeBaya){const i=E.mochila.findIndex(k=>k==='aranja'||k==='zidra'),k=E.mochila.splice(i,1)[0];E.baya=true;E.ev.push({k:'mochila'});msg(E,`${u.nombre} se come ${OBJETOS_MD[k].n}.`);M.curar(E,u,Math.ceil(u.st.hp*(k==='zidra'?1:.5)))}
    // --- campo y suelo ---
    if(e.cl)ponCampo(E,'cl',e.cl);if(e.te)ponCampo(E,'te',e.te);if(e.sa)ponCampo(E,'sa',e.sa,e.t||20);if(e.dep)ponCampo(E,'dep',e.dep);
    if(e.ha)ponPuas(E,u.bando,u.x,u.y,e.ha);if(e.limpia){limpiaPuas(E,()=>true);if(e.limpia===2)for(const o of rivales(E,u))quita(E,o,'sub')}
    if(e.cc){for(const p of E.puas)p.bando=p.bando==='eq'?'enem':'eq';msg(E,'¡Las trampas del suelo cambian de bando!')}
    if(e.hz){for(const o of[...grupo(E,u),...rivales(E,u)])o.et={};msg(E,'¡Los cambios de estadísticas desaparecen!')}
    if(e.ts){const l=[...grupo(E,u),...rivales(E,u)].filter(o=>o.tipos.includes('leaf'));if(!l.length)msg(E,'¡Pero no hay ningún Pokémon de tipo Planta!');for(const o of l)M.etapas(E,o,e.ts,u)}
    // --- protecciones ---
    if(e.pr||e.gu){u.protN=u.protAntes||u.ultProt>=E.turno-1&&u.protN?(u.protN||0)+1:1;u.ultProt=E.turno;
      if(u.protN>1&&rnd(E)>=1/3**(u.protN-1)){u.protN=0;msg(E,RETO);return}
      if(e.pr){pon(E,u,'prot',{k:e.pr});msg(E,e.pr==='endure'?`¡${u.nombre} se prepara para aguantar!`:`¡${u.nombre} se protege!`)}else{for(const o of grupo(E,u))pon(E,o,'guarda',{k:e.gu});msg(E,`¡El grupo de ${u.nombre} queda protegido!`)}return}
    if(e.contra){pon(E,u,'contra',e.contra);msg(E,`¡${u.nombre} se prepara para devolver el golpe!`);return}
    if(e.venga){pon(E,u,'venga',{quedan:e.venga+1});msg(E,`${u.nombre} se dispone a aguantar.`);return}
    // --- a quién va ---
    const cs=compas(E,u);let dest=[u];
    if(e.al){dest=e.al===3?cs:e.al===2?cs.filter(o=>o.hp<o.st.hp).sort((a,b)=>a.hp/a.st.hp-b.hp/b.st.hp).slice(0,1):cs.slice(0,1);if(!dest.length){msg(E,e.al===2?'¡No hay ningún compañero herido cerca!':'¡No hay ningún compañero cerca!');return}}
    else if(e.g)dest=grupo(E,u);
    // --- sobre uno mismo o el grupo ---
    if(e.sb){const n=Math.floor(u.st.hp*e.sb),c=e.pasa?cs[0]:u;if(!c){msg(E,'¡No hay ningún compañero cerca!');return}
      if(v(c,'sub')){msg(E,`¡${c.nombre} ya tiene un señuelo!`);return}if(!gasta(E,u,e.sb)){msg(E,`¡A ${u.nombre} no le quedan PS suficientes!`);return}
      pon(E,c,'sub',{hp:Math.max(1,Math.floor(u.st.hp*.25))});msg(E,`¡Aparece un señuelo de ${c.nombre}!`)}
    if(e.nieve&&!nieva(E)){msg(E,'¡Pero no está nevando!');return}
    if(e.v&&!e.of&&!e.todos)for(const o of dest){if(v(o,e.v)&&!['levit','critico','net'].includes(e.v)){msg(E,`¡${o.nombre} ya está así!`);continue}pon(E,o,e.v,{t:e.t});if(e.v==='levit')texto(E,o,'¡Flota!');
      const T={reflect:'recibe menos daño físico',lscreen:'recibe menos daño especial',aveil:'recibe menos daño',tail:'se mueve más rápido',safe:'no puede sufrir estados',mist:'no puede perder estadísticas',lucky:'no recibe críticos',regen:'se rodea de agua',raiz:'echa raíces',critico:'se concentra',lf:'se concentra',lk:'fija el blanco',cargado:'se carga de electricidad',mano:'recibe ayuda',foco:'llama la atención',wish:'pide un deseo',dbond:'quiere llevarse a alguien',mcoat:'se cubre con un espejo',sello:'sella sus ataques',grudge:'guarda rencor'}[e.v];if(T)msg(E,`¡${o.nombre} ${T}!`)}
    if(yo){
      if(e.h)for(const o of dest){let h=e.h;if(['morning-sun','synthesis','moonlight'].includes(m.key))h=cl(E)==='sun'?2/3:cl(E)?.25:.5;if(m.key==='shore-up'&&cl(E)==='sand'||e.hierba&&te(E)==='leaf')h=2/3;
        if(o.hp>=o.st.hp&&dest.length===1)msg(E,`¡${o.nombre} ya tiene todos los PS!`);M.curar(E,o,Math.max(1,Math.floor(o.st.hp*h)))}
      if(e.cur)for(const o of dest)limpia(E,o);
      if(e.a&&e.a.yo){u.est=null;M.ponEstado(E,u,e.a.k,true,1);if(u.est)u.est.t=3}
      if(m.key==='autotomize')u.peso=Math.max(.1,u.peso/2);if(m.key==='defense-curl')u.ovillo=true;
    }
    if(e.s)for(const o of yo?dest:[u]){let s=e.s;if(m.key==='growth'&&cl(E)==='sun')s={atk:2,spa:2};M.etapas(E,o,s,u)}
    if(e.ac){const l=['atk','def','spa','spd','spe','acc','eva'].filter(k=>(u.et[k]||0)<6);if(l.length)M.etapas(E,u,{[elige(E,l)]:2},u)}
    if(e.stk){if((u.reserva||0)>=3){msg(E,'¡No puede guardar más!');return}u.reserva=(u.reserva||0)+1;msg(E,`${u.nombre} guarda ${u.reserva}.`);M.etapas(E,u,{def:1,spd:1},u)}
    if(e.swl){const n=u.reserva||0;if(!n){msg(E,'¡Pero no tiene ninguna reserva!');return}u.reserva=0;M.etapas(E,u,{def:-n,spd:-n},u);M.curar(E,u,Math.max(1,Math.floor(u.st.hp*[.25,.5,1][n-1])))}
    if(e.cv){let t=null;if(e.cv===1){const q=u.movs[0]&&E.D.mov[u.movs[0].key];t=q&&q.t}else if(e.cv===3)t={elec:'elec',leaf:'leaf',mist:'fairy',psy:'psychic'}[te(E)]||'normal';
      else{const g=u.golpe&&u.golpe.t,l=g?Object.keys(TIPOS()).filter(q=>efic(g,[q])<1):[];if(!l.length){msg(E,RETO);return}t=elige(E,l)}
      cambiaTipo(E,u,[t])}
    if(e.rv){const c=u.bando==='eq'?E.equipo.find(o=>!o.vivo):null;if(!c){msg(E,'¡No hay ningún compañero caído!');return}
      c.vivo=true;c.hp=Math.floor(c.st.hp/2);c.est=null;c.et={};c.vol={};c._vi='';c.x=-9;[c.x,c.y]=M.libreCerca(E,u.x,u.y,c);if(!E.unidades.includes(c))E.unidades.push(c);E.ev.push({k:'vuelve',u:c.uid,hp:c.hp,a:[c.x,c.y]});msg(E,`¡${c.nombre} vuelve al combate!`)}
    if(e.tele){if(u.bando==='eq'&&!u.lider||E.jefeSala){msg(E,'¡Pero no puede irse de aquí!');return}M.teletransporta(E,u)}
    if(e.ay){const c=cs.find(o=>!o.quieto);if(!c){msg(E,'¡No hay ningún compañero cerca!');return}
      if(e.ay===1)M.ia(E,c);else{const q=c.ult&&E.D.mov[c.ult.key];if(!q||q.ef&&q.ef.ay){msg(E,RETO);return}apunta(E,c,q);M.ejecuta(E,c,q,{nv:1,i:-1})}}
    if(e.puri){const c=cs.find(o=>o.est||v(o,'cnf'));if(!c){msg(E,'¡Ningún compañero lo necesita!');return}limpia(E,c);M.curar(E,u,Math.floor(u.st.hp/2))}
    // --- usan otro ataque ---
    if(e.mt||e.as||e.st||e.cp){
      let k=null;const b=e.cp===1||e.cp===3?objs[0]:null,vale=q=>q&&q.usable&&!(q.ef&&(q.ef.mt||q.ef.as||q.ef.st||q.ef.cp||q.ef.mi||q.ef.kam))&&!(q.fx&&q.fx.k==='kamik');
      if(e.mt)k=elige(E,Object.keys(E.D.mov).filter(q=>vale(E.D.mov[q])));
      else if(e.as)k=elige(E,cs.flatMap(o=>o.movs.map(q=>q.key)).filter(q=>vale(E.D.mov[q])));
      else if(e.st)k=elige(E,u.movs.map(q=>q.key).filter(q=>vale(E.D.mov[q])));
      else if(e.cp===2)k=op.antes;else k=b&&b.ult&&b.ult.key;
      const q=k&&E.D.mov[k];if(!vale(q)||e.cp===3&&q.cat==='sta'){msg(E,RETO);return}
      msg(E,`¡${m.n} se convierte en ${q.n}!`);apunta(E,u,q);const ult=u.ult;M.ejecuta(E,u,q,{nv:1,i:-1,mf:e.cp===3});if(u.ult)u.ult=ult;return}
    if(e.cu){if(!u.tipos.includes('ghost')){M.etapas(E,u,{atk:1,def:1,spe:-1},u);return}
      const b=cercano(E,u);if(!b){msg(E,'¡Pero no había nadie!');return}if(v(b,'maldito')){msg(E,`¡${b.nombre} ya está maldito!`);return}
      if(!gasta(E,u,.5)){msg(E,`¡A ${u.nombre} no le quedan PS suficientes!`);return}pon(E,b,'maldito',{});texto(E,b,'🕯️ ¡Maldito!','#c084fc');return}
    if(e.sx==='ptrick'){[u.st.atk,u.st.def]=[u.st.def,u.st.atk];texto(E,u,'Ataque ⇄ Defensa','#fde047');return}
    if(e.sx==='pshift'){[u.st.atk,u.st.def,u.st.spa,u.st.spd]=[u.st.def,u.st.atk,u.st.spd,u.st.spa];texto(E,u,'Ataques ⇄ Defensas','#fde047');return}
    // --- sobre los rivales ---
    const lista=e.todos?[u,...rivales(E,u)]:yo?[]:objs;
    if(!yo&&!lista.length&&!e.kam){if(e.sw==='yo')cambiaSitio(E,u,e.releva);else msg(E,'¡Pero no había nadie!');return}
    for(const b0 of lista){
      let a=u,b=b0;if(E.fin||!b.vivo)continue;
      if(b!==u){
        if(protegido(E,a,b,m))continue;
        if(v(b,'mcoat')){quita(E,b,'mcoat');msg(E,`¡${b.nombre} devuelve ${m.n}!`);[a,b]=[b,a]}
        else if(m.acc&&falla(E,a,b,m)){texto(E,b,'Falló','#cbd5e1');if(op)op.fallo=true;continue}
        if(m.t==='leaf'&&/powder|spore/.test(m.key)&&b.tipos.includes('leaf')){msg(E,`No afecta a ${b.nombre}...`);continue}
        if(v(b,'sub')&&!m.son&&!e.todos&&!e.sw){msg(E,`¡El señuelo protege a ${b.nombre}!`);continue}
      }
      if(e.siVeneno&&!(b.est&&(b.est.k==='psn'||b.est.k==='tox'))){msg(E,`¡${b.nombre} no está envenenado!`);continue}
      if(e.savia)M.curar(E,a,Math.floor(M.stat(b,'atk')));
      if(e.o)M.etapas(E,b,e.o,a);
      if(e.a&&!e.a.yo)M.ponEstado(E,b,e.a.k,true);
      if(e.v&&(e.of||e.todos))volatil(E,a,b,e.v,{t:e.t,...(e.tele?{tele:1}:{})});
      if(e.sp){const q=b.ult&&b.movs.find(z=>z.key===b.ult.key);if(q){q.pp=Math.max(0,q.pp-e.sp);msg(E,`¡${E.D.mov[q.key].n} de ${b.nombre} pierde ${e.sp} PP!`)}else msg(E,RETO)}
      if(e.pu){a.et={...b.et};msg(E,`¡${a.nombre} copia las estadísticas de ${b.nombre}!`)}
      if(e.pd){const n=Math.floor((a.hp+b.hp)/2);for(const o of[a,b]){const h=Math.min(o.st.hp,n),d=h-o.hp;o.hp=h;E.ev.push(d>0?{k:'cura',u:o.uid,d,hp:h}:{k:'dano',u:o.uid,d:-d,hp:h,ef:1})}msg(E,'¡Los dos comparten sus PS!')}
      if(e.ty)cambiaTipo(E,b,[e.ty]);if(e.ta&&!b.tipos.includes(e.ta))cambiaTipo(E,b,[...b.tipos,e.ta]);if(e.rt)cambiaTipo(E,a,[...b.tipos]);
      if(e.qu){b.sinTurno=true;texto(E,b,'⏬ Pierde el turno')}
      if(e.sx)intercambia(E,a,b,e.sx);
      if(e.mi){const k=b.ult&&b.ult.key,i=u.movs.findIndex(q=>q.key===m.key);if(!k||!E.D.mov[k]||!E.D.mov[k].usable||i<0||u.movs.some(q=>q.key===k)){msg(E,RETO);continue}
        if(e.mi===1){guardaOrig(u);u.movs=u.movs.map((q,j)=>j===i?propio(E,u,k):q)}else{u.movs=u.movs.slice();u.movs[i]=M.nuevoMov(E,k,0);if(u.orig){const j=u.orig.movs.findIndex(q=>q.key===m.key);if(j>=0)u.orig.movs[j]=u.movs[i]}}
        msg(E,`¡${u.nombre} aprende ${E.D.mov[k].n}!`)}
      if(e.tf){if(b.orig&&b.forma){msg(E,RETO);continue}guardaOrig(u);u.tipos=b.tipos;u.peso=b.peso;u.st={...b.st,hp:u.st.hp};u.et={...b.et};u.movs=b.movs.map(q=>propio(E,u,q.key));u.forma=b.forma||b.id;
        E.ev.push({k:'forma',u:u.uid,id:u.forma});msg(E,`¡${u.nombre} se transforma en ${b.nombre}!`)}
      if(e.sw==='rival')lanza(E,a,b,e.n);
    }
    if(E.fin||!u.vivo)return;
    if(e.sw==='yo')cambiaSitio(E,u,e.releva);
    if(e.kam){if(e.hw&&cs[0]){const c=cs[0];limpia(E,c);M.curar(E,c,c.st.hp);msg(E,`¡El deseo de ${u.nombre} cura a ${c.nombre}!`)}u.hp=0;M.debilitar(E,u,null)}
  }
  const TIPOS=()=>typeof TCOL!=='undefined'?TCOL:{normal:1,fire:1,water:1,elec:1,leaf:1,ice:1,fighting:1,poison:1,ground:1,flying:1,psychic:1,bug:1,rock:1,ghost:1,dragon:1,dark:1,steel:1,fairy:1};
  const NT={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
  function cambiaTipo(E,u,t){u.tipos=t;texto(E,u,t.map(k=>NT[k]).join(' / '),'#fde047');msg(E,`¡${u.nombre} ahora es de tipo ${t.map(k=>NT[k]).join(' y ')}!`)}
  function intercambia(E,a,b,k){
    const G={heart:['atk','def','spa','spd','spe','acc','eva'],guard:['def','spd'],power:['atk','spa'],speed:['spe']}[k];
    if(G)for(const s of G)[a.et[s],b.et[s]]=[b.et[s]||0,a.et[s]||0];
    if(k==='speed')[a.st.spe,b.st.spe]=[b.st.spe,a.st.spe];
    if(k==='psplit'||k==='gsplit')for(const s of k==='psplit'?['atk','spa']:['def','spd'])a.st[s]=b.st[s]=Math.floor((a.st[s]+b.st[s])/2);
    if(k==='topsy')for(const s in b.et)b.et[s]=-b.et[s];
    if(k==='trans'){if(!a.est||b.est){msg(E,RETO);return}const q=a.est.k;if(M.ponEstado(E,b,q,true))M.curaEstado(E,a);return}
    texto(E,b,k==='topsy'?'¡Del revés!':'¡Intercambio!','#fde047');msg(E,k==='topsy'?`¡Los cambios de ${b.nombre} se dan la vuelta!`:`¡${a.nombre} y ${b.nombre} comparten estadísticas!`);
  }

  // ---------- IA: ¿merece la pena usar ahora este ataque sobre sí mismo? (0 = no) ----------
  function util(E,u,m){
    const e=m.ef||{},q=u.hp/u.st.hp;
    if(m.alc!=='yo'||e.nada||e.kam||e.mt||e.as||e.st||e.cp||e.ay||e.cv||e.sw&&!e.cl||e.puri||e.rv||e.comeBaya)return 0;
    if(e.tele)return u.bando==='enem'&&q<.25&&!u.jefe?2:0;
    if(e.h||e.v==='wish'||e.swl)return q<.45&&!(e.swl&&!u.reserva)&&!(e.al&&!compas(E,u).some(o=>o.hp<o.st.hp/2))?8:0;
    if(e.cost&&q<.75||e.sb&&(q<.6||v(u,'sub'))||e.cu&&u.tipos.includes('ghost')&&q<.75)return 0;
    if(e.al&&!compas(E,u).length)return 0;
    if(e.cl)return cl(E)===e.cl?0:2;if(e.te)return te(E)===e.te?0:2;if(e.sa||e.dep)return e.sa&&sa(E,e.sa)?0:1;
    if(e.ha)return E.puas.some(p=>p.bando===u.bando&&cheb(p,u)<=2)?0:2;if(e.limpia||e.cc)return 0;
    if(e.v)return v(u,e.v)||e.nieve&&!nieva(E)?0:2;
    if(e.pr||e.contra||e.venga||e.gu)return u.protAntes||e.gu&&!compas(E,u).length?0:1;
    if(e.cur&&!e.s)return u.est?4:0;
    if(e.s)return Object.entries(e.s).some(([k,n])=>n>0&&(u.et[k]||0)>=2)?0:3;
    return 1;
  }
  // Ataques que la IA no debe usar ahora aunque lleguen al rival
  function mala(E,u,m,b){
    const f=m.fx||{},e=m.ef||{},x=m.x||{};
    if(impide(E,u,null,m))return true;
    if((f.k==='kamik'||f.k==='gambito'||e.kam)&&(u.bando==='eq'||u.jefe||u.hp>u.st.hp*.35))return true;
    if(x.dormido||e.st)return!(u.est&&u.est.k==='slp');
    if(b&&m.cat!=='sta'&&(noLeSirve(E,u,b,m)||eficacia(E,u,b,{...m,t:tipo(E,u,m)})===0))return true;
    if(f.k==='ultimo'||f.f==='stk'&&!u.reserva||x.baya||x.pierde&&!u.tipos.includes(x.pierde)||m.key==='steel-roller'&&!te(E))return true;
    if(b&&e.v&&v(b,e.v)||e.v==='nmare'&&!(b&&b.est&&b.est.k==='slp')||e.v==='seed'&&b&&b.tipos.includes('leaf'))return true;
    if((e.v==='encore'||e.v==='disable'||e.sp||e.cp||e.mi)&&!(b&&b.ult))return true;
    if(e.pd&&b&&b.hp<=u.hp||e.sx==='trans'&&!u.est||e.siVeneno&&!(b&&b.est&&/psn|tox/.test(b.est.k))||e.tf&&u.forma||e.todos&&e.v==='perish')return true;
    if(e.o&&b&&Object.entries(e.o).every(([k,n])=>n<0&&(b.et[k]||0)<0))return true;   // Gruñido y parecidos: una vez por rival, que repetirlos cansa
    return false;
  }
  function valorFijo(E,u,b,m){const f=m.fx||{};return f.k==='mitad'?b.hp/2:f.k==='ohko'?25:f.k==='igualar'?b.hp-u.hp:f.k==='fijo'?u.nivel*2:null}

  function alCaer(E,b,a){   // b se debilita por culpa de a
    (E.cayo=E.cayo||{})[b.bando]=E.turno;
    if(a&&a.vivo&&a!==b){
      if(v(b,'grudge')&&a.ult){const q=a.movs.find(z=>z.key===a.ult.key);if(q){q.pp=0;msg(E,`¡${E.D.mov[q.key].n} de ${a.nombre} se queda sin PP!`)}}
      if(v(b,'dbond')&&!a.jefe){quita(E,b,'dbond');msg(E,`¡${b.nombre} se lleva a ${a.nombre}!`);a.hp=0;return()=>{if(a.vivo)M.debilitar(E,a,null)}}
    }
    return null;
  }
  return{VOL,nuevoCampo,avisaCampo,pinta,pon,quita,v,grupo,rivales,compas,pisa,ritmo,empieza,forzado,noActua,atado,impide,condicion,tipo,eficacia,falla,protegido,noLeSirve,danoFijo,potencia,atqDef,critico,mult,aplica,
    trasGolpe,trasAtaque,alFallar,volatil,sinEstado,limpia,tic,restaura,estado,util,mala,valorFijo,alCaer,finFuria,avisaPuas,resta};
};
if(typeof module!=='undefined')module.exports=EfectosMD;
