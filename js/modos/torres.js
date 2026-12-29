// MODO DUELO DE TORRES: pantallas (mazo, partida y resultado) y controles. Las reglas están en js/torres/motor-torres.js y los números en cartas.js.
//  · Se juega arrastrando una carta al campo, o tocando la carta y luego el sitio. En el ordenador, teclas 1-4 para elegir carta y Esc para la pausa.
//  · Guarda en el navegador (torres-v1) el mazo, la dificultad y las partidas ganadas y perdidas.
// Va después de los archivos de js/torres/ y antes de ajustes.js.
const ModoTorres=(()=>{
const CLAVE='torres-v1',OP={num:true};let c=null,salir=null,G=null,P=null,sel=null,sps={};
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(G))}catch(e){}};
function lee(){let g=null;try{g=JSON.parse(localStorage.getItem(CLAVE))}catch(e){}g=g&&typeof g==='object'?g:{};
 const ok=Array.isArray(g.mazo)&&g.mazo.length===8&&new Set(g.mazo).size===8&&g.mazo.every(k=>CARTA[k]);
 return{mazo:ok?g.mazo:[...MAZO_INICIAL],nivel:IATorres.NIVEL[g.nivel]?g.nivel:'facil',g:g.g|0,p:g.p|0,e:g.e|0}}
