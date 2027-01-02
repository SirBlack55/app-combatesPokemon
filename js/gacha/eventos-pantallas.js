// PANTALLAS DE EVENTOS del gacha: la lista por tipo, las fases de cada uno, sus misiones, la elección de equipo y el combate.
// El combate usa el simulador: monta las cartas como Pokémon temporales (TY['ev-...']), cambia a su pantalla,
// y al terminar (gancho alTerminarCombate) vuelve aquí, da el premio y guarda.
// Cada evento puede tener misiones propias (el botón solo sale si Eventos.tieneMisiones(ev)). Un rival puede llevar hpMult (vida ×N, jefes) y tr (se transforma, pero no siempre).
// De los tuyos solo se transforman las Cartas Mega, Giga y Tera: cartas-tr.js dice qué puede hacer cada una.
// Necesita: eventos.js + eventos-datos.js, piezas.js, cartas.js y caja-pantallas.js; js/modos/gacha.js le pasa sus funciones (X). Estilos: css/gacha.css.
const GachaEventos=(()=>{
  const{ic,esc,obj,premios,carta,cartel,barra,ventana,avisa,suena,tipo,sello,trClase,trColor}=Piezas,{rz}=Cartas;
  const DIB_TIPO={farmeo:'<i class="gc-ob" style="--x:3;--y:3;--z:1"></i>',historia:ic('datos'),desafio:ic('eventos')};
  function crear(X){
    const P=()=>X.partida(),C=()=>X.cue(),hoy=()=>X.hoy(),busca=id=>EVENTOS.find(e=>e.id===id),F=GachaCaja.filtro();F.orden='nivel';
    let tipoActual='farmeo',combate=null;const ultimo={};   // el último equipo que se llevó a cada fase
    const pide=(n,s,p)=>n+' '+(n===1?s:p);

    // ---------- Los eventos ----------
    function abrir(v){
      if(v)tipoActual=v;else if(!EVENTOS.some(e=>e.tipo===tipoActual))tipoActual='farmeo';const L=EVENTOS.filter(e=>e.tipo===tipoActual),T=Eventos.TIPOS;
      const pend=e=>Eventos.tieneMisiones(e)?Eventos.misionesPendientes(P(),e,hoy()):0;
      X.pon({t:'Eventos',c:'eventos',n:'eventos',h:`<div class="gc-pes ev">${Object.entries(T).map(([k,t])=>{const n=EVENTOS.filter(e=>e.tipo===k).reduce((s,e)=>s+pend(e),0);return`<button data-k="tipo:${k}" aria-pressed="${k===tipoActual}">${DIB_TIPO[k]||''}<span>${t.nombre}</span>${n?`<u>${n}</u>`:''}</button>`}).join('')}</div>
        <div class="gc-lis"><p class="gc-sub">${esc(T[tipoActual].desc)}</p>${L.map(e=>{const dis=Eventos.disponible(e,hoy()),n=e.fases.length,V=e.fases.filter(f=>(Eventos.estado(P(),e,hoy()).victorias[f.id]||0)>0).length,r=e.fases[n-1].rivales.map(x=>x.esp);
          return cartel({t:e.nombre.replace(/^Jefe de prueba: /,'Jefe: '),s:dis?n>1?`${V} de ${n} fases superadas`:V?'Superado':'Sin superar':'Abre: '+Eventos.diasTexto(e),ids:r,k:'evento:'+e.id,c:dis?'':'cerrado',aviso:pend(e)||'',cinta:!dis?'Cerrado':e.fases.some(f=>f.rivales.some(x=>x.hpMult>1))?'Jefe':''})}).join('')||`<div class="gc-nada">${ic('eventos',4)}<h3>Todavía no hay ninguno</h3><p>${esc(tipoActual==='historia'?'Los de historia llegarán con las celebraciones.':'Vuelve pronto.')}</p></div>`}</div>`,
        k:{tipo:v=>abrir(v),evento:v=>evento(v)}});
    }

    // ---------- Un evento y sus fases ----------
    const cuanto=d=>d.min===d.max?d.min:d.min+'-'+d.max,cosas=f=>`<span class="gc-prs">${(f.drop||[]).map(d=>`<span class="gc-pr" title="${esc(objetoNombre(d.o))}">${obj(d.o)}<b>${cuanto(d)}</b>${(d.prob??1)<1?`<small>${Math.round(d.prob*100)} %</small>`:''}</span>`).join('')}</span>`;
    const marca=tr=>tr?`<i class="t" title="${esc(CartaTr.corto(tr))}">${sello(tr)}</i>`:'';
    const rival=r=>`<span class="gc-riv ${trClase(r.tr)}" style="${Piezas.tono(Cartas.tipos(r.esp)[0])}${trColor(r.tr)}"><span class="f">${Equipos.cara(r.esp)}</span><b>Nv ${r.nivel}</b>${marca(r.tr)}${r.hpMult>1?`<em>Vida ×${r.hpMult}</em>`:''}</span>`;
    function evento(v,volver){
      const ev=typeof v==='string'?busca(v):v;if(!ev)return abrir();tipoActual=ev.tipo;const dis=Eventos.disponible(ev,hoy()),pend=Eventos.tieneMisiones(ev)?Eventos.misionesPendientes(P(),ev,hoy()):0;
      X.pon({t:esc(ev.nombre.replace(/^Jefe de prueba: /,'Jefe: ')),c:'fases',n:'eventos',atras:()=>abrir(),h:`<div class="gc-lis"><p class="gc-sub">${esc(ev.desc)}</p>${dis?'':`<p class="gc-nota mal">Hoy está cerrado. Abre: ${Eventos.diasTexto(ev)}</p>`}
        ${Eventos.tieneMisiones(ev)?`<button class="rel ${pend?'oro':'azul'} gc-an" data-k="misiones">${ic('misiones')} Misiones del evento${pend?` · ${pend} por reclamar`:''}</button>`:''}
        ${ev.fases.map((f,i)=>{const lock=!Eventos.desbloqueada(P(),ev,i,hoy()),rest=Eventos.intentosRestantes(P(),ev,f,hoy()),vic=Eventos.estado(P(),ev,hoy()).victorias[f.id]||0;
          return`<section class="gc-fase ${lock?'lock':''}"><header><i>${'<b></b>'.repeat(i+1)}</i><h3>${esc(f.nombre)}</h3>${vic?`<span class="hecho">${Piezas.uno('si','#7dff6a')} Superada</span>`:lock?`<span>${ic('candado',1)} Supera la anterior</span>`:''}</header>
            <div class="r">${f.rivales.map(rival).join('')}</div>${f.rivales.filter(r=>r.tr).map(r=>`<p class="gc-trs">${esc(CartaTr.avisa(r.esp,r.tr))}</p>`).join('')}<div class="p"><small>Premios</small>${cosas(f)}${!vic&&f.primera?`<small>La primera vez</small>${premios(f.primera)}`:''}</div>
            <div class="b"><p>${f.equipo===1?'Va una carta':`Hasta ${f.equipo} cartas`}<br>${f.intentosDia==null?'Sin límite de intentos':rest?`Quedan ${rest} de ${f.intentosDia} hoy`:'Vuelve mañana'}</p><button class="rel ${lock||!dis||rest<=0?'no':'oro'}" data-k="equipo:${i}"${lock||!dis||rest<=0?' disabled':''}>¡Combatir!</button></div></section>`}).join('')}</div>`,
        k:{misiones:()=>misionesEv(ev),equipo:i=>equipo(ev,ev.fases[+i])}});
    }

    // ---------- Misiones del evento ----------
    function misionesEv(ev){
      const p=()=>Eventos.misionesPendientes(P(),ev,hoy()),n=p(),da=async f=>{const r=f();if(!r)return;await X.guardar();suena('moneda');misionesEv(ev);avisa('Recibes '+premios(r))};
      X.pon({t:'Misiones del evento',c:'misiones',n:'eventos',atras:()=>evento(ev),h:`<div class="gc-lis">${n>1?`<button class="rel oro gc-tod" data-k="todas">Reclamar las ${n}</button>`:''}${Eventos.misiones(ev).map(m=>{const v=Eventos.progresoMision(P(),ev,m,hoy()),ok=v>=m.meta,ya=Eventos.misionReclamada(P(),ev,m,hoy());
        return`<div class="gc-mis ${ya?'ya':ok?'ok':''}"><div><b>${esc(m.nombre)}</b><small>${esc(m.desc)}</small>${barra(v,m.meta)}<em>${v} de ${m.meta}</em></div><div class="tal">${premios(m.premio)}${ya?`<span class="hecho">${Piezas.uno('si','#7dff6a')} Hecha</span>`:ok?`<button class="rel oro" data-k="una:${m.id}">Reclamar</button>`:''}</div></div>`}).join('')}<p class="gc-nota">Se hacen una sola vez.</p></div>`,
        k:{todas:()=>da(()=>Eventos.reclamarMisiones(P(),ev,hoy())),una:id=>da(()=>Eventos.reclamarMision(P(),ev,id,hoy()))}});
    }

    // ---------- Elegir equipo ----------
    function equipo(ev,f){
      if(!P().box.length){ventana({t:'No tienes a nadie',h:'<p>Consigue tus primeros Pokémon en las máquinas.</p>',b:[['ir','Ir a las máquinas','oro']]}).then(v=>v&&C()&&document.querySelector('.gc-nav [data-n=maquina]').click());return}
      const clave=ev.id+'/'+f.id,max=f.equipo;let ids=(ultimo[clave]||[]).filter(id=>P().box.some(c=>c.id===id)).slice(0,max);
      X.pon({t:esc(f.nombre),c:'equipo',n:'eventos',solo:true,atras:()=>evento(ev),h:`<div class="gc-frente"><div class="r">${f.rivales.map(rival).join('')}</div><b>VS</b><div class="m"></div></div><div class="gc-cj">${GachaCaja.barraFiltros(F)}<div class="gc-lis"><div class="gc-g"></div></div></div><footer class="gc-pie"><button class="rel azul" data-k="solo"><b>Elegir por mí</b></button><button class="rel oro" data-k="ya"><b>¡Combatir!</b></button></footer>`,
        k:{carta:id=>{const i=ids.indexOf(id);if(i>=0)ids.splice(i,1);else if(ids.length<max)ids.push(id);else if(max===1)ids=[id];else{suena('nada');avisa(`Solo caben ${max}. Toca a uno de arriba para quitarlo`,'mal');return}upd()},filtros:()=>GachaCaja.ventanaFiltros(F,()=>{lista();const b=C().querySelector('.gc-ord');b.classList.toggle('hay',!!GachaCaja.hayFiltro(F))}),
          solo:()=>{ids=[...P().box].sort((a,b)=>b.nivel-a.nivel||Cartas.fuerza(b)-Cartas.fuerza(a)).slice(0,max).map(c=>c.id);upd()},ya:()=>{if(!ids.length){suena('nada');avisa('Elige al menos una carta','mal');return}ultimo[clave]=[...ids];combatir(ev,f,ids.map(id=>P().box.find(c=>c.id===id)))}}});
      const M=C().querySelector('.gc-frente .m'),Gr=C().querySelector('.gc-g'),i=C().querySelector('.gc-bus input');
      const lista=()=>{Gr.innerHTML=GachaCaja.aplica(P().box,F,P()).map(c=>carta(c,{k:'carta:'+c.id,c:ids.includes(c.id)?'sel':''})).join('')};
      const upd=()=>{M.innerHTML=Array.from({length:max},(_,j)=>{const c=P().box.find(x=>x.id===ids[j]);return c?`<button class="gc-riv mio ${trClase(c.tr)}" data-k="carta:${c.id}" style="${Piezas.tono(Cartas.tipos(c.especieId)[0])}${trColor(c.tr)}" aria-label="Quitar a ${esc(Cartas.nombre(c.especieId))}"><span class="f">${Equipos.cara(c.especieId)}</span><b>Nv ${c.nivel}</b>${marca(c.tr)}</button>`:`<span class="gc-riv vacio">${Pixel.ic('mas','#8b7cc0')}</span>`}).join('');
        for(const e of Gr.children)e.classList.toggle('sel',ids.includes(e.dataset.k.slice(6)));const b=C().querySelector('[data-k=ya]');b.classList.toggle('oro',!!ids.length);b.classList.toggle('no',!ids.length)};
      i.oninput=()=>{F.busca=i.value.trim();lista()};i.onkeydown=e=>{if(e.key==='Enter')i.blur()};F.busca='';i.value='';lista();upd();
    }

    // ---------- Combate ----------
    // Convierte una carta (o un rival) en un Pokémon temporal del simulador y devuelve su casilla de equipo {t,s}.
    async function montar(key,esp,nivel,ivs,natKey,arq,hpMult=1,hab=null,obj_=null){
      const e=await Cartas.datosEsp(esp),kit=await Cartas.kitDe({especieId:esp,arquetipo:arq}),nm=Cartas.nombre(esp),
        st=Eventos.estadisticas(e.stats,ivs,nivel,Guardado.NATURALEZAS[natKey]),pool=kit.length?kit.slice(0,4):[N0],fi=new Image();
      fi.src=SPR+esp+'.png';
      TY[key]={n:nm,e:'',c:[TCOL[e.tipos[0]],'#fff','#334155'],st,H:Eventos.vidaCombate(st.hp,hpMult),types:e.tipos,pool,
        ds:pool.map((_,i)=>i),api:1,learn:null,sg:pool.length,img:fi.src,fi,bi:new Image()};
      return{t:key,s:pool.map((_,i)=>i),hab,obj:obj_};
    }
    async function combatir(ev,f,cartas){
      if(!Eventos.gastarIntento(P(),ev,f,hoy())){evento(ev);return}
      await X.guardar();
      X.pon({t:esc(f.nombre),c:'espera',n:'eventos',solo:true,atras:()=>{},h:`<div class="gc-frente gr"><div class="r">${f.rivales.map(rival).join('')}</div><b>VS</b><div class="m">${cartas.map(c=>rival({esp:c.especieId,nivel:c.nivel,tr:c.tr})).join('')}</div></div><div class="gc-car-g">${Maquina.icono('SSR',17,3)}<p>Preparando el combate…</p></div>`});
      try{
        const mios=[],riv=[];
        for(let i=0;i<cartas.length;i++){const c=cartas[i];mios.push({...await montar('ev-m'+i,c.especieId,c.nivel,c.ivs,c.naturaleza,c.arquetipo,1,c.habilidad||null,c.objeto||null),...CartaTr.casilla(c.tr),cid:c.id})}
        for(let i=0;i<f.rivales.length;i++){const r=f.rivales[i];riv.push({...await montar('ev-r'+i,r.esp,r.nivel,Eventos.IVS_RIVAL,null,r.arq,r.hpMult||1,r.hab||null,r.obj||null),...CartaTr.casillaRival(r.tr)})}
        await Promise.all([...cartas.map(c=>[c.especieId,c.tr]),...f.rivales.map(r=>[r.esp,r.tr])].flatMap(([id,tr])=>{const d=CartaTr.dato(id,tr);return d&&d.forma&&!d.cuando?[cargaForma(d.forma),cargaForma(id)]:[]})).catch(()=>{});   // su otra forma, ya bajada
        const claves=new Set([...mios,...riv].map(x=>x.t));
        combate={ev,f,claves,ids:cartas.map(c=>c.id)};TM=[mios,riv];
        alTerminarCombate=w=>{
          if(!combate||document.body.dataset.modo!=='simulador'||!team[0].some(u=>claves.has(u.t)))return;   // no es nuestro combate
          const vic=w===0;
          $('#ban').innerHTML=`${vic?'🏆<br>¡Victoria!':'💀<br>Derrota'}<div style="margin-top:10px"><button id="evfin">Continuar</button></div>`;
          $('#evfin').onclick=()=>terminar(vic);
        };
        $('#rs').style.display='none';
        irA('simulador');start();
      }catch(e){
        combate=null;console.warn('evento:',e);
        // el intento ya está gastado: se devuelve si el fallo fue al preparar (nunca llegó a empezar el combate)
        const E=Eventos.estado(P(),ev,hoy());E.intentos[f.id]=Math.max(0,(E.intentos[f.id]||0)-1);E.cont.combate=Math.max(0,(E.cont.combate||0)-1);await X.guardar();
        evento(ev);ventana({t:'No se ha podido preparar',h:'<p>No se han podido descargar los ataques. Comprueba la conexión: no has gastado ningún intento.</p>'});
      }
    }
    async function terminar(vic){
      const c=combate;combate=null;alTerminarCombate=null;
      // objetos de un solo uso gastados en el combate: desaparecen de su carta (se lee antes de limpiar el simulador)
      const gastadas=c?team[0].filter(u=>u.objGastado&&u.cid).map(u=>u.cid):[];
      $('#rs').style.display='';
      TM=[[],[]];toSetup();                      // deja el simulador limpio para cuando se use de verdad
      document.body.dataset.modo='gacha';window.scrollTo&&window.scrollTo(0,0);
      if(!c)return;
      const sin=[];if(gastadas.length)for(const k of P().box)if(gastadas.includes(k.id)&&k.objeto){sin.push(`${Cartas.nombre(k.especieId)} ha gastado ${HabCarta.infoObj(k.objeto).n}`);k.objeto=null}
      const i=c.ev.fases.indexOf(c.f),nueva=c.ev.fases[i+1]&&!Eventos.desbloqueada(P(),c.ev,i+1,hoy());let r=null;
      if(vic){r=Eventos.resolver(P(),c.ev,c.f,hoy());X.reg('evento',1)}
      if(vic||sin.length)await X.guardar();
      evento(c.ev);
      const rest=Eventos.intentosRestantes(P(),c.ev,c.f,hoy()),pm=Eventos.tieneMisiones(c.ev)?Eventos.misionesPendientes(P(),c.ev,hoy()):0,E=Object.entries(r&&r.premio||{});
      const v=await ventana({t:vic?'¡Victoria!':'Derrota',c:'premio'+(vic?'':' pierde'),alPoner:()=>{if(vic&&E.length)suena('moneda')},
        h:(vic?`${r.primera&&c.f.primera?'<p>¡Primera vez que superas esta fase!</p>':''}<div class="gc-gana">${E.map(([k,n])=>`<span>${obj(k,2)}<b>${n} × ${esc(objetoNombre(k))}</b></span>`).join('')||'<p>Esta vez no ha caído nada</p>'}</div>${nueva?`<p>Se abre la fase ${esc(c.ev.fases[i+1].nombre)}.</p>`:''}`:'<p>Prueba con cartas de más nivel o con otro equipo.</p>')+(sin.length?`<p class="mal">${sin.map(esc).join('. ')}.</p>`:'')+(pm?`<p>${ic('misiones')} ${pide(pm,'misión del evento por reclamar','misiones del evento por reclamar')}</p>`:''),
        b:[['','Seguir',rest>0?'azul':'oro'],...(rest>0?[['otra',vic?'Otra vez':'Reintentar','oro']]:[])]});
      if(v==='otra'){ultimo[c.ev.id+'/'+c.f.id]=c.ids;vic?combatir(c.ev,c.f,c.ids.map(id=>P().box.find(x=>x.id===id)).filter(Boolean)):equipo(c.ev,c.f)}
    }

    return{abrir,evento};
  }
  return{crear};
})();
