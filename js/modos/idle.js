// MODO IDLE: el cuaderno de viaje. Tu equipo recorre Kanto y pelea solo. Caja, dinero y progreso propios: no comparte nada con el gacha ni con la aventura.
// Este archivo une las piezas de js/idle/, pasa las páginas y responde a los botones:
//   kanto-datos.js (los 151 y sus ataques) · kanto.js (zonas, líderes, jefes y tienda: aquí se cambia el juego) · reglas.js (niveles, capturas, tiempo fuera…) ·
//   guardado-idle.js (la partida) · arena.js (los combates en el motor de siempre) · pantallas.js (las páginas) · piezas-idle.js (iconos, sellos y botones) ·
//   marcha.js (el equipo andando) · css/idle.css
//  · Las cinco pestañas son páginas fijas; lo demás (fichas, gimnasios, resultados…) se apila encima con ve('ficha',{x:3}) y se quita con atras(). Una página nueva: su entrada en PAG.
//  · En el móvil de pie, el campo solo se ve en la pestaña Ruta; en las demás queda una tira con cómo va el combate. En el ordenador y con el móvil girado se ve siempre.
// La partida se guarda cada 10 s, al cambiar algo importante y al salir. Con el juego cerrado, la pantalla apagada u otra pestaña delante no se simulan
// combates: al volver se cobra tu ritmo en la ruta por el tiempo fuera (Idle.fuera).
// Va DESPUÉS de arena.js y ANTES de ajustes.js (que llama a ajusta y a accion). Las páginas (pantallas.js) se cargan más tarde, con los dibujos de la Aventura. Su entrada está en MODOS (menu-modos.js).
const ModoIdle=(()=>{
const A=ArenaIdle;let V,X;   // PantallasIdle y PiezasIdle
let cont,volver,P=null,vivo=false,turno=0,tab='ruta',pila=[],elegido=0,reto=null,D=[],reloj=0,guardado=0,sinSitio=false,flojera=0,desdeCaida=0,MAR=null,tapada=false;
const OP={vel:1,ligero:false,transf:false,evo:true,escena:true,bola:true,luz:false,papel:'hora'};   // lo elegido en Ajustes → Idle
const F={orden:'poder',tipo:'',falta:false,sec:'mejoras'};                                             // cómo se ven la caja, la Pokédex y la tienda
const CU=document.body,MAIN=()=>document.querySelector('main'),q=s=>cont.querySelector(s),existe=x=>x!=null&&x!=='',quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const ANCHA=matchMedia('(orientation:landscape) and (min-width:900px) and (min-height:521px)'),GIRADA=matchMedia('(orientation:landscape) and (max-height:520px)'),doble=()=>ANCHA.matches||GIRADA.matches;   // doble = el campo a un lado y la página al otro

// ---------- Guardar ----------
function guarda(){if(!P)return;P.hora=Date.now();guardado=performance.now();const ok=GuardadoIdle.guardar(P);if(!ok&&!sinSitio&&vivo){sinSitio=true;X.avisa('El navegador no deja guardar la partida. Haz una copia en Ajustes.','mal')}}

// ---------- Entrar y salir ----------
function viste(){V=PantallasIdle;X=PiezasIdle;if(CU.style.getPropertyValue('--tela'))return;const C=MODOS.find(m=>m.id==='idle').col,S=CU.style;for(const[k,u]of Object.entries(X.fondos()))S.setProperty(k,u);
 C.forEach((c,i)=>S.setProperty('--im'+(i+1),c));S.setProperty('--sellos',`url(${new URL(asset('img/idle/sellos.png'),document.baseURI).href})`);S.setProperty('--sello-w',SELLOS.an+'px');S.setProperty('--sello-h',SELLOS.al+'px');S.setProperty('--sello-n',String(SELLOS.col));
 S.setProperty('--cosas',`url(${new URL(asset('img/aventura/cosas.png'),document.baseURI).href})`);S.setProperty('--hoja',COSAS_AV.w+'px')}
async function abrir(c,v){viste();cont=c;volver=v;const yo=++turno;if(typeof lab!=='undefined'&&lab)$('#lex').onclick();cont.onclick=toca;cont.onchange=elegidoEnLista;P=null;noche();pintaBarra();
 const p=await GuardadoIdle.cargar();if(yo!==turno)return;if(p){P=p;entra()}else{elegido=0;nuevo()}}
const nuevo=()=>{cont.innerHTML=V.inicio(elegido,Perfil.nombre,X.persona(Perfil.avatar));paisajes(cont)};
function entra(){vivo=true;tab='ruta';pila=[];postal=null;D=[];reto=null;flojera=desdeCaida=0;const seg=(Date.now()-P.hora)/1000,R=seg>0?Idle.fuera(P,seg,{auto:OP.evo}):null;
 CU.classList.add('idle-on');monta();A.precarga(Idle.equipo(P).map(p=>[p.e,p.sh]).concat(Idle.zona(P.zona).enc.map(x=>[x[0],0])));
 A.entra(P,OP);guarda();clearInterval(reloj);reloj=setInterval(latido,200);if(OP.luz)pantalla(true);if(R)deVuelta(R);pinta(0);mide()}
function cerrar(){turno++;para(PV);PV=[];if(!vivo){P=null;if(cont)cont.innerHTML='';return}X.cierraVentanas();guarda();vivo=false;clearInterval(reloj);pantalla(false);quitaEscena();finCentro();if(vigia)vigia.disconnect();if(ojo)ojo.disconnect();A.oculta(false);A.sale();if(MAR)MAR.para();MAR=null;CU.classList.remove('idle-on','idle-reto');delete CU.dataset.idle;Consola.letra='';Object.assign(VISOR,{w:W,h:H,dx:0,dy:0,y:58});
 document.querySelectorAll('.id-enc').forEach(e=>e.remove());cola=[];escenas=[];cont.innerHTML='';P=null}
// La postal de tu equipo. Si vuelves a medio gimnasio, espera a que termine
let postal=null;function deVuelta(R){if(R.seg>=300){const o={k:'fuera',R};if(reto)postal=o;else pila=[o]}else if(R.victorias)apunta({i:X.ic('mapa'),t:`Mientras no mirabas (${V.tiempo(R.seg)}): ${V.num(R.victorias)} combates ganados.`});equipo()}
document.addEventListener('visibilitychange',()=>{if(!vivo)return;if(document.hidden){guarda();return}
 const R=Idle.fuera(P,(Date.now()-P.hora)/1000,{auto:OP.evo});if(R){if(!reto)A.cambia(false);deVuelta(R);if(!reto)pinta(R.seg>=300?0:null);guarda()}if(OP.luz)pantalla(true)});
addEventListener('pagehide',()=>{if(vivo&&!document.hidden)guarda()});
// Que no se apague la pantalla (solo si se pide en Ajustes y el navegador deja)
let candado=null;async function pantalla(on){try{if(on){candado=await navigator.wakeLock.request('screen');if(!vivo||!OP.luz)pantalla(false)}else if(candado){const c=candado;candado=null;await c.release()}}catch(e){candado=null}}
// De noche, papel oscuro (o siempre, o nunca: Ajustes → Idle → Papel)
function noche(){const l=OP.papel==='hora'&&typeof Campamento!=='undefined'&&Campamento.luz();CU.classList.toggle('id-noche',OP.papel==='oscuro'||!!(l&&l.noche))}

// ---------- Armazón ----------
function monta(){para(PV);PV=[];cont.innerHTML=V.cabecera(P)+`<button class="id-min" data-a="pestana" data-x="ruta" aria-label="Volver al combate"><i class="c"></i><span><i class="id-ba ps"></i><b></b></span><u>VS</u><span><i class="id-ba ps"></i><b></b></span><i class="c"></i></button><div class="id-izq"></div>${V.marcha(P)}<div class="id-lom" aria-hidden="true"></div><nav class="id-nav" aria-label="Páginas del cuaderno"></nav><section class="id-hoj" tabindex="-1"><div class="id-pag"></div></section>`;
 // Lo que va encima del campo cuelga del propio campo
 document.querySelectorAll('.id-enc').forEach(e=>e.remove());const e=document.createElement('div');e.className='id-enc';e.innerHTML=`${V.placas()}<button class="rel verde id-vel" data-a="vel" aria-label="Velocidad"></button><div class="id-avs" role="status"></div>`;e.onclick=toca;document.querySelector('#game .cw').append(e);
 if(MAR)MAR.para();MAR=MarchaIdle.monta(q('.id-mar canvas'),{zona:Idle.zona(P.zona),equipo:Idle.equipo(P)});equipo();velocidad();vigila();if(ojo)ojo.disconnect();if(window.ResizeObserver){ojo=new ResizeObserver(mide);ojo.observe(MAIN())}}
let ojo=null;for(const m of[ANCHA,GIRADA])m.addEventListener?m.addEventListener('change',()=>{if(vivo){pinta();mide()}}):m.addListener(()=>{if(vivo){pinta();mide()}});
// Reparte el sitio entre el campo y la marcha cuando van en la página de la izquierda, y aparta la acción de los letreros de arriba
function mide(){if(!vivo||reto)return;const S=CU.style,g=document.querySelector('#game .cw');
 if(doble()){const z=q('.id-izq'),pc=ANCHA.matches,b=pc?18:0,hu=pc?16:0,w=z.clientWidth-2*b,h=z.clientHeight-2*b,mar=pc?132:118,aw=Math.floor(Math.max(200,Math.min(w,(h-mar-hu)*W/H))/2)*2,ah=Math.round(aw*H/W);S.setProperty('--aw',aw+'px');S.setProperty('--ah',ah+'px');S.setProperty('--mh',Math.min(h-ah-hu,Math.max(mar,Math.round(w*.7)))+'px')}
 else{S.removeProperty('--aw');S.removeProperty('--ah');S.removeProperty('--mh')}
 const a=g.clientWidth;if(a){const k=W/a,t=(doble()&&!ANCHA.matches?40:48)*k;Object.assign(VISOR,{w:W,h:H,dx:0,dy:-t/2,y:Math.min(170,t+34)});Consola.letra=a<620?'v':a<1000?'h':'pc'}
 {const e=g.querySelector('.id-enc');if(e)e.classList.toggle('chico',a>0&&a<350)}for(const e of g.querySelectorAll('.id-pl'))e._m=null;titulo();rs();late()}
// Si al deslizar la página el campo queda fuera de la pantalla, tampoco hace falta dibujarlo
let lejos=false,vigia=null;const tapa=()=>A.oculta(tapada||lejos);function vigila(){if(vigia)vigia.disconnect();lejos=false;if(!window.IntersectionObserver)return;vigia=new IntersectionObserver(L=>{lejos=!L[L.length-1].isIntersecting;tapa()});vigia.observe(document.querySelector('#game .cw'))}
const avisos=()=>({ruta:Idle.objetivo(P).t==='lider',equipo:P.pokes.filter(p=>P.equipo.includes(p.u)&&V.avisoPoke(P,p)).length||0});
function nav(){const n=q('.id-nav'),h=V.nav(tab,avisos());if(n&&n._h!==h){n._h=h;n.innerHTML=h}}   // solo si cambia: así no se pierde un toque a medias
function equipo(){const e=q('.id-eq');if(!e)return;e.innerHTML=V.chapas(P);if(MAR)MAR.pon({zona:Idle.zona(P.zona),equipo:Idle.equipo(P)});late()}
function velocidad(){const b=document.querySelector('.id-vel');if(b){b.innerHTML=`x${OP.vel}`;b.setAttribute('aria-label',`Velocidad: x${OP.vel}. Tocar para cambiarla`)}}

// ---------- Páginas ----------
const suelo=()=>{const z=Idle.zona(P.zona);return{b:z.b,z:z.id}},nom=e=>KANTO_ESP[e].n;
const RAIZ={ruta:()=>V.ruta(P,D),mapa:()=>V.mapa(P),equipo:()=>V.equipo(P,F),dex:()=>V.dex(P,F.falta),tienda:()=>V.tienda(P,F.sec)};
// Las que se apilan: o → [título, html]. Si ya no tienen sentido (un Pokémon transferido), devuelven null y se quitan
const PAG={ayuda:()=>['Cómo funciona',V.ayuda()],ficha:o=>{const p=Idle.poke(P,o.x);return p&&[nom(p.e),V.ficha(P,o.x,{...suelo(),mas:o.mas})]},especie:o=>[P.vistos[o.x]||P.dex[o.x]?nom(o.x):'Número '+o.x,V.especie(P,o.x)],
 hueco:o=>Idle.poke(P,o.x)&&['¿A quién sustituye?',V.elegirHueco(P,o.x)],antes:o=>{const R=V.datosReto(P,o.x);return[R.t==='lider'?'Gimnasio de '+R.n:R.n,V.antes(P,R,P.mano)]},
 fin:o=>[o.g?'¡Victoria!':'Otra vez será',V.resultado(P,o.R,o.g,o.r)],fuera:o=>['Mientras no estabas',V.fuera(P,o.R)]};
const rollo=()=>doble()?q('.id-hoj'):MAIN(),cima=()=>pila[pila.length-1];
let PV=[];const para=L=>{for(const p of L)p.para()};   // paisajes de la página que se ve
// y: por dónde se queda (nada = como estaba)
function pinta(y){if(!vivo||reto)return;let o,r;for(;;){o=cima();r=o?PAG[o.k](o):null;if(!o||r)break;pila.pop()}const pag=q('.id-pag');if(!pag)return;const R=rollo();if(y==null)y=R.scrollTop;
 const sub=!!o,antes=tapada;CU.dataset.idle=sub?'sub':tab;tapada=!doble()&&(sub||tab!=='ruta');tapa();TIT=sub?r[0]:tab==='ruta'?Idle.zona(P.zona).n:V.TITULO[tab];
 const viejos=PV;PV=[];pag.innerHTML=((sub?`<header class="id-cap"><button class="rel verde id-b" data-a="atras" aria-label="Volver">${Pixel.ic('izq','#fff')}</button><h2>${r[0]}</h2></header>`:'')+(sub?r[1]:RAIZ[tab]())).replace(/ %/g,'\u00a0%');pag.className='id-pag p-'+(sub?o.k:tab);para(viejos);
 const b=q('.id-cab [data-a=atras]');b.innerHTML=Pixel.ic(sub&&!ANCHA.matches?'izq':'casa','#3a5a30');b.setAttribute('aria-label',sub&&!ANCHA.matches?'Volver':'Volver al menú de modos');
 nav();titulo();viva();late();ajusta1(pag.querySelectorAll('.id-pol>b'));R.scrollTop=y;paisajes(pag);if(antes&&!tapada)mide()}
let TIT='';
// El título de la cabecera, tan grande como quepa. En los móviles más estrechos, el nombre corto de la pestaña (el de la zona ya está en la página)
function titulo(){const t=q('.id-cab h2');if(!t)return;const s=ANCHA.matches?'Cuaderno de Kanto':TIT,T=[28,26,24,22,20,18,16];t.textContent=s;t.style.fontSize='';const w=t.clientWidth;if(!w||t.scrollWidth<=w)return;
 let n=Pixel.talla(s,w,T);if(n<20&&!pila.length&&!ANCHA.matches){const c=V.PEST.find(p=>p[0]===tab)[1];if(c!==s){t.textContent=c;n=Pixel.talla(c,w,[30,...T])}}t.style.fontSize=n+'px'}
// Los nombres largos, algo más pequeños en las fotos estrechas
const ajusta1=L=>{for(const b of L)if(b.clientWidth>20&&b.scrollWidth>b.clientWidth)b.style.fontSize=Pixel.talla(b.textContent,b.clientWidth,[20,19,18,17,16,15])+'px'};
// Abre una página encima de la que hay. o.sola = cierra antes las demás
function ve(k,o={}){const c=cima();if(c)c.y=rollo().scrollTop;else alto[tab]=rollo().scrollTop;if(o.sola)pila=[];pila.push({k,...o});pinta(0);foco()}
const alto={};function atras(){const o=pila.pop();if(!o)return volver&&volver();const c=cima();pinta(c?c.y||0:alto[tab]||0);foco()}
const foco=()=>{const h=q('.id-hoj');if(h&&!h.contains(document.activeElement))h.focus({preventScroll:true})};
function pestaña(k){const igual=k===tab&&!pila.length;pila=[];tab=k;pinta(0);if(k==='mapa'&&!igual){const a=q('.id-sit.aqui');if(a){const R=rollo(),h=a.getBoundingClientRect(),r=R.getBoundingClientRect();R.scrollTop+=h.top-r.top-R.clientHeight*.42}}foco()}
// Los paisajes de la página: cada <canvas data-pai> con su Pokémon o su entrenador encima
function paisajes(raiz){for(const cv of raiz.querySelectorAll('canvas[data-pai]')){const o=JSON.parse(cv.dataset.pai);let F=null,T=null,t0=-9,ya=0;
  if(o.e)Figuras.frente((o.sh?'shiny/':'')+o.e).then(f=>{F=f;v.ahora()});if(o.gente){const i=new Image();i.onload=()=>{T=i;v.ahora()};i.onerror=()=>{i.onerror=null;i.src=asset('img/inicio/silueta.png')};i.src=ENTRENADORES.url(o.gente)}
  const v=Paisajes.vista(cv,{zona:o.zona,tipo:o.tipo,sem:o.sem,pie:o.pie||[.5,.86],hor:o.hor||.5,base:o.base||54,z:o.z||(cv.clientHeight>=290?3:2),alta:!o.chico,vivo:()=>ya-t0<.5,alPintar(g,e){ya=e.t;const s=o.chico?Math.min(1,(e.H-6)/(F?F.h+10:80)):1,k=(ya-t0)/.45,h=k<1&&k>0?Math.sin(k*Math.PI)*12:quieto()||o.chico?0:Math.abs(Math.sin(e.t*2.2))*1.6;
   if(F){Figuras.sombra(g,e,e.x,e.y+1,Math.min(30,F.w*.42*s));Figuras.posa(g,F,e.x,e.y+1-h,s,o.sil?'#1f2b2a':o.gris?'#8b938c':null,o.sil?1:.62)}else if(T){Figuras.sombra(g,e,e.x,e.y+1,20);g.drawImage(T,Math.round(e.x-40),Math.round(e.y-78+PiezasAV.pies(o.gente)),80,80)}}});
  if(o.salta&&F!==0)cv.onclick=()=>{t0=ya;X.suena('pop',.4);v.ahora()};PV.push(v)}}

// ---------- Los números que cambian mientras se juega ----------
const VIVOS={dinero:()=>V.corto(P.dinero),poder:()=>V.num(Idle.poderEquipo(P)),ganadas:()=>V.num(P.victorias[P.zona]||0),
 faltan:()=>{const o=Idle.objetivo(P);return o.total?String(o.total-o.hecho):null},ritmo:()=>{const r=Idle.ritmo(P);return r==null?'Midiendo…':(r*60).toLocaleString('es-ES',{maximumFractionDigits:r*60<10?1:0})},
 ritmoDinero:()=>{const r=Idle.ritmo(P);if(r==null)return'Midiendo…';const z=Idle.zona(P.zona);return V.corto(r*60*Idle.dineroDe((z.nv[0]+z.nv[1])/2)*Idle.bonoDinero(P))},noche:()=>{const r=Idle.ritmo(P);return r==null?'Midiendo…':V.corto(Math.floor(r*Idle.CFG.fuera.tope))+' combates'}};
function viva(raiz=cont){for(const e of raiz.querySelectorAll('[data-viv]')){const k=e.dataset.viv;if(k==='avance'){const o=Idle.objetivo(P);if(o.total)e.style.setProperty('--q',Math.min(1,o.hecho/o.total).toFixed(4));continue}
  const t=k.startsWith('nivel:')?(p=>p?String(p.n):null)(Idle.poke(P,+k.slice(6))):k.startsWith('falta:')?V.falta(P,k.slice(6)):VIVOS[k]&&VIVOS[k]();if(t!=null&&e.textContent!==t){e.textContent=t;const b=k.startsWith('nivel:')&&e.closest('[aria-label]');if(b)b.setAttribute('aria-label',b.getAttribute('aria-label').replace(/nivel \d+/,'nivel '+t))}}
 for(const b of raiz.querySelectorAll('[data-precio]'))b.disabled=+b.dataset.precio>P.dinero}
const pon=(e,v)=>{v=v.toFixed(3);if(e._q!==v){e._q=v;e.style.setProperty('--q',v)}},color=(e,v)=>{const c=v<.2?'id-ba ps mal':v<.5?'id-ba ps reg':'id-ba ps';if(e.className!==c)e.className=c};
// Cinco veces por segundo: las barras del equipo y las de quienes luchan (y guardar cada 10 s)
function latido(){if(!vivo||document.hidden)return;late();if(performance.now()-guardado>1e4)guarda();if(performance.now()-tHora>3e4){tHora=performance.now();noche()}}
let tHora=0;function late(){if(reto)return;
 for(const c of cont.querySelectorAll('.id-eq [data-u]')){const u=+c.dataset.u,p=Idle.poke(P,u);if(!p)continue;const s=A.como(u),b=c.querySelectorAll('.id-ba');pon(b[0],s.v);color(b[0],s.v);pon(b[1],V.fracXp(p));c.classList.toggle('act',s.act);c.classList.toggle('ko',s.ko);if(MAR)MAR.como(u,s)}
 const L=[0,1].map(s=>mons.find(m=>m.side===s&&!m.dead)),w=A.estado().w;
 for(const[s,e]of[...document.querySelectorAll('.id-enc .id-pl')].entries()){const m=L[s];if(m&&e._m!==m){e._m=m;const T=TY[m.t],b=e.querySelector('em');e.querySelector('.c').innerHTML=X.cara(T.esp,40,{ya:1,c:'mini',sh:s&&w&&w.sh});const n=e.querySelector('b');n.textContent=T.n;n.style.fontSize='';b.innerHTML='<i>Nv </i>'+T.nv;ajusta1([n]);
   if(s){const d=P.dex[T.esp];e.classList.toggle('nue',!d);e.classList.toggle('mio',!!d)}}
  const v=m?Math.max(0,m.hp)/m.max:e._m?0:1,b=e.querySelector('.id-ba');pon(b,v);color(b,v)}
 if(tapada){const M=q('.id-min');M.querySelectorAll(':scope>span').forEach((e,s)=>{const m=L[s],c=M.querySelectorAll(':scope>.c')[s];if(m&&e._m!==m){e._m=m;const T=TY[m.t];c.innerHTML=X.cara(T.esp,40,{ya:1,c:'mini'});e.lastChild.textContent=T.n}const v=m?Math.max(0,m.hp)/m.max:e._m?0:1;pon(e.firstChild,v);color(e.firstChild,v)})}}

// ---------- Diario y avisos sobre el campo ----------
let cola=[],escenas=[],escena=null;
function apunta(l){if(!l)return;D.unshift(l);if(D.length>40)D.length=40;if(tab==='ruta'&&!pila.length&&!reto&&vivo){const o=q('.id-pag .id-dia');if(o)o.innerHTML=V.diario(D)}}
function cuenta(ev){for(const s of ev){if(s.k==='nivel'&&!P.equipo.includes(s.u))continue;const l=V.suceso(P,s);apunta(l);if(s.k==='nivel'){const c=q(`.id-eq [data-u="${s.u}"]`);if(MAR)MAR.salta(s.u,14);if(c){c.classList.remove('sube');void c.offsetWidth;c.classList.add('sube')}}
  if(s.k==='evo'&&OP.escena&&!tapada&&P.equipo.includes(s.u)&&!document.hidden)escenaEvo(s);else if(l&&l.g)avisa(l)}}
// Un aviso cada vez, abajo del campo. Con el campo tapado (móvil), abajo de la pantalla
function avisa(l){if(!vivo||reto)return;if(tapada){X.avisa(`${l.i||''}<span>${l.t}</span>`,l.c);return}cola.push(l);if(cola.length>4)cola.splice(0,cola.length-4);if(cola.length===1)sigue()}
function sigue(){const c=document.querySelector('.id-avs');if(!vivo||!cola.length||!c)return;const l=cola[0];c.innerHTML=`<div class="${l.c||''}">${l.i||''}<span>${l.t}</span></div>`;setTimeout(()=>{if(cola[0]!==l)return;cola.shift();if(cola.length)sigue();else c.innerHTML=''},cola.length>2?1300:2300)}
const sinAvisos=()=>{cola=[];const c=document.querySelector('.id-avs');if(c)c.innerHTML=''};
// La evolución se ve en grande y el combate espera. Si evolucionan varios, uno detrás de otro (tres como mucho). entera = a pantalla completa
function escenaEvo(s,entera){const p=Idle.poke(P,s.u);if(escenas.length<3)escenas.push({...s,sh:p&&p.sh,entera});if(!escena)otraEvo()}
function quitaEscena(){escenas=[];if(escena){const e=escena;escena=null;clearTimeout(e.tm);if(e.v)e.v.para();e.d.remove();if(!document.querySelector('#aj.on'))paused=false}}
function otraEvo(){const s=escenas.shift();if(!s||!vivo||reto)return;paused=true;const d=document.createElement('div'),sh=s.sh?'shiny/':'',z=Idle.zona(P.zona),E=escena={d,tm:0,v:null};d.className='id-esc'+(s.entera&&!doble()?' entera':'');d.setAttribute('role','status');
 d.innerHTML=`<canvas></canvas><p><span>¡<b>${nom(s.de)}</b> está evolucionando!</span></p>`;(s.entera&&!doble()?cont:document.querySelector('.id-enc')).append(d);const c=d.querySelector('canvas'),dur=quieto()?.1:2.1;let F=null,G=null,t0=null,ya=false;Figuras.frente(sh+s.de).then(f=>F=f);Figuras.frente(sh+s.a).then(f=>G=f);X.suena('carga',.6);
 const alta=c.clientHeight>c.clientWidth;E.v=Paisajes.vista(c,{zona:z.b,sem:z.id,pie:[.5,alta?.64:.84],hor:alta?.44:.5,z:Math.max(2,Math.floor(Math.min(c.clientHeight/118,c.clientWidth/118))),base:58,vivo:()=>true,alPintar(g,e){if(!F||!G)return;if(t0==null)t0=e.t;const t=e.t-t0,k=Math.min(1,t/dur);
  if(k<1){const n=Math.floor(Math.pow(k,2.6)*13),otra=n%2===1,b=k<.28?k/.28:1;for(let i=0;i<10;i++){const a=i*.628+e.t*1.6,r=70*(1-((e.t*.9+i*.37)%1));Figuras.estrella(g,e.x+Math.cos(a)*r,e.y-36+Math.sin(a)*r*.7,i%2?'#fff6c8':'#ffffff',1)}Figuras.posa(g,otra?G:F,e.x,e.y,1,'#ffffff',b)}
  else{const u=Math.min(1,(t-dur)/.5);if(!ya){ya=true;X.suena('tachan',0)}Figuras.sombra(g,e,e.x,e.y+1,Math.min(32,G.w*.42));Figuras.posa(g,G,e.x,e.y+1,1,'#ffffff',1-u);if(t-dur<1.1)for(let i=0;i<12;i++){const a=i*.5236,r=(t-dur)*78;Figuras.estrella(g,e.x+Math.cos(a)*r,e.y-38+Math.sin(a)*r*.8,i%2?'#ffd23f':'#fff6c8',2)}}}});
 const fin=()=>{if(escena!==E)return;E.v.para();d.remove();escena=null;if(!vivo)return;if(!document.querySelector('#aj.on'))paused=false;equipo();if(s.entera)pinta();if(escenas.length)otraEvo()};
 E.tm=setTimeout(()=>{d.querySelector('p').innerHTML=`<span>¡<b>${nom(s.de)}</b> ha evolucionado a <b>${nom(s.a)}</b>!</span>`;E.tm=setTimeout(fin,quieto()?1700:2100)},dur*1000+(quieto()?0:150));d.onclick=ev=>{ev.stopPropagation();if(ya){clearTimeout(E.tm);fin()}}}

// ---------- Lo que avisa la arena ----------
A.on.salvaje=w=>{P.vistos[w.e]=1;if(w.sh)avisa({i:X.cara(w.e,40,{sh:1,ya:1,c:'mini'}),t:`<b>¡Un ${nom(w.e)} shiny!</b>`,c:'brilla'})};
A.on.gana=w=>{const r=Idle.victoria(P,w,{auto:OP.evo});desdeCaida++;if(desdeCaida>5)flojera=0;const cambia=r.ev.some(s=>['zona','lider','jefe'].includes(s.k)),nuevos=r.ev.some(s=>s.k==='evo'||s.k==='cap'&&s.equipo),raiz=!pila.length;if(MAR)MAR.salta();cuenta(r.ev);
 if(nuevos&&!escena)equipo();if(raiz&&(cambia&&(tab==='ruta'||tab==='mapa')||tab==='ruta'&&r.ev.some(s=>s.nueva)))pinta();else viva();if(cambia||r.ev.some(s=>s.k==='evo'||s.k==='puede'))nav();if(cambia||r.cap&&w.sh)guarda();return r.cap&&OP.bola};
A.on.pierde=()=>{apunta(V.suceso(P,{k:'centro'}));flojera=desdeCaida<4?flojera+1:0;desdeCaida=0;finCentro();const d=document.createElement('div');d.className='id-cen';d.setAttribute('role','status');d.innerHTML=`<canvas></canvas><p><b>Centro Pokémon</b><span>${flojera>1?'Esta ruta aún es demasiado dura. Prueba en una anterior.':'Tu equipo se está recuperando.'}</span></p>`;document.querySelector('.id-enc').append(d);
 // Las bolas del equipo van cayendo en la máquina y, cuando están todas, se iluminan tres veces
 const c=d.querySelector('canvas'),n=Idle.equipo(P).length;let t0=null;CEN=Paisajes.vista(c,{zona:'centro',sem:'pc',hor:.56,pie:[.5,.9],z:Math.max(2,Math.floor(Math.min(c.clientHeight/92,c.clientWidth/190))),vivo:()=>true,alPintar(g,e){if(t0==null)t0=e.t;const t=e.t-t0,y=Math.round(e.H*.56)-6,x=Math.round(e.W/2),w=n*19+10,luz=t>2.1&&t<3.7&&Math.floor((t-2.1)*3.75)%2===0;
  g.fillStyle='#1d1530';g.fillRect(x-(w>>1)-1,y-7,w+2,8);g.fillStyle='#c3ccdc';g.fillRect(x-(w>>1),y-6,w,6);g.fillStyle='#eef2fb';g.fillRect(x-(w>>1),y-6,w,2);if(luz)e.elipse(x,y-14,(w>>1)+6,17,'rgba(255,236,150,.45)');
  for(let i=0;i<n;i++){const k=(t-.2-i*.28)/.16;if(k<=0)continue;const X=x-(n-1)*9.5+i*19;e.pieza('poke0',X,y-3-Math.round(Math.max(0,1-k)*16));if(luz){g.fillStyle='rgba(255,255,255,.55)';g.fillRect(Math.round(X-5),y-17,10,11)}}}})};
let CEN=null;function finCentro(){if(CEN)CEN.para();CEN=null;document.querySelectorAll('.id-cen').forEach(e=>e.remove())}
A.on.vuelve=()=>{finCentro();if(MAR)MAR.salta()};
// Gimnasios y jefes: el combate va en la pantalla de siempre (js/ui/consola.js) y al acabar se abre la página con el resultado
function combate(x){X.cierraVentanas();finCentro();sinAvisos();quitaEscena();reto=V.datosReto(P,x);pila=[];para(PV);PV=[];A.oculta(false);CU.classList.add('idle-reto');A.precarga(reto.eq.map(p=>[p.e,0]));A.ponMano(!!P.mano);A.reta({eq:reto.eq,vida:reto.vida,atq:reto.atq,campo:reto.b?Campos.paraZona(reto.b,reto.id):Campos.paraTipo(reto.tipo)})}
function aRuta(pag){if(!reto)return;reto=null;CU.classList.remove('idle-reto');tab='ruta';pila=[postal,pag].filter(Boolean);postal=null;A.ruta();pinta(0);equipo();guarda();setTimeout(mide,0)}   // después de que consola.js deje el campo como estaba
A.on.fin=g=>{const R=reto;if(!R)return;const r=g?R.t==='lider'?Idle.vence(P,R.id,{auto:OP.evo}):Idle.venceJefe(P,R.id,{auto:OP.evo}):null;if(r)for(const s of r.ev)if(s.k!=='nivel')apunta(V.suceso(P,s));aRuta({k:'fin',R,g,r})};
A.on.rinde=()=>aRuta({k:'antes',x:reto.t+':'+reto.id});A.on.mano=v=>{P.mano=v};

// ---------- Botones ----------
// Después de tocar algo del equipo: al campo, a la marcha y a la página
function cambiado(){A.cambia(false);equipo();pinta();guarda()}
const par=x=>x.split(':').map(Number);
const HACE={
 atras:(x,b)=>ANCHA.matches&&b.closest('.id-cab')?volver&&volver():atras(),salir:()=>volver&&volver(),ajustes:()=>Ajustes.abre('idle'),pestana:x=>pestaña(x),vel:()=>Ajustes.pon('idle-vel',String(OP.vel%3+1)),
 elige:x=>{elegido=+x;para(PV);PV=[];nuevo();const b=q('[aria-checked=true]');if(b)b.focus({preventScroll:true});X.suena('pop',.4)},empieza:()=>{if(elegido){para(PV);PV=[];P=Idle.nueva(elegido);guarda();entra()}},importa:()=>recupera(),
 viaja:x=>{if(reto||!Idle.viaja(P,x))return;finCentro();A.precarga(Idle.zona(x).enc.map(y=>[y[0],0]));A.cambia(true);const r=tab==='ruta'&&!pila.length;tab='ruta';pila=[];flojera=desdeCaida=0;equipo();pinta(r?null:0);guarda()},
 ayuda:()=>ve('ayuda'),ficha:x=>ve('ficha',{x:+x}),especie:x=>ve('especie',{x:+x}),dexfalta:()=>{F.falta=!F.falta;pinta()},seccion:x=>{F.sec=x;pinta(0)},
 auto:()=>{Idle.equipoAuto(P);cambiado();X.avisa('Ya está: los seis más fuertes.')},contra:x=>{Idle.equipoContra(P,V.datosReto(P,x).eq);cambiado()},caja:x=>{if(Idle.aCaja(P,+x))cambiado()},primero:x=>{if(Idle.intercambia(P,+x,P.equipo[0]))cambiado()},
 alequipo:x=>{if(Idle.alEquipo(P,+x))cambiado();else ve('hueco',{x:+x})},sustituye:x=>{const[u,v]=par(x);if(Idle.alEquipo(P,u,P.equipo.indexOf(v))){pila.pop();cambiado()}},
 transfiere:async x=>{const p=Idle.poke(P,+x);if(!p||!await X.pregunta(`¿Transferir a ${nom(p.e)}?`,`Es de nivel ${p.n}. Se convierte en caramelos de su línea y no se puede deshacer.`,'Transferir','rojo')||!vivo)return;const n=Idle.transfiere(P,p.u);if(n){pila.pop();cambiado();X.avisa(`${X.caramelo()}<span>+${n} caramelos de ${nom(Idle.linea(p.e))}.</span>`)}},
 evoluciona:x=>{const[u,a]=par(x),p=Idle.poke(P,u),ev=p&&Idle.evoluciona(P,p,a);if(!ev)return;for(const s of ev)apunta(V.suceso(P,s));A.cambia(false);guarda();if(OP.escena){if(doble())cambiado();else rollo().scrollTop=0;escenaEvo(ev[0],true)}else{cambiado();avisa(V.suceso(P,ev[0]))}},
 estrella:x=>{const p=Idle.poke(P,+x);if(p&&Idle.subeEstrella(P,p)){X.suena('nivel');cambiado()}},ataque:x=>{const o=cima();if(!o||o.k!=='ficha')return;if(!o.mas){o.mas=true;return pinta()}const p=Idle.poke(P,o.x);if(Idle.ponAtaque(P,p,x))cambiado();else X.avisa(Idle.ataques(P,p).includes(x)?'Tiene que llevar al menos uno.':'Ya lleva cuatro. Quita uno antes.')},
 masataques:()=>{const o=cima();o.mas=!o.mas;pinta()},atauto:x=>{Idle.poke(P,+x).mv=null;cambiado()},
 mega:x=>{const i=x.indexOf(':'),p=Idle.poke(P,+x.slice(0,i));p.obj=x.slice(i+1);cambiado()},compra:x=>{const[t,id]=x.split(':');if(!Idle.compra(P,t,id))return;X.suena('moneda');if(t==='mts')A.cambia(false);pinta();guarda()},
 antes:x=>ve('antes',{x,sola:cima()&&cima().k==='fin'}),mano:x=>{P.mano=x==='1';pinta()},combate:x=>combate(x),
};
function toca(e){const b=e.target.closest('[data-a]');if(!b||b.disabled||b.closest('.id-ven'))return;const f=HACE[b.dataset.a];if(f)f(b.dataset.x,b)}
function elegidoEnLista(e){const c=e.target.dataset.c;if(c){F[c]=e.target.value;pinta()}}
addEventListener('keydown',e=>{if(!vivo||reto||CU.dataset.modo!=='idle'||e.key!=='Escape'||e.defaultPrevented||X.hayVentana()||/INPUT|SELECT/.test(e.target.tagName)||document.querySelector('#aj.on'))return;if(escena)return;e.preventDefault();atras()});

// ---------- Lo que llama Ajustes ----------
function ajusta(k,v){OP[k]=v;if(k==='papel'){if(V)noche();return}if(k==='luz'){if(vivo)pantalla(v);return}if(k==='xp10'){Idle.CFG.prueba=v?10:1;return}if(!['vel','ligero','transf'].includes(k))return;A.opcion(k,v);if(vivo&&k==='vel')velocidad()}
const dice=t=>{if(vivo&&!reto)X.avisa(t,'mal');else alert(t)};
async function copia(){const p=P||await GuardadoIdle.cargar();if(!p){dice('Todavía no has empezado ninguna partida en el modo Idle.');return}const a=document.createElement('a'),u=URL.createObjectURL(new Blob([GuardadoIdle.exporta(p)],{type:'application/json'}));a.href=u;a.download=`idle-kanto-${new Date().toISOString().slice(0,10)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5e3)}
function recupera(){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{if(!f.files[0])return;let p;try{p=GuardadoIdle.importa(await f.files[0].text())}catch(e){dice(e.message);return}
  const hay=P||await GuardadoIdle.cargar();if(hay&&!confirm('Esto sustituye la partida que tienes en este aparato por la de la copia. ¿Seguir?'))return;p.hora=Date.now();recarga(p)};f.click()}
async function borra(){if(!confirm('¿Borrar la partida del modo Idle y empezar de cero? No se puede deshacer.'))return;recarga(null)}
// Cambia la partida guardada y, si estamos en el modo, vuelve a entrar con ella
async function recarga(p){const dentro=CU.dataset.modo==='idle';if(vivo)cerrar();await GuardadoIdle.borrar();if(p)GuardadoIdle.guardar(p);if(dentro)abrir(cont,volver)}
const accion=k=>({copia,recupera,borra,hora(){if(!vivo||reto){dice('Entra en el modo Idle y ponte en una ruta para usarlo.');return}const R=Idle.fuera(P,3600,{auto:OP.evo});if(R){A.cambia(false);pila=[{k:'fuera',R}];equipo();pinta(0);guarda()}},dinero(){if(!vivo){dice('Entra en el modo Idle para usarlo.');return}P.dinero+=50000;pinta();guarda()}}[k])();
return{abrir,cerrar,ajusta,accion,datos:()=>({vivo,P,tab,pila,reto,OP,D,V,MAR,tapada}),ve,pestaña};
})();
