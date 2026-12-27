// DINAMAX. Va DESPUÉS de teracristal.js. Animaciones de los Maxiataques en js/ataques/max/ (una por movimiento).
//  · Una vez por combate y por equipo. UNA transformación grande por Pokémon: Mega, Dinamax o Tera (el equipo puede usar las tres en el mismo combate,
//    cada una en un Pokémon distinto). El Z va aparte.
//  · Al dinamaxizarse se planta en su lado de la arena, enorme, y no se mueve ni esquiva ("modo torreta"; DMX_CFG.ancla).
//    El doble de PS (máximos y actuales), tamaño gigante, no se acobarda y no le pueden obligar a cambiar.
//    Sus ataques se convierten en MAXIATAQUES (de daño) y MAXIBARRERA (los de estado) durante 3 ataques suyos (o DMX_CFG.maxT segundos).
//    Al acabar vuelve a su tamaño y sus PS se reducen a la mitad (el mismo porcentaje). Si se retira, se acaba.
//  · Mientras es gigante TODO lo que lanza es un Maxiataque: si al crecer ya había elegido un ataque normal, se cambia por el suyo (ajustaDmx).
//    Tampoco le atan los objetos Elegidos (ni le dan su bonus), Otra Vez, Tormento, Anulación ni los ataques que se repiten (como en los juegos).
//  · La IA se protege con Maxibarrera como mucho una vez cada DMX_CFG.barreraCada s (gasta uno de los 3 ataques) y no retira a un dinamaxizado.
//  · Maxiataques: nunca fallan, potencia según el ataque base (tabla de los juegos) y un efecto según el tipo
//    (clima, terreno, subir estadísticas propias o bajar las del rival). A través de Protección hacen el 25 %.
//  · Maxibarrera: protege de todo, también de Maxiataques y movimientos Z.
//  · Ataques de peso (Patada Baja, Hierba Lazo, Golpe Calor, Cuerpo Pesado) no le hacen nada.
//  · No pueden dinamaxizarse Zacian, Zamazenta ni Eternatus.
//  · Jugador: botón DINAMAX o tecla G. La IA lo hace cuando está fuerte (o de último recurso).
const DMX_CFG={ataques:3,maxT:30,dur:3.1,cambio:1.95,escala:3.2,ancla:true,anclaX:105*CAMPO_ESC,anclaY:345*CAMPO_ESC,iaEspera:1.5,barrera:.35,barreraCada:14,ia:true};   // ia: false = la IA nunca se dinamaxiza
const MAXN={normal:'Maxiataque',fighting:'Maxipuño',flying:'Maxiciclón',poison:'Maxiácido',ground:'Maxitemblor',rock:'Maxilito',bug:'Maxinsecto',ghost:'Maxiespectro',steel:'Maximetal',
 fire:'Maxignición',water:'Maxichorro',leaf:'Maxiflora',elec:'Maxitormenta',psychic:'Maxionda',ice:'Maxihelada',dragon:'Maxidraco',dark:'Maxisombra',fairy:'Maxiestela'};
const MAX_EF={   // efecto de cada Maxiataque: [quién, qué]
 normal:['r',{spe:-1}],bug:['r',{spa:-1}],ghost:['r',{def:-1}],dragon:['r',{atk:-1}],dark:['r',{spd:-1}],
 fighting:['y',{atk:1}],poison:['y',{spa:1}],ground:['y',{spd:1}],flying:['y',{spe:1}],steel:['y',{def:1}],
 fire:['cl','sun'],water:['cl','rain'],rock:['cl','sand'],ice:['cl','hail'],elec:['te','elec'],leaf:['te','leaf'],psychic:['te','psy'],fairy:['te','mist']};
const NO_DMX=[888,889,890];
const dmxUsado=[0,0];let campoDmx=null;
const syncDmx=()=>{if(campo!==campoDmx){campoDmx=campo;dmxUsado[0]=dmxUsado[1]=0}};
PROT_COL.maxguard='#ef4444';
function potMax(v){const b=v.p||80,lc=v.t==='fighting'||v.t==='poison';
 const T=lc?[70,75,80,85,90,95,100]:[90,100,110,120,130,140,150];return T[b<=40?0:b<=50?1:b<=60?2:b<=70?3:b<=100?4:b<=140?5:6]}
