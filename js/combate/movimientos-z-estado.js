// MOVIMIENTOS Z DE ESTADO. Va DESPUÉS de movimientos-z-exclusivos.js (y z-estado-datos.js antes que este).
//  · Cristal Z de un tipo + un ataque de ESTADO de ese tipo → "Danza Espada Z": primero el efecto Z (tabla ZEST) y luego el ataque normal, con su animación.
//    Efectos Z: subir estadísticas · quitar sus bajadas · curar todos los PS · críticos fáciles · Maldición Z · curar al siguiente que entre.
//  · Cuenta como el único Z del combate (igual que los de daño). Cinemática del Poder Z antes, como los demás.
//  · Manual: si tu Pokémon tiene varios ataques que pueden ser Z, el botón Z (o la tecla Z) PREPARA el Poder Z: los ataques que pueden serlo se iluminan
//    y el siguiente que elijas (1-4 o tocándolo) sale como Z. Z otra vez (o Escape) lo cancela. Si solo hay uno, sale directamente como antes.
//  · La IA prefiere los Z de daño; si solo tiene de estado, usa ese.
const ZE_STAT={atk:'Ataque',def:'Defensa',spa:'At. Esp.',spd:'Def. Esp.',spe:'Velocidad',acc:'Precisión',eva:'Evasión'};
// Todas las opciones de Z que tiene ahora: [{i,t,x?(exclusivo),st?(de estado)}]
function opcionesZ(m){const L=[];if(!m||!m.obj)return L;
 const X=typeof ZX!=='undefined'&&ZX[m.obj];
 if(X){if(X.es(m))m.mv.forEach((v,i)=>{if(v&&v.key===X.base&&!v.z&&!(m.mc[i]>900))L.push({i,t:X.t,x:m.obj})});return L}
 const t=CRISTAL[m.obj];if(!t)return L;
 m.mv.forEach((v,i)=>{if(!v||v.t!==t||v.z||m.mc[i]>900)return;
  if(v.cat!=='sta')L.push({i,t});else if(ZEST[v.key]!=null)L.push({i,t,st:1})});
 return L}
// Si no hay Z de daño, vale uno de estado
{const o0=opcionZ;opcionZ=function(m){const o=o0(m);if(o)return o;return opcionesZ(m).find(x=>x.st)||null}}
function movZE(v){return{...v,n:v.n+' Z',zE:1}}
// Aplica el efecto Z de un ataque de estado
function efectoZ(m,k){const E=ZEST[k];if(E==null||m.dead)return;
 const av=(s,c)=>txt.push({x:m.x,y:m.y-70,s,c:c||'#fde68a',l:1.6,sm:1}),cura=()=>{if(m.hp<m.max){const d=m.max-m.hp;m.hp=m.max;txt.push({x:m.x,y:m.y-30,s:'+'+Math.round(d),c:'#4ade80',l:1});av('¡Recupera todos sus PS!','#86efac')}else av('¡Poder Z!')};
 ring(m.x,m.y-30,'#fde68a',90,.7,8);ring(m.x,m.y-30,'#fff',60,.5,4);burst(m.x,m.y-30,'#fde68a',24,200,true);
 if(typeof E==='object'){av('¡Efecto Z!');stg(m,E);return}
 switch(E){
  case'reset':{let n=0;for(const s in m.stg)if(m.stg[s]<0){m.stg[s]=0;n++}av(n?'¡Recupera sus características!':'¡Efecto Z!');break}
  case'cura':cura();break;
  case'crit':if(!aplicarEst(m,'focus',m))(m.vol=m.vol||{}).focus={l:VOL.focus.l,t:0,by:m};av('¡Se concentra con el Poder Z!');break;
  case'maldicion':if(m.types.includes('ghost'))cura();else{av('¡Efecto Z!');stg(m,{atk:1})}break;
  case'atencion':av('¡Es el centro de atención!');break;   // efecto real en los combates 2v2
  case'relevo':zRelCampo=campo;zRelevo[m.side]=1;av('¡El siguiente que entre se curará del todo!','#86efac');break;
 }}
