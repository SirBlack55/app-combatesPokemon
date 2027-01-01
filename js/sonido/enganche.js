// SONIDO DEL JUEGO · 5) dónde suena cada cosa. Envuelve funciones del motor sin cambiar lo que hacen: si algo de aquí fallara, el combate sigue igual.
//  · Al atacar suena el tipo del ataque; al golpear, un golpe según la potencia, el tipo y la eficacia.
//  · Mientras corre la animación de un ataque (CUSTOM[..].eup/run/start) se escuchan sus onomatopeyas, los temblores fuertes, los rayos (e.rayo), los
//    proyectiles (e.bola) y las embestidas (m.embiste). Por eso un ataque nuevo suena sin tener que hacer nada.
// Va DESPUÉS de todos los modos y de ajustes.js.
const Sonido=(()=>{
const on=()=>Snd.activo('efectos'),ult={};let clave=null,uS=0,golpes=0,onos=0,enMD=false,jefeMD=false,tipoMD='normal',rayos=new Map();
// El mismo sonido no se repite antes de ms: varios golpes a la vez no se amontonan
const deja=(k,ms)=>{const t=performance.now();if(t-(ult[k]||-1e9)<ms)return false;ult[k]=t;uS=t;return true};
const seguro=f=>{try{return f()}catch(e){if(!seguro.ya){seguro.ya=1;console.warn('sonido:',e)}}};
const marca=n=>{for(let i=n;i<txt.length;i++)txt[i]._s=1};
function lee(t){t._s=1;const q=onomatopeya(String(t.s||''),t.sm);if(!q||!SFX[q[0]]||!deja('o'+q[0],55))return;SFX[q[0]](q[1],t.x,q[2]);onos++}
const pan=x=>x;
// ---------- Animaciones de los ataques ----------
function mira(k,a,arr,n0,s0,g0,o0){
 if(arr===txt)for(let i=n0;i<txt.length;i++)if(!txt[i]._s)lee(txt[i]);
 if(!a)return;const ds=shk-s0,x=a.tg&&a.tg.x!=null?a.tg.x:a.x;
 if(ds>=8&&golpes===g0&&onos===o0&&deja('tem',90))SFX.pum(Math.min(1,shk/30),x);
 if(a.cu!=null){   // entidad visual
  const t=a.p&&a.p.t||a.o&&a.o.last&&a.o.last.t||'normal';
  if(a.rayo&&!rayos.has(a)){const r=Snd.sosten(a.o.x,.34,SFX.RAYO[t]||SFX.RAYO.base);if(r){rayos.set(a,r);SFX.laser(.7,a.o.x)}}
  if(a.bola&&!a._sb){a._sb=1;if(deja('bola',70))SFX.viento(.25,a.o?a.o.x:a.x)}else if(!a.bola&&a._sb)a._sb=0;
  // Si la animación sigue y lleva un rato callada (no trae onomatopeyas ni golpes), suena un poco de su tipo
  if(!a.rayo&&a.t>.3&&a.t<9&&(a._sr||0)<5&&performance.now()-uS>650&&deja('relleno',650)){a._sr=(a._sr||0)+1;(t==='normal'||t==='fighting'?SFX.viento:SFX[SFX.TIPO[t]]||SFX.viento)(a.p&&a.p.cat==='sta'?.15:Math.min(.75,.3+(a.p&&a.p.p||60)/400),a.x)}}
 else if(a.embiste&&a.sc&&!a.sc._sd){a.sc._sd=1;if(deja('dash',70))SFX.dash(0,a.x)}}
for(const k of Object.keys(CUSTOM)){const C=CUSTOM[k];if(k[0]==='_')continue;for(const f of['eup','run','start','visual']){const g=C[f];if(typeof g!=='function')continue;
 C[f]=function(a){if(!on())return g.apply(this,arguments);const arr=txt,n0=txt.length,s0=shk,g0=golpes,o0=onos,c0=clave;clave=k;let r;try{r=g.apply(this,arguments)}finally{clave=c0}seguro(()=>mira(k,a,arr,n0,s0,g0,o0));return r}}}
// ---------- Atacar y golpear ----------
{const a0=atk;atk=function(m){const p=m.plan,l=m.last,n0=txt.length,r=a0(m);if(on()&&p&&(m.last!==l||m.last===p))seguro(()=>{for(let i=n0;i<txt.length;i++)if(/^¡?Fall/.test(txt[i].s)){txt[i]._s=1;SFX.fallo(0,m.x)}
 if(!deja('atk'+m.side,60))return;if(p.cat==='sta'){const e=p.ef||{};if(e.a||e.o||e.of)SFX.lanza(p.t,.4,m.x);else SFX.barrera(0,m.x)}else SFX.lanza(p.t,(p.p||60)/130,m.x)});return r}}
{const h0=hit;hit=function(tg,dm,t,o,e){if(!on())return h0.apply(this,arguments);const n0=txt.length,arr=txt,hp=tg.hp,cr=tg.critT,sb=tg.vol&&tg.vol.sub,pr=tg.prot,r=h0.apply(this,arguments);
 seguro(()=>{const d=hp-tg.hp;if(d>0){golpes++;const n=Math.min(1,Math.max(.1,(o&&o.last&&o.last.p||dm||50)/135)*(d/tg.max>.3?1.2:1)),ef=efTipo(t,tg);if(deja('hit'+tg.side,45)){SFX.golpe(n,tg.x,t,ef);if(tg.critT!==cr&&tg.critT===T)SFX.critico(0,tg.x)}}
  else if(arr===txt&&txt.length>n0){if(sb){if(deja('sub',60))SFX.pum(.3,tg.x)}else if(pr){if(deja('prot',90))SFX.metal(.4,tg.x)}else if(deja('nada',120))SFX.nada(0,tg.x)}
  if(arr===txt)marca(n0)});return r}}
// ---------- Estadísticas, estados, curas, entradas y KO ----------
const suma=m=>m&&m.stg?Object.values(m.stg).reduce((a,b)=>a+b,0):0;
{const s0=stg;stg=function(x,o,aj){if(!on())return s0.apply(this,arguments);const a=suma(x),n0=txt.length,arr=txt,r=s0.apply(this,arguments);seguro(()=>{const d=suma(x)-a;if(d&&deja('stg'+(d>0),160))SFX[d>0?'sube':'baja'](0,x.x);if(arr===txt)marca(n0)});return r}}
{const EST={brn:['fuego',.3],par:['rayo',.3],psn:['veneno',.4],tox:['veneno',.8],slp:['campana',.2],frz:['hielo',.8],cnf:['muelle',.3],inf:['beso',.5],seed:['hoja',.7],trap:['clac',.7],net:['clac',.7],octo:['burbuja',.8]};
 const a0=aplicarEst;aplicarEst=function(m,k){const r=a0.apply(this,arguments);if(r&&on())seguro(()=>{const e=EST[k];if(deja('est',120))e?SFX[e[0]](e[1],m.x):SFX.barrera(0,m.x)});return r}}
{const s0=spawn;spawn=function(side){const r=s0.apply(this,arguments);if(on()&&deja('sale'+side,150))seguro(()=>SFX.sale(0,side?670:130));return r}}
{const r0=retirar;retirar=function(m){const r=r0.apply(this,arguments);if(r&&on())seguro(()=>SFX.vuelve(0,m.x));return r}}
{const d0=debilitar;debilitar=function(m){const ya=m.dead,r=d0.apply(this,arguments);if(!ya&&m.dead&&on()&&deja('ko'+m.side,120))seguro(()=>SFX.cae(0,m.x));return r}}
// ---------- Cada paso: textos sueltos del motor, choques, escenas de transformación y rayos que se apagan ----------
let escena=null,hecho=false,acabado=false;
{const s0=step;step=function(dt){if(!on())return s0(dt);const k0=shk,g0=golpes,o0=onos;s0(dt);seguro(()=>{
 for(const t of txt)if(!t._s){t._s=1;const s=String(t.s||'');if(/^\+\d/.test(s)){if(deja('cura',250))SFX.cura(0,t.x)}else if(/choque|frenado|se abre paso/i.test(s)){if(deja('choque',600))SFX.choque(0,t.x)}else if(/Atrapado/.test(s))SFX.clac(.4,t.x);else if(/^¡?Fall|Esquiv/.test(s)){if(deja('fallo',150))SFX.fallo(0,t.x)}else if(/No afecta/.test(s)){if(deja('nada',150))SFX.nada(0,t.x)}}
 const A=typeof MEGA_ANIM!=='undefined'?MEGA_ANIM:null;
 if(A!==escena){escena=A;hecho=false;if(A){SFX.carga(Math.min(1,(A.cambio||1)/1.8),400)}}
 if(A){if(A.hecho&&!hecho){hecho=true;SFX.boom(.9,400);SFX.brillo(1,400)}else if(shk-k0>=8&&golpes===g0&&onos===o0&&deja('esc',160))SFX.boom(Math.min(1,shk/32),400)}
 for(const[e,r]of rayos)if(!e.rayo||!ents.includes(e)){r.corta();rayos.delete(e)}
 if(over&&!acabado&&!lab&&!RUTAS.on){acabado=true;const g=team[0]&&team[0].some(u=>!u.dead);Musica.jingle(alTerminarCombate&&!g?'derrota':'victoria')}else if(!over)acabado=false})}}
// ---------- Mundo Misterioso (js/modos/mazmorra.js avisa de cada cosa que pasa) ----------
const MD={ataque:e=>{tipoMD=e.t||'normal';e.cat==='sta'?SFX.barrera(0):SFX.lanza(tipoMD,.4)},dano:e=>{if(e.cr&&e.atq&&!e.listo)SFX.critico(0);if(!e.atq)return SFX.pum(.15);SFX.golpe(Math.min(.8,.2+(e.d||0)/60),null,e.t||tipoMD,e.ef==null?1:e.ef)},
 cura:()=>SFX.cura(0),nivel:()=>SFX.nivel(),cae:()=>SFX.cae(0),trampa:()=>SFX.clac(.9),tele:()=>SFX.psique(.5),lanza:()=>SFX.viento(.1),escalera:()=>SFX.abre(),recluta:()=>SFX.tachan(0),dinero:()=>SFX.moneda(),estado:e=>{if(e.e)SFX.veneno(.2)},jefe:()=>{jefeMD=true;SFX.rugido(1)},
 piso:()=>{jefeMD=false;SFX.escalera()},desliza:()=>SFX.arrastra(.3),vuelve:()=>SFX.cura(0),forma:()=>SFX.brillo(.3)};
function md(e){enMD=true;const f=MD[e.k];if(f&&on()&&deja('md'+e.k,e.k==='dano'?45:90))seguro(()=>f(e))}
// ---------- Menús ----------
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,[role=button],select,summary');if(!b||b.disabled||!Snd.activo('menus')||!deja('clic',40))return;seguro(()=>SFX[b.id==='go'||/^mm/.test(b.className||'')?'abre':'clic']())},true);
// ---------- Qué música toca ----------
function cual(){const modo=document.body.dataset.modo;
 if(modo==='menu')return'menu';
 if(modo==='torres')return ModoTorres.musica();
 if(modo==='mazmorra')return enMD?jefeMD?'jefe':'cueva':document.getElementById('mm-mazmorra').dataset.p==='test'?'calma':'menu';
 if(inGame&&!over||lab&&inGame){if(modo==='idle')return RUTAS.on?'calma':'jefe';if(modo==='aventura'&&Sonido.jefe)return'jefe';return'combate'}
 return modo==='menu'||modo==='simulador'||!modo?'menu':'calma'}
setInterval(()=>{if(!document.hidden)seguro(()=>Musica.pon(cual()))},350);
// Al parar el combate de golpe (pausa, salir) los rayos no se quedan sonando
setInterval(()=>{if(rayos.size&&(paused||!inGame)){for(const r of rayos.values())r.corta();rayos.clear()}},200);
return{md,mazmorra(v){enMD=!!v;if(!v)jefeMD=false},jefe:false,cual}
})();
// ---- Ajustes → 🔊 Sonido ----
{const op={no:'No',bajo:'Bajo',medio:'Medio',alto:'Alto'};
 Ajustes.añade('sonido',{id:'son',n:'Sonido',d:'Todo el sonido del juego. Con «No» se queda en silencio.',tipo:'si',def:true,pon:v=>Snd.calla(!v)});
 for(const[k,n,d]of[['musica','Música','La de fondo, y las melodías al ganar o perder.'],['efectos','Efectos','Ataques, golpes, estados y todo lo que pasa en el combate y en las mazmorras.'],['menus','Menús','Los botones, los niveles y las monedas.']])
  Ajustes.añade('sonido',{id:'son-'+k,n,d,tipo:'lista',op,def:'medio',pon:v=>{Snd.pon(k,v);if(k==='efectos'&&document.querySelector('#aj.on'))SFX.golpe(.6,400,'fire',1)}})}