function efMax(t){const E=MAX_EF[t];return(o,g)=>{if(!E)return;
 if(E[0]==='y')stg(o,E[1]);else if(E[0]==='r'){if(g&&!g.dead)conAtq(o,()=>stg(g,E[1],true))}else campoHab(E[0],E[1],o)}}
function movMax(v){if(!v||v.mx)return v;
 if(v.cat==='sta')return{...v,n:'Maxibarrera',key:'max-guard',t:'normal',p:0,cat:'spe',cu:'max-guard',mx:1,acc:0,r:999,tk:0,c:1,sec:null,fx:null,zSt:1,zEf:o=>protege(o,'maxguard'),ef:null,pr:4,hits:null,rep:null,dt:null,orig:v};
 return{...v,n:MAXN[v.t]||'Maxiataque',key:'max-'+v.t,p:potMax(v),cu:'max-'+v.t,mx:1,acc:0,r:999,tk:0,c:1,sec:null,fx:null,zSt:0,zEf:efMax(v.t),hits:null,rep:null,dt:null,pr:0,orig:v}}
// El Maxiataque (o movimiento G-Max, si está gigamaxizado) de un ataque suyo
function maxDe(m,v){if(!v||v.mx)return v;const g=m.gmaxOn;return g&&v.cat!=='sta'&&v.t===g.t?movGmax(v,g):movMax(v)}
const DMX_LIBRE=['encore','torment','disable','furia'];   // lo que obliga a usar (o a no usar) un ataque concreto no afecta a un gigante
// En cada paso: el gigante solo tiene Maxiataques. Un ataque normal ya elegido lo dejaría parado, porque los de cerca nunca le alcanzan al rival
function ajustaDmx(m){if(m.vol)for(const k of DMX_LIBRE)if(m.vol[k])delete m.vol[k];
 if(m.mv.some(v=>v&&!v.mx))m.mv=m.mv.map(v=>maxDe(m,v));
 const p=m.plan;if(!p||p.mx||m.sc||m.lw>0||m.lunge>0)return;
 const i=m.ctrl==='jugador'?m.mv.findIndex(v=>v&&v.orig===p):-1;if(i>=0){m.plan=m.mv[i];m.pi=i}else m.plan=null}   // el jugador conserva su elección; la IA vuelve a elegir
function puedeDinamax(m){syncDmx();return!!(m&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.dmx&&!m.megaF&&!m.teraOn&&!dmxUsado[m.side]&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lunge>0)&&!(m.lw>0)&&!NO_DMX.includes(especieDe(m)))}
function dinamaxiza(m){if(!puedeDinamax(m))return false;dmxUsado[m.side]=1;log(`${TY[m.t].n} se dinamaxiza`);
 MEGA_ANIM={m,f:null,t:0,dur:DMX_CFG.dur,cambio:DMX_CFG.cambio,hecho:false,tipo:'forma',esc:'dinamax',grietas:grietas(),pt:[],aplica:()=>aplicaDmx(m)};return true}
function aplicaDmx(m){if(m.dmx||m.dead)return;m.dmx=1;m.dmxN=DMX_CFG.ataques;m.dmxT=T;m.dmxK=1;
 m.dmxMax0=m.max;m.max=m.max*2;m.hp=Math.min(m.max,m.hp*2);m.mvDmx0=m.mv;m.mv=m.mv.map(movMax);
 txt.push({x:m.x,y:m.y-110,s:'¡Dinamax!',c:'#fca5a5',l:1.8,sm:1});ring(m.x,m.y-40,'#ef4444',160,.8,12);if(typeof ui==='function')ui()}
