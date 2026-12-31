// RENDIMIENTO Y VELOCIDAD: opciones del motor de combate, APAGADAS por defecto. Va justo DESPUÉS de js/nucleo/calidad.js.
// Se eligen una a una en ⚙️ Ajustes → Rendimiento (js/ui/ajustes.js) y valen para todos los modos. El daño y las reglas no cambian.
//  · RENDI             lo elegido por el jugador. Para cambiarlo: ponRendi('restos',false).
//      particulas 'todas' | 'menos' | 'pocas' · destrozos (suelo que se rompe) · restos (fuego, hielo, charcos… que dejan los ataques) ·
//      carteles (¡A luchar!, ¡K.O.!, nombre del ataque en grande, aros de aviso) · fogonazos (destellos a pantalla completa) · textos (daño, estados) ·
//      escenas 'completas' | 'rapidas' | 'saltar' (Mega, Tera, Dinamax y cambios de forma: la transformación se hace igual) ·
//      escZ (movimientos Z) y escMax (Maxiataques y Gigamax): lo mismo; escMax también 'primera' = solo el primero de cada Dinamax. El daño llega igual ·
//      entradas (true = entradas y relevos rápidos) · vel (x0.5 a x3) · fps (tope de dibujos por segundo, 0 = sin tope)
//  · ponLigero(true)   modo ligero: todo al mínimo de golpe, sin tocar lo elegido (además: sin resplandor ni zoom, menos temblor, lienzo pequeño y
//                      sin transformaciones). ponLigero(false) vuelve a lo elegido.
//  · RUTAS             lo pone el modo Idle: {on: combates seguidos (entradas rápidas y sin anuncios), transf: false = nadie se transforma}
//  · ponVelocidad(n)   hace n pasos de simulación en el tiempo de uno (bucle.js). Cada paso dura siempre 1/60 s, así que se acelera todo por igual
//                      (movimiento, recargas, estados, clima) y el resultado del combate no cambia.
//  · MOTOR.fps         tope que se está usando · MOTOR.dibujos: fotogramas dibujados (para medir).
const LIGERO_CFG={
 maxParticulas:90,     // cuántas puede haber a la vez en modo ligero
 temblor:3,            // temblor máximo de pantalla (sin modo ligero llega a 15)
 entrada:.35,          // entradas rápidas: s que tarda un Pokémon en aparecer (normal: .7)
 primerAtaque:.7,      // s hasta que puede atacar al entrar (normal: 1.4)
 relevo:.4,            // s entre que cae uno y sale el siguiente de su equipo (normal: 1.4)
 cartel:.5,            // con las escenas de ataque saltadas: s que se para el combate para leer qué ataque es
 ancho:960};           // píxeles de ancho del lienzo como mucho en modo ligero
const PARTE_PART={todas:1,menos:.6,pocas:.35};   // qué parte de las partículas nuevas se queda
const RENDI={particulas:'todas',destrozos:true,restos:true,carteles:true,fogonazos:true,textos:true,escenas:'completas',escZ:'completas',escMax:'completas',entradas:false,vel:1,fps:0};
const LIGERO={on:false},RUTAS={on:false,transf:true},MOTOR={fps:0,dibujos:0};
// Restos que algunos ataques dejan en el campo. Las trampas, el sustituto o el deseo no están aquí porque avisan de algo.
const LIGERO_RESTOS=new Set(['_guardia','_aguante','_neblina','_monedas','_viento','_leviton','_salmuera','_fuego','_hielo','_charcoV','_charcoT','_barro','_arenaCaliente','_aplanado','_patines']);
const seVe=k=>!LIGERO.on&&RENDI[k];                                       // ¿se ve esto ahora?
const partePart=()=>LIGERO.on?PARTE_PART.pocas:PARTE_PART[RENDI.particulas]||1;
const entradaRapida=()=>LIGERO.on||RUTAS.on||RENDI.entradas;

function aplicaRendi(){const d=!!seVe('destrozos');if(TERR_CFG.activo&&!d)Terreno.limpia();TERR_CFG.activo=d;
 ESP_CFG.aviso=!!seVe('carteles');ESP_CFG.anuncios=ESP_CFG.aviso&&!RUTAS.on;ESP_CFG.impacto=!!seVe('fogonazos');
 if(!ESP_CFG.aviso)ESPV.avisos=[];if(!ESP_CFG.anuncios)ESPV.anun=null;if(!ESP_CFG.impacto)ESPV.invHasta=0;if(!seVe('restos'))ents=ents.filter(e=>!LIGERO_RESTOS.has(e.cu))}
