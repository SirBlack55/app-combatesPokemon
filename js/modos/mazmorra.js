// MODO MUNDO MISTERIOSO (pantallas): base con box propia, elección de iniciales, equipo, ataques y expediciones por turnos.
// Necesita: mazmorra/tiles.js, generador.js, sprites-md.js, datos-mazmorras.js, motor-md.js, guardado-mazmorra.js
//           + pokeapi.js (jf, API, SPR, TN, ERR), conversor.js (conv), tipos.js (tEff, TCOL, TC) y experiencia.js.
// Controles: teclado (flechas/WASD + Q E Z C o teclado numérico para diagonales; Mayús = solo girar; Espacio = ataque normal;
//            1-4 = ataques; X o 5 = esperar; Intro = bajar escalera) y en móvil cruceta y botones en pantalla.
const ModoMazmorra=(()=>{
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const h=(t,css,html)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e};
  const T=24,ALC={frente:'↑ Delante',proyectil:'➶ 4 casillas',rayo:'➶ 10 casillas',sala:'▦ Sala',yo:'✦ Uno mismo'};
  const TIPO_ES={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
  let cont,salir,partida=null,hayEstilo=false,J=null;
  const NOM={};const nm=id=>NOM[id]||'#'+id;
  const cargarNombres=ids=>Promise.all([...new Set(ids)].map(async id=>{try{NOM[id]=await DatosMD.nombreEs(id)}catch(e){}}));
  const retrato=(id,px=48)=>`<img src="${SpritesMD.retrato(id)}" width="${px}" height="${px}" alt="" style="image-rendering:pixelated;border-radius:8px;background:#0f172a" onerror="this.onerror=null;this.src='${SPR}${id}.png'">`;
  const limpiar=()=>{cont.innerHTML='';window.scrollTo&&window.scrollTo(0,0)};
  async function guardar(){try{await GuardadoMazmorra.guardar(partida)}catch(e){alert('No se pudo guardar la partida (¿sin espacio en el navegador?).')}}
  const pokeDe=uid=>partida.pokes.find(p=>p.uid===uid);

  function estilo(){
    if(hayEstilo)return;hayEstilo=true;
    document.head.append(h('style','',`
      .md-caja{border:1px solid #334155;border-radius:12px;padding:10px;margin:10px 0;max-width:640px}
      .md-grid{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
      .md-card{width:96px;border:2px solid #334155;border-radius:10px;padding:6px 4px;text-align:center;background:#0f172a;color:#e2e8f0;cursor:pointer;font:12px system-ui,sans-serif;position:relative}
      .md-card.sel{border-color:#fbbf24;box-shadow:0 0 0 2px #fbbf2455}
      .md-card small{display:block;opacity:.75}
      .md-card .md-num{position:absolute;top:3px;left:5px;font-weight:800;color:#fbbf24}
      .md-op{display:block;width:100%;text-align:left;margin:6px 0;padding:10px}
      .md-op small{opacity:.75;font-weight:400}
      .md-juego{max-width:760px;margin:0 auto;user-select:none;-webkit-user-select:none}
      .md-hud{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font:700 13px system-ui,sans-serif;margin:4px 0 6px}
      .md-hud .b{display:inline-block;width:90px;height:8px;border-radius:4px;background:#334155;overflow:hidden;vertical-align:middle;margin-left:4px}
      .md-hud .b i{display:block;height:100%;background:#4ade80}
      .md-hud .p{font-weight:600;opacity:.9;font-size:12px}
      .md-cw{position:relative}
      .md-cw canvas{background:#000;border-radius:12px;touch-action:none}
      .md-preg{position:absolute;inset:auto 0 10px 0;margin:auto;width:max-content;max-width:92%;display:none;background:#0f172aee;border:2px solid #fbbf24;border-radius:12px;padding:10px 12px;text-align:center;font-weight:700;color:#fff}
      .md-preg button{margin:6px 4px 0}
      .md-log{background:#0f172a;border:2px solid #334155;border-radius:10px;padding:6px 10px;font-size:12.5px;line-height:1.45;min-height:72px;margin-top:6px;color:#e2e8f0}
      .md-log div:last-child{color:#fff;font-weight:600}
      .md-ctl{display:flex;gap:10px;margin-top:8px;align-items:flex-start;flex-wrap:wrap;justify-content:center}
      .md-pad{display:grid;grid-template-columns:repeat(3,52px);grid-template-rows:repeat(3,52px);gap:4px;flex:none}
      .md-pad button{padding:0;font-size:20px;touch-action:none}
      .md-acc{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1;min-width:230px;max-width:420px}
      .md-acc button{padding:7px 8px;text-align:left;font-size:13px;line-height:1.2;touch-action:manipulation}
      .md-acc button small{display:block;font-weight:500;opacity:.8;font-size:11px}
      .md-acc button:disabled{opacity:.4}
      .md-acc .on{border-color:#fbbf24;background:#3b2f0b}
      .md-teclas{font-size:11px;opacity:.6;text-align:center;margin-top:6px}
      @media(hover:none){.md-teclas{display:none}}`));
  }
  function cabecera(titulo,atras){
    const d=h('div','display:flex;align-items:center;gap:8px;margin:8px 0;flex-wrap:wrap');
    if(atras){const b=h('button','','← Volver');b.onclick=atras;d.append(b)}
    d.append(h('b','font-size:16px',esc(titulo)));return d;
  }

  // ================= BASE =================
  async function pantallaBase(){
    limpiar();cont.append(cabecera('🧭 Mundo Misterioso',salir));
    partida=await GuardadoMazmorra.cargar();
    if(!partida)return pantallaInicial();
    await cargarNombres(partida.pokes.map(p=>p.id));
    const eq=h('div','');eq.className='md-caja';
    eq.innerHTML='<b>Tu equipo</b><div class="md-grid">'+partida.equipo.map((uid,i)=>{const p=pokeDe(uid);
      return`<div class="md-card" style="cursor:default">${i===0?'<span class="md-num">⭐</span>':''}${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${p.nivel}</small></div>`}).join('')+'</div>';
    cont.append(eq);
    const ops=h('div','max-width:640px');
    const op=(html,fn,css='')=>{const b=h('button',css,html);b.className='md-op';b.onclick=fn;ops.append(b)};
    for(const m of MAZMORRAS){const n=partida.completadas[m.id]||0;
      op(`🏔️ Explorar: ${esc(m.nombre)}<br><small>${m.pisos} pisos · Nv ${m.niveles[0]}-${m.niveles[1]}${n?` · ✅ superada ${n} ${n===1?'vez':'veces'}`:''}</small>`,()=>explorar(m),'border-color:#7c3aed')}
    op(`👥 Equipo y box<br><small>${partida.pokes.length} Pokémon · elige hasta 4 (el primero es el líder)</small>`,pantallaEquipo);
    op('ℹ️ Créditos de los gráficos',pantallaCreditos);
    op('🗑 Borrar partida',async()=>{if(!confirm('¿Borrar la partida de Mundo Misterioso? Se pierde la box entera.'))return;await GuardadoMazmorra.borrar();pantallaBase()},'color:#f87171');
    cont.append(ops);
  }

  // Elegir líder y compañero al empezar
  async function pantallaInicial(){
    limpiar();cont.append(cabecera('🧭 Mundo Misterioso · Elige a tus Pokémon',salir));
    const st=h('div','font-size:13px;margin:6px 0','Cargando nombres…');cont.append(st);
    await cargarNombres(INICIALES_MD);
    let lider=null,comp=null;
    const grid=h('div','');grid.className='md-grid';
    const pinta=()=>{
      st.innerHTML=!lider?'1️⃣ Elige a tu <b>líder</b> (el Pokémon que controlas).':!comp?`2️⃣ Ahora elige a tu <b>compañero</b> (lo lleva la IA).`:`Líder: <b>${esc(nm(lider))}</b> · Compañero: <b>${esc(nm(comp))}</b>`;
      grid.querySelectorAll('.md-card').forEach(c=>{const id=+c.dataset.id;c.classList.toggle('sel',id===lider||id===comp);
        c.querySelector('.md-num').textContent=id===lider?'⭐':id===comp?'2':''});
      ok.style.display=lider&&comp?'':'none';
    };
    for(const id of INICIALES_MD){
      const c=h('div','',`<span class="md-num"></span>${retrato(id,56)}<div>${esc(nm(id))}</div>`);c.className='md-card';c.dataset.id=id;
      c.onclick=()=>{if(id===lider)lider=null;else if(id===comp)comp=null;else if(!lider)lider=id;else if(!comp)comp=id;else comp=id;pinta()};
      grid.append(c);
    }
    const ok=h('button','margin:8px 0;padding:10px 18px;background:#7c3aed;color:#fff;border-color:#6d28d9','✔ Empezar');
    ok.onclick=async()=>{
      ok.disabled=true;st.textContent='Preparando a tus Pokémon…';
      try{
        const D=await DatosMD.preparar([lider,comp],{[lider]:5,[comp]:5});
        const nuevo=(uid,id)=>({uid,id,nivel:5,xp:MotorMD.xpTotal(D.esp[id].grupo,5),movs:MotorMD.movsIniciales(D,id,5)});
        partida={version:1,pokes:[nuevo(1,lider),nuevo(2,comp)],equipo:[1,2],completadas:{},sigUid:3};
        await guardar();pantallaBase();
      }catch(e){st.textContent=ERR;ok.disabled=false}
    };
    cont.append(grid,ok);pinta();
  }

  function pantallaEquipo(){
    limpiar();cont.append(cabecera('👥 Equipo y box',pantallaBase));
    cont.append(h('div','font-size:13px;opacity:.85','Toca un Pokémon para meterlo o sacarlo del equipo (máx. 4). El primero (⭐) es el líder: pulsa ⭐ en otro para hacerlo líder.'));
    const grid=h('div','');grid.className='md-grid';
    const pinta=()=>{
      grid.innerHTML='';
      const orden=[...partida.equipo.map(pokeDe),...partida.pokes.filter(p=>!partida.equipo.includes(p.uid))];
      for(const p of orden){
        const i=partida.equipo.indexOf(p.uid),c=h('div','',`<span class="md-num">${i===0?'⭐':i>0?i+1:''}</span>${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${p.nivel}</small>`);
        c.className='md-card'+(i>=0?' sel':'');
        c.onclick=()=>{
          if(i>=0){if(partida.equipo.length>1)partida.equipo.splice(i,1)}
          else if(partida.equipo.length<MotorMD.MAX_EQUIPO)partida.equipo.push(p.uid);
          else return alert('El equipo ya tiene 4 Pokémon.');
          guardar();pinta();
        };
        const bs=h('div','display:flex;gap:4px;justify-content:center;margin-top:4px');
        if(i>0){const b=h('button','padding:2px 6px;font-size:12px','⭐');b.title='Hacer líder';b.onclick=ev=>{ev.stopPropagation();partida.equipo.splice(i,1);partida.equipo.unshift(p.uid);guardar();pinta()};bs.append(b)}
        const a=h('button','padding:2px 6px;font-size:12px','Ataques');a.onclick=ev=>{ev.stopPropagation();pantallaAtaques(p)};bs.append(a);
        c.append(bs);grid.append(c);
      }
    };
    cont.append(grid);pinta();
  }

  // Elegir los 4 ataques entre los que ha aprendido por nivel
  async function pantallaAtaques(p){
    limpiar();cont.append(cabecera(`⚔️ Ataques de ${nm(p.id)} (Nv ${p.nivel})`,pantallaEquipo));
    const st=h('div','font-size:13px','Cargando ataques…');cont.append(st);
    let e,movs=[];
    try{e=await DatosMD.especie(p.id);
      const keys=[...new Set(e.aprende.filter(([lv])=>lv<=p.nivel).map(([,k])=>k))];
      movs=(await Promise.all(keys.map(k=>DatosMD.movimiento(k).catch(()=>null)))).filter(m=>m&&m.usable);
    }catch(err){st.textContent=ERR;return}
    let sel=p.movs.filter(k=>movs.some(m=>m.key===k));
    st.innerHTML='Elige hasta 4 (los que ha aprendido subiendo de nivel). Los ataques con efectos que aún no funcionan en las mazmorras no salen.';
    const lista=h('div','max-width:640px');
    const pinta=()=>{lista.innerHTML='';
      for(const m of movs){const on=sel.includes(m.key),b=h('button',`border-left:6px solid ${TC[m.t]||'#64748b'}${on?';border-color:#fbbf24;background:#3b2f0b':''}`,
        `${on?'✅':'⬜'} ${esc(m.n)} <small>${TIPO_ES[m.t]||''} · ${m.cat==='sta'?'Estado':(m.cat==='phy'?'Físico':'Especial')+' '+m.p} · ${ALC[m.alc]||''} · PP ${m.pp}${m.ef&&m.ef.d?' · '+esc(m.ef.d):''}</small>`);
        b.className='md-op';
        b.onclick=()=>{if(on){if(sel.length>1)sel=sel.filter(k=>k!==m.key)}else if(sel.length<4)sel.push(m.key);else return alert('Ya tiene 4 ataques: quita uno primero.');
          p.movs=[...sel];guardar();pinta()};
        lista.append(b)}};
    cont.append(lista);pinta();
  }

  function pantallaCreditos(){
    limpiar();cont.append(cabecera('ℹ️ Créditos',pantallaBase));
    const c=h('div','font-size:14px;line-height:1.6','');c.className='md-caja';
    c.innerHTML=`<b>Sprites y retratos</b>: PMD Sprite Repository (PMDCollab) y sus artistas · <a href="https://sprites.pmdcollab.org/" target="_blank" rel="noopener" style="color:#93c5fd">sprites.pmdcollab.org</a><br>
      <b>Tileset de Valle Yermo</b>: Pokémon Mundo Misterioso: Exploradores del Cielo, ripeado por SilverDeoxys563 (The Spriters Resource)<br>
      <b>Imagen de la entrada</b>: ripeada por Ecasol (The Spriters Resource)<br>
      <b>Datos de los Pokémon</b>: PokéAPI<br><small style="opacity:.7">Pokémon y Mundo Misterioso son de Nintendo, Creatures, Game Freak y Spike Chunsoft. Juego hecho por fans, gratis.</small>`;
    cont.append(c);
  }

  // ================= EXPEDICIÓN =================
  async function explorar(maz){
    limpiar();cont.append(cabecera('🏔️ '+maz.nombre,pantallaBase));
    const st=h('div','font-size:14px;margin:10px 0','Preparando la expedición…');cont.append(st);
    const equipo=partida.equipo.map(pokeDe).filter(Boolean),ids=[...new Set([...equipo.map(p=>p.id),...maz.enemigos.map(([id])=>id)])],nivelMax={};
    for(const[id]of maz.enemigos)nivelMax[id]=maz.niveles[1]+2;
    for(const p of equipo)nivelMax[p.id]=Math.max(nivelMax[p.id]||0,p.nivel+25);
    let D;
    try{D=await DatosMD.preparar(ids,nivelMax,n=>{st.textContent=`Preparando la expedición… (${n})`})}catch(e){st.textContent=ERR;return}
    st.textContent='Cargando sprites…';
    const sp={};await Promise.all(ids.map(async id=>{sp[id]=await SpritesMD.cargar(id)}));
    await TilesMD.imagen(maz.tileset);
    await cargarNombres(ids);
    // Pantalla de entrada
    limpiar();
    const e=h('div','max-width:640px;margin:10px auto;text-align:center');
    e.innerHTML=`<div style="position:relative;aspect-ratio:456/404;overflow:hidden;border-radius:12px;background:#000">${maz.entrada?`<img src="${asset(maz.entrada)}" alt="" style="width:100%;image-rendering:pixelated;display:block">`:''}
      <div style="position:absolute;left:0;right:0;bottom:12px;font:800 26px system-ui,sans-serif;color:#fff;text-shadow:0 2px 6px #000">${esc(maz.nombre)}</div></div>
      <p style="opacity:.85">${maz.pisos} pisos · Llega a la escalera del último piso para superarla.</p>`;
    const b=h('button','padding:12px 26px;font-size:17px;background:#7c3aed;color:#fff;border-color:#6d28d9','▶ Entrar');
    const v=h('button','margin-left:8px','← Base');v.onclick=pantallaBase;
    b.onclick=()=>juego(MotorMD.nuevaExpedicion({maz,D,equipo}),sp);
    e.append(b,v);cont.append(e);
  }

  // ---------- Juego ----------
  function juego(E,sp){
    limpiar();
    const raiz=h('div','');raiz.className='md-juego';
    const hud=h('div','');hud.className='md-hud';
    const cw=h('div','');cw.className='md-cw';
    const cv=h('canvas','');const preg=h('div','');preg.className='md-preg';
    cw.append(cv,preg);
    const log=h('div','');log.className='md-log';
    const ctl=h('div','');ctl.className='md-ctl';
    const pad=h('div','');pad.className='md-pad';
    const acc=h('div','');acc.className='md-acc';
    ctl.append(pad,acc);
    raiz.append(hud,cw,log,ctl,h('div','','<div class="md-teclas">Flechas/WASD: mover (dos a la vez, Q E Z C o teclado numérico: diagonal) · Mayús + dirección: girar · Espacio: ataque normal · 1-4: ataques · X: esperar · Intro: bajar</div>'));
    cont.append(raiz);
    const g=cv.getContext('2d');
    J={E,sp,cv,g,hud,log,preg,acc,vis:{},cola:[],actual:null,textos:[],efectos:[],msgs:[],pisoC:null,cam:null,pend:null,girar:false,ban:null,activo:true,t0:performance.now(),fallback:{}};
    // Cruceta: 7 8 9 / 4 · 6 / 1 2 3 → direcciones del motor (S SE E NE N NO O SO)
    const PAD=[[5,'↖'],[4,'↑'],[3,'↗'],[6,'←'],[-1,'⏳'],[2,'→'],[7,'↙'],[0,'↓'],[1,'↘']];
    for(const[d,s]of PAD){const b=h('button','',s);
      if(d<0)b.onclick=()=>intenta({tipo:'esperar'});
      else{let rep=null;const ir=()=>intenta({tipo:J.girar?'girar':'mover',dir:d});
        b.onpointerdown=ev=>{ev.preventDefault();ir();clearInterval(rep);rep=setInterval(ir,170)};
        b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearInterval(rep)}
      pad.append(b)}
    botones();
    window.addEventListener('keydown',teclaAbajo);window.addEventListener('keyup',teclaArriba);
    J.cola.push(...E.ev.splice(0));
    requestAnimationFrame(bucle);
  }
  function salirJuego(){
    if(!J)return;J.activo=false;window.removeEventListener('keydown',teclaAbajo);window.removeEventListener('keyup',teclaArriba);
  }
  function botones(){
    const{E,acc}=J,L=MotorMD.lider(E);acc.innerHTML='';
    const btn=(html,fn,css='',dis=false)=>{const b=h('button',css,html);b.onclick=fn;b.disabled=dis;acc.append(b);return b};
    btn('👊 Ataque normal<small>Delante · sin PP</small>',()=>intenta({tipo:'atacar'}));
    btn(`🔄 Girar${J.girar?' (activo)':''}<small>La cruceta solo gira</small>`,()=>{J.girar=!J.girar;botones()},J.girar?'border-color:#fbbf24;background:#3b2f0b':'');
    L.movs.forEach((m,i)=>{const d=E.D.mov[m.key];
      btn(`${i+1}. ${esc(d.n)}<small>${ALC[d.alc]||''} · PP ${m.pp}/${m.ppMax}</small>`,()=>intenta({tipo:'mov',i}),`border-left:6px solid ${TC[d.t]||'#64748b'}`,m.pp<=0)});
    if(E.enEscalera)btn('🪜 Bajar<small>Siguiente piso</small>',()=>intenta({tipo:'bajar'}),'border-color:#fbbf24');
    btn('☰ Abandonar<small>Volver a la base</small>',()=>{if(confirm('¿Abandonar la expedición? Conservas la experiencia y los reclutados.')){E.fin='abandono';fin(E)}},'opacity:.8');
  }
  const ocupado=()=>!!(J.actual||J.cola.length);
  function intenta(a){
    if(!J||!J.activo||J.E.fin)return;
    if(J.preg.style.display==='block'&&a.tipo!=='bajar')cierraPregunta();
    if(ocupado()){J.pend=a;return}
    ejecuta(a);
  }
  function ejecuta(a){
    const{E}=J;MotorMD.accion(E,a);J.cola.push(...E.ev.splice(0));
    if(a.tipo==='bajar')cierraPregunta();
    botones();
  }
  function pregunta(){
    const{preg}=J;preg.innerHTML='¿Bajar al siguiente piso?<br>';
    const s=h('button','background:#7c3aed;color:#fff','🪜 Bajar'),n=h('button','','Quedarse');
    s.onclick=()=>intenta({tipo:'bajar'});n.onclick=cierraPregunta;preg.append(s,n);preg.style.display='block';
  }
  const cierraPregunta=()=>{if(J)J.preg.style.display='none'};

  // Teclado (dos flechas a la vez = diagonal)
  const FLECHAS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]};
  const DIAG={KeyQ:5,KeyE:3,KeyZ:7,KeyC:1,Numpad7:5,Numpad8:4,Numpad9:3,Numpad4:6,Numpad6:2,Numpad1:7,Numpad2:0,Numpad3:1};
  const pulsadas=new Set();let tFlecha=null;
  const dirDe=(dx,dy)=>MotorMD.DIRS.findIndex(d=>d[0]===dx&&d[1]===dy);
  function teclaAbajo(ev){
    if(!J||!J.activo||document.body.dataset.modo!=='mazmorra'||/INPUT|TEXTAREA|SELECT/.test((ev.target||{}).tagName||''))return;
    const c=ev.code,girar=ev.shiftKey||J.girar;
    if(FLECHAS[c]){ev.preventDefault();pulsadas.add(c);clearTimeout(tFlecha);
      const tocadas=new Set(pulsadas);   // se espera un momento por si se pulsa otra flecha (diagonal)
      tFlecha=setTimeout(()=>{let dx=0,dy=0;for(const k of new Set([...tocadas,...pulsadas])){dx+=FLECHAS[k][0];dy+=FLECHAS[k][1]}
        dx=Math.sign(dx);dy=Math.sign(dy);if(dx||dy)intenta({tipo:girar?'girar':'mover',dir:dirDe(dx,dy)})},ev.repeat?0:45);return}
    if(DIAG[c]!=null){ev.preventDefault();intenta({tipo:girar?'girar':'mover',dir:DIAG[c]});return}
    if(c==='Space'){ev.preventDefault();intenta({tipo:'atacar'});return}
    if(/^Digit[1-4]$/.test(c)){intenta({tipo:'mov',i:+c.slice(5)-1});return}
    if(c==='KeyX'||c==='Numpad5'||c==='Period'){intenta({tipo:'esperar'});return}
    if(c==='Enter'||c==='NumpadEnter'){if(J.E.enEscalera){ev.preventDefault();intenta({tipo:'bajar'})}return}
    if(c==='Escape')cierraPregunta();
  }
  function teclaArriba(ev){pulsadas.delete(ev.code)}

  // ---------- Reproducción de eventos ----------
  function vis(u){return J.vis[u.uid]||(J.vis[u.uid]={x:u.x,y:u.y,hp:u.hp,dir:u.dir,anim:'Idle',at:0,alfa:1,muerto:false,flash:0,ox:0,oy:0})}
  const uDe=uid=>J.E.unidades.find(u=>u.uid===uid)||J.E.equipo.find(u=>u.uid===uid)||J.E.reclutados.find(u=>u.uid===uid);
  function anim(v,a){if(v.anim!==a){v.anim=a;v.at=0}}
  function msg(s){J.msgs.push(s);if(J.msgs.length>4)J.msgs.shift();J.log.innerHTML=J.msgs.map(m=>`<div>${esc(m)}</div>`).join('')}
  function flota(x,y,s,c,grande){J.textos.push({x,y,s,c,t:0,g:grande})}
  function empezar(e){
    const u=e.u!=null?uDe(e.u):null,v=u?vis(u):null;
    switch(e.k){
      case 'piso':{
        J.pisoC=null;J.vis={};J.efectos=[];J.textos=[];J.cam=null;
        TilesMD.pintarPiso(J.E.mapa,J.E.maz.tileset).then(c=>{J.pisoC=c});
        for(const w of J.E.unidades)vis(w);
        J.ban={s:J.E.maz.nombre,s2:'P'+e.piso,t:0};msg(`${J.E.maz.nombre} · Piso ${e.piso}`);hudPinta();
        return{dur:1.3,paso:p=>{J.ban.t=p},fin:()=>{J.ban=null}};
      }
      case 'mov':{   // todos los movimientos seguidos se animan a la vez
        const grupo=[e],ya=new Set([e.u]);
        while(J.cola.length&&J.cola[0].k==='mov'&&!ya.has(J.cola[0].u)){const m=J.cola.shift();ya.add(m.u);grupo.push(m)}
        const vs=grupo.map(m=>{const w=vis(uDe(m.u));w.dir=m.dir;anim(w,'Walk');return{w,x0:w.x,y0:w.y,x1:m.a[0],y1:m.a[1]}});
        return{dur:.13,paso:p=>{for(const o of vs){o.w.x=o.x0+(o.x1-o.x0)*p;o.w.y=o.y0+(o.y1-o.y0)*p}},
          fin:()=>{for(const o of vs){o.w.x=o.x1;o.w.y=o.y1}}};
      }
      case 'gira':if(v)v.dir=e.dir;return null;
      case 'msg':msg(e.s);return null;
      case 'ps':if(v)v.hp=e.hp;hudPinta();return null;
      case 'texto':if(v)flota(v.x,v.y,e.s,e.c);return null;
      case 'cura':if(v){v.hp=e.hp;flota(v.x,v.y,'+'+e.d,'#4ade80')}hudPinta();return null;
      case 'nivel':if(v){v.hp=e.hp;flota(v.x,v.y,'¡Nivel '+e.nivel+'!','#fde047',1)}hudPinta();return null;
      case 'nuevo':if(u)vis(u);return null;
      case 'recluta':if(v){v.muerto=false;v.alfa=1;v.hp=e.hp;v.flash=.6;flota(v.x,v.y,'¡Se une!','#fde047',1)}hudPinta();return null;
      case 'escalera':pregunta();return null;
      case 'ataque':{
        if(!v)return null;v.dir=e.dir;anim(v,e.cat==='spe'?'Shoot':'Attack');
        // Busca a quién le da (siguiente evento de daño o de texto) para dibujar el efecto hasta él
        let sig=null;for(const x of J.cola){if(x.k==='ataque')break;if((x.k==='dano'||x.k==='texto')&&x.u!==e.u){sig=x;break}}
        const b=sig&&uDe(sig.u),vb=b&&vis(b);
        const col=(e.t&&TCOL[e.t])||'#f8fafc',[dx,dy]=MotorMD.DIRS[e.dir];
        const lejos=e.alc==='proyectil'||e.alc==='rayo';
        if(lejos){const L=e.alc==='rayo'?10:4,x1=vb?vb.x:v.x+dx*L,y1=vb?vb.y:v.y+dy*L;J.efectos.push({k:e.alc,x0:v.x,y0:v.y,x1,y1,c:col,t:0,dur:.32})}
        else if(e.alc==='sala')J.efectos.push({k:'sala',x0:v.x,y0:v.y,c:col,t:0,dur:.4});
        else if(e.alc==='yo')J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:col,t:0,dur:.45});
        return{dur:lejos?.34:e.alc==='sala'?.4:.26,paso:p=>{if(!lejos&&e.alc!=='yo'&&e.alc!=='sala'){const s=Math.sin(p*Math.PI)*.38;v.ox=dx*s;v.oy=dy*s}},
          fin:()=>{v.ox=v.oy=0;anim(v,'Idle')}};
      }
      case 'dano':{
        if(!v)return null;v.hp=e.hp;v.flash=.25;anim(v,'Hurt');hudPinta();
        flota(v.x,v.y,'-'+e.d,u.bando==='eq'?'#fca5a5':e.ef>1?'#fde047':e.ef<1?'#cbd5e1':'#fff',e.ef>1||e.cr);
        J.efectos.push({k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22});
        return{dur:.2,fin:()=>anim(v,'Idle')};
      }
      case 'cae':if(!v)return null;anim(v,'Hurt');return{dur:.45,paso:p=>{v.alfa=1-p},fin:()=>{v.muerto=true}};
      case 'fin':return{dur:1.1,fin:()=>fin(J.E)};
    }
    return null;
  }
  function avanzar(dt){
    const rapido=J.cola.length>24?3:J.cola.length>10?1.8:1;dt*=rapido;
    let n=0;while(!J.actual&&J.cola.length&&n++<300){const a=empezar(J.cola.shift());if(a){a.t=0;J.actual=a}}
    if(J.actual){const a=J.actual;a.t+=dt;a.paso&&a.paso(Math.min(1,a.t/a.dur));if(a.t>=a.dur){J.actual=null;a.fin&&a.fin()}}
    if(!J||!J.activo)return;
    if(!ocupado()&&J.pend){const p=J.pend;J.pend=null;ejecuta(p)}
  }
  function hudPinta(){
    const{E}=J,L=MotorMD.lider(E),vl=vis(L),pct=u=>Math.max(0,Math.min(100,(vis(u).hp/u.st.hp)*100));
    const barra=(u,w)=>`<span class="b" style="width:${w}px"><i style="width:${pct(u)}%;background:${pct(u)<25?'#ef4444':pct(u)<50?'#fbbf24':'#4ade80'}"></i></span>`;
    J.hud.innerHTML=`<span>🏔️ P${E.piso}</span><span>${esc(L.nombre)} Nv ${L.nivel} · PS ${Math.max(0,Math.round(vl.hp))}/${L.st.hp}${barra(L,90)}</span>`+
      MotorMD.vivos(E,'eq').filter(u=>!u.lider).map(u=>`<span class="p">${esc(u.nombre)} Nv ${u.nivel}${barra(u,50)}</span>`).join('');
  }

  // ---------- Dibujo ----------
  function bucle(ahora){
    if(!J||!J.activo)return;
    if(document.body.dataset.modo!=='mazmorra'){salirJuego();return}
    const dt=Math.min(.05,(ahora-(J.tAnt||ahora))/1000);J.tAnt=ahora;
    avanzar(dt);dibujar(dt);
    requestAnimationFrame(bucle);
  }
  function dibujar(dt){
    const{cv,g,E}=J,dpr=window.devicePixelRatio||1,w=cv.parentElement.clientWidth||600;
    const cssH=Math.round(Math.min(window.innerHeight*.56,w*.8));
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(cssH*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(cssH*dpr);cv.style.height=cssH+'px'}
    const z=cv.width/(T*(w<560?9:13));
    g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);
    const L=MotorMD.lider(E),vl=vis(L),cx=(vl.x+.5)*T,cy=(vl.y+.5)*T;
    J.cam=J.cam?{x:J.cam.x+(cx-J.cam.x)*Math.min(1,dt*12),y:J.cam.y+(cy-J.cam.y)*Math.min(1,dt*12)}:{x:cx,y:cy};
    const mx=cv.width/z/2,my=cv.height/z/2,MW=E.mapa.ancho*T,MH=E.mapa.alto*T;   // la cámara no se sale del mapa
    J.cam.x=MW>mx*2?Math.max(mx,Math.min(MW-mx,J.cam.x)):MW/2;J.cam.y=MH>my*2?Math.max(my,Math.min(MH-my,J.cam.y)):MH/2;
    g.setTransform(z,0,0,z,Math.round(cv.width/2-J.cam.x*z),Math.round(cv.height/2-J.cam.y*z));g.imageSmoothingEnabled=false;
    if(J.pisoC)g.drawImage(J.pisoC,0,0);
    // Escalera
    const es=E.mapa.escalera;escalera(g,es.x*T,es.y*T);
    // Pokémon (ordenados por altura)
    const lista=E.unidades.concat(E.equipo.filter(u=>!E.unidades.includes(u))).filter(u=>J.vis[u.uid]&&!J.vis[u.uid].muerto).sort((a,b)=>J.vis[a.uid].y-J.vis[b.uid].y);
    for(const u of lista)pokemon(g,u,J.vis[u.uid],dt);
    // Efectos y textos
    for(const f of J.efectos)efecto(g,f,dt);J.efectos=J.efectos.filter(f=>f.t<f.dur);
    g.textAlign='center';g.lineJoin='round';
    for(const t of J.textos){t.t+=dt;const a=Math.max(0,1-Math.max(0,t.t-.6)/.4);g.globalAlpha=a;g.font=`800 ${t.g?10:8.5}px system-ui,sans-serif`;
      const x=(t.x+.5)*T,y=(t.y+.5)*T-14-t.t*14;g.lineWidth=2.5;g.strokeStyle='#000';g.strokeText(t.s,x,y);g.fillStyle=t.c;g.fillText(t.s,x,y)}
    g.globalAlpha=1;J.textos=J.textos.filter(t=>t.t<1);
    g.setTransform(1,0,0,1,0,0);
    minimapa(g,cv,dpr);
    if(J.ban){const p=J.ban.t,a=p<.15?1:p>.75?Math.max(0,1-(p-.75)/.25):1;g.globalAlpha=a;g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);
      g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${22*dpr}px system-ui,sans-serif`;g.fillText(J.ban.s,cv.width/2,cv.height/2-6*dpr);
      g.font=`700 ${16*dpr}px system-ui,sans-serif`;g.fillStyle='#fbbf24';g.fillText(J.ban.s2,cv.width/2,cv.height/2+20*dpr);g.globalAlpha=1}
    else if(!J.pisoC){g.fillStyle='#fff';g.textAlign='center';g.font=`600 ${14*dpr}px system-ui`;g.fillText('Cargando…',cv.width/2,cv.height/2)}
  }
  function escalera(g,x,y){   // escalera dibujada (bajando hacia el interior)
    g.fillStyle='#1e1b17';g.fillRect(x+3,y+3,18,18);
    for(let i=0;i<4;i++){g.fillStyle=['#a8a29e','#8a8580','#6b6661','#4b4743'][i];g.fillRect(x+4+i,y+4+i*4,16-i*2,3)}
    g.strokeStyle='#fbbf24';g.lineWidth=1;g.strokeRect(x+2.5,y+2.5,19,19);
  }
  function pokemon(g,u,v,dt){
    v.at+=dt;v.flash=Math.max(0,v.flash-dt);
    const x=(v.x+v.ox+.5)*T,y=(v.y+v.oy+.5)*T;
    g.globalAlpha=v.alfa;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+5,7,3,0,0,Math.PI*2);g.fill();
    if(u.bando==='eq'){g.strokeStyle=u.lider?'#fbbf24':'#38bdf8';g.lineWidth=1;g.beginPath();g.ellipse(x,y+5,9,4,0,0,Math.PI*2);g.stroke()}
    const sp=J.sp[u.id],bucle=v.anim==='Idle'||v.anim==='Walk';
    let f=sp&&SpritesMD.fotograma(sp,v.anim,v.dir,v.at,bucle);
    if(f&&f.fin&&!bucle)f=SpritesMD.fotograma(sp,'Idle',v.dir,v.at,true);
    if(f){g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh);
      if(v.flash>0){g.globalAlpha=v.alfa*Math.min(1,v.flash*4)*.6;g.globalCompositeOperation='lighter';g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh);g.globalCompositeOperation='source-over'}}
    else{   // sin sprite de PMDCollab: el de la PokéAPI
      let im=J.fallback[u.id];if(!im){im=J.fallback[u.id]=new Image();im.src=SPR+u.id+'.png'}
      if(im.complete&&im.naturalWidth)g.drawImage(im,x-16,y-22,32,32);else{g.fillStyle=TCOL[u.tipos[0]]||'#fff';g.beginPath();g.arc(x,y-2,7,0,Math.PI*2);g.fill()}}
    // flecha de dirección del líder
    if(u.lider&&!v.muerto){const[dx,dy]=MotorMD.DIRS[v.dir],ax=x+dx*11,ay=y+4+dy*7,an=Math.atan2(dy,dx);
      g.fillStyle='#fbbf24';g.beginPath();g.moveTo(ax+Math.cos(an)*3,ay+Math.sin(an)*3);g.lineTo(ax+Math.cos(an+2.4)*3,ay+Math.sin(an+2.4)*3);g.lineTo(ax+Math.cos(an-2.4)*3,ay+Math.sin(an-2.4)*3);g.fill()}
    g.globalAlpha=1;
  }
  function efecto(g,f,dt){
    f.t+=dt;const p=Math.min(1,f.t/f.dur),c=x=>(x+.5)*T;
    g.save();
    if(f.k==='proyectil'){const x=c(f.x0)+(c(f.x1)-c(f.x0))*p,y=c(f.y0)+(c(f.y1)-c(f.y0))*p-4;
      g.fillStyle=f.c;g.globalAlpha=.35;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(x,y,3,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,1.3,0,7);g.fill()}
    else if(f.k==='rayo'){const a=p<.25?p/.25:1-(p-.25)/.75;g.globalAlpha=a;g.strokeStyle=f.c;g.lineCap='round';g.lineWidth=7;
      g.beginPath();g.moveTo(c(f.x0),c(f.y0)-4);g.lineTo(c(f.x1),c(f.y1)-4);g.stroke();g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke()}
    else if(f.k==='sala'){g.globalAlpha=1-p;g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.arc(c(f.x0),c(f.y0),6+p*110,0,7);g.stroke()}
    else if(f.k==='yo'){g.globalAlpha=1-p;g.fillStyle=f.c;for(let i=0;i<6;i++){const an=i/6*Math.PI*2+p*3,r=10;g.fillRect(c(f.x0)+Math.cos(an)*r-1.5,c(f.y0)-p*14+Math.sin(an)*r*.5-1.5,3,3)}}
    else if(f.k==='golpe'){g.globalAlpha=1-p;g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.arc(c(f.x0),c(f.y0)-2,4+p*10,0,7);g.stroke()}
    g.restore();
  }
  function minimapa(g,cv,dpr){
    const{E}=J,{ancho:W,alto:H,c,sala}=E.mapa,s=Math.max(2,Math.floor(cv.width*.3/W)),ox=8*dpr,oy=8*dpr;
    g.globalAlpha=.75;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!E.vistos[i]||c[i]===0)continue;g.fillStyle=c[i]===2?'#38bdf8':'#c7d2fe';g.fillRect(ox+x*s,oy+y*s,s,s)}
    const es=E.mapa.escalera;if(E.vistos[es.y*W+es.x]){g.fillStyle='#fbbf24';g.fillRect(ox+es.x*s-1,oy+es.y*s-1,s+2,s+2)}
    const L=MotorMD.lider(E),sl=sala[L.y*W+L.x];
    for(const u of MotorMD.vivos(E)){
      const ve=u.bando==='eq'||(sl>=0&&sala[u.y*W+u.x]===sl)||Math.max(Math.abs(u.x-L.x),Math.abs(u.y-L.y))<=2;if(!ve)continue;
      g.fillStyle=u.lider?'#fde047':u.bando==='eq'?'#4ade80':'#ef4444';g.fillRect(ox+u.x*s-1,oy+u.y*s-1,s+2,s+2)}
    g.globalAlpha=1;
  }

  // ---------- Fin de la expedición ----------
  async function fin(E){
    if(!J||J.fin)return;J.fin=true;salirJuego();
    const antes={};for(const p of partida.pokes)antes[p.uid]=p.nivel;
    for(const u of E.equipo)if(u.guid!=null){const p=pokeDe(u.guid);if(p){p.nivel=u.nivel;p.xp=u.xp;p.movs=u.movs.map(m=>m.key)}}
    const nuevos=[];
    for(const u of E.reclutados){const p={uid:partida.sigUid++,id:u.id,nivel:u.nivel,xp:u.xp,movs:u.movs.map(m=>m.key)};partida.pokes.push(p);nuevos.push(p)}
    if(E.fin==='victoria')partida.completadas[E.maz.id]=(partida.completadas[E.maz.id]||0)+1;
    await guardar();
    limpiar();
    const t={victoria:['🎉 ¡Has superado '+E.maz.nombre+'!','#4ade80'],derrota:['😵 Tu líder se ha debilitado','#f87171'],abandono:['🏳️ Has abandonado la expedición','#fbbf24']}[E.fin]||['Fin','#fff'];
    const c=h('div','max-width:640px;margin:10px auto');
    c.innerHTML=`<h2 style="color:${t[1]};text-align:center">${esc(t[0])}</h2><p style="text-align:center;opacity:.85">Llegaste al piso ${E.piso} de ${E.maz.pisos}.${E.fin!=='victoria'?' Conservas la experiencia y los Pokémon reclutados.':''}</p>
      <div class="md-caja"><b>Equipo</b><div class="md-grid">${partida.equipo.map(pokeDe).filter(Boolean).map(p=>`<div class="md-card" style="cursor:default">${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${antes[p.uid]??p.nivel}${p.nivel>(antes[p.uid]??p.nivel)?` → <b style="color:#4ade80">${p.nivel}</b>`:''}</small></div>`).join('')}</div></div>
      ${nuevos.length?`<div class="md-caja"><b>¡Nuevos Pokémon en tu box!</b><div class="md-grid">${nuevos.map(p=>`<div class="md-card" style="cursor:default">${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${p.nivel}</small></div>`).join('')}</div></div>`:''}`;
    const b=h('button','padding:10px 20px;display:block;margin:10px auto','🏠 Volver a la base');b.onclick=pantallaBase;c.append(b);cont.append(c);J=null;
  }

  function abrir(c,s){cont=c;salir=()=>{salirJuego();J=null;s()};estilo();if(J&&J.activo)return;pantallaBase()}
  return{abrir};
})();
