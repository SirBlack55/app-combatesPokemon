// MODO IDLE: tu equipo viaja por Kanto y pelea solo. Box, dinero y progreso propios: no comparte nada con el gacha ni con la aventura.
// Este archivo une las piezas de js/idle/ y responde a los botones:
//   kanto-datos.js (los 151 y sus ataques) · kanto.js (zonas, líderes, jefes y tienda: aquí se cambia el juego) · reglas.js (niveles, capturas, tiempo fuera…) ·
//   guardado-idle.js (la partida) · arena.js (los combates en el motor de siempre) · pantallas.js (lo que se ve) · css/idle.css
// La partida se guarda cada 10 s, al cambiar algo importante y al salir. Con el juego cerrado, la pantalla apagada u otra pestaña delante no se simulan
// combates: al volver se cobra tu ritmo en la ruta por el tiempo fuera (Idle.fuera).
// Va DESPUÉS de los archivos de js/idle/ y ANTES de ajustes.js (que llama a ajusta y a accion). Su entrada está en MODOS (menu-modos.js).
const ModoIdle=(()=>{
const V=PantallasIdle,A=ArenaIdle;
let cont,volver,P=null,vivo=false,turno=0,tab='ruta',elegido=0,reto=null,D=[],reloj=0,guardado=0,sinSitio=false,flojera=0,desdeCaida=0;
const OP={vel:1,ligero:false,transf:false,evo:true,escena:true,bola:true,luz:false};   // lo elegido en ⚙️ Ajustes → Idle
const F={orden:'poder',tipo:'',falta:false};                                             // cómo se ve la caja y la Pokédex
const q=s=>cont.querySelector(s),existe=x=>x!=null&&x!=='';

// ---------- Guardar ----------
function guarda(){if(!P)return;P.hora=Date.now();guardado=performance.now();const ok=GuardadoIdle.guardar(P);if(!ok&&!sinSitio&&vivo){sinSitio=true;avisa({i:'⚠️',t:'El navegador no deja guardar la partida. Haz una copia en Ajustes.'})}}

// ---------- Entrar y salir ----------
async function abrir(c,v){cont=c;volver=v;const yo=++turno;if(typeof lab!=='undefined'&&lab)$('#lex').onclick();cont.onclick=toca;cont.onchange=elegidoEnLista;P=null;
 const p=await GuardadoIdle.cargar();if(yo!==turno)return;if(p){P=p;entra()}else{elegido=0;cont.innerHTML=V.inicio(0)}}
function entra(){vivo=true;tab='ruta';D=[];reto=null;flojera=desdeCaida=0;const seg=(Date.now()-P.hora)/1000,R=seg>0?Idle.fuera(P,seg,{auto:OP.evo}):null;
 document.body.classList.add('idle-on');monta();const L=Idle.equipo(P).map(p=>[p.e,p.sh]).concat(Idle.zona(P.zona).enc.map(x=>[x[0],0]));A.precarga(L);
 A.entra(P,OP);guarda();clearInterval(reloj);reloj=setInterval(latido,200);if(OP.luz)pantalla(true);if(R)deVuelta(R)}
function cerrar(){turno++;if(!vivo){P=null;return}cierra(true);guarda();vivo=false;clearInterval(reloj);pantalla(false);A.sale();document.body.classList.remove('idle-on','idle-reto');for(const s of['.id-avisos','.id-esc','.id-centro'])document.querySelectorAll(s).forEach(e=>e.remove());sinAvisos();escenas=[];escena=null;cont.innerHTML='';P=null}
function deVuelta(R){if(R.seg>=300)hoja(V.fuera(P,R));else if(R.victorias)apunta({i:V.cosa('town-map'),t:`Mientras no mirabas (${V.tiempo(R.seg)}): ${V.num(R.victorias)} combates ganados.`});monta()}
document.addEventListener('visibilitychange',()=>{if(!vivo)return;if(document.hidden){guarda();return}
 const R=Idle.fuera(P,(Date.now()-P.hora)/1000,{auto:OP.evo});if(R){if(!reto)A.cambia(false);deVuelta(R);guarda()}if(OP.luz)pantalla(true)});
addEventListener('pagehide',()=>{if(vivo&&!document.hidden)guarda()});
// Que no se apague la pantalla (solo si se pide en Ajustes y el navegador deja)
let candado=null;async function pantalla(on){try{if(on){candado=await navigator.wakeLock.request('screen');if(!vivo||!OP.luz)pantalla(false)}else if(candado){const c=candado;candado=null;await c.release()}}catch(e){candado=null}}

// ---------- Dibujar ----------
function monta(){cont.innerHTML=V.cabecera(P)+`<div class="id-bajo">${V.tira(P)}${V.mandos(OP.vel)}</div><div class="id-panel" tabindex="-1"></div>${V.nav(tab,avisos())}`;pinta()}
const avisos=()=>({ruta:Idle.objetivo(P).t==='lider',equipo:P.pokes.filter(p=>P.equipo.includes(p.u)&&V.avisoPoke(P,p)).length||0});
function pinta(){if(!vivo)return;const p=q('.id-panel');if(!p)return;p.innerHTML=reto?V.enReto(P,reto,A.estado().mano):tab==='ruta'?V.ruta(P,D):tab==='mapa'?V.mapa(P):tab==='equipo'?V.equipo(P,F):tab==='dex'?V.dex(P,F.falta):V.tienda(P);nav();viva()}
function nav(){const n=q('.id-nav');if(n)n.outerHTML=V.nav(tab,avisos())}
function tira(){const t=q('.id-tira');if(t)t.outerHTML=V.tira(P)}
function pestaña(k){tab=k;pinta();const p=q('.id-panel');if(k==='mapa'){const a=p.querySelector('.aqui');if(a)a.scrollIntoView({block:'center'})}else if(matchMedia('(min-width:900px)').matches)p.scrollTop=0;else if(scrollY>p.offsetTop-60)scrollTo(0,p.offsetTop-60)}
// Los números que cambian mientras se juega
const VIVOS={dinero:()=>V.corto(P.dinero),aqui:()=>reto?reto.n:Idle.zona(P.zona).n,ganadas:()=>V.num(P.victorias[P.zona]||0),
 faltan:()=>{const o=Idle.objetivo(P);return o.total?String(o.total-o.hecho):null},ritmo:()=>{const r=Idle.ritmo(P);return r==null?'Midiendo…':(r*60).toLocaleString('es-ES',{maximumFractionDigits:r*60<10?1:0})},
 ritmoDinero:()=>{const r=Idle.ritmo(P);if(r==null)return'Midiendo…';const z=Idle.zona(P.zona);return V.corto(r*60*Idle.dineroDe((z.nv[0]+z.nv[1])/2)*Idle.bonoDinero(P))},noche:()=>{const r=Idle.ritmo(P);return r==null?'Midiendo…':V.corto(Math.floor(r*Idle.CFG.fuera.tope))+' combates'}};
function viva(raiz=cont){for(const e of raiz.querySelectorAll('[data-viv]')){const k=e.dataset.viv;if(k==='avance'){const o=Idle.objetivo(P);if(o.total)e.firstChild.style.width=Math.min(100,o.hecho/o.total*100)+'%';continue}
  const t=k.startsWith('nivel:')?(p=>p?String(p.n):null)(Idle.poke(P,+k.slice(6))):VIVOS[k]&&VIVOS[k]();if(t!=null&&e.textContent!==t)e.textContent=t}
 for(const b of raiz.querySelectorAll('[data-precio]'))b.disabled=+b.dataset.precio>P.dinero}
// Cinco veces por segundo: las barras del equipo (y guardar cada 10 s)
function latido(){if(!vivo||document.hidden)return;for(const c of cont.querySelectorAll('.id-cas[data-u]')){const u=+c.dataset.u,p=Idle.poke(P,u);if(!p)continue;const s=A.como(u),b=c.querySelectorAll('.id-bar i'),v=(s.v*100).toFixed(0)+'%',x=(V.fracXp(p)*100).toFixed(1)+'%';
  if(b[0].style.width!==v){b[0].style.width=v;b[0].className=s.v<.2?'mal':s.v<.5?'reg':''}if(b[1].style.width!==x)b[1].style.width=x;c.classList.toggle('act',s.act);c.classList.toggle('ko',s.ko)}
 if(reto)cont.querySelectorAll('[data-rival]').forEach(e=>{const r=A.rival(+e.dataset.rival);e.classList.toggle('ko',r.ko);e.classList.toggle('act',r.act)});
 if(performance.now()-guardado>1e4)guarda()}

// ---------- Diario y avisos sobre la arena ----------
let cola=[],escenas=[],escena=null;
function apunta(l){if(!l)return;D.unshift(l);if(D.length>40)D.length=40;if(tab==='ruta'&&!reto&&vivo){const o=q('.id-panel .id-diario');if(o)o.innerHTML=V.diario(D)}}
function cuenta(ev){for(const s of ev){if(s.k==='nivel'&&!P.equipo.includes(s.u))continue;const l=V.suceso(P,s);apunta(l);if(s.k==='nivel'){const c=q(`.id-cas[data-u="${s.u}"]`);if(c){c.classList.remove('sube');void c.offsetWidth;c.classList.add('sube')}}
  if(s.k==='evo'&&OP.escena&&P.equipo.includes(s.u)&&!document.hidden)escenaEvo(s);else if(l&&l.g)avisa(l)}}
const sobre=()=>document.querySelector('#game .cw'),sinAvisos=()=>{cola=[];document.querySelectorAll('.id-avisos').forEach(e=>e.remove())};
function avisa(l){if(!vivo||reto)return;cola.push(l);if(cola.length>4)cola.splice(0,cola.length-4);if(cola.length===1)sigue()}
function sigue(){if(!vivo||!cola.length)return;let c=document.querySelector('.id-avisos');if(!c){c=document.createElement('div');c.className='id-avisos';c.setAttribute('role','status');sobre().append(c)}
 const l=cola[0];c.innerHTML=`<div class="${l.c||''}">${l.i||''}<span>${l.t}</span></div>`;setTimeout(()=>{if(cola[0]!==l)return;cola.shift();if(cola.length)sigue();else sinAvisos()},cola.length>2?1300:2300)}
// La evolución se ve en grande y el combate espera. Si evolucionan varios, uno detrás de otro (tres como mucho)
function escenaEvo(s){const p=Idle.poke(P,s.u);if(escenas.length<3)escenas.push({...s,sh:p&&p.sh});if(!escena)otraEvo()}
function otraEvo(){const s=escena=escenas.shift();if(!s||!vivo)return;if(reto){escena=null;escenas=[];return}paused=true;const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,n=e=>KANTO_ESP[e].n,d=document.createElement('div');d.className='id-esc';d.setAttribute('role','status');
 d.innerHTML=`<div class="id-suelo" data-b="${Idle.zona(P.zona).b}">${V.spr(s.de,{sh:s.sh,mudo:1,ya:1,c:'de'})}${V.spr(s.a,{sh:s.sh,mudo:1,ya:1,c:'a'})}</div><p>¡${n(s.de)} está evolucionando!</p>`;sobre().append(d);
 setTimeout(()=>{d.classList.add('ya');d.querySelector('p').innerHTML=`¡${n(s.de)} ha evolucionado a <b>${n(s.a)}</b>!`},quieto?0:1900);setTimeout(()=>{d.remove();escena=null;if(!vivo)return;if(!document.querySelector('#aj.on'))paused=false;tira();if(escenas.length)otraEvo()},quieto?1800:3700)}

// ---------- Lo que avisa la arena ----------
A.on.salvaje=w=>{P.vistos[w.e]=1;if(w.sh)avisa({i:V.spr(w.e,{sh:1,mudo:1,ya:1}),t:`✨ <b>¡Un ${KANTO_ESP[w.e].n} shiny!</b>`,c:'brilla'})};
A.on.gana=w=>{const r=Idle.victoria(P,w,{auto:OP.evo});desdeCaida++;if(desdeCaida>5)flojera=0;const cambia=r.ev.some(s=>['zona','lider','jefe'].includes(s.k)),nuevos=r.ev.some(s=>s.k==='evo'||s.k==='cap'&&s.equipo);cuenta(r.ev);
 if(nuevos&&!escena)tira();if(cambia&&(tab==='ruta'||tab==='mapa'))pinta();else if(tab==='ruta'&&r.ev.some(s=>s.nueva))pinta();else viva();if(cambia||r.ev.some(s=>s.k==='evo'||s.k==='puede'))nav();if(cambia||r.cap&&w.sh)guarda();return r.cap&&OP.bola};
A.on.pierde=()=>{apunta(V.suceso(P,{k:'centro'}));flojera=desdeCaida<4?flojera+1:0;desdeCaida=0;const d=document.createElement('div');d.className='id-centro';d.setAttribute('role','status');d.innerHTML=`${V.cosa('revive','gr')}<b>Centro Pokémon</b><span>${flojera>1?'Esta ruta aún es demasiado dura. Prueba en una anterior.':'Tu equipo se está recuperando.'}</span>`;sobre().append(d)};
const finCentro=()=>document.querySelectorAll('.id-centro').forEach(e=>e.remove());
A.on.vuelve=finCentro;
A.on.fin=g=>{const R=reto;if(!R)return;const r=g?R.t==='lider'?Idle.vence(P,R.id,{auto:OP.evo}):Idle.venceJefe(P,R.id,{auto:OP.evo}):null;if(r)for(const s of r.ev)if(s.k!=='nivel')apunta(V.suceso(P,s));guarda();
 setTimeout(()=>{if(vivo&&reto===R)hoja(V.resultado(P,R,g,r),{cierra:aRuta})},g?1100:900)};
function combate(x){cierra(true);finCentro();sinAvisos();escenas=[];document.querySelectorAll('.id-esc').forEach(e=>e.remove());reto=V.datosReto(P,x);document.body.classList.add('idle-reto');A.precarga(reto.eq.map(p=>[p.e,0]));A.ponMano(!!P.mano);A.reta({eq:reto.eq,vida:reto.vida,atq:reto.atq,campo:reto.b?Campos.paraZona(reto.b,reto.id):Campos.paraTipo(reto.tipo)});tira();pinta();rs();scrollTo(0,0)}
function aRuta(){if(!reto)return;reto=null;document.body.classList.remove('idle-reto');A.ruta();monta();rs();guarda()}

// ---------- Ventanas ----------
let H=null;   // {el, tipo, x, op, cierra, foco}
function hoja(html,o={}){if(H&&!o.sigue)cierra(true);if(!H){const el=document.createElement('div');el.className='id-hoja';el.innerHTML='<div class="v" role="dialog" aria-modal="true"><button class="id-ico x" data-a="cierra" aria-label="Cerrar">✕</button><div class="c" tabindex="-1"></div></div>';
  el.onclick=e=>{if(e.target===el)cierra();else toca(e)};document.body.append(el);H={el,foco:document.activeElement}}
 Object.assign(H,{tipo:o.tipo,x:o.x,op:o.op||{},cierra:o.cierra});const c=H.el.querySelector('.c'),y=o.sigue?c.scrollTop:0;c.innerHTML=html;c.scrollTop=y;if(!o.sigue)c.focus({preventScroll:true})}
function cierra(callado){if(!H)return;const h=H;H=null;h.el.remove();if(h.foco&&h.foco.isConnected&&h.foco.focus)h.foco.focus({preventScroll:true});if(!callado&&h.cierra)h.cierra()}
addEventListener('keydown',e=>{if(!H||document.querySelector('#aj.on'))return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cierra()}else if(e.key==='Tab'){const B=[...H.el.querySelectorAll('button:not(:disabled),select')],i=B.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===B.length-1||i<0){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
const verFicha=(u,op={},s)=>hoja(V.ficha(P,u,{b:Idle.zona(P.zona).b,...op}),{tipo:'ficha',x:u,op,sigue:s});
const verAntes=(x,s)=>hoja(V.antes(P,V.datosReto(P,x),P.mano),{tipo:'antes',x,sigue:s});
// Después de tocar algo del equipo: a la arena, a la tira y a lo que esté abierto
function cambiado(){A.cambia(false);tira();pinta();if(H&&H.tipo==='ficha'){if(Idle.poke(P,H.x))verFicha(H.x,H.op,true);else cierra(true)}else if(H&&H.tipo==='antes')verAntes(H.x,true);guarda()}

// ---------- Botones ----------
const par=x=>x.split(':').map(Number);
const HACE={
 salir:()=>volver&&volver(),ajustes:()=>Ajustes.abre('idle'),cierra:()=>cierra(),pestana:x=>{if(!reto)pestaña(x)},vel:x=>Ajustes.pon('idle-vel',x),
 elige:x=>{elegido=+x;cont.innerHTML=V.inicio(elegido);const b=q('[aria-checked=true]');if(b)b.focus()},empieza:()=>{if(elegido){P=Idle.nueva(elegido);guarda();entra()}},importa:()=>recupera(),
 viaja:x=>{if(reto||!Idle.viaja(P,x))return;cierra(true);finCentro();A.precarga(Idle.zona(x).enc.map(y=>[y[0],0]));A.cambia(true);tab='ruta';flojera=desdeCaida=0;pinta();scrollTo(0,0);guarda()},
 ayuda:()=>hoja(V.ayuda()),ficha:x=>verFicha(+x),especie:x=>hoja(V.especie(P,+x)),dexfalta:()=>{F.falta=!F.falta;pinta()},
 auto:()=>{Idle.equipoAuto(P);cambiado()},contra:x=>{Idle.equipoContra(P,V.datosReto(P,x).eq);cambiado()},caja:x=>{if(Idle.aCaja(P,+x))cambiado()},primero:x=>{if(Idle.intercambia(P,+x,P.equipo[0]))cambiado()},
 alequipo:x=>{if(Idle.alEquipo(P,+x))cambiado();else hoja(V.elegirHueco(P,+x))},sustituye:x=>{const[u,v]=par(x);if(Idle.alEquipo(P,u,P.equipo.indexOf(v))){cierra(true);cambiado()}},
 transfiere:x=>{const p=Idle.poke(P,+x);if(p&&confirm(`¿Transferir a ${KANTO_ESP[p.e].n} de nivel ${p.n}? Se convierte en caramelos y no se puede deshacer.`)&&Idle.transfiere(P,p.u))cambiado()},
 evoluciona:x=>{const[u,a]=par(x),p=Idle.poke(P,u),ev=p&&Idle.evoluciona(P,p,a);if(!ev)return;cierra(true);cambiado();for(const s of ev)apunta(V.suceso(P,s));if(OP.escena&&!reto){scrollTo(0,0);escenaEvo(ev[0])}else avisa(V.suceso(P,ev[0]))},
 estrella:x=>{const p=Idle.poke(P,+x);if(p&&Idle.subeEstrella(P,p))cambiado()},ataque:x=>{if(!H||H.tipo!=='ficha'||!H.op.mas)return;const p=Idle.poke(P,H.x);if(Idle.ponAtaque(P,p,x))cambiado()},masataques:x=>verFicha(+x,{...H.op,mas:!H.op.mas},true),atauto:x=>{Idle.poke(P,+x).mv=null;cambiado()},
 mega:x=>{const i=x.indexOf(':'),p=Idle.poke(P,+x.slice(0,i));p.obj=x.slice(i+1);cambiado()},compra:x=>{const[t,id]=x.split(':');if(!Idle.compra(P,t,id))return;if(t==='mts')A.cambia(false);pinta();nav();guarda()},
 antes:x=>verAntes(x),mano:x=>{P.mano=x==='1';if(reto){A.ponMano(P.mano);pinta();rs()}else if(H&&H.tipo==='antes')verAntes(H.x,true)},combate:x=>combate(x),rendirse:()=>aRuta(),vuelve:()=>{cierra(true);aRuta()},
};
function toca(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=HACE[b.dataset.a];if(f)f(b.dataset.x)}
function elegidoEnLista(e){const c=e.target.dataset.c;if(c){F[c]=e.target.value;pinta()}}

// ---------- Lo que llama Ajustes ----------
function ajusta(k,v){OP[k]=v;if(k==='luz'){if(vivo)pantalla(v);return}if(k==='xp10'){Idle.CFG.prueba=v?10:1;return}if(!['vel','ligero','transf'].includes(k))return;A.opcion(k,v);if(vivo&&k==='vel')for(const b of cont.querySelectorAll('.id-vel button'))b.setAttribute('aria-pressed',+b.dataset.x===v)}
async function copia(){const p=P||await GuardadoIdle.cargar();if(!p){alert('Todavía no has empezado ninguna partida en el modo Idle.');return}const a=document.createElement('a'),u=URL.createObjectURL(new Blob([GuardadoIdle.exporta(p)],{type:'application/json'}));a.href=u;a.download=`idle-kanto-${new Date().toISOString().slice(0,10)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5e3)}
function recupera(){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{if(!f.files[0])return;let p;try{p=GuardadoIdle.importa(await f.files[0].text())}catch(e){alert(e.message);return}
  const hay=P||await GuardadoIdle.cargar();if(hay&&!confirm('Esto sustituye la partida que tienes en este aparato por la de la copia. ¿Seguir?'))return;p.hora=Date.now();recarga(p)};f.click()}
async function borra(){if(!confirm('¿Borrar la partida del modo Idle y empezar de cero? No se puede deshacer.'))return;recarga(null)}
// Cambia la partida guardada y, si estamos en el modo, vuelve a entrar con ella
async function recarga(p){const dentro=document.body.dataset.modo==='idle';if(vivo)cerrar();await GuardadoIdle.borrar();if(p)GuardadoIdle.guardar(p);if(dentro)abrir(cont,volver)}
const accion=k=>({copia,recupera,borra,hora(){if(!vivo||reto){alert('Entra en el modo Idle y ponte en una ruta para usarlo.');return}const R=Idle.fuera(P,3600,{auto:OP.evo});if(R){A.cambia(false);monta();hoja(V.fuera(P,R));guarda()}},dinero(){if(!vivo){alert('Entra en el modo Idle para usarlo.');return}P.dinero+=50000;pinta();guarda()}}[k])();
return{abrir,cerrar,ajusta,accion,datos:()=>({vivo,P,tab,reto,OP,D,H})};
})();
