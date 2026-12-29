// MODO DUELO DE TORRES: pantallas (mazo, partida y resultado) y controles. Las reglas están en js/torres/motor-torres.js y los números en cartas.js.
//  · Se juega arrastrando una carta al campo, o tocando la carta y luego el sitio. En el ordenador, teclas 1-4 para elegir carta y Esc para la pausa.
//  · Guarda en el navegador (torres-v1) la colección, el mazo, las copas y lo demás. Las reglas de todo eso, en js/torres/coleccion-torres.js.
// Va después de los archivos de js/torres/ y antes de ajustes.js.
const ModoTorres=(()=>{
const CLAVE='torres-v1',OP={num:true},K=ColeccionTorres;let c=null,salir=null,G=null,P=null,sel=null,pest='jugar',AB=null;
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(G))}catch(e){}};
function lee(){let g=null;try{g=JSON.parse(localStorage.getItem(CLAVE))}catch(e){}G=K.completa(g);if(!IATorres.NIVEL[G.nivel])G.nivel='normal';guarda()}
const TIPO={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
const suena=(n,...a)=>{try{if(typeof SFX!=='undefined'&&SFX[n])SFX[n](...a)}catch(e){}};
const es=(n,d=0)=>n.toLocaleString('es-ES',{maximumFractionDigits:d,useGrouping:true});
const foto=k=>{const q=CARTA[k];return q.hechizo?`<img class="tr-h" src="${asset('img/tipos/'+q.a+'.png')}" alt="">`:`<em style="${SpritesTorres.retrato(q.id)}"></em>`};
// Una carta. n = nivel que se enseña; mano = en la partida (sin nivel ni progreso)
const cara=(k,o='',n=0,extra='')=>{const q=CARTA[k];return`<button class="tr-c r-${q.r_}${q.hechizo?' he':''}" style="--t:${TC[q.a==='flying'?'poison':q.a]||'#64748b'}" data-k="${k}" ${o}><span class="tr-f">${foto(k)}${n?`<s>Nv ${n}</s>`:''}</span><i>${q.coste}</i><b>${q.n}</b>${extra}</button>`};
// Poké Balls en pixel art (12 x 12): arriba el color de cada una
const BOLA={poke:['#ef4444','#fca5a5','#b91c1c'],super:['#3b82f6','#93c5fd','#1d4ed8'],ultra:['#334155','#fde047','#0f172a'],torneo:['#a855f7','#f0abfc','#6b21a8']};
const bola=t=>{const[a,b,d]=BOLA[t],R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;return`<svg viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true">${R(4,0,6,14,'#0b1220')+R(2,1,10,12,'#0b1220')+R(1,2,12,10,'#0b1220')+R(0,4,14,6,'#0b1220')+R(4,1,6,5,a)+R(2,2,10,4,a)+R(1,4,12,2,a)+R(4,2,3,1,b)+R(3,3,2,2,b)+(t==='ultra'?R(8,1,2,5,b):t==='super'?R(9,2,2,3,'#ef4444'):t==='torneo'?R(9,3,2,2,b):'')+R(10,5,2,1,d)+R(1,8,12,2,'#f8fafc')+R(2,10,10,2,'#f8fafc')+R(4,12,6,1,'#cbd5e1')+R(9,10,3,2,'#cbd5e1')+R(5,5,4,4,'#0b1220')+R(6,6,2,2,'#fff')}</svg>`};
// ---- Pantallas fuera de la partida ----
function inicio(){para();document.body.classList.remove('tr-on');const lista=Object.keys(G.cartas).some(k=>K.puedeSubir(G,k)),y=window.scrollY;
 c.innerHTML=`<div class="tr"><div class="tr-cab"><button data-a="salir">⌂ Modos</button><h2>Duelo de Torres</h2><span class="tr-oro" title="Monedas">● ${es(G.oro)}</span></div>
 ${pest==='jugar'?pJugar():pest==='cartas'?pCartas():pArenas()}
 <div class="tr-nav" role="tablist">${[['jugar','⚔️','Jugar',G.bolas.length],['cartas','🎴','Cartas',lista?'!':0],['arenas','🏆','Arenas',0]].map(([k,i,n,x])=>`<button role="tab" data-p="${k}" aria-selected="${pest===k}">${i} ${n}${x?`<u>${x}</u>`:''}</button>`).join('')}</div></div>`;
 const cv=c.querySelector('canvas.tr-min');if(cv){const f=DibujoTorres.campo(ARENAS[K.arena(G.max)-1].tema);cv.width=288;cv.height=110;cv.getContext('2d').drawImage(f,0,168,288,110,0,0,288,110)}
 window.scrollTo(0,y)}
function pJugar(){const a=K.arena(G.max),A=ARENAS[a-1],B=ARENAS[a],k=B?Math.min(1,(G.copas-A.c)/(B.c-A.c)):1,T=K.CFG.torneo,leg=G.torneo?G.torneo.leg:K.deHoy(),L=CARTA[leg],ab=G.max>=T.copas;
 const grupos={};G.bolas.forEach((b,i)=>{const q=b.t+'|'+b.a+'|'+(b.leg||'');(grupos[q]=grupos[q]||{b,i,n:0}).n++});
 return`<div class="tr-ar"><canvas class="tr-min" aria-hidden="true"></canvas><div><small>Arena ${a}</small><h3>${A.n}</h3><b class="tr-cu">🏆 ${es(G.copas)}</b></div></div>
 <div class="tr-pr" role="img" aria-label="Copas para la siguiente arena"><u style="width:${(k*100).toFixed(0)}%"></u></div><p class="tr-q">${B?`${B.n} a las ${es(B.c)} copas`:'Estás en la última arena.'}</p>
 <button class="tr-ya an" data-a="jugar">¡A luchar!</button><p class="tr-q">Ganar: +${K.CFG.gana} copas y una Poké Ball. Perder: −${K.CFG.pierde} copas, sin bajar de arena.</p>
 <h3>Tus Poké Balls <small>${G.bolas.length||''}</small></h3>${G.bolas.length?`<div class="tr-bs">${Object.values(grupos).map(q=>`<button data-b="${q.i}">${bola(q.b.t)}<b>${K.BOLAS[q.b.t]}</b><small>${q.b.leg?CARTA[q.b.leg].n:ARENAS[q.b.a-1].n}</small>${q.n>1?`<u>x${q.n}</u>`:''}</button>`).join('')}</div>`:'<p class="tr-va">Aún no tienes ninguna. Gana una partida para conseguirla.</p>'}
 <h3>Torneo ${G.torneo?'':'de hoy'}</h3><div class="tr-to${ab?'':' no'}"><em style="${SpritesTorres.retrato(L.id)}"></em><div><b>Torneo de ${L.n}</b><span>${G.torneo?`Vas por la ronda ${G.torneo.ronda} de ${T.rondas}.`:`Gana ${T.rondas} partidas seguidas y te llevas su Poké Ball. ${L.n} sale en el ${T.suerte} % de ellas.`}</span></div>
 ${ab?G.torneo?'<button data-a="torneo">Jugar ronda</button>':`<button data-a="entrar" ${G.oro<T.entrada?'disabled':''}>Entrar · ${T.entrada} monedas</button>`:`<span class="tr-ce">🔒 Se abre a las ${T.copas} copas</span>`}</div>
 <h3>Amistoso</h3><p class="tr-q iz">Para practicar. No da ni quita nada.</p><div class="tr-n" role="group" aria-label="Dificultad">${Object.entries(IATorres.NIVEL).map(([k,n])=>`<button data-n="${k}" aria-pressed="${G.nivel===k}">${n.n}</button>`).join('')}<button data-a="amistoso">Practicar</button></div>
 ${G.g+G.p+G.e?`<p class="tr-q">${G.g} ganadas · ${G.p} perdidas${G.e?' · '+G.e+(G.e>1?' empates':' empate'):''}</p>`:''}`}
const extra=k=>{const q=G.cartas[k],f=K.falta(G,k);if(!f)return'<span class="tr-x ma">Máximo</span>';const ya=q.c>=f.copias;return`<span class="tr-x${ya?' ya':''}"><u style="width:${Math.min(100,q.c/f.copias*100)}%"></u><em>${ya?'▲ ':''}${q.c}/${f.copias}</em></span>`};
const ORD={c:0,r:1,e:2,l:3};
function pCartas(){const m=G.mazo.reduce((a,k)=>a+CARTA[k].coste,0)/8,R=CARTAS.filter(q=>!G.mazo.includes(q.k)).sort((a,b)=>ORD[a.r_]-ORD[b.r_]||a.coste-b.coste),mias=R.filter(q=>G.cartas[q.k]),no=R.filter(q=>!G.cartas[q.k]).sort((a,b)=>a.ar-b.ar),una=k=>cara(k,`aria-pressed="${sel===k}"`,G.cartas[k].n,extra(k));
 return`<h3>Tu mazo <small>Coste medio ${es(m,1)}</small></h3><div class="tr-m">${G.mazo.map(una).join('')}</div>
 <div class="tr-i">${sel?info(sel):'Toca una carta para ver qué hace y subirla de nivel. Para cambiarla, toca una del mazo y otra de tu colección.'}</div>
 <h3>Tu colección <small>${Object.keys(G.cartas).length} de ${CARTAS.length}</small></h3>${mias.length?`<div class="tr-m">${mias.map(q=>una(q.k)).join('')}</div>`:'<p class="tr-va">Todas tus cartas están en el mazo. Las nuevas salen en las Poké Balls.</p>'}
 ${no.length?`<h3>Por conseguir <small>${no.length}</small></h3><div class="tr-m fa">${no.map(q=>cara(q.k,`aria-pressed="${sel===q.k}"`,0,`<span class="tr-x"><em>${q.r_==='l'?'Torneo':'Arena '+q.ar}</em></span>`)).join('')}</div>`:''}`}
function info(k){const q=CARTA[k],t=G.cartas[k],n=t?t.n:1,F=fuerzaNivel(n),f=K.falta(G,k),R=`<span class="ra r-${q.r_}">${RAREZA[q.r_].n}</span>`,v=x=>es(Math.round(x*F)),sig=x=>f?` <span class="mas">→ ${es(Math.round(x*fuerzaNivel(n+1)))}</span>`:'';
 let h;if(q.hechizo)h=`<b>${q.n}</b> · Hechizo de tipo ${TIPO[q.a]} ${R}<br>${q.d}<br>${q.cura?`Cura ${v(q.cura)}${sig(q.cura)}`:`Daño ${v(q.dano)}${sig(q.dano)} (a las torres, ${v(q.dano*q.aTorre)})`}`;
 else{const E=Object.keys(TIPO).filter(t=>tEff(q.a,[t])>1).map(t=>TIPO[t]);h=`<b>${q.n}</b> · ${TORRES_ROL[q.rol].n} · ${q.t.map(t=>TIPO[t]).join('/')} ${R}<br>${q.d}<br>PS ${v(q.vida)}${sig(q.vida)}${q.num>1?' (cada uno)':''}<br>${q.atq} (${TIPO[q.a]}): ${v(q.dano)}${sig(q.dano)} de daño cada ${es(q.cad,1)} s${E.length?'<br>Pega más a: '+E.join(', ')+'.':''}`}
 if(!t)return h+`<br><span class="mas">${q.r_==='l'?'Sale en las Poké Balls de Meseta Añil y, con más suerte, en las de su torneo.':`Sale en las Poké Balls desde ${ARENAS[q.ar-1].n} (arena ${q.ar}).`}</span>`;
 if(!f)return h+'<br><span class="mas">Nivel máximo. Las que te toquen de más se convierten en monedas.</span>';
 const ok=K.puedeSubir(G,k);return h+`<div class="tr-su"><button data-a="sube" ${ok?'':'disabled'}>Subir a Nv ${n+1} · ${f.oro} monedas</button>${ok?'':`<small>${t.c<f.copias?`Te faltan ${f.copias-t.c} repetidas`:'Te faltan monedas'}</small>`}</div>`}
const pc=(P,r)=>P[r]?es(P[r],1)+' %':'—';
function pArenas(){const a=K.arena(G.max);return`<h3>Qué sale en las Poké Balls</h3><p class="tr-q iz">Cada carta se sortea por separado. No hay nada asegurado. Los porcentajes son los de tu arena.</p>
 <table class="tr-tb"><tr><th></th><th>Cartas</th>${Object.keys(RAREZA).map(r=>`<th class="r-${r}">${RAREZA[r].n}</th>`).join('')}</tr>${['poke','super','ultra'].map(t=>{const Q=K.prob(t,a);return`<tr><th>${bola(t)}<span>${K.BOLAS[t]}<small>${K.CFG.tipo[t]} % al ganar</small></span></th><td>${K.CFG.num[t]}</td>${Object.keys(RAREZA).map(r=>`<td>${pc(Q,r)}</td>`).join('')}</tr>`}).join('')}</table>
 ${ARENAS.map((A,i)=>{const L=CARTAS.filter(q=>q.ar===i+1),ab=i<a;return`<div class="tr-ln${ab?'':' no'}"><h3>${i+1}. ${A.n}<small>${ab?i+1===a?'Estás aquí':'Superada':'🔒 '+es(A.c)+' copas'}</small></h3><div class="tr-mi">${L.map(q=>`<span class="r-${q.r_}${G.cartas[q.k]?'':' fa'}" title="${q.n}">${foto(q.k)}</span>`).join('')}</div></div>`}).join('')}`}
function toca(k){if(sel&&sel!==k&&G.cartas[k]&&G.cartas[sel]){const a=G.mazo.indexOf(sel),b=G.mazo.indexOf(k);if((a<0)!==(b<0)){if(a>=0)G.mazo[a]=k;else G.mazo[b]=sel;sel=null;guarda();return inicio()}}sel=sel===k?null:k;inicio()}
// ---- Abrir una Poké Ball: se toca para abrirla y las cartas van saliendo ----
function abreBola(i){const b=G.bolas[i];if(!b||AB)return;const r=K.abre(G,i);guarda();const d=document.createElement('div');d.className='tr-ab';d.setAttribute('role','dialog');d.setAttribute('aria-label','Abrir '+K.BOLAS[b.t]);AB={d,r,fase:0,t:[]};
 d.innerHTML=`<div class="tr-gb">${bola(b.t)}</div><h2>${K.BOLAS[b.t]}</h2><p>${b.leg?'Torneo de '+CARTA[b.leg].n:ARENAS[b.a-1].n}</p><button class="tr-ya" data-a="abrir">Abrir</button>`;c.append(d);d.querySelector('button').focus();suena('clac',.4)}
function sigueBola(){const A=AB;if(!A)return;if(A.fase===2){AB=null;A.d.remove();return inicio()}
 if(A.fase===0){A.fase=1;const mejor=A.r.cartas.reduce((a,q)=>Math.max(a,ORD[CARTA[q.k].r_]),0);A.d.classList.add('abre','m'+mejor);A.d.querySelector('button').remove();suena('carga',mejor/3,400);A.t.push(setTimeout(()=>muestra(A),reducido()?50:800));return}}
const reducido=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function muestra(A){if(AB!==A)return;A.fase=2;A.d.className='tr-ab fin';suena('sale',0,400);const paso=reducido()?0:.16;
 A.d.innerHTML=`<h2>${K.BOLAS[A.r.bola.t]}</h2><div class="tr-m sale">${A.r.cartas.map((q,i)=>`<div style="animation-delay:${i*paso}s">${cara(q.k,'tabindex="-1"',G.cartas[q.k].n,q.nueva?'<span class="tr-x nu"><em>¡Nueva!</em></span>':q.oro?`<span class="tr-x"><em>+${q.oro} monedas</em></span>`:extra(q.k))}</div>`).join('')}</div><p>+${A.r.oro} monedas</p><button class="tr-ya" data-a="abrir">Seguir</button>`;
 A.r.cartas.forEach((q,i)=>A.t.push(setTimeout(()=>{if(AB!==A)return;const r=CARTA[q.k].r_;suena(r==='l'?'tachan':r==='e'?'brillo':q.nueva?'pop':'tic',r==='l'?1:.6,400)},i*paso*1000+80)));A.d.querySelector('.tr-ya').focus()}
// ---- Partida ----
// tipo: 'liga' (copas y Poké Balls), 'torneo' o 'amistoso' (no cuenta)
async function jugar(tipo){sel=null;const yo=P={pausa:true,carga:true,tipo},a=K.arena(G.max),R=tipo==='torneo'?K.rivalTorneo(G):K.rival(tipo==='liga'?G.copas:G.max);
 if(tipo==='amistoso'){R.v=G.nivel;const N=G.mazo.map(k=>G.cartas[k].n);R.nivel=Math.max(1,Math.round(N.reduce((a,b)=>a+b)/8))}
 const leg=tipo==='torneo'&&R.ronda===K.CFG.torneo.rondas?CARTA[G.torneo.leg]:null,reyes=[TORRES_CFG.rey.id,leg?leg.id:TORRES_CFG.rey.id];document.body.classList.add('tr-on');
 c.innerHTML=`<div class="tr-j"><div class="tr-top"><button data-a="pausa" aria-label="Pausa">❚❚</button><span class="tr-co ro" aria-label="Coronas del rival">♛ <b>0</b></span><span class="tr-t">3:00</span><span class="tr-co az" aria-label="Tus coronas">♛ <b>0</b></span></div>
 <div class="tr-campo"><canvas></canvas><div class="tr-v on"><p>Preparando el campo…</p></div></div>
 <div class="tr-bajo"><div class="tr-s"><small>Sigue</small><div></div></div><div class="tr-mano"></div><div class="tr-e" aria-label="Energía"><u></u><b>5</b></div></div></div>`;
 const mazos=[G.mazo,R.mazo],ids=[...new Set([...mazos.flat().map(k=>CARTA[k].id).filter(Boolean),TORRES_CFG.torre.id,...reyes])];
 let hechas=0;const L=await Promise.race([Promise.all(ids.map(i=>SpritesTorres.cargar(i).then(()=>{if(P===yo&&yo.carga){const p=c.querySelector('.tr-v p');if(p)p.textContent='Preparando el campo… '+Math.round(++hechas/ids.length*100)+' %'}}))),new Promise(r=>setTimeout(r,15000))]);
 try{await document.fonts.load('12px "Jersey 10"')}catch(e){}
 if(P!==yo)return;   // se ha salido mientras cargaba
 const semilla=Math.random()*1e9|0;Object.assign(yo,{carga:false,pausa:false,E:Torres.nueva({mazos,semilla,reyes,niveles:[K.niveles(G),Object.fromEntries(R.mazo.map(k=>[k,R.nivel]))]}),ia:IATorres.nueva(1,R.v,semilla+1),d:DibujoTorres.crea(c.querySelector('canvas'),ARENAS[a-1].tema),carta:-1,fan:null,aviso:{s:leg?'¡Final!':tipo==='torneo'?'Ronda '+R.ronda:'¡A luchar!',s2:leg?'Contra '+leg.n:tipo==='amistoso'?'Amistoso':'Rival: cartas de nivel '+R.nivel,t:1.8},sob:0,ant:performance.now(),firma:''});
 velo('');controles(yo);yo.raf=requestAnimationFrame(bucle)}
function para(){if(P&&P.raf)cancelAnimationFrame(P.raf);P=null}
function velo(h){const v=c.querySelector('.tr-v');if(v){v.innerHTML=h;v.classList.toggle('on',!!h)}}
const ajustesAbiertos=()=>{const a=document.querySelector('#aj');return!!a&&a.classList.contains('on')};
const ult={};const deja=(k,ms)=>{const t=performance.now();if(t-(ult[k]||0)<ms)return false;ult[k]=t;return true};
function oye(e){const x=(e.x||9)/18*800;
 if(e.k==='golpe'){if(deja('g',55))suena('golpe',Math.min(.75,.12+e.d/420),x,e.t,e.ef)}else if(e.k==='ataca'){if(deja('a'+(e.t||''),130))suena('lanza',e.t||'normal',e.torre?.15:.35,x)}
 else if(e.k==='sale'){if(deja('s',80))suena('sale',0,x)}else if(e.k==='cae'){if(deja('c',160))suena('cae',0,x)}else if(e.k==='torre'){suena('boom',1,x);suena('roca',1,x)}
 else if(e.k==='hechizo')suena({terremoto:'tierra',deseo:'brillo',trueno:'laser','cometa-draco':'silbido'}[e.c]||'viento',.9,x);else if(e.k==='cae-hechizo')suena({terremoto:'boom',deseo:'cura',trueno:'trueno','cometa-draco':'boom'}[e.c]||'hielo',.9,x)}
function bucle(t){const p=P;if(!p||!p.E)return;p.raf=requestAnimationFrame(bucle);const E=p.E,dt=Math.min(.1,(t-p.ant)/1000);p.ant=t;const quieto=p.pausa||ajustesAbiertos();
 if(!quieto){p.sob+=dt;while(p.sob>=Torres.DT){p.sob-=Torres.DT;if(!E.fin){p.ia.paso(E);Torres.paso(E)}}
  for(const e of E.ev){p.d.evento(e);oye(e);if(e.k==='torre')p.aviso={s:e.rey?'¡El rey ha caído!':e.l?'¡Torre abajo!':'¡Han tirado tu torre!',c:e.l?'#93c5fd':'#fca5a5',t:1.6,g:26};if(e.k==='extra')p.aviso={s:'¡Prórroga!',s2:'La primera torre que caiga decide',c:'#fde047',t:2.4}}E.ev=[];
  if(!p.doble&&E.t>=TORRES_CFG.tiempo-TORRES_CFG.doble){p.doble=true;p.aviso={s:'¡Energía doble!',s2:'Último minuto',c:'#f0abfc',t:2}}
  if(p.aviso&&(p.aviso.t-=dt)<=0)p.aviso=null;p.d.avanza(dt);
  if(E.fin){p.fin=(p.fin||0)+dt;if(p.fin>1.7&&!p.hecho){p.hecho=true;resultado()}}}
 const k=p.carta>=0&&!E.fin?E.lados[0].mano[p.carta]:null;
 p.d.pinta(E,{num:OP.num,temblor:{nada:0,suave:.5}[typeof ESTILO!=='undefined'?ESTILO.temblor:'']??1,zonas:k&&!CARTA[k].hechizo?Torres.zonas(E,0):null,fantasma:k&&p.fan?{k,...Torres.ajusta(E,0,k,p.fan.x,p.fan.y)}:null,aviso:p.aviso});
 marcador(p)}
function marcador(p){const E=p.E,L=E.lados[0],q=s=>c.querySelector(s),tot=TORRES_CFG.tiempo+(E.extra?TORRES_CFG.extra:0),s=Math.max(0,Math.ceil(tot-E.t)),el=p.el=p.el||{t:q('.tr-t'),ro:q('.tr-co.ro b'),az:q('.tr-co.az b'),u:q('.tr-e u'),e:q('.tr-e b'),mano:q('.tr-mano'),sig:q('.tr-s div')};
 const pon=(n,v)=>{if(n.textContent!==v)n.textContent=v};pon(el.t,(s/60|0)+':'+String(s%60).padStart(2,'0'));el.t.classList.toggle('ya',s<=10||E.extra);pon(el.ro,String(E.lados[1].coronas));pon(el.az,String(L.coronas));
 el.u.style.transform=`scaleX(${L.e/TORRES_CFG.energia.max})`;pon(el.e,String(L.e|0));
 const f=L.mano.join()+'|'+L.cola[0];if(f!==p.firma){p.firma=f;el.mano.innerHTML=L.mano.map((k,i)=>cara(k,`data-i="${i}"`)).join('');el.sig.innerHTML=cara(L.cola[0],'disabled tabindex="-1"')}
 [...el.mano.children].forEach((b,i)=>{const falta=1-Math.min(1,L.e/CARTA[L.mano[i]].coste);b.classList.toggle('no',falta>0);b.classList.toggle('sel',p.carta===i);b.style.setProperty('--f',(falta*100).toFixed(0)+'%')})}
function controles(p){const cv=c.querySelector('canvas'),mano=c.querySelector('.tr-mano');
 const sitio=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*TORRES_CFG.ancho,y:(e.clientY-r.top)/r.height*TORRES_CFG.alto,den:e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom+4}};
 const lanza=s=>{const i=p.carta,E=p.E,k=E.lados[0].mano[i];if(i<0||p.pausa||E.fin)return;if(E.lados[0].e<CARTA[k].coste){if(!p.aviso)p.aviso={s:'Falta energía',c:'#f0abfc',t:.7,g:20};suena('nada',0,400);p.fan=null;return}
  Torres.saca(E,0,i,s.x,s.y);p.carta=-1;p.fan=null};
 let ar=null;   // arrastre en marcha
 mano.addEventListener('pointerdown',e=>{const b=e.target.closest('.tr-c');if(!b||p.pausa||p.E.fin||ar)return;e.preventDefault();const i=+b.dataset.i;ar={id:e.pointerId,ya:p.carta===i,x:e.clientX,y:e.clientY,mov:false};p.carta=i;p.fan=null;suena('clic')});
 const mv=e=>{if(P!==p||!p.E)return;if(ar&&e.pointerId===ar.id){if(Math.hypot(e.clientX-ar.x,e.clientY-ar.y)>10)ar.mov=true;const s=sitio(e);p.fan=ar.mov&&s.den?s:null}else if(!ar&&p.carta>=0&&e.pointerType==='mouse'){const s=sitio(e);p.fan=s.den&&e.target===cv?s:null}};
 const up=e=>{if(P!==p||!ar||e.pointerId!==ar.id)return;const s=sitio(e),a=ar;ar=null;if(e.type==='pointercancel'){p.fan=null;return}
  if(a.campo||a.mov){if(s.den)lanza(s);else{p.fan=null;if(a.mov&&!a.campo)p.carta=-1}}else if(a.ya)p.carta=-1};
 cv.addEventListener('pointerdown',e=>{if(p.carta<0||p.pausa||ar)return;e.preventDefault();ar={id:e.pointerId,campo:true,mov:true,x:e.clientX,y:e.clientY};const s=sitio(e);p.fan=s.den?s:null});
 const tecla=e=>{if(P!==p||ajustesAbiertos())return;const n='1234'.indexOf(e.key);if(e.key&&n>=0&&!p.pausa&&!p.E.fin){p.carta=p.carta===n?-1:n;p.fan=null}else if(e.key==='Escape'){if(p.carta>=0){p.carta=-1;p.fan=null}else pausa()}};
 const fuera=()=>{if(P===p&&document.hidden&&!p.pausa&&!p.E.fin)pausa()};
 const O=[['pointermove',mv],['pointerup',up],['pointercancel',up],['keydown',tecla]];for(const[n,f]of O)window.addEventListener(n,f);document.addEventListener('visibilitychange',fuera);
 p.quita=()=>{for(const[n,f]of O)window.removeEventListener(n,f);document.removeEventListener('visibilitychange',fuera)}}
