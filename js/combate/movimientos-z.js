// MOVIMIENTOS Z. Va DESPUÉS de megas.js (usa su cinemática). Las animaciones de cada movimiento Z están en js/ataques/z-tipos.js.
//  · Cristal Z equipado (objeto) + un ataque con daño de su tipo → una vez por combate, ese ataque se convierte en su movimiento Z.
//  · Se puede usar una Mega y un Z en el mismo combate (con Pokémon distintos o el mismo).
//  · Antes del movimiento, el combate SE PARA: cinemática del Poder Z (aura del color del tipo y el nombre del movimiento).
//  · Potencia según la del ataque original (tabla de los juegos). Nunca falla y atraviesa Protección con un 25 % del daño.
//  · Manual: botón Z (o tecla Z): usa el ataque de ese tipo más fuerte. La IA lo usa cuando el rival tiene bastante vida.
//  · Por ahora solo los ataques con daño (los Z de estado y los Z exclusivos llegan después).
const Z_CFG={iaProb:.02,iaVidaRival:.45,dur:2.6,cambio:1.6};
const ZT={   // tipo: [cristal, nombre del cristal, movimiento Z, nombre]
 normal:['normalium-z','Normastal Z','breakneck-blitz','Carrera Arrolladora'],fighting:['fightinium-z','Lizastal Z','all-out-pummeling','Ráfaga Demoledora'],
 flying:['flyinium-z','Aerostal Z','supersonic-skystrike','Picado Supersónico'],poison:['poisonium-z','Toxistal Z','acid-downpour','Diluvio Corrosivo'],
 ground:['groundium-z','Geostal Z','tectonic-rage','Barrena Telúrica'],rock:['rockium-z','Litostal Z','continental-crush','Aplastamiento Gigalítico'],
 bug:['buginium-z','Insectostal Z','savage-spin-out','Guadaña Sedosa'],ghost:['ghostium-z','Espectrostal Z','never-ending-nightmare','Presa Espectral'],
 steel:['steelium-z','Metalostal Z','corkscrew-crash','Hélice Trepanadora'],fire:['firium-z','Pirostal Z','inferno-overdrive','Hecatombe Pírica'],
 water:['waterium-z','Hidrostal Z','hydro-vortex','Hidrovórtice Abisal'],leaf:['grassium-z','Fitostal Z','bloom-doom','Megatón Floral'],
 elec:['electrium-z','Electrostal Z','gigavolt-havoc','Gigavoltio Destructor'],psychic:['psychium-z','Psicostal Z','shattered-psyche','Disruptor Psíquico'],
 ice:['icium-z','Criostal Z','subzero-slammer','Crioaliento Despiadado'],dragon:['dragonium-z','Dracostal Z','devastating-drake','Dracoaliento Devastador'],
 dark:['darkinium-z','Nictostal Z','black-hole-eclipse','Agujero Negro Aniquilador'],fairy:['fairium-z','Feeristal Z','twinkle-tackle','Arrumaco Sideral'],
};
const CRISTAL={};for(const[t,[k,n,zk,zn]]of Object.entries(ZT)){CRISTAL[k]=t;
 OBJ_EQ[k]={n,i:'💠',g:'Cristal Z',d:`Una vez por combate convierte su ataque de tipo ${NT[t]} en ${zn}.`}}
// Potencia del movimiento Z según la del ataque original (como en los juegos)
const ZPOT={'mega-drain':120,'weather-ball':160,'hex':160,'gear-grind':180,'v-create':220,'core-enforcer':140,'flying-press':170,'crush-grip':190,'wring-out':190,'nature-power':175};
function potZ(v){if(ZPOT[v.key])return ZPOT[v.key];const b=v.p||0;
 return b<=55?100:b<=65?120:b<=75?140:b<=85?160:b<=95?175:b<=100?180:b<=110?185:b<=125?190:b<=130?195:200}
const zUsado=[0,0];let campoZ=null;
const syncZ=()=>{if(campo!==campoZ){campoZ=campo;zUsado[0]=zUsado[1]=0}};
// ¿Qué ataque puede convertir en Z ahora mismo?
function opcionZ(m){if(!m||!m.obj)return null;const t=CRISTAL[m.obj];if(!t)return null;let b=-1,bp=-1;
 m.mv.forEach((v,i)=>{if(v&&v.cat!=='sta'&&v.t===t&&!v.z&&(v.p||0)>=bp&&!(m.mc[i]>900)){b=i;bp=v.p||0}});
 return b<0?null:{i:b,t}}
function puedeZ(m){syncZ();return!!(m&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.zYa&&!zUsado[m.side]&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lw>0)&&!(m.lunge>0)&&
 !(m.ail&&(m.ail.k==='slp'||m.ail.k==='frz'))&&m.tg&&!m.tg.dead&&opcionZ(m))}
function movZ(v,t){const[, ,zk,zn]=ZT[t];return{...v,n:zn,key:zk,p:potZ(v),cu:'z-'+t,z:1,acc:0,r:999,tk:0,c:1,sec:null,fx:undefined,dt:null,rep:null}}
function usarZ(m){if(!puedeZ(m))return false;const O=opcionZ(m),z=movZ(m.mv[O.i],O.t);
 zUsado[m.side]=1;m.zYa=1;log(`${TY[m.t].n} usa su Poder Z`);
 MEGA_ANIM={m,f:null,t:0,dur:Z_CFG.dur,cambio:Z_CFG.cambio,hecho:false,tipo:'forma',temaObj:temaZ(O.t,z.n),grietas:grietas(),pt:[],aplica:()=>{},
  alFinal:()=>{if(m.dead||over)return;m.plan=z;m.pi=O.i;m.cd=0;atk(m)}};
 return true}