// Recuperación Z (Legado, Última Palabra): cura del todo al siguiente de su equipo que salga al campo
const zRelevo=[0,0];let zRelCampo=null;
{const s0=spawn;spawn=function(side,u){if(campo!==zRelCampo){zRelCampo=campo;zRelevo[0]=zRelevo[1]=0}s0(side,u);const m=mons[mons.length-1];if(!m||m.lab||!zRelevo[side])return;zRelevo[side]=0;
 if(m.hp<m.max){m.hp=m.max;txt.push({x:m.x,y:m.y-56,s:'¡El Poder Z lo cura!',c:'#86efac',l:1.5,sm:1});ring(m.x,m.y-30,'#86efac',80,.6,6)}}}
// usarZ(m, i): i = índice del ataque elegido (si no, el de por defecto)
{const u0=usarZ;usarZ=function(m,i){
 if(i==null&&m&&m.ctrl==='jugador'&&typeof modoManual!=='undefined'&&modoManual&&puedeZ(m)&&opcionesZ(m).length>1){zArma(!JUG.zArm);return false}   // prepara el Poder Z
 if(typeof JUG!=='undefined'&&JUG.zArm)zArma(false);
 if(!puedeZ(m))return false;
 const O=i==null?opcionZ(m):opcionesZ(m).find(o=>o.i===i);if(!O)return false;
 if(!O.st){if(i==null||O.x)return u0(m);   // daño (genérico o exclusivo) con el de por defecto
  const o0=opcionZ;opcionZ=()=>O;try{return u0(m)}finally{opcionZ=o0}}   // daño con el ataque elegido
 const v=m.mv[O.i],z=movZE(v);zUsado[m.side]=1;m.zYa=1;log(`${TY[m.t].n} usa su Poder Z`);
 MEGA_ANIM={m,f:null,t:0,dur:Z_CFG.dur,cambio:Z_CFG.cambio,hecho:false,tipo:'forma',temaObj:temaZ(O.t,z.n),grietas:grietas(),pt:[],aplica:()=>{},
  alFinal:()=>{if(m.dead||over)return;efectoZ(m,v.key);m.plan=z;m.pi=O.i;m.cd=0;atk(m)}};
 return true}}
// ---- Manual: Poder Z preparado ----
function zArma(v){if(typeof JUG==='undefined')return;JUG.zArm=!!v;if(typeof pintaManual==='function')pintaManual();if(typeof zBtn!=='undefined'&&zBtn)zBtn.classList.toggle('arm',!!v)}
{const p0=pideAtaque;pideAtaque=function(i){const m=jugador();
 if(JUG.zArm&&m){if(opcionesZ(m).some(o=>o.i===i)&&puedeZ(m)){usarZ(m,i);return}zArma(false)}
 return p0(i)}}
{const p0=pintaManual;pintaManual=function(){p0();const m=typeof jugador==='function'&&jugador(),ctl=$('#ctl');if(!ctl)return;
 const ok=JUG.zArm&&m&&puedeZ(m);if(JUG.zArm&&!ok)JUG.zArm=false;const L=ok?opcionesZ(m).map(o=>o.i):[];
 ctl.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('zop',L.includes(+b.dataset.i)))}}
if(typeof addEventListener==='function')addEventListener('keydown',e=>{if(e.key==='Escape'&&typeof JUG!=='undefined'&&JUG.zArm)zArma(false)});
{const st=document.createElement('style');st.textContent=`#ctl .ma.zop{border-color:#fde047!important;box-shadow:0 0 14px #facc15,inset 0 0 10px #fde04766;animation:zLat 1s ease-in-out infinite}
 #ctl .ma.zop b::after{content:' Z';color:#fde047}#zBtn.arm{background:radial-gradient(circle,#fff,#fde047 55%,#ca8a04);box-shadow:0 0 30px #fde047}`;
 (document.head||document.documentElement).appendChild(st)}
