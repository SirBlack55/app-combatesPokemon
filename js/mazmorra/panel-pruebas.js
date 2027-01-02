// MUNDO MISTERIOSO · Panel del Mundo de Pruebas: elegir Pokémon, ataques, opciones y acciones sin salir del mapa.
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
    cfg={id:+g.id||25,nivel:Math.max(1,Math.min(100,+g.nivel||20)),nv:Math.max(1,Math.min(5,+g.nv||1)),movs:Array.isArray(g.movs)&&g.movs.length?g.movs.slice(0,4):propias().slice(-4),deco:g.deco};
    for(const k in MundoPruebas.ops)if(g.ops&&typeof g.ops[k]==='boolean')MundoPruebas.ops[k]=g.ops[k];
    return cfg;
  }
  const guarda=()=>{try{localStorage.setItem(K,JSON.stringify({...cfg,ops:MundoPruebas.ops}))}catch(e){}};

  const OPS=[['ppInf','PP infinitos'],['aciertan','Los ataques nunca fallan'],['criticos','Siempre críticos'],['sinHambre','Sin hambre'],['responden','Los muñecos atacan'],['reclutan','Reclutar siempre'],['niebla','Niebla']];
  // abre(ctx): ctx={E, raiz, listo(rehacer)} · listo() cierra el panel y vuelve a pintar el mapa con los cambios
  function abre({E,raiz,listo,cierra}){
    const{sinEmoji,tono,obj}=PiezasMD,M=MundoPruebas,L=MotorMD.lider(E),p=document.createElement('div');p.className='md-ven pp';
    p.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Escape')fuera()});
    const fuera=()=>{p.remove();cierra()};
    const hecho=()=>{guarda();p.remove();listo()};
    const aviso=s=>{const a=p.querySelector('.pp-avi');if(a)a.textContent=s||'Toca un hueco y elige el ataque que va ahí.'};
    const chip=(html,act,on)=>`<button data-a="${act}"${on==null?'':` aria-pressed="${!!on}"`}>${html}</button>`;
    const lista=(t,h)=>`<div class="pp-ch">${t?`<span>${t}</span>`:''}${h}</div>`;
    p.innerHTML=`<div class="md-v" role="dialog" aria-modal="true" aria-label="Panel de pruebas"><header><h3>Panel de pruebas</h3><button class="rel rojo md-b" data-a="cerrar" aria-label="Cerrar">${Pixel.x}</button></header><p class="pp-avi" role="status"></p><div class="md-vq"></div></div>`;
    const Q=p.querySelector('.md-vq');
    function pinta(){
      const top=Q.scrollTop;
      Q.innerHTML=`<section><h4>Ataques</h4>
        <div class="pp-4">${[0,1,2,3].map(i=>{const k=(L.movs[i]||{}).key,m=k&&E.D.mov[k];return`<button data-a="hueco:${i}" aria-pressed="${i===hueco}"${m?` style="${tono(m.t)}"`:''}>${esc(m?m.n:'Vacío')}</button>`}).join('')}</div>
        ${lista('Nivel',[1,2,3,4,5].map(n=>chip(n,'nv:'+n,n===cfg.nv)).join(''))}
        <label class="md-bus">${Pixel.ic('lupa','#8a7550')}<input data-b="mov" type="search" placeholder="Buscar cualquier ataque" aria-label="Buscar cualquier ataque" autocomplete="off"></label><div class="pp-ch" data-r="mov"></div>
        <details open><summary>Con animación propia (${propias().length})</summary>${lista('',propias().map(k=>chip(esc(nomAt(k)),'mov:'+k)).join(''))}</details></section>
        <section><h4>Tu Pokémon: ${esc(L.nombre)}, nivel ${L.nivel}</h4>
        ${lista('Nivel',[5,20,50,100].map(n=>chip(n,'nivel:'+n,n===L.nivel)).join(''))}
        <label class="md-bus">${Pixel.ic('lupa','#8a7550')}<input data-b="poke" type="search" placeholder="Cambiar: nombre o número" aria-label="Cambiar de Pokémon" autocomplete="off"></label><div class="pp-ch" data-r="poke"></div></section>
        <section><h4>Ir a</h4>${lista('',Object.entries(M.ZONAS).map(([k,z])=>chip(esc(sinEmoji(z.n)),'ir:'+k)).join(''))}</section>
        <section><h4>Decorado</h4>${lista('',Object.entries(TilesMD.TILESETS).map(([k,t])=>chip(esc(t.n),'deco:'+k,k===E.maz.tileset)).join(''))}</section>
        <section><h4>Opciones</h4>${lista('',OPS.map(([k,n])=>chip(n,'op:'+k,M.ops[k])).join(''))}</section>
        <section><h4>Acciones</h4>${lista('',chip('Curar a todos','curar')+chip('Traer un rival','rival')+chip(E.equipo.length>1?'Quitar compañeros':'Poner compañero','comp')+chip('Vaciar mochila','vaciar')+chip('Reiniciar el mundo','reiniciar'))}</section>
        <section><h4>Poner un estado</h4>${lista('A quién',chip('A mí','quien:yo',quien==='yo')+chip('Al rival más cercano','quien:rival',quien==='rival'))}
        ${lista('',Object.entries(ESTADOS_MD).map(([k,d])=>chip(obj(k,1)+d.n,'est:'+k)).join(''))}</section>`;
      Q.scrollTop=top;
      for(const k of propias())if(!NOMBRES_ATAQUES[k])DatosMD.movimiento(k).then(m=>{const b=Q.querySelector(`details [data-a="mov:${k}"]`);if(b)b.textContent=m.n}).catch(()=>{});   // los que no están en la lista de nombres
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
      aviso(`${m.n}: ${m.d}`);
    }
    async function poke(id,nivel){
      aviso('Cargando Pokémon…');
      try{E.D.esp[id]=await DatosMD.especie(id)}catch(e){aviso(ERR);return}
      if(!p.isConnected)return;
      M.cambiaLider(E,id,nivel);cfg.id=id;cfg.nivel=nivel;hecho();
    }
    p.addEventListener('input',ev=>{const b=ev.target.dataset.b;if(b)busca(b,ev.target.value)});
    p.addEventListener('click',ev=>{
      if(ev.target===p)return fuera();const b=ev.target.closest('[data-a]');if(!b)return;const[a,v]=b.dataset.a.split(':');
      if(a==='cerrar')fuera();
      else if(a==='hueco'){hueco=+v;pinta()}
      else if(a==='mov')mov(v);
      else if(a==='nv'){cfg.nv=+v;M.ponAtaques(E,L.movs.map(x=>x.key),cfg.nv);guarda();pinta()}
      else if(a==='poke')poke(+v,L.nivel);
      else if(a==='nivel')poke(L.id,+v);
      else if(a==='ir'){M.irA(E,v);hecho()}
      else if(a==='deco'){E.maz.tileset=cfg.deco=v;guarda();p.remove();listo('deco')}
      else if(a==='op'){M.ops[v]=!M.ops[v];if(v==='niebla')M.ponNiebla(E);guarda();pinta()}
      else if(a==='curar'){M.curar(E);hecho()}
      else if(a==='rival'){M.rival(E,MotorMD);hecho()}
      else if(a==='comp'){M.companero(E,MotorMD);hecho()}
      else if(a==='vaciar'){E.mochila.length=0;hecho()}
      else if(a==='reiniciar'){p.remove();listo(true)}
      else if(a==='quien'){quien=v;pinta()}
      else if(a==='est'){const u=quien==='yo'?L:M.cercano(E);if(u){u.est=null;MotorMD.ponEstado(E,u,v,true)}hecho()}
    });
    pinta();aviso();raiz.append(p);p.querySelector('[data-a="cerrar"]').focus({preventScroll:true});
  }
  return{config,abre};
})();