function ponRendi(k,v){RENDI[k]=v;if(k==='vel'){if(!RUTAS.on)ponVelocidad(v)}else if(k==='fps')ponTope();else aplicaRendi()}
function ponLigero(v){v=!!v;if(v===LIGERO.on)return;LIGERO.on=v;aplicaRendi();
 if(v)Object.defineProperty(cx,'shadowBlur',{configurable:true,get:()=>0,set(){}});else delete cx.shadowBlur;   // las sombras difuminadas son lo más caro de dibujar en un móvil
 rs()}
function ponVelocidad(n){spd=n;const b=$('#sp');if(b&&!RUTAS.on)b.textContent='Velocidad x'+n}
// En el Idle, 60 como mucho. Con un tope de 30, la calidad automática no debe creer que el aparato va justo
function ponTope(){MOTOR.fps=RENDI.fps||(RUTAS.on?60:0);CALIDAD.minimoFps=MOTOR.fps===30?21:42}

// ---- Escenas de transformación: rápidas o saltadas (en el laboratorio se ven siempre enteras) ----
// Qué opción manda en cada escena. 'primera': entera si es el primer Maxiataque de ese Dinamax; las demás, directas al golpe
function modoEscena(A){if(typeof lab!=='undefined'&&lab)return'completas';if(!A)return RENDI.escenas;if(!A.propia)return A.esc==='z'||A.temaObj&&A.temaObj.esc==='z'?RENDI.escZ:RENDI.escenas;   // la escena del cristal Z va con su ataque
 const e=zViva(),D=e&&e.D;if(!D||!D.max)return RENDI.escZ;
 if(RENDI.escMax!=='primera')return RENDI.escMax;const m=e.o;if(A.primera==null){A.primera=m.mxVista!==m.dmxT;m.mxVista=m.dmxT}return A.primera?'completas':'saltar'}
{const a0=animaMega;animaMega=function(dt){const A=MEGA_ANIM,modo=modoEscena(A);
 if(!A||modo==='completas')return a0(dt);
 if(modo==='rapidas'){a0(dt);if(MEGA_ANIM===A)a0(dt);return}
 if(A.propia){const e=zViva();if(e&&(A.cart=(A.cart||0)+dt)<LIGERO_CFG.cartel){ponCartel(e.p.n,e.o,e.D.t,e.D.c);return}                 // un momento quieto, con el nombre del ataque
  a0(dt);if(MEGA_ANIM===A&&A.salta){A.salta();a0(dt)}return}                 // movimientos Z y Maxiataques: directo al golpe
 if(A.temaObj&&A.temaObj.esc==='z')ponCartel(A.temaObj.nombre,A.m,A.temaObj.t);
 for(let i=0;i<1200&&MEGA_ANIM===A;i++)a0(1/60)}}                                         // las demás: la escena entera en un instante, con todos sus efectos

// ---- Cartel de ataque: cuando se salta la escena de un movimiento Z o de un Maxiataque, dice quién lo lanza y cuál es ----
let CARTEL=null;
function ponCartel(n,m,t,c){n=String(n||'');if(CARTEL&&CARTEL.n===n&&CARTEL.m===m&&CARTEL.t<CARTEL.d)return;CARTEL={n,m,c:c?c[1]:TRF.colorTipo(t),t:0,d:1.35,h:performance.now()}}
{const d0=draw;draw=function(){d0.apply(this,arguments);const C=CARTEL;if(!C)return;const h=performance.now();C.t+=Math.min(.1,(h-C.h)/1000)*(paused?0:Math.max(1,spd));C.h=h;if(C.t>=C.d||!mons.includes(C.m)&&!C.m.dead){CARTEL=null;return}
 const P=TRF.posPant(C.m),a=1-TRF.tr(C.t,.35,.8);cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';if(a>0&&!C.m.dead){const r=60*Math.sqrt(C.m.dmxK||1);TRF.ondaC(P.x,P.y,r*2.2,TRF.tr(C.t,0,.5),C.c,12,1,r*.4);glow(P.x,P.y,r*1.6,C.c,.55*a)}
 TRF.rotulo(C.t,{grande:C.n.toUpperCase(),chico:`${TRF.nombre(C.m)} ${C.m.side?'🔴':'🔵'}`,cols:[C.c,'#ffffff',C.c],claro:.2,fin:1-TRF.tr(C.t,C.d-.25,C.d),y:392-(H-VISOR.h)});cx.restore()}}