const TIPO={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
const suena=(n,...a)=>{try{if(typeof SFX!=='undefined'&&SFX[n])SFX[n](...a)}catch(e){}};
const foto=k=>{const q=CARTA[k];return q.hechizo?`<img class="tr-h" src="${asset('img/tipos/'+q.a+'.png')}" alt="">`:`<img src="${SpritesMD.retrato(q.id)}" alt="" draggable="false">`};
const cara=(k,o='')=>{const q=CARTA[k];return`<button class="tr-c${q.hechizo?' he':''}" style="--t:${TC[q.a==='flying'?'poison':q.a]||'#64748b'}" data-k="${k}" ${o}><span class="tr-f">${foto(k)}</span><i>${q.coste}</i><b>${q.n}</b></button>`};
// ---- Pantalla del mazo ----
function inicio(){para();document.body.classList.remove('tr-on');const m=G.mazo.reduce((a,k)=>a+CARTA[k].coste,0)/8,resto=CARTAS.filter(q=>!G.mazo.includes(q.k));
 c.innerHTML=`<div class="tr"><div class="tr-cab"><button data-a="salir">⌂ Modos</button><h2>Duelo de Torres</h2></div>
 <p class="tr-p">Tira las torres del rival antes de que tire las tuyas. Las partidas duran 3 minutos.</p>
 <h3>Tu mazo <small>Coste medio ${m.toFixed(1).replace('.',',')}</small></h3><div class="tr-m">${G.mazo.map(k=>cara(k,`aria-pressed="${sel===k}"`)).join('')}</div>
 <div class="tr-i">${sel?info(sel):'Toca una carta para ver qué hace. Para cambiarla, toca una del mazo y otra de la colección.'}</div>
 <h3>Colección <small>${CARTAS.length} cartas</small></h3><div class="tr-m">${resto.map(q=>cara(q.k,`aria-pressed="${sel===q.k}"`)).join('')}</div>
 <div class="tr-pie"><div class="tr-n" role="group" aria-label="Dificultad">${Object.entries(IATorres.NIVEL).map(([k,n])=>`<button data-n="${k}" aria-pressed="${G.nivel===k}">${n.n}</button>`).join('')}</div>
 <button class="tr-ya" data-a="jugar">¡A luchar!</button>${G.g+G.p+G.e?`<small>${G.g} ganadas · ${G.p} perdidas${G.e?' · '+G.e+' empates':''}</small>`:''}</div></div>`}
function info(k){const q=CARTA[k];if(q.hechizo)return`<b>${q.n}</b> · Hechizo de tipo ${TIPO[q.a]}<br>${q.d} Daño ${q.dano} (a las torres, ${Math.round(q.dano*q.aTorre)}).`;
 const f=Object.keys(TIPO).filter(t=>tEff(q.a,[t])>1).map(t=>TIPO[t]);return`<b>${q.n}</b> · ${TORRES_ROL[q.rol].n} · ${q.t.map(t=>TIPO[t]).join('/')}<br>${q.d}<br>${q.atq} (${TIPO[q.a]}): ${q.dano} de daño cada ${String(q.cad).replace('.',',')} s · ${q.vida} PS${q.num>1?' cada uno':''}${f.length?'<br>Pega más a: '+f.join(', ')+'.':''}`}
function toca(k){if(sel&&sel!==k){const a=G.mazo.indexOf(sel),b=G.mazo.indexOf(k);if((a<0)!==(b<0)){if(a>=0)G.mazo[a]=k;else G.mazo[b]=sel;sel=null;guarda();return inicio()}}sel=sel===k?null:k;inicio()}
// ---- Partida ----
const mazoRival=()=>{const a=CARTAS.filter(q=>!q.hechizo).map(q=>q.k).sort(()=>Math.random()-.5).slice(0,7),h=Math.random()<.5?'terremoto':'ventisca';return[...a,h]};
async function jugar(){sel=null;const yo=P={pausa:true,carga:true};document.body.classList.add('tr-on');
 c.innerHTML=`<div class="tr-j"><div class="tr-top"><button data-a="pausa" aria-label="Pausa">❚❚</button><span class="tr-co ro" aria-label="Coronas del rival">♛ <b>0</b></span><span class="tr-t">3:00</span><span class="tr-co az" aria-label="Tus coronas">♛ <b>0</b></span></div>
 <div class="tr-campo"><canvas></canvas><div class="tr-v on"><p>Preparando el campo…</p></div></div>
 <div class="tr-bajo"><div class="tr-s"><small>Sigue</small><div></div></div><div class="tr-mano"></div><div class="tr-e" aria-label="Energía"><u></u><b>5</b></div></div></div>`;
 const mazos=[G.mazo,mazoRival()],ids=[...new Set([...mazos.flat().map(k=>CARTA[k].id).filter(Boolean),TORRES_CFG.torre.id,TORRES_CFG.rey.id])];
 let hechas=0;const L=await Promise.race([Promise.all(ids.map(i=>SpritesMD.cargar(i).then(s=>{sps[i]=s;if(P===yo&&yo.carga){const p=c.querySelector('.tr-v p');if(p)p.textContent='Preparando el campo… '+Math.round(++hechas/ids.length*100)+' %'}}))),new Promise(r=>setTimeout(r,15000))]);
 try{await document.fonts.load('12px "Jersey 10"')}catch(e){}
 if(P!==yo)return;   // se ha salido mientras cargaba
 const semilla=Math.random()*1e9|0;Object.assign(yo,{carga:false,pausa:false,E:Torres.nueva({mazos,semilla}),ia:IATorres.nueva(1,G.nivel,semilla+1),d:DibujoTorres.crea(c.querySelector('canvas')),carta:-1,fan:null,aviso:{s:'¡A luchar!',t:1.3},sob:0,ant:performance.now(),firma:''});
 velo('');controles(yo);yo.raf=requestAnimationFrame(bucle)}
function para(){if(P&&P.raf)cancelAnimationFrame(P.raf);P=null}
function velo(h){const v=c.querySelector('.tr-v');if(v){v.innerHTML=h;v.classList.toggle('on',!!h)}}
const ajustesAbiertos=()=>{const a=document.querySelector('#aj');return!!a&&a.classList.contains('on')};
const ult={};const deja=(k,ms)=>{const t=performance.now();if(t-(ult[k]||0)<ms)return false;ult[k]=t;return true};
function oye(e){const x=(e.x||9)/18*800;
 if(e.k==='golpe'){if(deja('g',55))suena('golpe',Math.min(.75,.12+e.d/420),x,e.t,e.ef)}else if(e.k==='ataca'){if(deja('a'+(e.t||''),130))suena('lanza',e.t||'normal',e.torre?.15:.35,x)}
 else if(e.k==='sale'){if(deja('s',80))suena('sale',0,x)}else if(e.k==='cae'){if(deja('c',160))suena('cae',0,x)}else if(e.k==='torre'){suena('boom',1,x);suena('roca',1,x)}
 else if(e.k==='hechizo')suena(e.c==='terremoto'?'tierra':'viento',.9,x);else if(e.k==='cae-hechizo')suena(e.c==='terremoto'?'boom':'hielo',.9,x)}
function bucle(t){const p=P;if(!p||!p.E)return;p.raf=requestAnimationFrame(bucle);const E=p.E,dt=Math.min(.1,(t-p.ant)/1000);p.ant=t;const quieto=p.pausa||ajustesAbiertos();
 if(!quieto){p.sob+=dt;while(p.sob>=Torres.DT){p.sob-=Torres.DT;if(!E.fin){p.ia.paso(E);Torres.paso(E)}}
  for(const e of E.ev){p.d.evento(e);oye(e);if(e.k==='torre')p.aviso={s:e.rey?'¡El rey ha caído!':e.l?'¡Torre abajo!':'¡Han tirado tu torre!',c:e.l?'#93c5fd':'#fca5a5',t:1.6,g:26};if(e.k==='extra')p.aviso={s:'¡Prórroga!',s2:'La primera torre que caiga decide',c:'#fde047',t:2.4}}E.ev=[];
  if(!p.doble&&E.t>=TORRES_CFG.tiempo-TORRES_CFG.doble){p.doble=true;p.aviso={s:'¡Energía doble!',s2:'Último minuto',c:'#f0abfc',t:2}}
  if(p.aviso&&(p.aviso.t-=dt)<=0)p.aviso=null;p.d.avanza(dt);
  if(E.fin){p.fin=(p.fin||0)+dt;if(p.fin>1.7&&!p.hecho){p.hecho=true;resultado()}}}
 const k=p.carta>=0&&!E.fin?E.lados[0].mano[p.carta]:null;
 p.d.pinta(E,{sps,num:OP.num,temblor:{nada:0,suave:.5}[typeof ESTILO!=='undefined'?ESTILO.temblor:'']??1,zonas:k&&!CARTA[k].hechizo?Torres.zonas(E,0):null,fantasma:k&&p.fan?{k,...Torres.ajusta(E,0,k,p.fan.x,p.fan.y)}:null,aviso:p.aviso});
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
function resultado(){const f=P.E.fin,g=f.gana;G[g===0?'g':g===1?'p':'e']++;guarda();if(typeof Musica!=='undefined')try{Musica.jingle(g===1?'derrota':'victoria')}catch(e){}
 const m={rey:g===0?'Has derribado al rey.':'Tu rey ha caído.',tiempo:'Se acabó el tiempo.',extra:'Decidido en la prórroga.',vida:g<0?'Las torres han quedado iguales.':'Gana quien conserva sus torres con más vida.'}[f.m];
 velo(`<h2 class="${g===0?'g':g===1?'p':''}">${g===0?'¡Victoria!':g===1?'Derrota':'Empate'}</h2><div class="tr-r"><span class="az">♛ ${f.coronas[0]}</span><span>–</span><span class="ro">${f.coronas[1]} ♛</span></div><p>${m}</p><button class="tr-ya" data-a="jugar">Otra partida</button><button data-a="mazo">Cambiar el mazo</button>`)}
function limpia(){if(P&&P.quita)P.quita();para()}
function clic(e){const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(a==='salir')return salir();if(a==='jugar'){limpia();return jugar()}if(a==='pausa')return P&&P.carga?(limpia(),inicio()):pausa();if(a==='ajustes')return Ajustes.abre('torres');
 if(a==='mazo'||a==='rendirse'){if(a==='rendirse'){G.p++;guarda()}limpia();return inicio()}
 if(b.dataset.n){G.nivel=b.dataset.n;guarda();return inicio()}if(b.dataset.k&&!P)toca(b.dataset.k)}
return{
 abrir(cont,vuelve){c=cont;salir=vuelve;G=lee();sel=null;if(!c._tr){c._tr=true;c.addEventListener('click',clic)}inicio()},
 cerrar(){limpia();document.body.classList.remove('tr-on')},
 ajusta(k,v){OP[k]=v},
 musica:()=>!P||!P.E||P.E.fin?'menu':P.doble?'jefe':'combate',
 get partida(){return P}};
})();
