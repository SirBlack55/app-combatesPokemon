// MUNDO MISTERIOSO · Panel 🧪 del Mundo de Pruebas: elegir Pokémon, ataques, opciones y acciones sin salir del mapa.
// Los ataques con animación propia (ANIM_MD) salen arriba del todo y se actualizan solos al añadir otra.
// Lo elegido se recuerda en este navegador (localStorage 'md-pruebas-v1'); no toca la partida.
const PanelPruebas=(()=>{
  const K='md-pruebas-v1',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  const llano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const nomAt=k=>NOMBRES_ATAQUES[k]||k;
  const propias=()=>Object.keys(ANIM_MD);
  let cfg=null,hueco=0,quien='rival';
  function config(){
    if(cfg)return cfg;
    let g={};try{g=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
    cfg={id:+g.id||25,nivel:Math.max(1,Math.min(100,+g.nivel||20)),nv:Math.max(1,Math.min(5,+g.nv||1)),movs:Array.isArray(g.movs)&&g.movs.length?g.movs.slice(0,4):propias().slice(-4)};
    for(const k in MundoPruebas.ops)if(g.ops&&typeof g.ops[k]==='boolean')MundoPruebas.ops[k]=g.ops[k];
    return cfg;
  }
  const guarda=()=>{try{localStorage.setItem(K,JSON.stringify({...cfg,ops:MundoPruebas.ops}))}catch(e){}};

  const OPS=[['ppInf','PP infinitos'],['aciertan','Los ataques nunca fallan'],['criticos','Siempre críticos'],['sinHambre','Sin hambre'],['responden','Los muñecos atacan'],['reclutan','Reclutar siempre']];
  // abre(ctx): ctx={E, raiz, listo(rehacer)} · listo() cierra el panel y vuelve a pintar el mapa con los cambios
  function abre({E,raiz,listo,cierra}){
    const M=MundoPruebas,L=MotorMD.lider(E),p=document.createElement('div');p.className='md-panel';
    p.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Escape')fuera()});
    const fuera=()=>{p.remove();cierra()};
    const hecho=()=>{guarda();p.remove();listo()};
    const aviso=s=>{const a=p.querySelector('.md-aviso');if(a)a.textContent=s};
    const chip=(html,act,on)=>`<button data-a="${act}" class="${on?'on':''}">${html}</button>`;
    function pinta(){
      const top=p.scrollTop;
      p.innerHTML=`<div class="md-pcab"><b>🧪 Panel de pruebas</b><button data-a="cerrar">✕ Cerrar</button></div><div class="md-aviso" role="status"></div>
        <h4>⚔️ Ataques</h4>
        <div class="md-chips">${[0,1,2,3].map(i=>{const k=(L.movs[i]||{}).key;return chip(`${i+1}. ${esc(k?E.D.mov[k].n:'—')}`,'hueco:'+i,i===hueco)}).join('')}</div>
        <small>Toca un hueco y elige el ataque que va ahí.</small>
        <div class="md-chips"><span>✨ Con animación propia:</span>${propias().map(k=>chip(esc(nomAt(k)),'mov:'+k)).join('')}</div>
        <input data-b="mov" type="search" placeholder="Buscar cualquier ataque…" autocomplete="off"><div class="md-chips" data-r="mov"></div>
        <div class="md-chips"><span>Nivel de los ataques:</span>${[1,2,3,4,5].map(n=>chip(n,'nv:'+n,n===cfg.nv)).join('')}</div>
        <h4>🐾 Tu Pokémon: ${esc(L.nombre)} Nv ${L.nivel}</h4>
        <input data-b="poke" type="search" placeholder="Cambiar: nombre o número…" autocomplete="off"><div class="md-chips" data-r="poke"></div>
        <div class="md-chips"><span>Nivel:</span>${[5,20,50,100].map(n=>chip(n,'nivel:'+n,n===L.nivel)).join('')}</div>
        <h4>📍 Ir a</h4><div class="md-chips">${Object.entries(M.ZONAS).map(([k,z])=>chip(z.n,'ir:'+k)).join('')}</div>
        <h4>⚙️ Opciones</h4><div class="md-chips">${OPS.map(([k,n])=>chip((M.ops[k]?'✅ ':'⬜ ')+n,'op:'+k,M.ops[k])).join('')}</div>
        <h4>🎬 Acciones</h4><div class="md-chips">${chip('💚 Curar a todos','curar')}${chip('👿 Traer un rival','rival')}${chip(E.equipo.length>1?'👥 Quitar compañeros':'👥 Poner compañero','comp')}${chip('🎒 Vaciar mochila','vaciar')}${chip('🔁 Reiniciar el mundo','reiniciar')}</div>
        <div class="md-chips"><span>Poner estado a:</span>${chip('Mí','quien:yo',quien==='yo')}${chip('Rival más cercano','quien:rival',quien==='rival')}</div>
        <div class="md-chips">${Object.entries(ESTADOS_MD).map(([k,d])=>chip(d.ic+' '+d.n,'est:'+k)).join('')}</div>`;
      p.scrollTop=top;
    }
    function busca(tipo,q){
      const r=p.querySelector(`[data-r="${tipo}"]`),t=llano(q.trim());if(!t){r.innerHTML='';return}
      let l;
      if(tipo==='mov')l=Object.entries(NOMBRES_ATAQUES).filter(([k,n])=>llano(n).includes(t)||k.includes(t.replace(/ /g,'-'))).sort((a,b)=>llano(b[1]).startsWith(t)-llano(a[1]).startsWith(t)).map(([k,n])=>chip(esc(n),'mov:'+k));
      else{const T=typeof ALL!=='undefined'?ALL:[];l=/^\d+$/.test(t)?(+t>=1&&+t<=1025?[chip('#'+t+' '+esc((T.find(x=>x.id===+t)||{name:''}).name),'poke:'+t)]:[]):T.filter(x=>x.name.includes(t)).map(x=>chip('#'+x.id+' '+esc(x.name),'poke:'+x.id))}
      r.innerHTML=l.slice(0,24).join('')||'<span>No hay ninguno con ese nombre.</span>';
    }
    async function mov(k){
      aviso('Cargando '+nomAt(k)+'…');
      let m;try{m=E.D.mov[k]=await DatosMD.movimiento(k)}catch(e){aviso(ERR);return}
      if(!p.isConnected)return;
      if(!m.alc){aviso(`${m.n} todavía no se puede usar en las mazmorras.`);return}
      const ks=L.movs.map(x=>x.key),ya=ks.indexOf(k);
      if(ya>=0)ks[ya]=ks[hueco];   // si ya lo tenía en otro hueco, se cambian de sitio
      ks[hueco]=k;const lista=[...new Set(ks.filter(Boolean))];
      M.ponAtaques(E,lista,cfg.nv);cfg.movs=L.movs.map(x=>x.key);guarda();
      hueco=(hueco+1)%4;pinta();
      aviso(m.usable?`✅ ${m.n} puesto.`:`⚠️ ${m.n} puesto, pero su efecto especial aún no funciona en las mazmorras.`);
    }
    async function poke(id,nivel){
      aviso('Cargando Pokémon…');
      try{E.D.esp[id]=await DatosMD.especie(id)}catch(e){aviso(ERR);return}
      if(!p.isConnected)return;
      M.cambiaLider(E,id,nivel);cfg.id=id;cfg.nivel=nivel;hecho();
    }
    p.addEventListener('input',ev=>{const b=ev.target.dataset.b;if(b)busca(b,ev.target.value)});
    p.addEventListener('click',ev=>{
      const b=ev.target.closest('[data-a]');if(!b)return;const[a,v]=b.dataset.a.split(':');
      if(a==='cerrar')fuera();
      else if(a==='hueco'){hueco=+v;pinta()}
      else if(a==='mov')mov(v);
      else if(a==='nv'){cfg.nv=+v;M.ponAtaques(E,L.movs.map(x=>x.key),cfg.nv);guarda();pinta()}
      else if(a==='poke')poke(+v,L.nivel);
      else if(a==='nivel')poke(L.id,+v);
      else if(a==='ir'){M.irA(E,v);hecho()}
      else if(a==='op'){M.ops[v]=!M.ops[v];guarda();pinta()}
      else if(a==='curar'){M.curar(E);hecho()}
      else if(a==='rival'){M.rival(E,MotorMD);hecho()}
      else if(a==='comp'){M.companero(E,MotorMD);hecho()}
      else if(a==='vaciar'){E.mochila.length=0;hecho()}
      else if(a==='reiniciar'){p.remove();listo(true)}
      else if(a==='quien'){quien=v;pinta()}
      else if(a==='est'){const u=quien==='yo'?L:M.cercano(E);if(u){u.est=null;MotorMD.ponEstado(E,u,v,true)}hecho()}
    });
    pinta();raiz.append(p);p.querySelector('[data-a="cerrar"]').focus({preventScroll:true});
  }
  return{config,abre};
})();