function pausa(){const p=P;if(!p||!p.E||p.E.fin)return;p.pausa=!p.pausa;p.carta=-1;p.fan=null;velo(p.pausa?'<h2>Pausa</h2><button class="tr-ya" data-a="pausa">Seguir</button><button data-a="ajustes">⚙️ Ajustes</button><button data-a="rendirse">Rendirse</button>':'')}
// Apunta el final según el tipo de partida
function apunta(tipo,gana){if(tipo==='amistoso')return{};const r=tipo==='torneo'?K.finTorneo(G,gana):K.fin(G,gana);guarda();return r}
function resultado(){const p=P,f=p.E.fin,g=f.gana,r=apunta(p.tipo,g);if(typeof Musica!=='undefined')try{Musica.jingle(g===1?'derrota':'victoria')}catch(e){}
 const m={rey:g===0?'Has derribado al rey.':'Tu rey ha caído.',tiempo:'Se acabó el tiempo.',extra:'Decidido en la prórroga.',vida:g<0?'Las torres han quedado iguales.':'Gana quien conserva sus torres con más vida.'}[f.m];
 const pr=[r.copas?`<span>🏆 ${r.copas>0?'+':'−'}${Math.abs(r.copas)}</span>`:'',r.oro?`<span class="tr-oro">● +${r.oro}</span>`:'',r.bola?`<span class="bo">${bola(r.bola.t)} ${K.BOLAS[r.bola.t]}</span>`:''].join('');
 const t=r.torneo?g===1?'Fuera del torneo.':g<0?'El empate se repite.':r.bola?'¡Has ganado el torneo!':`Pasas a la ronda ${G.torneo.ronda}.`:r.arena?`¡Nueva arena: ${ARENAS[r.arena-1].n}!`:'';
 const sigue=p.tipo==='torneo'?!!G.torneo:true;
 velo(`<h2 class="${g===0?'g':g===1?'p':''}">${g===0?'¡Victoria!':g===1?'Derrota':'Empate'}</h2><div class="tr-r"><span class="az">♛ ${f.coronas[0]}</span><span>–</span><span class="ro">${f.coronas[1]} ♛</span></div><p>${m}</p>${t?`<p class="tr-al">${t}</p>`:''}${pr?`<div class="tr-pm">${pr}</div>`:''}
 ${r.bola?'<button class="tr-ya" data-a="premio">Abrir</button>':''}${sigue?`<button ${r.bola?'':'class="tr-ya"'} data-a="otra">${p.tipo==='torneo'?'Siguiente ronda':'Otra partida'}</button>`:''}<button data-a="volver">Volver</button>`)}
