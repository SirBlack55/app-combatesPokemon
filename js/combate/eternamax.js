// ETERNAMAX y los "cazadores de gigantes". Va DESPUÉS de gigamax.js.
//  · Zacian, Zamazenta y Eternatus no se dinamaxizan (como en los juegos). A cambio:
//    Espada Superior (behemoth-blade), Embestida Escudo (behemoth-bash) y Cañón Dinamax (dynamax-cannon) hacen x2 a un Pokémon dinamaxizado.
//  · Eternatus, en vez de Dinamax, puede hacer el ETERNAMAX (mismo botón DINAMAX, que pone ETERNAMAX, o tecla G; cuenta como el Dinamax del equipo):
//    toma la forma Eternamax de la PokéAPI (255 PS base, defensas enormes; conserva el % de vida), se planta gigante en su lado y se queda así
//    HASTA EL FINAL (no se retira ni le obligan a cambiar). Sus ataques pasan a ser Maxiataques (y Maxibarrera) para siempre.
//    ETX_CFG.permitido=false lo desactiva (por ejemplo, para reservarlo a jefes).
const ETX_CFG={permitido:true,iaEspera:1.5};
const CAZA_GIGANTES=new Set(['behemoth-blade','behemoth-bash','dynamax-cannon']);
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&o&&tg.dmx&&!tg.etx&&o.last&&CAZA_GIGANTES.has(o.last.key)&&(!e||e.f)){txt.push({x:tg.x,y:tg.y-100,s:'¡Contra el gigante!',c:'#fde047',l:1.2,sm:1});dm*=2}
 return h0(tg,dm,t,o,e)}}
const esEternatus=m=>especieDe(m)===890||idPoke(m)===10190;
function puedeEternamax(m){syncDmx();return!!(ETX_CFG.permitido&&m&&esEternatus(m)&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.dmx&&!m.etx&&!m.megaF&&!m.teraOn&&!dmxUsado[m.side]&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lunge>0)&&!(m.lw>0))}
function eternamax(m){if(!puedeEternamax(m))return false;dmxUsado[m.side]=1;cargaForma('eternatus-eternamax');cargaForma(idPoke(m));log(`${TY[m.t].n} alcanza el Eternamax`);
 MEGA_ANIM={m,f:null,t:0,dur:DMX_CFG.dur+.4,cambio:DMX_CFG.cambio+.2,hecho:false,tipo:'forma',temaObj:temaEtx(),grietas:grietas(),pt:[],aplica:()=>aplicaEtx(m)};return true}
function aplicaEtx(m){if(m.etx||m.dead)return;guardaOrig(m);cambiaForma(m,'eternatus-eternamax',{silencio:1});
 m.etx=1;m.dmx=1;m.dmxN=Infinity;m.dmxT=Infinity;m.dmxK=1;   // usa el tamaño, el aura y el "quieto en su lado" del Dinamax, pero sin final
 m.mvDmx0=m.mv;m.mv=m.mv.map(movMax);   // Maxiataques para siempre
 txt.push({x:m.x,y:m.y-120,s:'¡Eternamax!',c:'#f472b6',l:2,sm:1});ring(m.x,m.y-40,'#be185d',200,1,14);if(typeof ui==='function')ui()}
// El botón y la tecla del Dinamax hacen el Eternamax con Eternatus
{const d0=dinamaxiza;dinamaxiza=function(m){if(m&&esEternatus(m))return eternamax(m);return d0(m)}}
{const f0=finDinamax;finDinamax=function(m,s){if(m&&m.etx)return;return f0(m,s)}}
{const p0=puedeCambiar;puedeCambiar=function(m){if(m&&m.etx&&!m.dead)return'Eternatus no se retira';return p0(m)}}
{const f0=forzarCambio;forzarCambio=function(m){if(m&&m.etx&&!m.dead)return false;return f0(m)}}
{const r0=retirar;retirar=function(m){if(m&&m.etx&&!m.dead)return false;return r0(m)}}
{const e0=estadoHud;estadoHud=function(m){const s=e0(m);return m&&m.etx?s.replace(/🔴 Dinamax [^<]*/,'🌌 Eternamax'):s}}
{const v0=mvui;mvui=function(){v0();if(typeof dmxBtn!=='undefined'&&dmxBtn){const m=typeof jugador==='function'&&jugador(),e=!!(inGame&&m&&esEternatus(m));
 if(e){dmxBtn.classList.toggle('on',puedeEternamax(m));dmxBtn.textContent='ETERNAMAX';dmxBtn.title='Eternamax (G)'}else{dmxBtn.textContent='DINAMAX';dmxBtn.title='Dinamaxizar (G)'}}}}
// IA: lo hace cuando está fuerte o es su último Pokémon
{const u0=upM;upM=function(m,dt){u0(m,dt);if(!DMX_CFG.ia||m.dead||m.lab||m.ctrl==='jugador'||MEGA_ANIM||!puedeEternamax(m))return;
 if(T-(m.entT||0)<ETX_CFG.iaEspera)return;const vivos=team[m.side]?team[m.side].filter(u=>!u.used||u===m.u).length:1;
 if((m.hp/m.max>.5&&rnd()<.01)||vivos<=1)eternamax(m)}}
// Cinemática: un vórtice de energía Dinamax rosa y roja (diseño propio)
function temaEtx(){const B=temaDmx(),a0=B.antes;return{...B,col:['#be185d','#f472b6','#dc2626','#fbcfe8','#ffffff'],fondo:'#12010d',
 s1:n=>`¡${n} absorbe toda la energía Dinamax!`,s2:n=>`¡${n} ha alcanzado el Eternamax!`,
 antes(tt,A,CY){a0.call(this,tt,A,CY);if(tt<.4)return;const u=Math.min(1,(tt-.4)/1.4);   // núcleo y anillo de energía
  cx.globalAlpha=.8*u;cx.strokeStyle='#f472b6';cx.lineWidth=6;cx.beginPath();cx.ellipse(0,CY,170*u,60*u,tt*.6,0,7);cx.stroke();
  cx.strokeStyle='#be185d';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,CY,210*u,80*u,-tt*.5,0,7);cx.stroke();
  const g=cx.createRadialGradient(0,CY-10,2,0,CY-10,40*u);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(244,114,182,0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,CY-10,40*u,0,7);cx.fill()}}}
