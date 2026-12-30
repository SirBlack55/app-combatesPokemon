// MODO MUNDO MISTERIOSO (pantallas): base con box propia, elección de iniciales, equipo, ataques y expediciones por turnos.
// Necesita: mazmorra/tiles.js, generador.js, sprites-md.js, datos-mazmorras.js, motor-md.js, guardado-mazmorra.js
//           + pokeapi.js (jf, API, SPR, TN, ERR), conversor.js (conv), tipos.js (tEff, TCOL, TC) y experiencia.js.
// Controles: teclado (flechas/WASD + Q E Z C o teclado numérico para diagonales; Mayús = solo girar; Espacio = ataque normal;
//            G = dejar la cuadrícula a la vista; 1-4 = ataques; X o 5 = esperar; Intro = bajar escalera) y en móvil cruceta y botones en pantalla.
const ModoMazmorra=(()=>{
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const h=(t,css,html)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e};
  const T=24,ALC={frente:'↑ Delante',proyectil:'➶ 4 casillas',rayo:'➶ 10 casillas',sala:'▦ Sala',yo:'✦ Uno mismo'};
  const TIPO_ES={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
  const MOVIL=matchMedia('(max-width:560px),(orientation:landscape) and (max-height:520px)');   // los mismos tamaños que css/movil.css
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
      .md-moch{inset:8px 8px auto 8px;width:auto;max-width:none}
      .md-log{background:#0f172a;border:2px solid #334155;border-radius:10px;padding:6px 10px;font-size:12.5px;line-height:1.45;min-height:72px;margin-top:6px;color:#e2e8f0}
      .md-log div:last-child{color:#fff;font-weight:600}
      .md-ctl{display:flex;gap:10px;margin-top:8px;align-items:flex-start;flex-wrap:wrap;justify-content:center}
      .md-pad{display:grid;grid-template-columns:repeat(3,52px);grid-template-rows:repeat(3,52px);gap:4px;flex:none}
      .md-pad button{padding:0;font-size:20px;touch-action:none}
      .md-acc{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1;min-width:230px;max-width:420px}
      .md-acc button{padding:7px 8px;text-align:left;font-size:13px;line-height:1.2;touch-action:pan-x pan-y}
      .md-acc button small{display:block;font-weight:500;opacity:.8;font-size:11px}
      .md-acc button:disabled{opacity:.4}
      .md-acc button{position:relative}.md-mov,.md-otr{display:contents}
      .md-ef{position:absolute;top:-7px;right:-3px;padding:1px 6px;border-radius:7px;border:2px solid #1a1420;font:800 11px/1.2 system-ui,sans-serif;pointer-events:none;background:#475569;color:#f1f5f9}
      .md-ef.super{background:#ff9f2e;color:#1a1420}.md-ef.poco{background:#64748b;color:#e2e8f0}.md-ef.nada{background:#1e293b;color:#94a3b8}.md-ef.varios{background:#7c3aed;color:#fff}
      .md-acc .on{border-color:#fbbf24;background:#3b2f0b}
      .md-panel{position:fixed;inset:0;z-index:9995;overflow:auto;overscroll-behavior:contain;background:#0b1220;color:#e2e8f0;padding:calc(10px + env(safe-area-inset-top)) max(12px,calc(50vw - 360px)) calc(24px + env(safe-area-inset-bottom));user-select:text;-webkit-user-select:text}
      .md-pcab{display:flex;justify-content:space-between;align-items:center;font-size:17px;position:sticky;top:0;background:#0b1220;padding:4px 0;z-index:1}
      .md-aviso{min-height:20px;font-size:13px;font-weight:700;color:#fde047;position:sticky;top:44px;background:#0b1220;z-index:1}
      .md-panel h4{margin:16px 0 6px;font-size:15px}.md-panel small{opacity:.75}
      .md-panel input{width:100%;box-sizing:border-box;font-size:16px;padding:9px 10px;margin:6px 0;border-radius:10px;border:2px solid #334155;background:#0f172a;color:#e2e8f0}
      .md-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0;font-size:13px}
      .md-chips button{padding:9px 11px;font-size:13px}.md-chips button.on{border-color:#fbbf24;background:#3b2f0b}
      .md-teclas{font-size:11px;opacity:.6;text-align:center;margin-top:6px}
      @media(hover:none){.md-teclas{display:none}}`));
  }
  function cabecera(titulo,atras){
    const d=h('div','display:flex;align-items:center;gap:8px;margin:8px 0;flex-wrap:wrap');
    if(atras){const b=h('button','','← Volver');b.onclick=atras;d.append(b)}
    d.append(h('b','font-size:16px',esc(titulo)));return d;
  }

  // ================= BASE =================
  async function cargaPartida(){
    partida=await GuardadoMazmorra.cargar();
    if(partida&&!Array.isArray(partida.mochila))partida.mochila=['manzana','aranja'];   // partidas de antes de la mochila
    if(partida&&typeof partida.dinero!=='number')partida.dinero=300;                      // partidas de antes de la tienda
    if(partida&&!Array.isArray(partida.almacen))partida.almacen=[];
    if(partida&&!partida.gremio)partida.gremio={puntos:0,activas:[],tablon:null,hechas:0};
    return partida;
  }
  async function pantallaBase(){
    limpiar();cont.append(cabecera('🧭 Mundo Misterioso',salir));
    if(!partida&&!(await cargaPartida()))return pantallaInicial();
    await cargarNombres(partida.pokes.map(p=>p.id));
    const eq=h('div','');eq.className='md-caja';
    eq.innerHTML='<b>Tu equipo</b><div class="md-grid">'+partida.equipo.map((uid,i)=>{const p=pokeDe(uid);
      return`<div class="md-card" style="cursor:default">${i===0?'<span class="md-num">⭐</span>':''}${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${p.nivel}</small></div>`}).join('')+'</div>';
    cont.append(eq);
    const ops=h('div','max-width:640px');
    const op=(html,fn,css='')=>{const b=h('button',css,html);b.className='md-op';b.onclick=fn;ops.append(b)};
    for(const m of MAZMORRAS){const n=partida.completadas[m.id]||0,bloq=m.rango&&!rangoAlcanzado(m.rango);
      op(`${bloq?'🔒':m.jefe?'👑':'🏔️'} Explorar: ${esc(m.nombre)}<br><small>${bloq?`Requiere rango ${m.rango} en el gremio`:`${m.pisos} pisos · Nv ${m.niveles[0]}-${m.niveles[1]}${m.jefe?' · Jefe al final':''}${n?` · ✅ superada ${n} ${n===1?'vez':'veces'}`:''}`}</small>`,
        ()=>bloq?alert(`Esta mazmorra se abre con rango ${m.rango}. Cumple misiones del gremio para subir.`):explorar(m),bloq?'opacity:.6':'border-color:#7c3aed')}
    {const r=rango(partida.gremio.puntos);op(`📋 Gremio · Tablón de misiones<br><small>Rango ${r.n} · ${partida.gremio.puntos} puntos · ${partida.gremio.activas.length} misiones aceptadas</small>`,pantallaGremio,'border-color:#0ea5e9')}
    op(`🛒 Tienda<br><small>💰 ${partida.dinero} Poké · comprar y vender objetos</small>`,()=>pantallaTienda('comprar'));
    op(`🎒 Mochila y 📦 Almacén<br><small>Mochila: ${partida.mochila.length?resumenMochila(partida.mochila):'vacía'} · Almacén: ${partida.almacen.length} objetos</small>`,pantallaAlmacen);
    op(`👥 Equipo y box<br><small>${partida.pokes.length} Pokémon · elige hasta 4 (el primero es el líder)</small>`,pantallaEquipo);
    op('🧪 Mundo de Pruebas<br><small>Prueba ataques y mecánicas con muñecos · no afecta a tu partida</small>',pruebas,'border-color:#22c55e');
    op('ℹ️ Créditos de los gráficos',pantallaCreditos);
    op('🗑 Borrar partida',async()=>{if(!confirm('¿Borrar la partida de Mundo Misterioso? Se pierde la box entera.'))return;await GuardadoMazmorra.borrar();partida=null;pantallaInicial()},'color:#f87171');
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
        partida={version:1,pokes:[nuevo(1,lider),nuevo(2,comp)],equipo:[1,2],completadas:{},sigUid:3,mochila:['manzana','manzana','aranja'],dinero:300,almacen:[],gremio:{puntos:0,activas:[],tablon:null,hechas:0}};
        await guardar();pantallaBase();
      }catch(e){st.textContent=ERR;ok.disabled=false}
    };
    const pr=h('button','border-color:#22c55e','🧪 Mundo de Pruebas<br><small>Prueba ataques y mecánicas sin empezar partida</small>');pr.className='md-op';pr.style.maxWidth='640px';pr.onclick=pruebas;
    cont.append(grid,ok,pr);pinta();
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
        const bs=h('div','display:flex;gap:4px;justify-content:center;margin-top:4px');bs.className='md-bs';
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
    st.innerHTML='Elige hasta 4 (los que ha aprendido subiendo de nivel). Los que dependen de habilidades u objetos equipados no salen.';
    const lista=h('div','max-width:640px');
    const pinta=()=>{lista.innerHTML='';
      for(const m of movs){const on=sel.includes(m.key),b=h('button',`border-left:6px solid ${TC[m.t]||'#64748b'}${on?';border-color:#fbbf24;background:#3b2f0b':''}`,
        `${on?'✅':'⬜'} ${esc(m.n)} ${nivelTxt(p,m.key)}<br><small>${TIPO_ES[m.t]||''} · ${m.cat==='sta'?'Estado':(m.cat==='phy'?'Físico':'Especial')+' '+m.p} · ${ALC[m.alc]||''} · PP ${m.pp}</small><br><small style="opacity:.95">${esc(m.d||'')}</small>`);
        b.className='md-op';
        b.onclick=()=>{if(on){if(sel.length>1)sel=sel.filter(k=>k!==m.key)}else if(sel.length<4)sel.push(m.key);else return alert('Ya tiene 4 ataques: quita uno primero.');
          p.movs=[...sel];guardar();pinta()};
        lista.append(b)}};
    cont.append(lista);pinta();
  }

  // ---------- Tienda y almacén ----------
  function listaObjetos(lista,boton){   // agrupa por objeto: [{k,n,idx}]
    const g={};lista.forEach((k,i)=>{(g[k]=g[k]||{k,n:0,idx:i}).n++});
    return Object.values(g).sort((a,b)=>Object.keys(OBJETOS_MD).indexOf(a.k)-Object.keys(OBJETOS_MD).indexOf(b.k));
  }
  function filaObjeto(k,extra,txt,fn,dis){
    const d=OBJETOS_MD[k],b=h('button','',`<b>${d.icono} ${esc(d.n)}${extra}</b> <small>${esc(d.desc)}</small><span style="float:right;font-weight:700">${txt}</span>`);
    b.className='md-op';b.disabled=!!dis;b.onclick=fn;return b;
  }
  function pantallaTienda(pest){
    limpiar();cont.append(cabecera('🛒 Tienda',pantallaBase));
    const inf=h('div','font-size:14px;margin:6px 0',`💰 <b>${partida.dinero}</b> Poké · 🎒 Mochila ${partida.mochila.length}/${MOCHILA_MAX}`);
    const tabs=h('div','display:flex;gap:6px;margin:6px 0');
    for(const[id,t]of[['comprar','Comprar'],['vender','Vender']]){const b=h('button',pest===id?'border-color:#fbbf24;background:#3b2f0b':'',t);b.onclick=()=>pantallaTienda(id);tabs.append(b)}
    const l=h('div','max-width:640px');
    if(pest==='comprar'){
      for(const[k,pr]of Object.entries(PRECIOS_MD))l.append(filaObjeto(k,'',`💰 ${pr}`,async()=>{
        if(partida.mochila.length>=MOCHILA_MAX)return alert('La mochila está llena. Guarda algo en el almacén.');
        if(partida.dinero<pr)return alert('No tienes suficientes Poké.');
        partida.dinero-=pr;partida.mochila.push(k);await guardar();pantallaTienda('comprar')},partida.dinero<pr||partida.mochila.length>=MOCHILA_MAX));
    }else{
      const g=listaObjetos(partida.mochila);
      if(!g.length)l.append(h('div','opacity:.7','No llevas nada en la mochila para vender.'));
      for(const o of g){const pr=Math.floor((PRECIOS_MD[o.k]||20)/2);
        l.append(filaObjeto(o.k,o.n>1?' ×'+o.n:'',`+💰 ${pr}`,async()=>{partida.mochila.splice(partida.mochila.indexOf(o.k),1);partida.dinero+=pr;await guardar();pantallaTienda('vender')}))}
      l.append(h('div','font-size:12px;opacity:.7;margin-top:4px','Se vende por la mitad de su precio. Solo se vende lo que llevas en la mochila.'));
    }
    cont.append(inf,tabs,l);
  }
  function pantallaAlmacen(){
    limpiar();cont.append(cabecera('🎒 Mochila y 📦 Almacén',pantallaBase));
    cont.append(h('div','font-size:13px;opacity:.85;margin:6px 0','Toca un objeto para pasarlo de un lado a otro. Lo que está en el almacén no se pierde nunca; lo de la mochila te lo llevas a las mazmorras (y lo pierdes si te debilitas).'));
    const col=(tit,lista,otra,max,vacio)=>{
      const c=h('div','');c.className='md-caja';c.innerHTML=`<b>${tit} (${lista.length}/${max})</b>`;
      const g=listaObjetos(lista);if(!g.length)c.append(h('div','opacity:.7;margin-top:6px',vacio));
      for(const o of g)c.append(filaObjeto(o.k,o.n>1?' ×'+o.n:'',otra===partida.almacen?'📦 Guardar →':'← 🎒 Sacar',async()=>{
        const lim=otra===partida.almacen?ALMACEN_MAX:MOCHILA_MAX;
        if(otra.length>=lim)return alert(otra===partida.almacen?'El almacén está lleno.':'La mochila está llena.');
        lista.splice(lista.indexOf(o.k),1);otra.push(o.k);await guardar();pantallaAlmacen()}));
      return c;
    };
    cont.append(col('🎒 Mochila',partida.mochila,partida.almacen,MOCHILA_MAX,'Vacía.'),col('📦 Almacén',partida.almacen,partida.mochila,ALMACEN_MAX,'Vacío.'));
  }

  // ---------- Gremio: tablón de misiones ----------
  const RANGOS=[['Normal',0],['Bronce',50],['Plata',150],['Oro',300],['Diamante',600],['Maestro',1000]];
  const rangoAlcanzado=n=>{const i=RANGOS.findIndex(r=>r[0]===n);return i<0||partida.gremio.puntos>=RANGOS[i][1]};
  function rango(p){let i=0;while(i<RANGOS.length-1&&p>=RANGOS[i+1][1])i++;return{n:RANGOS[i][0],sig:RANGOS[i+1]}}
  const MAX_ACTIVAS=4,PREMIOS=['aranja','aranja','manzanaG','cura','explosiva','zidra','elixir','revivir'],ENTREGAS=['manzana','aranja','gravilla','cura'];
  const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  function generaMision(){
    const azar=l=>l[Math.floor(Math.random()*l.length)],abiertas=MAZMORRAS.filter(m=>!m.rango||rangoAlcanzado(m.rango)),ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    const maz=azar(abiertas),tipo=azar(['rescate','rescate','entrega','derrotar']),piso=ri(tipo==='derrotar'?1:2,maz.jefe?maz.pisos-1:maz.pisos);   // en el piso del jefe no hay misiones
    const pool=maz.enemigos.filter(([,p])=>p<=piso).map(([id])=>id),est=Math.min(5,Math.ceil(piso*5/maz.pisos));
    return{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),tipo,maz:maz.id,piso,cliente:azar(pool),obj:tipo==='entrega'?azar(ENTREGAS):null,
      n:tipo==='derrotar'?ri(4,8):0,est,premio:{dinero:ri(8,14)*10*est,obj:Math.random()<.7?azar(PREMIOS.slice(0,3+est)):null,puntos:5+est*5}};
  }
  function textoMision(m){
    const maz=MAZMORRAS.find(x=>x.id===m.maz)||{nombre:m.maz},c=esc(nm(m.cliente));
    const t=m.tipo==='rescate'?`🆘 Rescata a ${c} (piso ${m.piso})`:m.tipo==='entrega'?`🎁 Lleva ${OBJETOS_MD[m.obj].icono} ${esc(OBJETOS_MD[m.obj].n)} a ${c} (piso ${m.piso})`:`⚔️ Derrota a ${m.n} enemigos`;
    const p=m.premio,pr=`💰 ${p.dinero}${p.obj?' · '+OBJETOS_MD[p.obj].icono+' '+esc(OBJETOS_MD[p.obj].n):''} · ⭐ ${p.puntos} puntos`;
    return`${t}<br><small>${esc(maz.nombre)} · ${'★'.repeat(m.est)}${'☆'.repeat(5-m.est)} · Premio: ${pr}</small>`;
  }
  async function pantallaGremio(){
    const G=partida.gremio;
    if(!G.tablon||G.tablon.fecha!==hoy()){G.tablon={fecha:hoy(),lista:Array.from({length:5},generaMision)};await guardar()}   // el tablón cambia cada día
    await cargarNombres([...G.tablon.lista,...G.activas].map(m=>m.cliente));
    limpiar();cont.append(cabecera('📋 Gremio · Tablón de misiones',pantallaBase));
    const r=rango(G.puntos);
    if(r.sig){const b=h('button','margin:4px 0;font-size:12px;opacity:.85',`⬆️ Subir a ${r.sig[0]} (prueba)`);   // botón de pruebas: sube de rango sin jugar
      b.onclick=async()=>{G.puntos=r.sig[1];await guardar();pantallaGremio()};cont.append(b)}
    cont.append(h('div','font-size:14px;margin:6px 0',`Rango <b>${r.n}</b> · ⭐ ${G.puntos} puntos${r.sig?` (${r.sig[0]} a los ${r.sig[1]})`:''} · Misiones cumplidas: ${G.hechas}`));
    const ac=h('div','');ac.className='md-caja';ac.innerHTML=`<b>Aceptadas (${G.activas.length}/${MAX_ACTIVAS})</b>`;
    if(!G.activas.length)ac.append(h('div','opacity:.7;margin-top:6px','Ninguna. Acepta alguna del tablón y luego ve a su mazmorra.'));
    for(const m of G.activas){const b=h('button','',textoMision(m)+'<br><small style="color:#f87171">Tocar para cancelar</small>');b.className='md-op';
      b.onclick=async()=>{if(!confirm('¿Cancelar esta misión?'))return;G.activas=G.activas.filter(x=>x!==m);await guardar();pantallaGremio()};ac.append(b)}
    const tb=h('div','');tb.className='md-caja';tb.innerHTML='<b>Tablón de hoy</b> <small style="opacity:.7">(cambia cada día)</small>';
    if(!G.tablon.lista.length)tb.append(h('div','opacity:.7;margin-top:6px','Ya no quedan misiones hoy. ¡Vuelve mañana!'));
    for(const m of G.tablon.lista){const b=h('button','',textoMision(m)+'<br><small style="color:#4ade80">Tocar para aceptar</small>');b.className='md-op';
      b.disabled=G.activas.length>=MAX_ACTIVAS;
      b.onclick=async()=>{G.activas.push(m);G.tablon.lista=G.tablon.lista.filter(x=>x!==m);await guardar();pantallaGremio()};tb.append(b)}
    cont.append(ac,tb);
  }

  function nivelTxt(p,k){   // "Nv 2 · 34/50 usos"
    const u=(p.usos||{})[k]||0,nv=MotorMD.nivelMov(u),sig=MotorMD.USOS_NIVEL[nv-1];
    return`<span style="color:#fde047;font-size:12px">Nv ${nv}${sig?` · ${u}/${sig} usos`:' · máx.'}</span>`;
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
    const equipo=partida.equipo.map(pokeDe).filter(Boolean),ids=[...new Set([...equipo.map(p=>p.id),...maz.enemigos.map(([id])=>id),...(maz.jefe?[maz.jefe.id]:[])])],nivelMax={};
    for(const[id]of maz.enemigos)nivelMax[id]=maz.niveles[1]+2;
    if(maz.jefe)nivelMax[maz.jefe.id]=Math.max(nivelMax[maz.jefe.id]||0,maz.jefe.nivel+25);   // +25: por si se une al equipo y sube de nivel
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
    e.innerHTML=`<div style="position:relative;aspect-ratio:${maz.entradaProp||'4/3'};overflow:hidden;border-radius:12px;background:#000">${maz.entrada?`<img src="${asset(maz.entrada)}" alt="" style="width:100%;image-rendering:pixelated;display:block">`:''}
      <div style="position:absolute;left:0;right:0;bottom:12px;font:800 26px system-ui,sans-serif;color:#fff;text-shadow:0 2px 6px #000">${esc(maz.nombre)}</div></div>
      <p style="opacity:.85">${maz.pisos} pisos · ${maz.jefe?'Derrota al jefe del último piso para superarla.':'Llega a la escalera del último piso para superarla.'}</p>`;
    const b=h('button','padding:12px 26px;font-size:17px;background:#7c3aed;color:#fff;border-color:#6d28d9','▶ Entrar');
    const v=h('button','margin-left:8px','← Base');v.onclick=pantallaBase;
    b.onclick=()=>juego(MotorMD.nuevaExpedicion({maz,D,equipo,mochila:partida.mochila,misiones:partida.gremio.activas.filter(m=>m.maz===maz.id)}),sp);
    e.append(b,v);cont.append(e);
  }

  // ---------- Mundo de Pruebas (mazmorra/mundo-pruebas.js y panel-pruebas.js) ----------
  async function pruebas(){
    limpiar();cont.append(cabecera('🧪 Mundo de Pruebas',pantallaBase));
    const st=h('div','font-size:14px;margin:10px 0','Preparando el mundo…');cont.append(st);
    const c=PanelPruebas.config(),ids=[...new Set([c.id,...MundoPruebas.ids()])],nivelMax={};
    for(const id of ids)nivelMax[id]=1;nivelMax[c.id]=c.nivel;for(const id of [74,41,27,133,251])nivelMax[id]=Math.max(nivelMax[id]||0,c.nivel);   // los que pelean necesitan sus ataques
    let D;
    try{D=await DatosMD.preparar(ids,nivelMax,n=>{if(st.isConnected)st.textContent=`Preparando el mundo… (${n})`});
      for(const k of c.movs)try{D.mov[k]=await DatosMD.movimiento(k)}catch(e){}
    }catch(e){st.textContent=ERR;return}
    const sp={};sp[c.id]=await SpritesMD.cargar(c.id);
    await TilesMD.imagen(Object.keys(TilesMD.TILESETS)[0]);
    if(!st.isConnected)return;   // ha vuelto atrás mientras cargaba
    const E=MotorMD.nuevaExpedicion({maz:MundoPruebas.maz(c.nivel),D,equipo:[{id:c.id,nivel:c.nivel}],mochila:[]});
    if(c.movs.length)MundoPruebas.ponAtaques(E,c.movs,c.nv);
    juego(E,sp);
    for(const id of ids)faltaSprite(id);   // el resto de sprites van apareciendo
    msg('Pulsa 🧪 Pruebas para elegir Pokémon, ataques y a qué zona ir.');
  }
  function faltaSprite(id){const sp=J&&J.sp;if(sp&&!(id in sp)){sp[id]=null;SpritesMD.cargar(id).then(s=>{sp[id]=s})}}
  function abrePruebas(){
    if(!J||!J.activo||J.panel||ocupado())return;
    cierraPregunta();cierraMochila();pulsadas.clear();J.panel=true;
    const{E}=J;
    PanelPruebas.abre({E,raiz:J.log.parentElement,cierra:()=>{if(J){J.panel=false;botones()}},listo:otro=>{
      if(!J)return;J.panel=false;if(otro){salirJuego();J=null;pruebas();return}
      for(const u of E.unidades){faltaSprite(u.id);const v=vis(u);Object.assign(v,{x:u.x,y:u.y,hp:u.hp,dir:u.dir,est:u.est?u.est.k:null,vol:u._vi||'',forma:u.forma||null})}
      J.cam=null;J.barriga=E.barriga;J.cola.push(...E.ev.splice(0));hudPinta();botones()}});
  }

  // ---------- Juego ----------
  function juego(E,sp){
    limpiar();document.body.classList.add('md-jugando');
    const raiz=h('div','');raiz.className='md-juego';
    const hud=h('div','');hud.className='md-hud';
    const cw=h('div','');cw.className='md-cw';
    const cv=h('canvas','');const preg=h('div','');preg.className='md-preg';
    const moch=h('div','');moch.className='md-preg md-moch';
    cw.append(cv,preg,moch);
    const log=h('div','');log.className='md-log';
    const ctl=h('div','');ctl.className='md-ctl';
    const pad=h('div','');pad.className='md-pad';
    const acc=h('div','');acc.className='md-acc';
    ctl.append(pad,acc);
    raiz.append(hud,cw,log,ctl,h('div','','<div class="md-teclas">Flechas/WASD: mover (dos a la vez, Q E Z C o teclado numérico: diagonal) · <b>Mayús</b> (mantener): ver casillas y girar sin moverse · G: casillas siempre a la vista · Espacio: ataque normal · 1-4: ataques · X: esperar · Intro: bajar · I: mochila</div>'));
    cont.append(raiz);
    const g=cv.getContext('2d');
    J={E,sp,cv,g,hud,log,preg,moch,acc,trampas:new Set(),vis:{},cola:[],actual:null,textos:[],efectos:[],msgs:[],pisoC:null,cam:null,pend:null,girar:false,shift:false,rejilla:false,ban:null,activo:true,t0:performance.now(),fallback:{}};
    // Cruceta: 7 8 9 / 4 · 6 / 1 2 3 → direcciones del motor (S SE E NE N NO O SO)
    const PAD=[[5,'↖'],[4,'↑'],[3,'↗'],[6,'←'],[-1,'⏳'],[2,'→'],[7,'↙'],[0,'↓'],[1,'↘']];
    for(const[d,s]of PAD){const b=h('button','',s);
      if(d<0)b.onclick=()=>intenta({tipo:'esperar'});
      else{let rep=null;const ir=()=>intenta({tipo:J.girar?'girar':'mover',dir:d});
        b.onpointerdown=ev=>{ev.preventDefault();ir();clearInterval(rep);rep=setInterval(ir,170)};
        b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearInterval(rep)}
      pad.append(b)}
    botones();
    window.addEventListener('keydown',teclaAbajo);window.addEventListener('keyup',teclaArriba);window.addEventListener('blur',sueltaTodo);
    J.cola.push(...E.ev.splice(0));
    requestAnimationFrame(bucle);
  }
  function salirJuego(){
    document.body.classList.remove('md-jugando');
    if(typeof Sonido!=='undefined')Sonido.mazmorra(false);
    if(!J)return;J.activo=false;window.removeEventListener('keydown',teclaAbajo);window.removeEventListener('keyup',teclaArriba);window.removeEventListener('blur',sueltaTodo);
  }
  function botones(){
    // Los ataques van en un grupo y el resto en otro: en el ordenador no se nota; en el móvil cada grupo tiene su sitio (css/movil.css)
    const{E,acc}=J,L=MotorMD.lider(E),mov=h('div',''),otr=h('div','');mov.className='md-mov';otr.className='md-otr';acc.replaceChildren(mov,otr);
    const btn=(html,fn,css='',dis=false,en=otr)=>{const b=h('button',css,html);b.onclick=fn;b.disabled=dis;en.append(b);return b};
    btn('👊 Ataque normal<small>Delante · sin PP</small>',()=>intenta({tipo:'atacar'}),'order:-1');
    btn(`🔄 Girar${J.girar?' (activo)':''}<small>Ver casillas y apuntar</small>`,()=>{J.girar=!J.girar;botones()},'order:-1'+(J.girar?';border-color:#fbbf24;background:#3b2f0b':''));
    L.movs.forEach((m,i)=>{const d=E.D.mov[m.key];
      const nv=MotorMD.nivelMov(m.usos),b=btn(`${i+1}. ${esc(d.n)}${nv>1?` <span style="color:#fde047">Nv${nv}</span>`:''}<small>${ALC[d.alc]||''} · PP ${m.pp}/${m.ppMax}</small>`,()=>intenta({tipo:'mov',i}),`border-left:6px solid ${TC[d.t]||'#64748b'}`,m.pp<=0,mov);b.title=d.d||'';
      const pv=MotorMD.prevision(E,L,d);   // etiqueta con la eficacia contra el rival al que le daría ahora
      if(pv.length){const s=h('span','',pv.length>1?pv.map(e=>GolpesMD.marca(e).split(' ')[0]).join(' '):GolpesMD.marca(pv[0]));s.className='md-ef '+(pv.length>1?'varios':GolpesMD.clase(pv[0]));b.append(s)}});
    if(E.enEscalera)btn('🪜 Bajar<small>Siguiente piso</small>',()=>intenta({tipo:'bajar'}),'border-color:#fbbf24');
    btn(`🎒 Mochila (${E.mochila.length})<small>Usar o lanzar objetos</small>`,abreMochila);
    if(E.maz.mundo)btn('🧪 Pruebas<small>Pokémon, ataques, zonas…</small>',abrePruebas,'border-color:#22c55e');
    btn((E.maz.mundo?'🏠 Salir':'☰ Abandonar')+'<small>Volver a la base</small>',()=>{if(E.maz.mundo){fin(E);return}if(confirm('¿Abandonar la expedición? Conservas la experiencia y los reclutados.')){E.fin='abandono';fin(E)}},'opacity:.8');
  }
  const ocupado=()=>!!(J.actual||J.cola.length);
  function intenta(a){
    if(!J||!J.activo||J.E.fin||J.panel)return;
    if(a.tipo==='mov'&&!J.E.maz.mundo){   // el líder se debilita al usarlo: es perder la expedición
      const L=MotorMD.lider(J.E),m=L.movs[a.i]&&J.E.D.mov[L.movs[a.i].key];
      if(m&&(m.fx&&/^(kamik|gambito)$/.test(m.fx.k)||m.ef&&m.ef.kam)&&!J.E.mochila.includes('revivir')&&!confirm(`Con ${m.n}, ${L.nombre} se debilita. Como es el líder, perderás la expedición. ¿Usarlo?`))return}
    if(J.preg.style.display==='block'&&a.tipo!=='bajar')cierraPregunta();
    if(a.tipo!=='objeto')cierraMochila();
    if(ocupado()){J.pend=a;return}
    ejecuta(a);
  }
  function ejecuta(a){
    const{E}=J;MotorMD.accion(E,a);J.cola.push(...E.ev.splice(0));
    if(a.tipo==='bajar')cierraPregunta();
    botones();
  }
  function pregunta(){
    const{preg}=J;preg.innerHTML=J.E.maz.mundo?'¿Cambiar el decorado?<br>':'¿Bajar al siguiente piso?<br>';
    const s=h('button','background:#7c3aed;color:#fff',J.E.maz.mundo?'🪜 Cambiar':'🪜 Bajar'),n=h('button','','Quedarse');
    s.onclick=()=>intenta({tipo:'bajar'});n.onclick=cierraPregunta;preg.append(s,n);preg.style.display='block';
  }
  const cierraPregunta=()=>{if(J)J.preg.style.display='none'};

  // Mochila
  function resumenMochila(l){const c={};for(const k of l)c[k]=(c[k]||0)+1;return Object.entries(c).map(([k,n])=>`${OBJETOS_MD[k].icono} ${OBJETOS_MD[k].n}${n>1?' ×'+n:''}`).join(' · ')}
  function abreMochila(){
    if(!J||!J.activo)return;
    const{E,moch}=J;moch.innerHTML=`🎒 Mochila (${E.mochila.length}/${MOCHILA_MAX}) · 🍎 Barriga ${E.barriga}/${BARRIGA_MAX}`;
    const lista=h('div','display:flex;flex-direction:column;gap:6px;margin-top:8px;max-height:46vh;overflow:auto;text-align:left;font-weight:400');
    const vistos={};
    E.mochila.forEach((k,i)=>{if(vistos[k]!=null){vistos[k].n++;vistos[k].b.querySelector('.n').textContent=' ×'+vistos[k].n;return}
      const d=OBJETOS_MD[k],b=h('button','text-align:left;padding:8px',`<b>${d.icono} ${esc(d.n)}<span class="n"></span></b><small style="display:block;opacity:.8;font-weight:400">${esc(d.desc)}</small>`);
      b.disabled=!!d.ef.revivir;
      b.onclick=()=>{cierraMochila();intenta({tipo:'objeto',i:E.mochila.indexOf(k)})};
      vistos[k]={n:1,b};lista.append(b)});
    if(!E.mochila.length)lista.append(h('div','opacity:.7','No llevas nada. Los objetos del suelo se recogen al pisarlos.'));
    const x=h('button','margin-top:8px','Cerrar');x.onclick=cierraMochila;
    moch.append(lista,x);moch.style.display='block';
  }
  const cierraMochila=()=>{if(J)J.moch.style.display='none'};

  // Teclado (dos flechas a la vez = diagonal)
  const FLECHAS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]};
  const DIAG={KeyQ:5,KeyE:3,KeyZ:7,KeyC:1,Numpad7:5,Numpad8:4,Numpad9:3,Numpad4:6,Numpad6:2,Numpad1:7,Numpad2:0,Numpad3:1};
  const pulsadas=new Set();let tFlecha=null;
  const dirDe=(dx,dy)=>MotorMD.DIRS.findIndex(d=>d[0]===dx&&d[1]===dy);
  function teclaAbajo(ev){
    if(!J||!J.activo||document.body.dataset.modo!=='mazmorra'||/INPUT|TEXTAREA|SELECT/.test((ev.target||{}).tagName||''))return;
    if(J.panel)return;
    const c=ev.code;
    if(c==='KeyP'&&J.E.maz.mundo){abrePruebas();return}
    if(c==='ShiftLeft'||c==='ShiftRight'){J.shift=true;return}
    // En Windows, Mayús + teclado numérico llega sin Mayús y como si fuera Inicio, AvPág...: se detecta aparte
    const girar=ev.shiftKey||J.girar||(/^Numpad\d$/.test(c)&&!/\d/.test(ev.key)&&ev.getModifierState('NumLock'));
    if(c==='KeyG'){if(!ev.repeat)J.rejilla=!J.rejilla;return}
    if(FLECHAS[c]&&girar){   // apuntando: gira al momento y NO se deshace al soltar, así la diagonal se queda puesta
      ev.preventDefault();clearTimeout(tFlecha);if(ev.repeat)return;pulsadas.add(c);
      let dx=0,dy=0;for(const k of pulsadas){dx+=FLECHAS[k][0];dy+=FLECHAS[k][1]}
      dx=Math.sign(dx);dy=Math.sign(dy);if(dx||dy)intenta({tipo:'girar',dir:dirDe(dx,dy)});return}
    if(FLECHAS[c]){ev.preventDefault();pulsadas.add(c);clearTimeout(tFlecha);
      const tocadas=new Set(pulsadas);   // se espera un momento por si se pulsa otra flecha (diagonal)
      tFlecha=setTimeout(()=>{let dx=0,dy=0;for(const k of new Set([...tocadas,...pulsadas])){dx+=FLECHAS[k][0];dy+=FLECHAS[k][1]}
        dx=Math.sign(dx);dy=Math.sign(dy);if(dx||dy)intenta({tipo:'mover',dir:dirDe(dx,dy)})},ev.repeat?0:45);return}
    if(DIAG[c]!=null){ev.preventDefault();intenta({tipo:girar?'girar':'mover',dir:DIAG[c]});return}
    if(c==='Space'){ev.preventDefault();intenta({tipo:'atacar'});return}
    if(/^Digit[1-4]$/.test(c)){intenta({tipo:'mov',i:+c.slice(5)-1});return}
    if(c==='KeyI'){J.moch.style.display==='block'?cierraMochila():abreMochila();return}
    if(c==='KeyX'||c==='Numpad5'||c==='Period'){intenta({tipo:'esperar'});return}
    if(c==='Enter'||c==='NumpadEnter'){if(J.E.enEscalera){ev.preventDefault();intenta({tipo:'bajar'})}return}
    if(c==='Escape')cierraPregunta();
  }
  function teclaArriba(ev){pulsadas.delete(ev.code);if(J&&(ev.code==='ShiftLeft'||ev.code==='ShiftRight'))J.shift=false}
  function sueltaTodo(){pulsadas.clear();if(J)J.shift=false}   // al cambiar de ventana no se queda nada pulsado

  // ---------- Reproducción de eventos ----------
  function vis(u){return J.vis[u.uid]||(J.vis[u.uid]={x:u.x,y:u.y,hp:u.hp,dir:u.dir,anim:'Idle',at:0,alfa:1,muerto:false,flash:0,ox:0,oy:0,est:u.est?u.est.k:null,vol:u._vi||'',forma:u.forma||null})}
  const uDe=uid=>J.E.unidades.find(u=>u.uid===uid)||J.E.equipo.find(u=>u.uid===uid)||J.E.reclutados.find(u=>u.uid===uid);
  function anim(v,a){if(v.anim!==a){v.anim=a;v.at=0}}
  function msg(s){J.msgs.push(s);if(J.msgs.length>4)J.msgs.shift();J.log.innerHTML=J.msgs.map(m=>`<div>${esc(m)}</div>`).join('')}
  function flota(x,y,s,c,grande){J.textos.push({x,y,s,c,t:0,g:grande})}
  function empezar(e){
    const u=e.u!=null?uDe(e.u):null,v=u?vis(u):null;
    if(typeof Sonido!=='undefined')Sonido.md(e);   // js/sonido/enganche.js
    switch(e.k){
      case 'piso':{
        J.pisoC=null;J.vis={};J.trampas=new Set(J.E.trampas.filter(t=>t.vista).map(t=>t.x+','+t.y));J.efectos=[];J.textos=[];J.cam=null;
        TilesMD.pintarPiso(J.E.mapa,J.E.maz.tileset).then(c=>{J.pisoC=c});
        for(const w of J.E.unidades)vis(w);
        J.ban={s:J.E.maz.nombre,s2:J.E.maz.mundo?'🧪':'P'+e.piso,t:0};msg(J.E.maz.mundo?J.E.maz.nombre:`${J.E.maz.nombre} · Piso ${e.piso}`);hudPinta();
        return{dur:1.3,paso:p=>{J.ban.t=p},fin:()=>{J.ban=null}};
      }
      case 'mov':{   // todos los movimientos seguidos se animan a la vez
        const grupo=[e],ya=new Set([e.u]);
        while(J.cola.length&&J.cola[0].k==='mov'&&!ya.has(J.cola[0].u)){const m=J.cola.shift();ya.add(m.u);grupo.push(m)}
        const vs=grupo.map(m=>{const w=vis(uDe(m.u));w.dir=m.dir;anim(w,'Walk');return{w,x0:w.x,y0:w.y,x1:m.a[0],y1:m.a[1]}});
        return{dur:.13,paso:p=>{for(const o of vs){o.w.x=o.x0+(o.x1-o.x0)*p;o.w.y=o.y0+(o.y1-o.y0)*p}},
          fin:()=>{for(const o of vs){o.w.x=o.x1;o.w.y=o.y1}}};
      }
      case 'desliza':{   // lanzado o cambiado de sitio: todos los seguidos se mueven a la vez
        const grupo=[e];while(J.cola.length&&J.cola[0].k==='desliza')grupo.push(J.cola.shift());
        const vs=grupo.map(m=>{const w=vis(uDe(m.u));return{w,x0:w.x,y0:w.y,x1:m.a[0],y1:m.a[1]}});
        return{dur:.22,paso:p=>{const q=1-(1-p)*(1-p);for(const o of vs){o.w.x=o.x0+(o.x1-o.x0)*q;o.w.y=o.y0+(o.y1-o.y0)*q;o.w.oy=-Math.sin(p*Math.PI)*.35}},
          fin:()=>{for(const o of vs){o.w.x=o.x1;o.w.y=o.y1;o.w.oy=0}}};
      }
      case 'vol':if(v)v.vol=e.s;return null;
      case 'inv':if(v)v.alfa=e.on?.22:1;return e.on?{dur:.2}:null;   // escondido (Excavar, Vuelo...)
      case 'forma':if(v){faltaSprite(e.id);v.forma=e.id===u.id?null:e.id;J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#f0abfc',t:0,dur:.45})}return{dur:.3};
      case 'campo':J.campo={l:e.l,cl:e.cl,te:e.te};hudPinta();return null;
      case 'puas':J.puas=e.l;return null;
      case 'vuelve':if(v){Object.assign(v,{muerto:false,alfa:1,hp:e.hp,x:e.a[0],y:e.a[1],flash:.6,est:null,vol:''})}hudPinta();return{dur:.3};
      case 'gira':if(v)v.dir=e.dir;return null;
      case 'msg':msg(e.s);return null;
      case 'ps':if(v)v.hp=e.hp;hudPinta();return null;
      case 'texto':if(v){flota(v.x,v.y,e.s,e.c,e.g);if(e.inm)GolpesMD.noAfecta(J,v)}return null;
      case 'cura':if(v){v.hp=e.hp;flota(v.x,v.y,'+'+e.d,'#4ade80')}hudPinta();return null;
      case 'nivel':if(v){v.hp=e.hp;flota(v.x,v.y,'¡Nivel '+e.nivel+'!','#fde047',1)}hudPinta();return null;
      case 'nuevo':if(u)vis(u);return null;
      case 'barriga':J.barriga=e.v;hudPinta();return null;
      case 'jefe':J.jefe=e.u;if(v){v.flash=.8}J.ban={s:'👑 '+(u?u.nombre:'Jefe'),s2:'¡Combate contra el jefe!',t:0};hudPinta();return{dur:1.6,paso:p=>{J.ban.t=p},fin:()=>{J.ban=null}};
      case 'dinero':J.dinero=e.v;hudPinta();return null;
      case 'estado':if(v)v.est=e.e;hudPinta();return null;
      case 'trampa':J.trampas.add(e.x+','+e.y);J.efectos.push({k:'golpe',x0:e.x,y0:e.y,c:'#c084fc',t:0,dur:.3});return{dur:.25};
      case 'tele':if(v){J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#a5b4fc',t:0,dur:.45});v.x=e.a[0];v.y=e.a[1];J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:'#a5b4fc',t:0,dur:.45})}return{dur:.35};
      case 'mochila':botones();if(J.moch.style.display==='block')abreMochila();return null;
      case 'lanza':{if(v)v.dir=e.dir;if(v)anim(v,'Attack');J.efectos.push({k:'lanza',x0:v?v.x:0,y0:v?v.y:0,x1:e.a[0],y1:e.a[1],ic:e.icono,t:0,dur:.3});
        return{dur:.3,fin:()=>v&&anim(v,'Idle')}}
      case 'recluta':if(v){v.muerto=false;v.alfa=1;v.hp=e.hp;v.flash=.6;flota(v.x,v.y,'¡Se une!','#fde047',1)}hudPinta();return null;
      case 'escalera':pregunta();return null;
      case 'ataque':{
        if(!v)return null;v.dir=e.dir;anim(v,e.cat==='spe'?'Shoot':'Attack');
        // Busca a quién le da (siguiente evento de daño o de texto) para dibujar el efecto hasta él
        let sig=null;for(const x of J.cola){if(x.k==='ataque')break;if((x.k==='dano'||x.k==='texto')&&x.u!==e.u){sig=x;break}}
        const recto=!!e.fin,b=recto?(e.obj!=null?uDe(e.obj):null):sig&&uDe(sig.u),vb=b&&vis(b);
        const col=(e.t&&TCOL[e.t])||'#f8fafc',[dx,dy]=MotorMD.DIRS[e.dir];
        for(const x of J.saltos||[])if(x.v===v){x.fin();x.ya=true}
        const dn=recto&&e.obj!=null&&J.cola.find(x=>x.k==='ataque'||x.k==='dano'),crit=!!dn&&dn.k==='dano'&&dn.u===e.obj&&dn.cr&&J.cola.length<=24;
        const corta=(a,toca)=>{if(!crit||!(toca<a.dur))return a;   // el crítico se congela justo al tocar, no al acabar el ataque
          return{dur:toca,paso:p=>a.paso(p*toca/a.dur),fin:()=>{(J.saltos=J.saltos||[]).push({v,t:toca,dur:a.dur,paso:a.paso,fin:a.fin})}}};
        const lejos=e.alc==='proyectil'||e.alc==='rayo',A=typeof ANIM_MD!=='undefined'&&ANIM_MD[e.key];
        // Punto final: el rival, la última casilla libre o el borde de la pared que lo corta
        const borde=e.pared?(dx&&dy?.5:.62):0,x1=vb?vb.x:recto?e.fin[0]+dx*borde:v.x+dx,y1=vb?vb.y:recto?e.fin[1]+dy*borde:v.y+dy;
        const lanzada=e.alc==='frente'?Math.max(Math.abs(x1-v.x),Math.abs(y1-v.y)):1;   // ataques con prioridad: se lanza hasta el rival (2 casillas)
        if(e.pared)J.efectos.push({k:'muro',x0:x1,y0:y1,dx,dy,t:-(A?A.llega??A.golpe:lejos?.3:.12),dur:.4});
        if(A){   // animación propia del ataque (js/mazmorra/animaciones/)
          const objs=[],dado=new Set();   // ataques de sala: todos a los que alcanza (una vez cada uno)
          if(!recto)for(const x of J.cola){if(x.k==='ataque')break;if((x.k==='dano'||x.k==='texto'||x.k==='estado')&&x.u!==e.u&&!dado.has(x.u)){dado.add(x.u);const w=uDe(x.u);if(w)objs.push([vis(w).x,vis(w).y])}}
          J.efectos.push({k:'anim',a:A,objs,x0:v.x,y0:v.y,x1,y1,dx,dy,nv:e.nv||1,hay:!!vb,pared:!!e.pared,t:0,dur:A.dur});
          const salto=lanzada>1&&vb?lanzada-.62:Math.min(A.salto??.38,e.pared?.38:1);   // cuánto se lanza el cuerpo hacia delante (en casillas)
          return corta({dur:A.golpe,paso:p=>{if(e.alc==='frente'){const s=Math.sin(p*Math.PI)*salto;v.ox=dx*s;v.oy=dy*s}},fin:()=>{v.ox=v.oy=0;anim(v,'Idle')}},A.llega??A.golpe);
        }
        if(lejos)J.efectos.push({k:e.alc,x0:v.x,y0:v.y,x1,y1,c:col,t:0,dur:.32});
        else if(e.alc==='sala')J.efectos.push({k:'sala',x0:v.x,y0:v.y,c:col,t:0,dur:.4});
        else if(e.alc==='yo')J.efectos.push({k:'yo',x0:v.x,y0:v.y,c:col,t:0,dur:.45});
        return corta({dur:lejos?.34:e.alc==='sala'?.4:.26,paso:p=>{if(!lejos&&e.alc!=='yo'&&e.alc!=='sala'){const s=Math.sin(p*Math.PI)*(lanzada>1&&vb?lanzada-.62:.38);v.ox=dx*s;v.oy=dy*s}},
          fin:()=>{v.ox=v.oy=0;anim(v,'Idle')}},lejos?.3:.13);
      }
      case 'dano':{
        if(!v)return null;
        if(e.atq&&e.cr&&!e.listo&&J.cola.length<=24){GolpesMD.congela(J,e.de,e.u,e.dx,e.dy);J.cola.unshift({...e,listo:true});return null}   // crítico: primero la congelación; al soltarse, el golpe
        v.hp=e.hp;hudPinta();let dur=.2;const flojo=e.atq&&e.ef<1&&!e.cr;v.flash=flojo?.1:.25;if(!flojo)anim(v,'Hurt');   // poco eficaz: casi ni se inmuta
        if(e.atq)dur=GolpesMD.golpe(J,v,u.bando==='eq',e);   // golpe de un ataque: se ve según su eficacia (mazmorra/golpes-md.js)
        else{J.temblor=Math.max(J.temblor||0,.14);flota(v.x,v.y,'-'+e.d,u.bando==='eq'?'#fca5a5':'#fff');J.efectos.push({k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22})}   // veneno, trampas, hambre...
        return{dur,fin:()=>anim(v,'Idle')};
      }
      case 'cae':if(!v)return null;anim(v,'Hurt');return{dur:.45,paso:p=>{v.alfa=1-p},fin:()=>{v.muerto=true}};
      case 'fin':return{dur:1.1,fin:()=>fin(J.E)};
    }
    return null;
  }
  // Con un crítico el ataque se corta en el momento de tocar y el cuerpo termina su salto por su cuenta, sin frenar el golpe
  function sigueSalto(dt){
    for(const s of J.saltos||[]){s.t+=dt;const p=Math.min(1,s.t/s.dur);s.paso(p);if(p>=1){s.fin();s.ya=true}}
    J.saltos=(J.saltos||[]).filter(s=>!s.ya);
  }
  function avanzar(dt){
    sigueSalto(dt);if(GolpesMD.congelado(J))return;
    const rapido=J.cola.length>24?3:J.cola.length>10?1.8:1;dt*=rapido;
    let n=0;while(!J.actual&&J.cola.length&&!GolpesMD.congelado(J)&&n++<300){const a=empezar(J.cola.shift());if(a){a.t=0;J.actual=a}}
    if(J.actual){const a=J.actual;a.t+=dt;a.paso&&a.paso(Math.min(1,a.t/a.dur));if(a.t>=a.dur){J.actual=null;a.fin&&a.fin()}}
    if(!J||!J.activo)return;
    if(!ocupado()&&J.pend){const p=J.pend;J.pend=null;ejecuta(p)}
  }
  function hudPinta(){
    const{E}=J,L=MotorMD.lider(E),vl=vis(L),pct=u=>Math.max(0,Math.min(100,(vis(u).hp/u.st.hp)*100));
    const barra=(u,w)=>`<span class="b" style="width:${w}px"><i style="width:${pct(u)}%;background:${pct(u)<25?'#ef4444':pct(u)<50?'#fbbf24':'#4ade80'}"></i></span>`;
    const bar=J.barriga??E.barriga;
    J.hud.innerHTML=`<span>${E.maz.mundo?'🧪':`🏔️ P${E.piso}`}</span><span style="color:${bar<=0?'#ef4444':bar<=20?'#fbbf24':'inherit'}">🍎 ${bar}/${BARRIGA_MAX}</span><span>💰 ${J.dinero??E.dinero}</span><span>${esc(L.nombre)}${vl.est?' '+ESTADOS_MD[vl.est].ic:''} Nv ${L.nivel} · PS ${Math.max(0,Math.round(vl.hp))}/${L.st.hp}${barra(L,90)}</span>`+
      (J.campo&&J.campo.l.length?`<span style="color:#bae6fd">${J.campo.l.map(esc).join(' · ')}</span>`:'')+
      MotorMD.vivos(E,'eq').filter(u=>!u.lider).map(u=>`<span class="p">${esc(u.nombre)} Nv ${u.nivel}${barra(u,50)}</span>`).join('')+
      (()=>{const j=J.jefe&&E.unidades.find(u=>u.uid===J.jefe);return j&&J.vis[j.uid]&&!J.vis[j.uid].muerto&&j.bando==='enem'?`<span style="width:100%;color:#fca5a5">👑 ${esc(j.nombre)} Nv ${j.nivel}${barra(j,160)}</span>`:''})();
  }

  // ---------- Dibujo ----------
  function bucle(ahora){
    if(!J||!J.activo)return;
    if(document.body.dataset.modo!=='mazmorra'){salirJuego();return}
    const dt=Math.min(.05,(ahora-(J.tAnt||ahora))/1000);J.tAnt=ahora;
    GolpesMD.avanzaCritico(J,dt);
    let d=dt;if(GolpesMD.congelado(J))d=0;else if(J.pausa>0){J.pausa-=dt;d=dt*.05}   // pausa muy corta al dar un golpe fuerte
    avanzar(d);if(J&&J.activo)dibujar(d);
    requestAnimationFrame(bucle);
  }
  function dibujar(dt){
    const{cv,g,E}=J,dpr=window.devicePixelRatio||1,w=cv.parentElement.clientWidth||600;
    const movil=MOVIL.matches,cssH=movil?cv.parentElement.clientHeight:Math.round(Math.min(window.innerHeight*.56,w*.8));   // en el móvil ocupa el hueco que le dejan los botones (css/movil.css)
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(cssH*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(cssH*dpr);cv.style.height=cssH+'px'}
    const z=cv.width/(T*(w<560?movil&&w>cssH*1.3?11:9:13));
    g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);
    const L=MotorMD.lider(E),vl=vis(L),cx=(vl.x+.5)*T,cy=(vl.y+.5)*T;
    J.cam=J.cam?{x:J.cam.x+(cx-J.cam.x)*Math.min(1,dt*12),y:J.cam.y+(cy-J.cam.y)*Math.min(1,dt*12)}:{x:cx,y:cy};
    const mx=cv.width/z/2,my=cv.height/z/2,MW=E.mapa.ancho*T,MH=E.mapa.alto*T;   // la cámara no se sale del mapa
    J.cam.x=MW>mx*2?Math.max(mx,Math.min(MW-mx,J.cam.x)):MW/2;J.cam.y=MH>my*2?Math.max(my,Math.min(MH-my,J.cam.y)):MH/2;
    J.temblor=Math.max(0,(J.temblor||0)-dt);const tb=J.temblor>0?J.temblor*10:0,sx=(Math.random()-.5)*tb,sy=(Math.random()-.5)*tb;   // temblor al golpear
    const K=GolpesMD.camara(J),zz=z*K.zoom,pv=J.crit&&J.vis[J.crit.a],px=pv?(pv.x+.5)*T:J.cam.x,py=pv?(pv.y+.5)*T:J.cam.y;J.z=zz;   // zoom del crítico: el rival no se mueve de su sitio
    g.setTransform(zz,0,0,zz,Math.round(cv.width/2-(J.cam.x+sx)*z+px*(z-zz)+K.x),Math.round(cv.height/2-(J.cam.y+sy)*z+py*(z-zz)+K.y));g.imageSmoothingEnabled=false;
    if(J.pisoC)g.drawImage(J.pisoC,0,0);
    if(J.shift||J.girar||J.rejilla)cuadricula(g,mx,my);
    if(E.mapa.letreros)letreros(g);
    // Escalera
    const es=E.mapa.escalera;escalera(g,es.x*T,es.y*T);
    // Objetos del suelo (el emoji se dibuja a tamaño de pantalla para que salga nítido)
    const m=g.getTransform(),tr=E.trampas.filter(t=>J.trampas.has(t.x+','+t.y));
    for(const t of tr){g.fillStyle='rgba(76,29,149,.55)';g.fillRect(t.x*T+3,t.y*T+3,18,18);g.strokeStyle='#c084fc';g.lineWidth=1;g.strokeRect(t.x*T+3.5,t.y*T+3.5,17,17)}
    for(const[x,y,k,n]of J.puas||[])puas(g,x*T,y*T,k,n);
    for(const o of E.objetos){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(o.x*T+12,o.y*T+18,6,2.5,0,0,7);g.fill()}
    g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`${Math.round(13*m.a)}px system-ui,sans-serif`;
    for(const o of E.objetos)g.fillText(OBJETOS_MD[o.k].icono,m.a*(o.x*T+12)+m.e,m.d*(o.y*T+12)+m.f);
    g.font=`${Math.round(11*m.a)}px system-ui,sans-serif`;for(const t of tr)g.fillText(TRAMPAS_MD[t.k].ic,m.a*(t.x*T+12)+m.e,m.d*(t.y*T+12)+m.f);
    g.restore();
    // Pokémon (ordenados por altura)
    const lista=E.unidades.concat(E.equipo.filter(u=>!E.unidades.includes(u))).filter(u=>J.vis[u.uid]&&!J.vis[u.uid].muerto).sort((a,b)=>J.vis[a.uid].y-J.vis[b.uid].y);
    if(GolpesMD.oscuro(J)){   // crítico: un instante con todo más oscuro menos el que pega y el que recibe
      const dos=lista.filter(u=>u.uid===J.crit.de||u.uid===J.crit.a);for(const u of lista)if(!dos.includes(u))pokemon(g,u,J.vis[u.uid],dt);
      g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${GOLPES.critico.velo})`;g.fillRect(0,0,cv.width,cv.height);g.restore();
      for(const u of dos)pokemon(g,u,J.vis[u.uid],dt);
    }else for(const u of lista)pokemon(g,u,J.vis[u.uid],dt);
    g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`${Math.round(9*m.a)}px system-ui,sans-serif`;   // estados encima de la cabeza
    for(const u of lista){const v=J.vis[u.uid];if(u.bando==='cliente')g.fillText('🆘',m.a*((v.x+v.ox+.5)*T)+m.e,m.d*((v.y+v.oy+.5)*T-20+Math.sin(v.at*4)*2)+m.f);if(v.vol)g.fillText(v.vol,m.a*((v.x+v.ox+.5)*T-(v.est?5:0))+m.e,m.d*((v.y+v.oy+.5)*T-(J.E.maz.mundo&&u.bando==='enem'?25:17))+m.f);if(v.est&&ESTADOS_MD[v.est])g.fillText(ESTADOS_MD[v.est].ic,m.a*((v.x+v.ox+.5)*T+8)+m.e,m.d*((v.y+v.oy+.5)*T-14+Math.sin(v.at*4)*1.5)+m.f)}
    g.restore();
    if(J.shift||J.girar||J.rejilla)for(const[x,y,ef]of J.flechas||[])for(let i=0;i<(ef>=4||ef<=.25?2:1);i++)GolpesMD.flecha(g,x,y+i*5,ef>1,GolpesMD.color(ef));
    tiempo(g,mx,my);
    // Efectos y textos
    for(const f of J.efectos)efecto(g,f,dt);J.efectos=J.efectos.filter(f=>f.t<f.dur);
    g.textAlign='center';g.lineJoin='round';
    for(const t of J.textos){t.t+=dt;if(t.golpe){GolpesMD.numero(g,t,(t.x+.5)*T,(t.y+.5)*T);continue}const a=Math.max(0,1-Math.max(0,t.t-.6)/.4);g.globalAlpha=a;g.font=`800 ${t.g?10:8.5}px system-ui,sans-serif`;
      const x=(t.x+.5)*T,y=(t.y+.5)*T-14-t.t*14;g.lineWidth=2.5;g.strokeStyle='#000';g.strokeText(t.s,x,y);g.fillStyle=t.c;g.fillText(t.s,x,y)}
    g.globalAlpha=1;J.textos=J.textos.filter(t=>t.t<(t.dur||1));
    g.setTransform(1,0,0,1,0,0);
    minimapa(g,cv,dpr);
    if(J.ban){const p=J.ban.t,a=p<.15?1:p>.75?Math.max(0,1-(p-.75)/.25):1;g.globalAlpha=a;g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);
      g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${22*dpr}px system-ui,sans-serif`;g.fillText(J.ban.s,cv.width/2,cv.height/2-6*dpr);
      g.font=`700 ${16*dpr}px system-ui,sans-serif`;g.fillStyle='#fbbf24';g.fillText(J.ban.s2,cv.width/2,cv.height/2+20*dpr);g.globalAlpha=1}
    else if(!J.pisoC){g.fillStyle='#fff';g.textAlign='center';g.font=`600 ${14*dpr}px system-ui`;g.fillText('Cargando…',cv.width/2,cv.height/2)}
  }
  // Cuadrícula para apuntar: casillas del suelo, las 8 líneas de tiro y, en amarillo, hacia donde miras.
  // Amarillo fuerte = 4 casillas (proyectil), suave = hasta 10 (rayo); se corta en las paredes. Esquinas = rival en línea, con el color de tu mejor ataque: naranja súper eficaz, blanco normal, azulado poco eficaz, gris apagado si no le llegas.
  function cuadricula(g,mx,my){
    J.flechas=[];const{E}=J,L=MotorMD.lider(E),libre=(x,y)=>MotorMD.celda(E,x,y)!==0;
    const xa=Math.floor((J.cam.x-mx)/T)-1,xb=Math.ceil((J.cam.x+mx)/T)+1,ya=Math.floor((J.cam.y-my)/T)-1,yb=Math.ceil((J.cam.y+my)/T)+1;
    const tiros=MotorMD.DIRS.map((_,d)=>MotorMD.trayecto(E,L,{alc:'rayo'},d));
    tiros.forEach((r,d)=>r.casillas.forEach(([x,y],i)=>{const mia=d===L.dir;if(!mia&&i>3)return;
      g.fillStyle=mia?(i<4?'rgba(253,224,71,.45)':'rgba(253,224,71,.2)'):'rgba(255,255,255,.13)';g.fillRect(x*T,y*T,T,T)}));
    g.fillStyle='rgba(255,255,255,.38)';
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){if(!libre(x,y))continue;const X=x*T,Y=y*T;
      g.fillRect(X,Y,T,1);g.fillRect(X,Y+1,1,T-1);if(!libre(x+1,y))g.fillRect(X+T,Y,1,T);if(!libre(x,y+1))g.fillRect(X,Y+T,T,1)}
    tiros.forEach((r,d)=>{if(!r.obj)return;const X=r.obj.x*T,Y=r.obj.y*T,n=d===L.dir?2:1,ef=MotorMD.mejorEficacia(E,L,r.obj,d);g.globalAlpha=ef===null?.45:1;g.fillStyle=ef===null?'#94a3b8':GolpesMD.color(ef);
      for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){g.fillRect(X+(a?T-7:1),Y+(b?T-n:1),7,n);g.fillRect(X+(a?T-n:1),Y+(b?T-7:1),n,7)}
      if(ef!==null&&ef!==1&&ef!==0)J.flechas.push([X+T-1,Y-3,ef]);   // se pintan después, encima de los Pokémon
      g.globalAlpha=1});
  }
  // Púas, rocas y redes del suelo, a píxeles (n = capas: más capas, más púas)
  function puas(g,X,Y,k,n){
    const p=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)};
    if(k==='red'){g.globalAlpha=.6;for(let i=0;i<9;i++){p('#e2e8f0',4+i*2,4+i*2);p('#e2e8f0',20-i*2,4+i*2)}for(const[x,y,w,h]of[[8,8,9,1],[8,16,9,1],[8,8,1,9],[16,8,1,9]])p('#cbd5e1',x,y,w,h);g.globalAlpha=1;return}
    const[l,c,o]={puas:['#e2e8f0','#94a3b8','#334155'],toxicas:['#e9d5ff','#a855f7','#4c1d95'],rocas:['#d6c3a5','#8b7355','#44382a']}[k],G=k==='rocas'?1:0;
    const S=k==='rocas'?[[4,10],[14,7],[12,16]]:[[5,8],[15,10],[9,16],[17,17],[11,5],[4,14],[19,5]].slice(0,1+n*2);
    for(const[x,y]of S){p('rgba(0,0,0,.3)',x-2-G,y+2,5+G*2);p(o,x-2-G,y+1,5+G*2);p(c,x-1-G,y,3+G*2);p(c,x-1,y-1,2+G);p(l,x-1,y-1-G,1,2+G);p(l,x,y-3-G,1,2+G)}
  }
  // Clima y campo: un tinte suave y unas pocas partículas de píxel por encima del suelo
  function tiempo(g,mx,my){
    const c=J.campo;if(!c||!c.cl&&!c.te)return;const x0=Math.floor(J.cam.x-mx)-8,y0=Math.floor(J.cam.y-my)-8,w=mx*2+16,h=my*2+16;
    const tinte=(col)=>{g.fillStyle=col;g.fillRect(x0,y0,w,h)};
    if(c.te)tinte({elec:'rgba(253,224,71,.09)',leaf:'rgba(74,222,128,.1)',mist:'rgba(249,168,212,.12)',psy:'rgba(192,132,252,.12)'}[c.te]);
    if(!c.cl)return;tinte({sun:'rgba(251,191,36,.13)',rain:'rgba(30,58,138,.2)',sand:'rgba(202,138,4,.16)',hail:'rgba(186,230,253,.12)',snow:'rgba(186,230,253,.12)'}[c.cl]);
    if(c.cl==='sun')return;
    const[vx,vy,n]={rain:[-40,260,70],sand:[-150,24,60],hail:[-30,110,45],snow:[-12,32,50]}[c.cl],t=performance.now()/1000,mod=(a,b)=>((a%b)+b)%b;
    for(let i=0;i<n;i++){const a=(i*7919)%997/997,b=(i*104729)%991/991,k=.7+a*.6,x=Math.round(x0+mod(a*w*3+vx*k*t-x0,w)),y=Math.round(y0+mod(b*h*3+vy*k*t-y0,h));
      if(c.cl==='rain'){g.fillStyle=i%3?'#93c5fd':'#dbeafe';g.fillRect(x,y,1,4)}
      else if(c.cl==='sand'){g.fillStyle=i%3?'#fcd34d':'#d6a550';g.fillRect(x,y,i%4?2:3,1)}
      else{g.fillStyle='#fff';g.fillRect(x,y,c.cl==='hail'&&i%2?2:1,c.cl==='hail'&&i%2?2:1)}}
  }
  function letreros(g){   // Mundo de Pruebas: nombre de cada zona, casillas marcadas y distancia o tipo de cada muñeco
    const{E}=J;g.strokeStyle='#fde047';g.lineWidth=1;
    for(const[x,y]of E.mapa.marcas)g.strokeRect(x*T+2.5,y*T+2.5,19,19);
    g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.strokeStyle='#000';
    for(const l of E.mapa.letreros){g.font=`800 ${l.p?6:10}px system-ui,sans-serif`;g.lineWidth=l.p?2:3;
      const x=(l.x+.5)*T,y=(l.y+.5)*T+3,s=l.tipo?TIPO_ES[l.tipo]:l.s;g.strokeText(s,x,y);g.fillStyle=l.tipo?TCOL[l.tipo]||'#fff':'#fff';g.fillText(s,x,y)}
  }
  function escalera(g,x,y){   // escalera dibujada (bajando hacia el interior)
    g.fillStyle='#1e1b17';g.fillRect(x+3,y+3,18,18);
    for(let i=0;i<4;i++){g.fillStyle=['#a8a29e','#8a8580','#6b6661','#4b4743'][i];g.fillRect(x+4+i,y+4+i*4,16-i*2,3)}
    g.strokeStyle='#fbbf24';g.lineWidth=1;g.strokeRect(x+2.5,y+2.5,19,19);
  }
  function pokemon(g,u,v,dt){
    v.at+=dt;v.flash=Math.max(0,v.flash-dt);
    const R=GolpesMD.reaccion(v,dt);v.emp=R?[R.x,R.y]:[0,0];const x=(v.x+v.ox+.5)*T+(R?R.x:0)+GolpesMD.vibra(J,u.uid)/(J.z||4),y=(v.y+v.oy+.5)*T+(R?R.y:0);   // R = empujón y parpadeo de un súper eficaz
    g.globalAlpha=v.alfa;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+5,7,3,0,0,Math.PI*2);g.fill();
    if(u.bando==='eq'){g.strokeStyle=u.lider?'#fbbf24':'#38bdf8';g.lineWidth=1;g.beginPath();g.ellipse(x,y+5,9,4,0,0,Math.PI*2);g.stroke()}
    const sp=J.sp[v.forma||u.id],bucle=v.anim==='Idle'||v.anim==='Walk';
    let f=sp&&SpritesMD.fotograma(sp,v.anim,v.dir,v.at,bucle);
    if(f&&f.fin&&!bucle)f=SpritesMD.fotograma(sp,'Idle',v.dir,v.at,true);
    if(f&&R&&R.blanco)f=GolpesMD.silueta(f);
    if(f&&u.jefe&&u.bando==='enem'){   // el jefe se ve más grande y con aura
      const k=1.5,a=.35+Math.sin(v.at*3)*.15;g.save();g.globalAlpha=v.alfa*a;g.fillStyle='#86efac';g.beginPath();g.ellipse(x,y+5,14,6,0,0,7);g.fill();g.restore();
      g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw*k/2),Math.round(y+4-f.fh*k/2-f.fh*(k-1)/3),f.fw*k,f.fh*k);
      if(v.flash>0){g.globalAlpha=v.alfa*Math.min(1,v.flash*4)*.6;g.globalCompositeOperation='lighter';g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw*k/2),Math.round(y+4-f.fh*k/2-f.fh*(k-1)/3),f.fw*k,f.fh*k);g.globalCompositeOperation='source-over'}}
    else if(f){g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh);
      if(v.flash>0){g.globalAlpha=v.alfa*Math.min(1,v.flash*4)*.6;g.globalCompositeOperation='lighter';g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(x-f.fw/2),Math.round(y-f.fh/2),f.fw,f.fh);g.globalCompositeOperation='source-over'}}
    else{   // sin sprite de PMDCollab: el de la PokéAPI
      const id=v.forma||u.id;let im=J.fallback[id];if(!im){im=J.fallback[id]=new Image();im.src=SPR+id+'.png'}
      if(im.complete&&im.naturalWidth)g.drawImage(im,x-16,y-22,32,32);else{g.fillStyle=TCOL[u.tipos[0]]||'#fff';g.beginPath();g.arc(x,y-2,7,0,Math.PI*2);g.fill()}}
    if(J.E.maz.mundo&&u.bando==='enem'){const p=Math.max(0,Math.min(1,v.hp/u.st.hp)),y0=Math.round(y-20);g.fillStyle='#0f172a';g.fillRect(x-9,y0,18,3);g.fillStyle=p<.25?'#ef4444':p<.5?'#fbbf24':'#4ade80';g.fillRect(x-8,y0+1,Math.round(16*p),1)}
    // flecha de dirección del líder
    if(u.lider&&!v.muerto){const[dx,dy]=MotorMD.DIRS[v.dir],ax=x+dx*11,ay=y+4+dy*7,an=Math.atan2(dy,dx);
      g.fillStyle='#fbbf24';g.beginPath();g.moveTo(ax+Math.cos(an)*3,ay+Math.sin(an)*3);g.lineTo(ax+Math.cos(an+2.4)*3,ay+Math.sin(an+2.4)*3);g.lineTo(ax+Math.cos(an-2.4)*3,ay+Math.sin(an-2.4)*3);g.fill()}
    g.globalAlpha=1;
  }
  function efecto(g,f,dt){
    f.t+=dt;if(f.t<0)return;const p=Math.min(1,f.t/f.dur),c=x=>(x+.5)*T;
    g.save();
    if(f.k==='proyectil'){const x=c(f.x0)+(c(f.x1)-c(f.x0))*p,y=c(f.y0)+(c(f.y1)-c(f.y0))*p-4;
      g.fillStyle=f.c;g.globalAlpha=.35;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.arc(x,y,3,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,1.3,0,7);g.fill()}
    else if(f.k==='rayo'){const a=p<.25?p/.25:1-(p-.25)/.75;g.globalAlpha=a;g.strokeStyle=f.c;g.lineCap='round';g.lineWidth=7;
      g.beginPath();g.moveTo(c(f.x0),c(f.y0)-4);g.lineTo(c(f.x1),c(f.y1)-4);g.stroke();g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke()}
    else if(f.k==='sala'){g.globalAlpha=1-p;g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.arc(c(f.x0),c(f.y0),6+p*110,0,7);g.stroke()}
    else if(f.k==='yo'){g.globalAlpha=1-p;g.fillStyle=f.c;for(let i=0;i<6;i++){const an=i/6*Math.PI*2+p*3,r=10;g.fillRect(c(f.x0)+Math.cos(an)*r-1.5,c(f.y0)-p*14+Math.sin(an)*r*.5-1.5,3,3)}}
    else if(f.k==='lanza'){const x=c(f.x0)+(c(f.x1)-c(f.x0))*p,y=c(f.y0)+(c(f.y1)-c(f.y0))*p-6-Math.sin(p*Math.PI)*10;
      const m=g.getTransform();g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.font=`${Math.round(11*m.a)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(f.ic,m.a*x+m.e,m.d*y+m.f)}
    else if(f.k==='anim'){const c2=x=>(x+.5)*T;f.a.dibuja(g,{...f,x0:c2(f.x0),y0:c2(f.y0),x1:c2(f.x1),y1:c2(f.y1),objs:f.objs.map(([x,y])=>[c2(x),c2(y)])},f.t)}
    else if(f.k==='muro'){   // trocitos de piedra que saltan al chocar con la pared
      for(let i=0;i<8;i++){const r=k=>{const s=Math.sin((i+1)*k)*43758.5;return s-Math.floor(s)},lx=(r(12.9)-.5)*26,ly=(r(78.2)-.5)*14,v=8+r(37.7)*10;
        const x=Math.round(c(f.x0)+lx*(.3+p)-f.dx*v*p),y=Math.round(c(f.y0)-4+ly*(.3+p)-f.dy*v*p-10*p+22*p*p),n=p<.6?2:1;
        g.fillStyle='#2b2724';g.fillRect(x-1,y-1,n+2,n+2);g.fillStyle=i%3?'#a8a29e':'#e7e5e4';g.fillRect(x,y,n,n)}}
    else if(f.k==='energia')GolpesMD.energia(g,f,c(f.x0),c(f.y0));
    else if(f.k==='impacto')GolpesMD.impacto(g,f,c(f.x0),c(f.y0));
    else if(f.k==='golpe'){g.globalAlpha=1-p;g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.arc(c(f.x0),c(f.y0)-2,4+p*10,0,7);g.stroke()}
    g.restore();
  }
  function minimapa(g,cv,dpr){
    const{E}=J,{ancho:W,alto:H,c,sala}=E.mapa,s=Math.max(2,Math.floor(cv.width*.3/W)),ox=8*dpr,oy=8*dpr;
    g.globalAlpha=.75;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!E.vistos[i]||c[i]===0)continue;g.fillStyle=c[i]===2?'#38bdf8':'#c7d2fe';g.fillRect(ox+x*s,oy+y*s,s,s)}
    g.fillStyle='#c084fc';for(const t of E.trampas)if(J.trampas.has(t.x+','+t.y))g.fillRect(ox+t.x*s,oy+t.y*s,s,s);
    g.fillStyle='#22d3ee';for(const o of E.objetos)if(E.vistos[o.y*W+o.x])g.fillRect(ox+o.x*s+s/4,oy+o.y*s+s/4,Math.max(1,s/2),Math.max(1,s/2));
    const es=E.mapa.escalera;if(E.vistos[es.y*W+es.x]){g.fillStyle='#fbbf24';g.fillRect(ox+es.x*s-1,oy+es.y*s-1,s+2,s+2)}
    const L=MotorMD.lider(E),sl=sala[L.y*W+L.x];
    for(const u of MotorMD.vivos(E)){
      const ve=u.bando==='eq'||(u.bando==='cliente'&&E.vistos[u.y*W+u.x])||(sl>=0&&sala[u.y*W+u.x]===sl)||Math.max(Math.abs(u.x-L.x),Math.abs(u.y-L.y))<=2;if(!ve)continue;
      g.fillStyle=u.lider?'#fde047':u.bando==='eq'?'#4ade80':u.bando==='cliente'?'#a3e635':'#ef4444';g.fillRect(ox+u.x*s-1,oy+u.y*s-1,s+2,s+2)}
    g.globalAlpha=1;
  }

  // ---------- Fin de la expedición ----------
  async function fin(E){
    if(!J||J.fin)return;J.fin=true;salirJuego();
    if(E.maz.mundo){J=null;pantallaBase();return}   // en el Mundo de Pruebas no se guarda nada
    const antes={};for(const p of partida.pokes)antes[p.uid]=p.nivel;
    for(const u of[...E.equipo,...E.reclutados])if(u.orig)MotorMD.restaura(E,u);   // deshace Transformación y Mimético
    for(const u of E.equipo)if(u.guid!=null){const p=pokeDe(u.guid);if(p){p.nivel=u.nivel;p.xp=u.xp;p.movs=u.movs.map(m=>m.key);p.usos={...(p.usos||{}),...Object.fromEntries(u.movs.map(m=>[m.key,m.usos]))}}}
    const nuevos=[];
    for(const u of E.reclutados){const p={uid:partida.sigUid++,id:u.id,nivel:u.nivel,xp:u.xp,movs:u.movs.map(m=>m.key),usos:Object.fromEntries(u.movs.filter(m=>m.usos).map(m=>[m.key,m.usos]))};partida.pokes.push(p);nuevos.push(p)}
    partida.mochila=E.fin==='derrota'?[]:E.mochila.slice();
    if(E.fin!=='derrota')partida.dinero+=E.dinero;
    const cumplidas=E.fin==='derrota'?[]:E.misiones.filter(m=>m.hecho),G=partida.gremio,rAntes=rango(G.puntos).n;
    for(const m of cumplidas){const p=m.premio;partida.dinero+=p.dinero;G.puntos+=p.puntos;G.hechas++;
      if(p.obj)(partida.mochila.length<MOCHILA_MAX?partida.mochila:partida.almacen).push(p.obj);
      G.activas=G.activas.filter(x=>x.id!==m.id)}
    const rNuevo=rango(G.puntos).n;
    if(E.fin==='victoria')partida.completadas[E.maz.id]=(partida.completadas[E.maz.id]||0)+1;
    await guardar();
    limpiar();
    const t={victoria:['🎉 ¡Has superado '+E.maz.nombre+'!','#4ade80'],derrota:['😵 Tu líder se ha debilitado','#f87171'],abandono:['🏳️ Has abandonado la expedición','#fbbf24']}[E.fin]||['Fin','#fff'];
    const c=h('div','max-width:640px;margin:10px auto');
    c.innerHTML=`<h2 style="color:${t[1]};text-align:center">${esc(t[0])}</h2><p style="text-align:center;opacity:.85">Llegaste al piso ${E.piso} de ${E.maz.pisos}.${E.fin!=='victoria'?' Conservas la experiencia y los Pokémon reclutados.':''}${E.fin==='derrota'&&E.mochila.length?' Has perdido los objetos de la mochila.':''}</p>
      <p style="text-align:center;font-weight:700">${E.dinero?(E.fin==='derrota'?`💸 Has perdido los ${E.dinero} Poké que recogiste.`:`💰 +${E.dinero} Poké (ahora tienes ${partida.dinero})`):''}</p>
      ${cumplidas.length?`<div class="md-caja"><b>📋 Misiones cumplidas</b>${cumplidas.map(m=>`<div style="margin-top:6px">${textoMision(m)}</div>`).join('')}${rNuevo!==rAntes?`<div style="margin-top:8px;font-weight:800;color:#fde047">🎖️ ¡Tu equipo sube a rango ${rNuevo}!</div>`:''}</div>`:''}
      <div class="md-caja"><b>Equipo</b><div class="md-grid">${partida.equipo.map(pokeDe).filter(Boolean).map(p=>`<div class="md-card" style="cursor:default">${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${antes[p.uid]??p.nivel}${p.nivel>(antes[p.uid]??p.nivel)?` → <b style="color:#4ade80">${p.nivel}</b>`:''}</small></div>`).join('')}</div></div>
      ${nuevos.length?`<div class="md-caja"><b>¡Nuevos Pokémon en tu box!</b><div class="md-grid">${nuevos.map(p=>`<div class="md-card" style="cursor:default">${retrato(p.id,56)}<div>${esc(nm(p.id))}</div><small>Nv ${p.nivel}</small></div>`).join('')}</div></div>`:''}`;
    const b=h('button','padding:10px 20px;display:block;margin:10px auto','🏠 Volver a la base');b.onclick=pantallaBase;c.append(b);cont.append(c);J=null;
  }

  function abrir(c,s){cont=c;salir=()=>{salirJuego();J=null;s()};estilo();if(J&&J.activo)return;partida=null;pantallaBase()}
  return{abrir};
})();
