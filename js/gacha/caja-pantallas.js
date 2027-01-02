// LA CAJA DEL GACHA: todas tus cartas, con su orden y sus filtros, y la ficha de cada una (datos, ataques, entrenar, fusión y evolución).
//  · En pantallas anchas la ficha está siempre al lado de la lista; en el móvil ocupa la pantalla.
//  · Lo que se calcula de una carta está en cartas.js; aquí solo se dibuja y se guarda lo que se decide. Lo usa js/modos/gacha.js, que le pasa sus funciones (X).
const GachaCaja=(()=>{
  const{ic,uno,esc,obj,tono,tipo,rareza,carta,estrellas,grande,barra,ventana,pregunta,avisa,suena,genero,chapa}=Piezas,{ST,ORD,rz}=Cartas;
  const ANCHA=matchMedia('(min-width:1100px) and (min-height:521px)');
  const ORDENES={rareza:['Rareza',(a,b)=>ORD.indexOf(rz(b.especieId))-ORD.indexOf(rz(a.especieId))||b.estrellas-a.estrellas||b.nivel-a.nivel||a.especieId-b.especieId],nivel:['Nivel',(a,b)=>b.nivel-a.nivel||a.especieId-b.especieId],
    estrellas:['Estrellas',(a,b)=>b.estrellas-a.estrellas||b.nivel-a.nivel||a.especieId-b.especieId],numero:['Número',(a,b)=>a.especieId-b.especieId||b.nivel-a.nivel],nuevas:['Las últimas',(a,b)=>+b.id.slice(1)-+a.id.slice(1)]};
  const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  // Filtros de cartas: los usan la caja y la elección de equipo de los eventos
  function filtro(){return{orden:'rareza',r:new Set(),t:new Set(),solo:'',busca:''}}
  function aplica(L,F,p){
    return L.filter(c=>(!F.r.size||F.r.has(rz(c.especieId)))&&(!F.t.size||Cartas.tipos(c.especieId).some(t=>F.t.has(t)))&&(!F.busca||llano(Cartas.nombre(c.especieId)).includes(llano(F.busca))||String(c.especieId)===F.busca)
      &&(!F.solo||(F.solo==='evo'?Cartas.puedeEvo(p,c):F.solo==='fus'?c.estrellas<Fusion.MAX_ESTRELLAS&&Cartas.copias(p,c).si.length>0:F.solo==='tr'?!!c.tr:c.bloqueado))).sort(ORDENES[F.orden][1]);
  }
  const hayFiltro=F=>F.r.size||F.t.size||F.solo;
  // La ventana de ordenar y filtrar. Llama a cambia() con cada toque
  function ventanaFiltros(F,cambia){
    const h=()=>`<h4>Ordenar por</h4><div class="gc-chi">${Object.entries(ORDENES).map(([k,[n]])=>`<button data-k="orden:${k}" aria-pressed="${F.orden===k}">${n}</button>`).join('')}</div>
      <h4>Rareza</h4><div class="gc-chi">${ORD.map(r=>`<button class="gc-${r} r" data-k="r:${r}" aria-pressed="${F.r.has(r)}">${r}</button>`).join('')}</div>
      <h4>Enseñar solo</h4><div class="gc-chi">${[['evo','Pueden evolucionar'],['fus','Se pueden fusionar'],['tr','Mega, Giga y Tera'],['blo','Bloqueadas']].map(([k,n])=>`<button data-k="solo:${k}" aria-pressed="${F.solo===k}">${n}</button>`).join('')}</div>
      <h4>Tipo</h4><div class="gc-tis">${Object.keys(Pixel.TONO).map(t=>`<button data-k="t:${t}" aria-pressed="${F.t.has(t)}" style="${tono(t)}"><img alt="" src="${ICO[t]}">${NT[t]}</button>`).join('')}</div>`;
    let V;const rep=()=>{V.querySelector('.gc-vq').innerHTML=h();cambia()},pon=(S,v)=>S.has(v)?S.delete(v):S.add(v);
    return ventana({t:'Ordenar y filtrar',h:h(),b:[['limpia','Quitar filtros'],['si','Listo','oro']],alPoner:v=>V=v,k:{orden:v=>{F.orden=v;rep()},r:v=>{pon(F.r,v);rep()},t:v=>{pon(F.t,v);rep()},solo:v=>{F.solo=F.solo===v?'':v;rep()}}}).then(v=>{if(v==='limpia'){F.r.clear();F.t.clear();F.solo='';cambia()}});
  }
  const barraFiltros=F=>`<div class="gc-her-f"><label class="gc-bus">${Pixel.ic('lupa','#9b8760')}<input type="search" placeholder="Buscar" aria-label="Buscar por nombre o número" value="${esc(F.busca)}" autocomplete="off" spellcheck="false" enterkeyhint="search"></label><button class="rel azul gc-ord ${hayFiltro(F)?'hay':''}" data-k="filtros">${Pixel.ic('filtro')}<span>${ORDENES[F.orden][0]}</span></button></div>`;

  function crear(X){
    const P=()=>X.partida(),C=()=>X.cue(),F=filtro();let act=null,pest='datos',yLista=0,vuelve=null,modoS='stats',subir=1,sel=new Set();
    const busca=id=>P().box.find(c=>c.id===id),visibles=()=>aplica(P().box,F,P());

    // ---------- La lista ----------
    function abre(){
      const an=ANCHA.matches,L=visibles();vuelve=null;if(an&&(!act||!busca(act)))act=(L[0]||P().box[0]||{}).id||null;
      X.pon({t:'Caja',c:'caja'+(an?' doble':''),n:'caja',h:P().box.length?`<div class="gc-cj">${barraFiltros(F)}<div class="gc-lis"></div></div>${an?'<aside class="gc-fic"></aside>':''}`:`<div class="gc-nada">${ic('caja',4)}<h3>Tu caja está vacía</h3><p>Consigue tus primeros Pokémon en las máquinas.</p><button class="rel oro" data-k="ir:maquina">Ir a las máquinas</button></div>`,
        k:{...DE_FICHA,carta:id=>{if(ANCHA.matches&&C().querySelector('.gc-fic')){act=id;sel.clear();subir=1;marca();pinta(true)}else{yLista=C().querySelector('.gc-lis').scrollTop;ficha(id)}},filtros:()=>ventanaFiltros(F,()=>{lista();boton()})}});
      if(!P().box.length)return;lista();C().querySelector('.gc-lis').scrollTop=yLista;
      const i=C().querySelector('.gc-bus input');i.oninput=()=>{F.busca=i.value.trim();lista()};i.onkeydown=e=>{if(e.key==='Enter')i.blur();if(e.key==='Escape'&&i.value){e.stopPropagation();i.value='';i.oninput()}};
      if(an)pinta(true);
    }
    const boton=()=>{const b=C().querySelector('.gc-ord');if(b){b.classList.toggle('hay',!!hayFiltro(F));b.querySelector('span').textContent=ORDENES[F.orden][0]}};
    const LOTE=60;let puestas=0,toda=[];
    function lista(){
      const E=C().querySelector('.gc-lis');if(!E)return;toda=visibles();puestas=0;const n=P().box.length;
      E.innerHTML=`<p class="gc-cta">${toda.length===n?n+(n===1?' carta':' cartas'):`${toda.length} de ${n} cartas`}</p><div class="gc-g"></div>${toda.length?'':'<div class="gc-nada"><h3>Ninguna es así</h3><p>Prueba a quitar algún filtro.</p></div>'}`;
      sigue();E.onscroll=()=>{yLista=E.scrollTop;sigue()};
    }
    // Las cartas se ponen por tandas, hasta que sobran por abajo
    function sigue(){const E=C().querySelector('.gc-lis'),g=E&&E.querySelector('.gc-g');if(!g)return;
      while(puestas<toda.length&&E.scrollTop+E.clientHeight>E.scrollHeight-400||puestas<toda.length&&!puestas){g.insertAdjacentHTML('beforeend',toda.slice(puestas,puestas+=LOTE).map(una).join(''));if(!E.clientHeight)break}}
    const una=c=>carta(c,{k:'carta:'+c.id,c:(c.id===act&&ANCHA.matches?'on ':'')+(Cartas.puedeEvo(P(),c)?'evo':'')});
    const marca=()=>C().querySelectorAll('.gc-lis .gc-c').forEach(e=>e.classList.toggle('on',e.dataset.k==='carta:'+act));

    // ---------- La ficha ----------
    // volver: a dónde se va al cerrarla (nada = a la caja)
    function ficha(id,volver){
      if(!busca(id))return abre();if(act!==id){sel.clear();subir=1}act=id;vuelve=volver||null;if(volver)pest='datos';
      X.pon({t:esc(Cartas.nombre(busca(id).especieId)),c:'ficha',n:'caja',solo:true,atras:volver||abre,h:'<aside class="gc-fic"></aside>',k:DE_FICHA});pinta(true);
    }
    const PEST=[['datos','Datos'],['ataques','Ataques'],['entrenar','Entrenar'],['fusion','Fusión'],['evolucion','Evolución']];
    // de0: es otra carta (la pantalla sube arriba del todo)
    function pinta(de0){
      const c=busca(act),Fi=C().querySelector('.gc-fic');if(!Fi)return;if(!c){Fi.innerHTML='';return}
      const r=rz(c.especieId),n=Cartas.nombre(c.especieId),cu=Fi.querySelector('.gc-cu'),y=cu&&!de0?cu.scrollTop:0,L=visibles(),i=L.findIndex(x=>x.id===c.id),av={evolucion:Cartas.puedeEvo(P(),c),fusion:c.estrellas<Fusion.MAX_ESTRELLAS&&Cartas.copias(P(),c).si.length>0};
      Fi.innerHTML=`<div class="gc-her gc-${r}" style="${tono(Cartas.tipos(c.especieId)[0])}"><div class="im"><i></i><img alt="${esc(n)}"></div>
          <div class="da"><h3>${esc(n)}${c.bloqueado?ic('candado',1):''}${P().companero===c.id?ic('compa',1):''}</h3><div class="ti">${rareza(r)}${Cartas.tipos(c.especieId).map(tipo).join('')}</div><div class="ni"><b>Nv ${c.nivel}</b><span class="es">${estrellas(c.estrellas)}${uno('est','rgba(20,12,40,.45)').repeat(Fusion.MAX_ESTRELLAS-c.estrellas)}</span></div><div class="ar">${ic(c.arquetipo||'fisico')} ${esc(Cartas.nombreArq(c.arquetipo))}${genero(c.genero)}</div></div>${chapa(c.tr)}
          ${!vuelve&&i>=0&&L.length>1?`<button class="ot a" data-k="otra:-1" aria-label="Carta anterior">${Pixel.ic('izq')}</button><button class="ot s" data-k="otra:1" aria-label="Carta siguiente">${Pixel.ic('der')}</button>`:''}</div>
        <div class="gc-pes fi" role="tablist">${PEST.map(([k,t])=>`<button role="tab" data-k="pes:${k}" aria-selected="${k===pest}">${ic(k)}<span>${t}</span>${av[k]?'<u></u>':''}</button>`).join('')}</div><div class="gc-cu"></div>`;
      // Sprite animado (Showdown, hasta la novena generación) a su tamaño; si no existe, el normal
      const im=Fi.querySelector('.im img');im.onerror=()=>{im.onerror=null;im.src=SPR+c.especieId+'.png'};im.src=SPR+'other/showdown/'+c.especieId+'.gif';
      cuerpo(c);const q=Fi.querySelector('.gc-cu');q.scrollTop=y;
    }
    function cuerpo(c){const B=C().querySelector('.gc-cu');if(!B)return;({datos,ataques,entrenar:entrena,fusion,evolucion})[pest](c,B)}
    const DE_FICHA={pes:v=>{pest=v;pinta(true)},otra:d=>{const L=visibles(),i=L.findIndex(x=>x.id===act);if(i<0)return;const n=L[(i+ +d+L.length)%L.length].id;if(C().querySelector('.gc-lis')){act=n;sel.clear();subir=1;marca();pinta(true)}else ficha(n)},
      candado:async()=>{const c=busca(act);c.bloqueado=!c.bloqueado;await X.guardar();pinta();lista();avisa(c.bloqueado?'Bloqueada: no se podrá usar para fusionar':'Desbloqueada')},
      compa:async()=>{const p=P();p.companero=p.companero===act?null:act;await X.guardar();pinta();avisa(p.companero?`${esc(Cartas.nombre(busca(act).especieId))} te acompaña en el inicio`:'Te acompañará tu mejor carta')},
      modo:v=>{modoS=v;pinta()},equipa:()=>equipar(busca(act)),quita:async()=>{const c=busca(act),n=HabCarta.infoObj(c.objeto).n;HabCarta.quitar(P(),c);await X.guardar();pinta();avisa(n+' vuelve con tus objetos')},
      mas:n=>{subir=n==='max'?1e9:Math.max(1,subir+ +n);cuerpo(busca(act))},fija:n=>{subir=+n;cuerpo(busca(act))},sube:()=>subeNivel(busca(act)),dale:v=>{const[k,n]=v.split('/');da(busca(act),k,+n||Infinity)},
      elige:id=>{sel.has(id)?sel.delete(id):sel.add(id);cuerpo(busca(act))},auto:()=>{const c=busca(act);sel.clear();let s=c.estrellas||0;for(const m of Cartas.copias(P(),c).si){if(s>=Fusion.MAX_ESTRELLAS)break;sel.add(m.id);s+=(m.estrellas||0)+1}cuerpo(c)},ninguna:()=>{sel.clear();cuerpo(busca(act))},
      fusiona:()=>fusiona(busca(act)),evo:i=>evoluciona(busca(act),Cartas.evos(busca(act).especieId)[+i])};

    // ---------- Datos ----------
    const EJES=['hp','atk','def','spe','spd','spa'];   // en el sentido del reloj, desde arriba
    // El hexágono, pintado píxel a píxel
    function hexagono(v,max,col,nat={}){
      const W=121,H=113,cx=60.5,cy=56.5,R=48,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),pt=(i,k)=>{const a=(-90+i*60)*Math.PI/180;return[cx+Math.cos(a)*R*k,cy+Math.sin(a)*R*k]};
      const poli=f=>EJES.map((k,i)=>pt(i,f(k,i))),dentro=(p,x,y)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,e]=p[j];if((b>y)!==(e>y)&&x<(c-a)*(y-b)/(e-b)+a)d=!d}return d};
      const lin=(a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.floor(a[0]+(b[0]-a[0])*i/n),Math.floor(a[1]+(b[1]-a[1])*i/n),1,1)},cierra=(p,c)=>p.forEach((q,i)=>lin(q,p[(i+1)%6],c));
      const F0=poli(()=>1),F1=poli(()=>2/3),F2=poli(()=>1/3),D=poli(k=>Math.max(.05,Math.min(1,v[k]/max))),m=Pixel.mez(col,'#1d1530',.42);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!dentro(F0,x+.5,y+.5))continue;g.fillStyle=dentro(D,x+.5,y+.5)?m:dentro(F2,x+.5,y+.5)?'#33284f':dentro(F1,x+.5,y+.5)?'#2c2248':'#251c40';g.fillRect(x,y,1,1)}
      for(let i=0;i<6;i++)lin([cx,cy],pt(i,1),'rgba(196,166,255,.16)');cierra(F1,'#4a3b78');cierra(F2,'#4a3b78');cierra(F0,'#8b7cc0');cierra(D,col);for(const[x,y]of D){g.fillStyle='#ffffff';g.fillRect(Math.floor(x)-1,Math.floor(y)-1,3,3)}
      const E=document.createElement('div');E.className='gc-hex';E.append(cv);E.insertAdjacentHTML('beforeend',EJES.map((k,i)=>`<span class="e${i}"><small>${ST[k]}${nat.u===k?Pixel.ic('sube','#7dff6a'):nat.d===k?Pixel.ic('baja','#ff8a94'):''}</small><b>${v[k]}</b></span>`).join(''));return E;
    }
    const origen=o=>{const m=/^banner:(.+)$/.exec(o||'');if(!m)return o==='prueba'?'carta de prueba':'';const b=[...BANNERS,...CELEBRACIONES.flatMap(c=>c.banners||[])].find(b=>b.id===m[1]);return b?b.nombre:'un banner'};
    function datos(c,B){
      const nat=Guardado.NATURALEZAS[c.naturaleza]||{n:c.naturaleza},iv=modoS==='iv',v=iv?c.ivs:Cartas.stats(c),a=HabCarta.infoHab(c.habilidad),o=c.objeto?HabCarta.infoObj(c.objeto):null,hay=HabCarta.objetosEquipables().some(k=>X.tengo(k)>0);
      B.innerHTML=`${Piezas.panelTr(c.especieId,c.tr)}<section class="gc-pan"><div class="gc-dos-b"><button data-k="modo:stats" aria-pressed="${!iv}">Estadísticas</button><button data-k="modo:iv" aria-pressed="${iv}">IVs</button></div><div class="hx"></div><p class="gc-nota">${iv?'Se sortean al conseguir la carta: de 0 a 31':'A nivel '+c.nivel}</p></section>
        <section class="gc-pan gc-fil2"><div><small>Naturaleza</small><b>${esc(nat.n)}</b><p>${nat.u?`Más ${ST[nat.u].replace(/^A(?=t)/,'a').replace(/^[DV]/,x=>x.toLowerCase())}, menos ${ST[nat.d].replace(/^A(?=t)/,'a').replace(/^[DV]/,x=>x.toLowerCase())}`:'No cambia nada'}</p></div>
          <div><small>Habilidad${c.habSlot==='o'?' oculta':''}</small><b>${esc(a.n)}</b><p>${esc(a.d)}${a.hecho?'':' (todavía sin efecto)'}</p></div>
          <div class="ob">${o?obj(c.objeto,1):''}<div><small>Objeto</small><b>${o?esc(o.n):'Ninguno'}</b>${o?`<p>${esc(o.d)}</p>`:hay?'':'<p>No tienes objetos para equipar</p>'}</div><div class="bs">${hay?`<button class="rel azul" data-k="equipa">${o?'Cambiar':'Equipar'}</button>`:''}${o?'<button class="rel azul" data-k="quita">Quitar</button>':''}</div></div></section>
        <div class="gc-dos-r"><button class="rel azul" data-k="candado" aria-pressed="${!!c.bloqueado}">${ic(c.bloqueado?'candado':'abierto')} ${c.bloqueado?'Desbloquear':'Bloquear'}</button><button class="rel azul" data-k="compa" aria-pressed="${P().companero===c.id}">${P().companero===c.id?ic('compa'):uno('compaV','#c4cdf5')} Compañero</button></div>
        <p class="gc-nota">Conseguida el ${esc(c.obtenidoEn.split('-').reverse().map(Number).join('/'))}${origen(c.origen)?' · '+esc(origen(c.origen)):''}</p>`;
      B.querySelector('.hx').append(hexagono(v,iv?31:Math.max(12,...EJES.map(k=>v[k]))*1.08,iv?'#5fd96a':'#5fb8ff',iv?{}:nat));if(c.tr){X.apoya(B);Piezas.pintaTr(B,X.apoya)}
    }
    async function equipar(c){
      const L=HabCarta.objetosEquipables().filter(k=>X.tengo(k)>0);
      await ventana({t:'Elegir objeto',c:'ancha',b:[],h:`<div class="gc-lis">${L.map(k=>{const x=HabCarta.infoObj(k);return`<button class="gc-obj ${k===c.objeto?'on':''}" data-k="pon:${k}">${obj(k,1)}<div><b>${esc(x.n)}</b><small>${esc(x.d)}</small></div><em>${X.tengo(k)}</em></button>`}).join('')}</div>`,
        k:{pon:async(k,_,cierra)=>{if(k===c.objeto)return cierra('');const r=HabCarta.equipar(P(),c,k);if(!r.ok){avisa(r.motivo,'mal');return}await X.guardar();cierra('');pinta();avisa(`Lleva ${esc(HabCarta.infoObj(k).n)}${r.devuelto?`. ${esc(HabCarta.infoObj(r.devuelto).n)} vuelve con tus objetos`:''}`)}}});
    }

    // ---------- Ataques ----------
    const CAT={phy:'Físico',spe:'Especial',sta:'Estado'},EST={contacto:'Contacto',distancia:'Distancia',area:'Área',utilidad:'Utilidad'};
    const nomAtq=m=>{const a=AtaquesDatos.api(m.key||''),n=a&&(a.names||[]).find(x=>x.language.name==='es');return n?n.name:String(m.n).replace(/-/g,' ')};
    const filaAtq=m=>{const st=m.cat==='sta',d=(l,v)=>`<span><small>${l}</small><b>${v}</b></span>`;
      return`<div class="gc-atq" style="${tono(m.t)}"><img alt="" src="${ICO[m.t]||ICO.normal}"><div class="n"><b>${esc(nomAtq(m))}</b><small>${CAT[m.cat]||''} · ${EST[m.est]||''}${m.u?' · Final':''}</small></div>${st?`<p>${m.ef&&m.ef.d?esc(m.ef.d):'Cambia el combate sin hacer daño'}</p>`:''}<div class="d">${st?'':d('Potencia',Math.round(m.p||0))}${d('Precisión',m.acc?m.acc+' %':'—')}${d('Recarga',(m.cd||0).toFixed(1).replace('.',',')+' s')}</div></div>`};
    function ataques(c,B){
      const k=Cartas.kitListo(c),pon=(h,q=B.querySelector('.gc-atqs'))=>{if(q&&q.isConnected&&act===c.id)q.innerHTML=h};B.innerHTML=`<div class="gc-atqs">${k?k.map(filaAtq).join(''):cargando('Buscando sus ataques…')}</div><p class="gc-nota">Sus ataques dependen de su especie y de que sea ${esc(Cartas.nombreArq(c.arquetipo).toLowerCase())}. Al evolucionar, cambian.</p>`;
      if(!k)Cartas.kitDe(c,(a,t)=>pon(cargando(`Buscando sus ataques… ${a} de ${t}`))).then(k=>pon(k.length?k.map(filaAtq).join(''):'<p>No tiene ataques</p>')).catch(()=>pon('<div class="gc-nada"><h3>No se han podido cargar</h3><p>Comprueba la conexión.</p><button class="rel azul" data-k="pes:ataques">Probar otra vez</button></div>'));
    }

    // ---------- Entrenar ----------
    const CAR=['caramelo-s','caramelo-m','caramelo-l','caramelo-xl'],miles=n=>n.toLocaleString('es');
    function entrena(c,B){
      const g=Cartas.grupoDe(c.especieId),max=Experiencia.NIVEL_MAX,lv=c.nivel,a=Experiencia.xpTotal(g,lv),b=lv<max?Experiencia.xpTotal(g,lv+1):a;
      let h=`<section class="gc-pan gc-niv"><b>Nivel ${lv}</b>${lv<max?`${barra(c.xp-a,b-a,'xp')}<small><span>${miles(c.xp-a)} de ${miles(b-a)}</span><span>Faltan ${miles(b-c.xp)}</span></small>`:'<p>¡Ya no puede subir más!</p>'}</section>`;
      if(lv<max){
        const inv=Object.fromEntries(CAR.map(k=>[k,X.tengo(k)])),tope=Experiencia.nivelPorXp(g,c.xp+CAR.reduce((s,k)=>s+inv[k]*Experiencia.XP_CARAMELO[k],0));
        if(subir>=1e9)subir=Math.max(1,tope-lv);subir=Math.max(1,Math.min(subir,max-lv));
        const ob=lv+subir,plan=Experiencia.planCaramelos(g,c.xp,ob,inv),ok=plan.ok&&Object.keys(plan.usar).length,s0=Cartas.stats(c),s1=Cartas.stats({...c,nivel:ob});
        h+=`<section class="gc-pan gc-sub2"><div class="pa"><button class="rel azul gc-b" data-k="mas:-1" aria-label="Un nivel menos"${subir<=1?' disabled':''}>−</button><span class="${ok?'':'mal'}">Nv ${lv} ${uno('flecha','#ffcb3d')} <b>${ob}</b></span><button class="rel azul gc-b" data-k="mas:1" aria-label="Un nivel más"${ob>=max?' disabled':''}>+</button></div>
          <input type="range" min="1" max="${max-lv}" value="${subir}" aria-label="Niveles que sube">
          <div class="gc-chi">${[1,5,10].map(n=>`<button data-k="fija:${n}" aria-pressed="${subir===n}">+${n}</button>`).join('')}<button data-k="mas:max">Máximo</button></div>
          <div class="us">${ok?Piezas.premios(plan.usar):`<p class="mal">${tope<=lv?'No tienes caramelos para subirlo. Se ganan en el evento Granja de caramelos.':`Con los que tienes llega al nivel ${tope}`}</p>`}</div>
          <div class="gc-sts2">${Object.keys(ST).map(k=>`<span><small>${ST[k]}</small><b>${s1[k]}</b><i>+${s1[k]-s0[k]}</i></span>`).join('')}</div>
          <button class="rel ${ok?'oro':'no'} gc-an" data-k="sube"${ok?'':' disabled'}>Entrenar</button></section>
        <details class="gc-pan"${entrena.ab?' open':''}><summary>Dar caramelos a mano</summary>${CAR.map(k=>`<div class="gc-dar">${obj(k)}<div><b>${esc(objetoNombre(k))}</b><small>${miles(Experiencia.XP_CARAMELO[k])} de experiencia · tienes ${inv[k]}</small></div><button data-k="dale:${k}/1"${inv[k]?'':' disabled'}>1</button><button data-k="dale:${k}/10"${inv[k]?'':' disabled'}>10</button><button data-k="dale:${k}/0"${inv[k]?'':' disabled'}>Todos</button></div>`).join('')}</details>`;
      }
      B.innerHTML=h;const r=B.querySelector('input'),d=B.querySelector('details');if(d)d.ontoggle=()=>entrena.ab=d.open;
      if(r){let v=subir;r.oninput=()=>{subir=v=+r.value;B.querySelector('.pa b').textContent=lv+v};r.onchange=()=>{subir=+r.value;cuerpo(c)};r.style.setProperty('--q',(subir-1)/Math.max(1,max-lv-1))}
    }
    // Lo que pasa al ganar experiencia: guarda, suena y enseña cuánto ha subido
    async function gana(c,xp,usa){const g=Cartas.grupoDe(c.especieId),antes=c.nivel;for(const[k,n]of Object.entries(usa))Cartas.gasta(P(),k,n);c.xp+=xp;c.nivel=Experiencia.nivelPorXp(g,c.xp);
      X.reg('entrenar',1);X.reg('caramelos',Object.values(usa).reduce((a,b)=>a+b,0));subir=1;await X.guardar();pinta();refresca(c);X.dinero();
      if(c.nivel>antes){suena('nivel');avisa(`¡Sube del nivel ${antes} al ${c.nivel}!`);const h=C().querySelector('.gc-her');if(h){h.classList.add('sube');setTimeout(()=>h.classList.remove('sube'),900)}}else avisa(`+${miles(xp)} de experiencia`)}
    function subeNivel(c){const g=Cartas.grupoDe(c.especieId),plan=Experiencia.planCaramelos(g,c.xp,c.nivel+subir,Object.fromEntries(CAR.map(k=>[k,X.tengo(k)])));if(plan.ok&&Object.keys(plan.usar).length)return gana(c,plan.xp,plan.usar)}
    function da(c,k,cant){const g=Cartas.grupoDe(c.especieId),x=Experiencia.XP_CARAMELO[k],falta=Experiencia.xpTotal(g,Experiencia.NIVEL_MAX)-c.xp,n=Math.min(cant,X.tengo(k),Math.ceil(falta/x));if(n>0)return gana(c,n*x,{[k]:n})}   // no gasta de más al llegar al 100
    // La carta de la lista de al lado, al día
    function refresca(c){const e=C().querySelector(`.gc-lis [data-k="carta:${c.id}"]`);if(e)e.outerHTML=una(c)}

    // ---------- Fusión ----------
    function fusion(c,B){
      const MAX=Fusion.MAX_ESTRELLAS,e=c.estrellas||0,{si,no}=Cartas.copias(P(),c);for(const id of[...sel])if(!si.some(m=>m.id===id))sel.delete(id);
      const S=si.filter(m=>sel.has(m.id)),r=S.length?Fusion.resultado(c,S):null,g=r?r.estrellas-e:0,pierde=S.filter(m=>m.nivel>1||m.estrellas);
      let h=`<section class="gc-pan gc-fus"><div class="gr">${uno('est','#ffcb3d',4).repeat(e)}<span>${uno('est','#7dff6a',4).repeat(g)}</span>${uno('est','#3a2f63',4).repeat(Math.max(0,MAX-e-g))}</div><p>${e>=MAX?'¡Ya tiene todas las estrellas!':r?`De ${e} a ${r.estrellas} ${r.estrellas===1?'estrella':'estrellas'}`:'Cada copia que le des le suma una estrella. La copia desaparece.'}</p></section>`;
      if(e<MAX){
        if(!si.length)h+=`<div class="gc-nada"><h3>No tienes copias</h3><p>Sirven las de su misma especie o de una etapa anterior, con el mismo arquetipo${Fusion.generoDecide(c.especieId,EVOLUCIONES)?' y del mismo sexo':''}.</p></div>`;
        else h+=`<div class="gc-chi"><button data-k="auto">Las necesarias</button><button data-k="ninguna"${sel.size?'':' disabled'}>Ninguna</button></div><div class="gc-g">${si.map(m=>carta(m,{k:'elige:'+m.id,c:sel.has(m.id)?'sel':''})).join('')}</div>
          ${r&&(r.perdidas||pierde.length)?`<p class="gc-nota mal">${r.perdidas?`Sobran ${r.perdidas} ${r.perdidas===1?'estrella':'estrellas'}: se pierden. `:''}${pierde.length?`Se pierde el nivel de ${pierde.map(m=>`${esc(Cartas.nombre(m.especieId))} (${m.nivel})`).join(', ')}.`:''}</p>`:''}
          <button class="rel ${r?'oro':'no'} gc-an" data-k="fusiona"${r?'':' disabled'}>${S.length>1?`Fusionar ${S.length} copias`:'Fusionar'}</button>`;
      }
      if(no.length)h+=`<details class="gc-pan"${fusion.ab?' open':''}><summary>De su línea, pero no sirven (${no.length})</summary><div class="gc-g">${no.map(([m,t])=>carta(m,{pie:esc(t),c:'gris'})).join('')}</div></details>`;
      B.innerHTML=h;const d=B.querySelector('details');if(d)d.ontoggle=()=>fusion.ab=d.open;
    }
    async function fusiona(c){
      const S=Cartas.copias(P(),c).si.filter(m=>sel.has(m.id));if(!S.length)return;const r=Fusion.resultado(c,S),n=esc(Cartas.nombre(c.especieId));
      if(S.some(m=>m.nivel>1||m.estrellas||m.objeto||ORD.indexOf(rz(m.especieId))>2)&&!await pregunta(`¿Fusionar en ${n}?`,`${S.length>1?`Desaparecen ${S.length} cartas`:'Desaparece una carta'}, con su nivel, sus IVs y su naturaleza.${S.some(m=>m.objeto)?' Los objetos que llevan vuelven con los tuyos.':''}`,'Fusionar'))return;
      for(const m of S)if(m.objeto)HabCarta.quitar(P(),m);
      c.estrellas=r.estrellas;const ids=new Set(S.map(m=>m.id)),p=P();p.box=p.box.filter(m=>!ids.has(m.id));p.equipo=(p.equipo||[]).filter(x=>!ids.has(x&&x.id||x));if(ids.has(p.companero))p.companero=null;
      X.reg('fusion',1);sel.clear();await X.guardar();suena('nivel');pinta();lista();const h=C().querySelector('.gc-her');if(h){h.classList.add('sube');setTimeout(()=>h.classList.remove('sube'),900)}avisa(`¡${n} tiene ${r.estrellas} ${r.estrellas===1?'estrella':'estrellas'}!`);
    }

    // ---------- Evolución ----------
    function evolucion(c,B){
      const L=Cartas.evos(c.especieId).map((e,i)=>({e,i,s:Cartas.estadoEvo(P(),c,e)})).sort((a,b)=>(b.s.ok-a.s.ok)||(!!a.s.lock-!!b.s.lock));   // primero las que ya se pueden hacer
      B.innerHTML=L.map(({e,i,s})=>`<section class="gc-pan gc-evo ${s.ok?'ok':s.lock?'lock':''}"><div class="de" style="${tono(Cartas.tipos(e.a)[0])}"><span>${grande(c.especieId)}<b>${esc(Cartas.nombre(c.especieId))}</b>${rareza(rz(c.especieId))}</span>${uno('flecha','#ffffff',3)}<span>${grande(e.a)}<b>${esc(Cartas.nombre(e.a))}</b>${rareza(rz(e.a))}</span></div>
        <ul>${s.reqs.map(q=>`<li class="${q.ok?'si':''}">${q.o?obj(q.o):q.ok?uno('si','#7dff6a'):s.lock?ic('candado'):uno('no','#ff8a94')}<b>${esc(q.n)}</b><small>${esc(q.d||'')}</small></li>`).join('')}</ul>${s.lock?'':`<button class="rel ${s.ok?'oro':'no'} gc-an" data-k="evo:${i}"${s.ok?'':' disabled'}>Evolucionar</button>`}</section>`).join('')||`<div class="gc-nada">${ic('evolucion',4)}<h3>No evoluciona más</h3><p>Puede seguir subiendo de nivel y de estrellas.</p></div>`;
      X.apoya(B);
    }
    async function evoluciona(c,e){
      if(!e||!Cartas.estadoEvo(P(),c,e).ok)return;const antes=Cartas.nombre(c.especieId),n=Cartas.nombre(e.a),co=Cartas.costes(e),de=c.especieId;
      if(!await pregunta(`¿Evolucionar a ${esc(n)}?`,`Conserva su nivel, sus estrellas y sus IVs. Sus ataques cambian.${co.length?`<br>Se gasta: ${Piezas.premios(Object.fromEntries(co))}`:''}`,'¡Evolucionar!'))return;
      if(!Cartas.evolucionar(P(),c,e))return;X.reg('evolucion',1);await X.guardar();
      if(Ajustes.valor('gacha-tirada')!=='no')await Maquina.evolucion({de,a:e.a,antes:esc(antes),nombre:esc(n),r:rz(e.a)});
      pest='datos';if(C().querySelector('.gc-lis')){lista();pinta(true)}else ficha(c.id,vuelve);avisa(`¡${esc(antes)} ha evolucionado a ${esc(n)}!`);
    }
    const cargando=t=>`<div class="gc-car-g">${Maquina.icono('SSR',17,2)}<p>${t}</p></div>`;
    ANCHA.addEventListener('change',()=>{const p=C();if(p&&/gc-p-(caja|ficha)/.test(p.className)&&!vuelve)abre()});
    return{abre,ficha};
  }
  return{crear,filtro,aplica,ventanaFiltros,barraFiltros,hayFiltro};
})();
