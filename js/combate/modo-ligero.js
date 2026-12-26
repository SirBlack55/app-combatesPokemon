// MODO LIGERO Y VELOCIDAD: opciones del motor de combate, APAGADAS por defecto. Va justo DESPUÉS de js/nucleo/calidad.js.
// Son para combates cortos y seguidos (las rutas del modo Idle). El motor, el daño y las animaciones de los ataques son los de siempre.
//  · ponLigero(true)   quita: Mega, Tera, Dinamax, Poder Z y escenas de cambio de forma · destrozos del suelo y restos de los ataques
//                      (fuego, hielo, charcos…) · resplandor, fogonazos, carteles, avisos y zoom · esperas largas al entrar.
//                      reduce: partículas, humo, escombros, temblor y tamaño del lienzo.
//    ponLigero(false)  lo deja todo como estaba.
//  · ponVelocidad(n)   x1, x2 o x3: hace n pasos de simulación en el tiempo de uno (bucle.js). Cada paso dura siempre 1/60 s, así que se acelera
//                      todo por igual (movimiento, recargas, estados, clima) y el resultado del combate no cambia.
//  · MOTOR.fps         tope de dibujos por segundo (0 = sin tope): en pantallas de 90 o 120 Hz evita dibujar de más y calentar el móvil.
//    MOTOR.dibujos     cuántos fotogramas se han dibujado (para medir).
const LIGERO_CFG={
 particulas:.35,       // qué parte de las partículas nuevas se queda (1 = todas)…
 maxParticulas:90,     // …y cuántas puede haber a la vez
 temblor:3,            // temblor máximo de pantalla (sin modo ligero llega a 15)
 entrada:.35,          // s que tarda un Pokémon en aparecer (normal: .7)
 primerAtaque:.7,      // s hasta que puede atacar al entrar (normal: 1.4)
 relevo:.4,            // s entre que cae uno y sale el siguiente de su equipo (normal: 1.4)
 ancho:960};           // píxeles de ancho del lienzo como mucho
const LIGERO={on:false},MOTOR={fps:0,dibujos:0};
// Restos que algunos ataques dejan en el campo: en modo ligero no se ponen. Las trampas, el sustituto o el deseo sí, porque avisan de algo.
const LIGERO_RESTOS=new Set(['_fuego','_hielo','_charcoV','_charcoT','_barro','_arenaCaliente','_aplanado','_patines']);

let ligPrevio=null;
function ponLigero(v){v=!!v;if(v===LIGERO.on)return;LIGERO.on=v;
 if(v){ligPrevio={terr:TERR_CFG.activo,aviso:ESP_CFG.aviso,impacto:ESP_CFG.impacto,anuncios:ESP_CFG.anuncios};
  Terreno.limpia();TERR_CFG.activo=false;ESP_CFG.aviso=ESP_CFG.impacto=ESP_CFG.anuncios=false;ESPV.avisos=[];ESPV.anun=null;ESPV.invHasta=0;
  ents=ents.filter(e=>!LIGERO_RESTOS.has(e.cu));
  Object.defineProperty(cx,'shadowBlur',{configurable:true,get:()=>0,set(){}})}   // las sombras difuminadas son lo más caro de dibujar en un móvil
 else{TERR_CFG.activo=ligPrevio.terr;ESP_CFG.aviso=ligPrevio.aviso;ESP_CFG.impacto=ligPrevio.impacto;ESP_CFG.anuncios=ligPrevio.anuncios;delete cx.shadowBlur}
 rs()}
function ponVelocidad(n){spd=n}

// ---- Sin transformaciones ----
for(const k of ['puedeMega','puedeUltra','puedeTera','puedeDinamax','puedeEternamax','puedeZ']){const f0=window[k];if(typeof f0==='function')window[k]=function(m){return LIGERO.on?false:f0.apply(this,arguments)}}
{const r0=regresion;regresion=function(m){return LIGERO.on?false:r0(m)}}                                                          // Groudon y Kyogre
{const c0=cinematica;cinematica=function(m,f,t,op){if(!LIGERO.on)return c0.apply(this,arguments);if(m&&!m.dead)cambiaForma(m,f,op||{})}}   // Greninja Ash, Zygarde…: cambian sin escena

// ---- Sin restos y con menos partículas ----
{const n0=nuevaFx;nuevaFx=function(id){const e=n0.apply(this,arguments);if(LIGERO.on&&LIGERO_RESTOS.has(id))ents.splice(ents.indexOf(e),1);return e}}
{const h0=humo;humo=function(x,y,c,n,t){return h0(x,y,c,LIGERO.on?Math.ceil((n||6)*LIGERO_CFG.particulas):n,t)}}
{const q0=escombros;escombros=function(x,y,c,n,v){return q0(x,y,c,LIGERO.on?Math.ceil((n||10)*LIGERO_CFG.particulas):n,v)}}
{const s0=step;step=function(dt){s0(dt);if(!LIGERO.on)return;
 let k=0;for(const p of ps)if(p._lig||Math.random()<LIGERO_CFG.particulas){p._lig=1;ps[k++]=p}   // cada partícula nueva se sortea una sola vez
 ps.length=k;if(k>LIGERO_CFG.maxParticulas)ps.splice(0,k-LIGERO_CFG.maxParticulas);
 shk=Math.min(shk,LIGERO_CFG.temblor);sfl=0;cz=0;bn=null;if(scars.length)scars=[]}}

// ---- Entradas y relevos rápidos ----
{const s0=spawn;spawn=function(side,u){const r=s0.apply(this,arguments),m=mons[mons.length-1];
 if(LIGERO.on&&m&&!m.lab){m.enter=Math.min(m.enter,LIGERO_CFG.entrada);m.cd=Math.min(m.cd,LIGERO_CFG.primerAtaque)}return r}}
{const d0=debilitar;debilitar=function(m){const v=m&&!m.dead,r=d0.apply(this,arguments);if(LIGERO.on&&v&&m.dead)send[m.side]=Math.min(send[m.side],LIGERO_CFG.relevo);return r}}
// El motor pregunta en cada paso quién sería el siguiente aunque no haga falta (compara a todo el banquillo): aquí solo cuando cae alguien
{const s0=siguienteDe;siguienteDe=function(s){return LIGERO.on&&mons.some(m=>m.side===s&&!m.dead)?null:s0(s)}}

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