function limpia(){if(P&&P.quita)P.quita();para()}
function clic(e){const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(a==='abrir')return sigueBola();if(AB)return;
 if(a==='salir')return salir();if(a==='jugar')return jugar('liga');if(a==='amistoso')return jugar('amistoso');if(a==='torneo')return jugar('torneo');
 if(a==='entrar'){if(K.entra(G,K.deHoy())){guarda();jugar('torneo')}return}
 if(a==='otra'){const t=P.tipo;limpia();return jugar(t)}if(a==='volver'){limpia();return inicio()}
 if(a==='premio'){limpia();pest='jugar';inicio();return abreBola(G.bolas.length-1)}
 if(a==='pausa')return P&&P.carga?(limpia(),inicio()):pausa();if(a==='ajustes')return Ajustes.abre('torres');
 if(a==='rendirse'){apunta(P.tipo,1);limpia();return inicio()}
 if(a==='sube'){if(K.sube(G,sel)){suena('nivel');guarda();inicio()}return}
 if(b.dataset.p&&!P){pest=b.dataset.p;sel=null;window.scrollTo(0,0);return inicio()}if(b.dataset.b)return abreBola(+b.dataset.b);
 if(b.dataset.n){G.nivel=b.dataset.n;guarda();return inicio()}if(b.dataset.k&&!P)toca(b.dataset.k)}
// Atajos para probar (Ajustes → Duelo de Torres)
function prueba(k){if(!G)lee();if(k==='copas'){G.copas+=200;G.max=Math.max(G.max,G.copas);G.oro+=500}else if(k==='bolas'){const a=K.arena(G.max);for(const t of['poke','poke','poke','super','ultra'])G.bolas.push({t,a})}else if(k==='borra')G=K.nueva();guarda();if(c&&document.body.dataset.modo==='torres'&&!P&&!AB)inicio()}
return{
 abrir(cont,vuelve){c=cont;salir=vuelve;lee();sel=null;pest='jugar';if(!c._tr){c._tr=true;c.addEventListener('click',clic)}inicio()},
 cerrar(){if(AB){AB.t.forEach(clearTimeout);AB.d.remove();AB=null}limpia();document.body.classList.remove('tr-on')},
 ajusta(k,v){OP[k]=v},prueba,
 musica:()=>!P||!P.E||P.E.fin?'menu':P.doble?'jefe':'combate',
 get partida(){return P}};
})();