function finDinamax(m,silencio){if(!m||!m.dmx)return;m.dmx=0;m.dmxPh=null;m.dmxFin=T;
 const k=m.dmxMax0/m.max;m.max=m.dmxMax0;m.hp=m.dead?m.hp:Math.max(1,Math.ceil(m.hp*k));if(m.mvDmx0)m.mv=m.mvDmx0;m.mvDmx0=null;if(m.plan&&m.plan.mx)m.plan=null;
 if(!silencio){txt.push({x:m.x,y:m.y-90,s:'Vuelve a su tamaño',c:'#fecaca',l:1.5,sm:1});burst(m.x,m.y-60,'#ef4444',30,260,true)}if(typeof ui==='function')ui()}
// Cuenta los Maxiataques y termina el Dinamax
{const a0=atk;atk=function(m){const p=m.plan;const r=a0(m);if(m.dmx&&p&&p.mx){m.dmxN--;if(p.key==='max-guard')m.dmxB=T}return r}}
{const u0=upM;upM=function(m,dt){if(m.dmx&&!m.dead&&!m.lab)ajustaDmx(m);u0(m,dt);syncDmx();
 if(m.dmx){m.dmxK=Math.min(DMX_CFG.escala,(m.dmxK||1)+dt*2.6);
  if(DMX_CFG.ancla&&!m.dead){const ax=m.side?AW-DMX_CFG.anclaX:DMX_CFG.anclaX,ay=DMX_CFG.anclaY,q=Math.min(1,dt*5);   // se planta en su lado
   m.x+=(ax-m.x)*q;m.y+=(ay-m.y)*q;m.tx=ax;m.ty=ay;m.kx=m.ky=0;m.z=0;if(m.dmxPh==null)m.dmxPh=m.ph;m.ph=m.dmxPh;m.tilt=0;m.lunge=0;if(m.tg&&!m.tg.dead)m.a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x)}
  if(!m.dead&&!m.sc&&!(m.lunge>0)&&!MEGA_ANIM&&(m.dmxN<=0||T-m.dmxT>DMX_CFG.maxT))finDinamax(m)}
 else if(m.dmxK>1)m.dmxK=Math.max(1,m.dmxK-dt*2.2);
 if(!DMX_CFG.ia||m.dead||m.lab||m.ctrl==='jugador'||MEGA_ANIM||!puedeDinamax(m))return;const e=T-(m.entT||0);if(e<DMX_CFG.iaEspera)return;
 const vivos=team[m.side]?team[m.side].filter(u=>!u.used||u===m.u).length:1;
 if((m.hp/m.max>.6&&m.tg&&!m.tg.dead&&rnd()<.01)||vivos<=1)dinamaxiza(m)}}
// Maxibarrera: la IA la usa poco si tiene con qué atacar; con Mofa no se puede
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);if(!w||!v||v.key!=='max-guard')return w;if(m.vol&&m.vol.taunt)return 0;
 if(!m.mv.some(x=>x&&x.key!=='max-guard'))return w;return T-(m.dmxB==null?-99:m.dmxB)<DMX_CFG.barreraCada?0:DMX_CFG.barrera}}