// ---- Sin transformaciones (modo ligero o rutas del Idle) ----
for(const k of ['puedeMega','puedeUltra','puedeTera','puedeDinamax','puedeEternamax','puedeZ']){const f0=window[k];if(typeof f0==='function')window[k]=function(m){return LIGERO.on||!RUTAS.transf?false:f0.apply(this,arguments)}}
{const r0=regresion;regresion=function(m){return LIGERO.on||!RUTAS.transf?false:r0(m)}}                                                          // Groudon y Kyogre
{const c0=cinematica;cinematica=function(m,f,t,op){if(!LIGERO.on&&RUTAS.transf)return c0.apply(this,arguments);if(m&&!m.dead)cambiaForma(m,f,op||{})}}   // Greninja Ash, Zygarde…: cambian sin escena

// ---- Restos, partículas, fogonazos, carteles y textos ----
{const n0=nuevaFx;nuevaFx=function(id){const e=n0.apply(this,arguments);if(LIGERO_RESTOS.has(id)&&!seVe('restos'))ents.splice(ents.indexOf(e),1);return e}}
{const h0=humo;humo=function(x,y,c,n,t){return h0(x,y,c,partePart()<1?Math.ceil((n||6)*partePart()):n,t)}}
{const q0=escombros;escombros=function(x,y,c,n,v){return q0(x,y,c,partePart()<1?Math.ceil((n||10)*partePart()):n,v)}}
{const s0=step;step=function(dt){s0(dt);const q=partePart();
 if(q<1){let k=0;for(const p of ps)if(p._lig||Math.random()<q){p._lig=1;ps[k++]=p}ps.length=k}   // cada partícula nueva se sortea una sola vez
 if(!seVe('fogonazos'))sfl=0;if(!seVe('carteles'))bn=null;if(!RENDI.textos&&txt.length)txt=[];
 if(!seVe('restos')&&scars.length)scars=[];
 if(LIGERO.on){if(ps.length>LIGERO_CFG.maxParticulas)ps.splice(0,ps.length-LIGERO_CFG.maxParticulas);shk=Math.min(shk,LIGERO_CFG.temblor);cz=0}}}

// ---- Entradas y relevos rápidos ----
{const s0=spawn;spawn=function(side,u){const r=s0.apply(this,arguments),m=mons[mons.length-1];
 if(entradaRapida()&&m&&!m.lab){m.enter=Math.min(m.enter,LIGERO_CFG.entrada);m.cd=Math.min(m.cd,LIGERO_CFG.primerAtaque)}return r}}
{const d0=debilitar;debilitar=function(m){const v=m&&!m.dead,r=d0.apply(this,arguments);if(entradaRapida()&&v&&m.dead)send[m.side]=Math.min(send[m.side],LIGERO_CFG.relevo);return r}}
// El motor pregunta en cada paso quién sería el siguiente aunque no haga falta (compara a todo el banquillo): aquí solo cuando cae alguien
{const s0=siguienteDe;siguienteDe=function(s){return (LIGERO.on||RUTAS.on)&&mons.some(m=>m.side===s&&!m.dead)?null:s0(s)}}

// ---- Dibujo ----
{const r0=rs;rs=function(){r0();if(!LIGERO.on)return;ESP_CFG.bloom=false;const a=LIGERO_CFG.ancho;if(cv.width>a){cv.width=a;cv.height=Math.round(a*H/W);sc=a/W}}}
{const d0=draw;let cre=0,ant=0;draw=function(){
 if(MOTOR.fps){const paso=1000/MOTOR.fps;cre=Math.min(cre+last-ant,paso*2);ant=last;if(cre<paso-3)return;cre=Math.max(cre-paso,-2)}   // last = hora del fotograma (bucle.js)
 MOTOR.dibujos++;return d0.apply(this,arguments)}}
// Los cuadros de arriba solo se rehacen enteros cuando entra otro Pokémon; entre medias, solo la barra de PS. El del que cae se queda a 0 hasta el relevo.
{const v0=mvui;mvui=function(){if(!LIGERO.on)return v0.apply(this,arguments);
 const L=[0,1].map(s=>mons.find(m=>m.side===s&&!m.dead)),h=[$('#h0'),$('#h1')];if(L.some((m,s)=>m&&h[s]._m!==m))return v0.apply(this,arguments);
 h.forEach(c=>{const m=c._m;if(!m)return;const p=Math.max(0,m.hp),q=p/m.max,t=Math.round(p)+' / '+m.max,v=c.querySelector('.hv');if(!v||v.textContent===t)return;
  v.textContent=t;const b=c.querySelector('.hbar i');b.style.width=q*100+'%';b.style.background=q<.2?'#ef4444':q<.5?'#eab308':'#22c55e'})}}
