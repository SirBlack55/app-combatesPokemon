// LOS ESTADOS LLEGAN CUANDO DA LA ANIMACIÓN. Va DESPUÉS de choques.js.
// Antes, un ataque de estado (Tóxico, Onda Trueno, Gruñido…) hacía efecto nada más lanzarlo. Ahora el efecto sobre el rival espera al
// momento en que su animación le alcanza. Si en ese momento el rival está escondido o por los aires (Excavar, Vuelo, Buceo…), se está
// protegiendo o ya no está, falla. Los ataques de estado sin animación propia siguen siendo instantáneos, pero también fallan si está escondido.
// Para un ataque nuevo: pon el segundo en que da la animación en  CUSTOM['clave'].da = 0.8  (o añádelo a esta tabla).
const EST_DA={'tail-whip':.6,'sand-attack':.55,'scary-face':.8,screech:.4,flash:.25,'string-shot':.3,charm:.75,swagger:.6,growl:.4,memento:.95,leer:.4,'eerie-impulse':.75,smokescreen:.55,
 flatter:.8,'cotton-spore':.87,'thunder-wave':.64,'will-o-wisp':1.62,encore:.5,taunt:1.02,toxic:.8,'leech-seed':.86,'sleep-powder':1.2,'pain-split':1.65,trick:1.65,switcheroo:1.65};
const EST_ENTERO=new Set(['pain-split','trick','switcheroo','roar','whirlwind','parting-shot','strength-sap','curse']);   // todo su efecto depende de los dos: espera entero
const estEntero=(m,p)=>EST_ENTERO.has(p.key)&&(p.key!=='curse'||m.types.includes('ghost'));   // Maldición: solo la de un Fantasma va contra el rival
// Ataques sobre uno mismo cuyo efecto también espera (irse del campo antes de tiempo cortaría la animación). No dependen del rival: no fallan por él.
const EST_PROPIO=new Set(['teleport','shed-tail','chilly-reception','revival-blessing','court-change']);
let estPend=[],estCola=null;
const estTarda=p=>p&&p.cat==='sta'&&p.cu&&CUSTOM[p.cu]&&CUSTOM[p.cu].visual?(CUSTOM[p.cu].da!=null?CUSTOM[p.cu].da:EST_DA[p.cu]):null;
const escondido=x=>!!(x.inv||x.hide||(x.z||0)>70);
function estFalla(tg){
 if(escondido(tg)){fallo(tg);return true}
 if(tg.prot&&tg.prot.k!=='endure'){fallo(tg,'¡Protegido!');return true}
 return false}
// El efecto sobre el rival se apunta en vez de aplicarse (solo mientras se lanza un ataque con animación propia)
{const s0=stOfensivo;stOfensivo=function(m,tg,ef){
 if(!tg||tg.dead||tg===m)return s0(m,tg,ef);
 const toca=ef&&(ef.o||(ef.a&&!ef.a.yo)||(ef.v&&ef.of)||ef.ty||ef.ta||ef.hb||ef.tf||ef.sp);if(!toca)return s0(m,tg,ef);
 if(estCola){estCola.push({m,tg,f:()=>s0(m,tg,ef)});return}
 if(estFalla(tg))return;return s0(m,tg,ef)}}
{const a0=applySt;applySt=function(m,tg,p){
 if(estCola&&p&&EST_PROPIO.has(p.key)){estCola.push({m,tg:m,propio:1,f:()=>a0(m,tg,p)});return}
 if(estCola&&p&&estEntero(m,p)&&tg&&tg!==m&&!tg.dead){estCola.push({m,tg,f:()=>a0(m,tg,p)});return}
 return a0.apply(this,arguments)}}
{const a0=atk;atk=function(m){const p=m&&m.plan,t=estTarda(p);if(t==null)return a0.apply(this,arguments);
 const n=ents.length,q0=estCola,q=estCola=[];let r;try{r=a0.apply(this,arguments)}finally{estCola=q0}
 if(!q.length)return r;const e=ents.slice(n).find(e=>e.o===m&&e.cu===p.cu)||null;
 for(const x of q){x.p=p;x.e=e;x.t=e?t:0;x.kam=!!(p.ef&&p.ef.kam);x.campo=campo;estPend.push(x)}
 return r}}
function estDa(x){const{m,tg,p}=x;if(tg.dead||(m.dead&&!x.kam))return;if(!x.propio&&estFalla(tg))return;
 const l0=m.last,p0=m.plan,c0=estCola;m.last=p;m.plan=p;estCola=null;try{conAtq(m,x.f);const C=CUSTOM[p.cu];if(C&&C.alDar)C.alDar(m,tg,p)}finally{if(m.last===p)m.last=l0;m.plan=p0;estCola=c0}}
{const s0=step;step=function(dt){s0(dt);if(hs>0||!estPend.length)return;const L=estPend;estPend=[];
 for(const x of L){if(x.campo!==campo)continue;const viva=x.e&&ents.includes(x.e);
  if(viva&&x.e.t<x.t){estPend.push(x);continue}                      // aún va de camino
  if(!viva&&x.e&&x.m.dead&&!x.kam)continue;                         // cayó el que lo lanzaba y la animación se cortó
  estDa(x)}}}