// Inmunidades del dinamaxizado
{const p0=puedeEst;puedeEst=function(m,k,por){return!(m&&m.dmx&&DMX_LIBRE.includes(k))&&p0(m,k,por)}}
{const g0=gancho;gancho=function(k,m){return k==='elegido'&&m&&m.dmx?0:g0.apply(this,arguments)}}
{const i0=iaCambio;iaCambio=function(m){if(!m.dmx)i0(m)}}
{const f0=amedrentar;amedrentar=function(tg){if(tg&&tg.dmx)return;return f0(tg)}}
{const f0=forzarCambio;forzarCambio=function(m){if(m&&m.dmx&&typeof H_ATQ!=='undefined'&&H_ATQ&&H_ATQ!==m){txt.push({x:m.x,y:m.y-80,s:'¡No se mueve!',c:'#fecaca',l:1.2,sm:1});return false}
 if(m&&m.dmx)finDinamax(m,true);return f0(m)}}
{const r0=retirar;retirar=function(m){if(m&&m.dmx&&!m.dead&&!over&&libres(m.side).some(x=>x!==m.u))finDinamax(m,true);return r0(m)}}
{const p0=potEsp;potEsp=function(f,o,t,fx){if((f==='peso'||f==='pesoRel')&&t&&t.dmx){txt.push({x:t.x,y:t.y-80,s:'¡No le afecta!',c:'#cbd5e1',l:1,sm:1});return 0}return p0(f,o,t,fx)}}
// Sin Mega ni Z estando dinamaxizado; sin Mega ni Tera a la vez (una transformación grande por Pokémon)
{const p0=puedeMega;puedeMega=function(m){return!(m&&(m.dmx||m.teraOn))&&p0(m)}}
{const p0=puedeTera;puedeTera=function(m){return!(m&&(m.dmx||m.megaF))&&p0(m)}}
{const p0=puedeZ;puedeZ=function(m){return!(m&&m.dmx)&&p0(m)}}
// Maxibarrera: para también Maxiataques y movimientos Z (que atraviesan Protección con el 25 %)
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&o&&tg!==o&&tg.prot&&tg.prot.k==='maxguard'&&o.last&&(o.last.z||o.last.mx)){protegido(tg,o,e);return}
 if(tg&&o&&tg!==o&&tg.prot&&tg.prot.k!=='endure'&&tg.prot.k!=='maxguard'&&o.last&&o.last.mx&&!o.last.z&&!o.dead){   // Maxiataque contra Protección: 25 %
  const pr=tg.prot;tg.prot=null;try{txt.push({x:tg.x,y:tg.y-60,s:'¡Atraviesa la protección!',c:'#fecaca',l:1,sm:1});return h0(tg,dm*.25,t,o,e)}finally{if(!tg.dead)tg.prot=pr}}
 return h0(tg,dm,t,o,e)}}
// ---- Lo que se ve (la escena, el gigante, las nubes y las llamas) está en js/transformaciones/dinamax.js ----
// ---- Interfaz: estado en el HUD, botón DINAMAX y tecla G ----
{const e0=estadoHud;estadoHud=function(m){const s=e0(m);return m&&m.dmx?`<span class="ch" style="background:#b91c1c;color:#fff">🔴 Dinamax ${Math.max(0,m.dmxN)}</span>`+s:s}}
let dmxBtn=null;
function montaDmxBtn(){if(dmxBtn||typeof $!=='function'||!$('.cw'))return;
 const st=document.createElement('style');st.textContent=`#dmxBtn{display:none;position:absolute;right:12px;bottom:186px;padding:9px 11px;border-radius:14px;border:3px solid #fecaca;
  font:900 13px system-ui;color:#fff;letter-spacing:1px;background:radial-gradient(circle at 50% 35%,#f87171,#b91c1c 70%);box-shadow:0 0 18px #ef4444;text-shadow:0 1px 3px #000;
  animation:dmxLat 1.1s ease-in-out infinite;touch-action:manipulation}#dmxBtn.on{display:block}@keyframes dmxLat{50%{transform:scale(1.08);box-shadow:0 0 30px #f87171}}`;
 document.head.appendChild(st);dmxBtn=document.createElement('button');dmxBtn.id='dmxBtn';dmxBtn.textContent='DINAMAX';dmxBtn.title='Dinamaxizar (G)';
 dmxBtn.addEventListener('pointerdown',e=>{e.preventDefault();const m=typeof jugador==='function'&&jugador();if(m)dinamaxiza(m)});$('.cw').appendChild(dmxBtn);
 addEventListener('keydown',e=>{if(!inGame||e.key.toLowerCase()!=='g'||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const m=typeof jugador==='function'&&jugador();if(m)dinamaxiza(m)})}
{const v0=mvui;mvui=function(){v0();montaDmxBtn();if(dmxBtn){const m=typeof jugador==='function'&&jugador();dmxBtn.classList.toggle('on',!!(inGame&&m&&puedeDinamax(m)))}}}