// Cinemática del Poder Z (usa la de las Megas): aura del tipo, una gran Z que gira y el nombre del movimiento
function temaZ(t,nombre){const c=TCOL[t]||'#fff';
 return{col:[c,'#ffffff',c,'#fde68a'],fondo:'#05030f',lejos:0,
  s1:n=>`¡${n} libera todo su Poder Z!`,s2:()=>'¡'+nombre+'!',
  antes(tt,A,CY){if(tt<.2)return;const a0=Math.min(1,(tt-.2)/.5);   // llamas de aura que suben
   for(let i=0;i<46;i++){const k=(i*29+tt*240)%200,ang=i*.62,r=44+Math.sin(i*1.7)*16+k*.12;cx.globalAlpha=a0*(1-k/200)*.85;cx.fillStyle=i%3?c:'#fff';
    cx.beginPath();cx.ellipse(Math.cos(ang)*r*.9,CY+70-k,5,11,0,0,7);cx.fill()}},
  encima(tt,A,CY){if(tt<.9||tt>A.cambio+.05)return;const u=(tt-.9)/(A.cambio-.9);cx.globalAlpha=.4*u;cx.strokeStyle='#fff';cx.lineWidth=4;
   for(let i=0;i<3;i++){cx.beginPath();cx.arc(0,CY,40+((u*120+i*40)%120),0,7);cx.stroke()}},
  emblema(tt,u,CY){cx.save();cx.translate(0,CY);cx.rotate(Math.sin(tt*2)*.15);const s=110+u*14;   // Z gigante (diseño propio)
   cx.lineJoin='round';cx.lineWidth=18;cx.strokeStyle=c;cx.beginPath();cx.moveTo(-s*.55,-s*.55);cx.lineTo(s*.55,-s*.55);cx.lineTo(-s*.55,s*.55);cx.lineTo(s*.55,s*.55);cx.stroke();
   cx.lineWidth=7;cx.strokeStyle='#fff';cx.stroke();cx.restore()}}}
// La cinemática de las Megas acepta un tema propio (temaObj) y una acción al acabar (alFinal)
{const a0=animaMega;animaMega=function(dt){const A=MEGA_ANIM;a0(dt);if(A&&!MEGA_ANIM&&A.alFinal)A.alFinal()}}
if(typeof TEMAS!=='undefined'){const d0=dibujaMega;dibujaMega=function(){const A=MEGA_ANIM;if(A&&A.temaObj&&!A.tema){TEMAS.__z=A.temaObj;A.tema='__z'}d0()}}
// Atraviesa Protección con un 25 % del daño
{const h0=hit;hit=function(tg,dm,t,o,e){
 if(tg&&o&&tg!==o&&tg.prot&&tg.prot.k!=='endure'&&o.last&&o.last.z&&!o.dead){const pr=tg.prot;tg.prot=null;
  if(!e||e.f)txt.push({x:tg.x,y:tg.y-56,s:'¡Atraviesa la protección!',c:'#fde68a',l:1.2,sm:1});
  try{return h0(tg,dm*.25,t,o,e)}finally{if(!tg.dead&&!tg.prot)tg.prot=pr}}
 return h0(tg,dm,t,o,e)}}
// IA (y tu equipo en automático)
{const u0=upM;upM=function(m,dt){u0(m,dt);syncZ();
 if(m.dead||m.lab||m.ctrl==='jugador'||MEGA_ANIM||m.cd>0)return;
 const r=m.tg;if(!r||r.dead||r.hp<r.max*Z_CFG.iaVidaRival)return;
 if(rnd()<Z_CFG.iaProb&&puedeZ(m))usarZ(m)}}
// Botón Z para el jugador (encima del campo, junto al de MEGA) y tecla Z
let zBtn=null;
function montaZBtn(){if(zBtn||!$('.cw'))return;
 const st=document.createElement('style');st.textContent=`#zBtn{display:none;position:absolute;right:12px;bottom:64px;width:54px;height:54px;border-radius:50%;border:3px solid #fff;
  font:900 26px system-ui;color:#fff;background:radial-gradient(circle,#fde68a,#f59e0b 60%,#b45309);box-shadow:0 0 18px #fbbf24aa;text-shadow:0 1px 3px #000;
  animation:zLat 1s ease-in-out infinite;touch-action:manipulation}#zBtn.on{display:block}@keyframes zLat{50%{transform:scale(1.1) rotate(-6deg);box-shadow:0 0 28px #fde68a}}`;
 document.head.appendChild(st);zBtn=document.createElement('button');zBtn.id='zBtn';zBtn.textContent='Z';zBtn.title='Movimiento Z (Z)';
 zBtn.addEventListener('pointerdown',e=>{e.preventDefault();const m=typeof jugador==='function'&&jugador();if(m)usarZ(m)});
 $('.cw').appendChild(zBtn);
 addEventListener('keydown',e=>{if(!inGame||e.key.toLowerCase()!=='z'||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const m=typeof jugador==='function'&&jugador();if(m)usarZ(m)})}
{const v0=mvui;mvui=function(){v0();montaZBtn();if(zBtn){const m=typeof jugador==='function'&&jugador(),o=m&&puedeZ(m)&&opcionZ(m);
 zBtn.classList.toggle('on',!!(inGame&&o));if(o)zBtn.title='Movimiento Z: '+ZT[o.t][3]+' (Z)'}}}
