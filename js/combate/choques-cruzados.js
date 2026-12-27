// CHOQUES CRUZADOS. Va DESPUÉS de choques.js (que ya resuelve proyectil-proyectil, pulso de rayos y embestida-embestida).
// Aquí chocan las ONDAS (gritos, vientos, olas, llamaradas, enjambres, explosiones, látigos) y los ataques de clases distintas:
//  · Onda contra onda: se encuentran a mitad de camino.          · Temblor contra temblor: igual, pero por el suelo (solo entre ellos).
//  · Onda o rayo contra proyectil: lo barre, o el proyectil lo atraviesa.   · Rayo contra onda: donde se juntan.
//  · Embestida contra lo que le disparan (proyectil, rayo u onda): si es más fuerte se abre paso; si no, la frenan en seco.
// Siempre gana el más fuerte (misma cuenta que en choques.js: potencia, tipos, STAB y un poco de azar), llega debilitado, y si van parejos se anulan.
// No chocan, a propósito: lo que cae del cielo (Trueno, Cometa Draco…), lo que sale bajo el rival (Tierra Viva, votos…), lo que aparece sobre él
// (Psíquico, Infortunio…), los que atacan escondidos (Vuelo, Excavar…), los de estado, los Z ni los Dinamax.
//
// Para un ataque nuevo que viaje como una onda: añádelo a FRENTES con sus tiempos (segundos de e.t).
//    [sale, llega]     tarda siempre lo mismo          [sale, 0, velocidad]     va a esa velocidad (px/s)
// o ponlo en su archivo:  CUSTOM['x'].choque={frente:[…]}  (y  suelo:true  si va por el suelo).
const FRENTES={
 // ondas, vientos, olas, llamaradas, enjambres y explosiones
 'uproar':[0.05,0,516],'dazzling-gleam':[0.36,0,593],'bug-buzz':[0.05,0,571],'dark-pulse':[0.20,0,500],'sludge-wave':[0.25,0.72],'hyper-voice':[0.17,0,696],
 'discharge':[0.29,0,593],'petal-blizzard':[0.34,0,356],'snarl':[0.15,0,500],'struggle-bug':[0.17,0,457],'lava-plume':[0.29,0,421],'burning-jealousy':[0.29,0,421],
 'disarming-voice':[0.16,0,457],'boomburst':[0.48,0,640],'overdrive':[0.36,0,640],'psychic-noise':[0.39,0,533],'belch':[0.92,0,2667],'overheat':[0.91,0,640],
 'surf':[0.19,0.66],'scorching-sands':[0.31,0.63],'alluring-voice':[0.31,0.63],'icy-wind':[0.26,0.58],'ominous-wind':[0.30,0.62],'heat-wave':[0.36,0.68],
 'snore':[0.30,0.75],'round':[0.38,0.70],'mud-slap':[0.15,0.47],'twister':[0.43,0.75],'night-daze':[0.38,0.70],'incinerate':[0.38,0.70],
 'silver-wind':[0.43,0.75],'psystrike':[0.45,0.85],'bleakwind-storm':[0.48,0.80],'clanging-scales':[0.35,0.67],'venoshock':[0.28,0.60],'extrasensory':[0.43,0.75],
 'chilling-water':[0.25,0.58],'blizzard':[0.45,0.95],'electroweb':[0.28,0.60],'fiery-dance':[0.60,0.92],'revelation-dance':[0.85,1.15],'diamond-storm':[0.75,1.03],
 'attack-order':[0.45,0.95],'infestation':[0.36,0.68],'searing-shot':[0.50,0.80],'explosion':[0.40,0.55],'self-destruct':[0.40,0.55],'misty-explosion':[0.35,0.47],
 'glacial-lance':[0.62,0.86],'petal-dance':[0.45,0.75],'muddy-water':[0.32,0.76],'torch-song':[0.40,0.76],'make-it-rain':[0.45,0.85],
 // látigos
 'vine-whip':[0.10,0.37],'fire-lash':[0.10,0.38],'power-whip':[0.11,0.43]};
const FRENTES_SUELO={'earthquake':[0.26,0,727],'bulldoze':[0.21,0,432],'stomping-tantrum':[0.25,0.78],'magnitude':[0.10,0.35],'precipice-blades':[0.32,0.80]};
const CRUCE_CFG={ancho:42,anchoOnda:78,cola:80,rayoLlega:.08,atras:.3};
const frenteDe=e=>{if(e.k!=='u')return null;const C=choqueId(e.cu);return(C&&C.frente)||FRENTES[e.cu]||FRENTES_SUELO[e.cu]||null};
const esSuelo=e=>{const C=choqueId(e.cu);return !!FRENTES_SUELO[e.cu]||!!(C&&C.suelo)};
const vivoCh=e=>e.life>0&&!e.anulado&&!e.cho&&!(e.delay>0)&&e.o&&!e.deco;
// 'R' rayo · 'P' proyectil · 'O' onda · 'S' temblor · null = ahora mismo no puede chocar
function claseCh(e){if(!vivoCh(e))return null;if(e.k==='s'||(e.k==='u'&&rayoActivo(e)))return'R';if(e.k==='p'||(e.k==='u'&&e.bola))return'P';const F=frenteDe(e);if(F&&e.t>=F[0]&&e.t<=llegaCh(e,F)+.03)return esSuelo(e)?'S':'O';return null}
const distCh=e=>e.tg?Math.hypot(e.tg.x-e.o.x,e.tg.y-e.o.y):200;
const llegaCh=(e,F)=>F[2]?F[0]+distCh(e)/F[2]:F[1];
// Hasta dónde ha llegado ya (px desde quien lo lanza)
function alcanceCh(e,c){if(c==='R')return distCh(e)*clamp01((e._ra||0)/CRUCE_CFG.rayoLlega);const F=frenteDe(e);return F[2]?(e.t-F[0])*F[2]:distCh(e)*clamp01((e.t-F[0])/Math.max(.05,F[1]-F[0]))}
function debilitaCh(e,k){if(e.dm!=null)e.dm*=k;if(e.pw!=null)e.pw*=k;if(e.k==='u'&&e.p&&e.p.p)e.p={...e.p,p:e.p.p*k}}
function resuelveCh(a,b,x,y,ondas){const pa=fzE(a,b)*azarChoque(),pb=fzE(b,a)*azarChoque(),mx=Math.max(pa,pb),ca=colT(tipoE(a)),cb=colT(tipoE(b));
 if(ondas){onda(x,y,ca,150);onda(x,y,cb,115);for(let i=0;i<16&&ps.length<850;i++){const q=R(0,7);pt({x,y,vx:Math.cos(q)*R(90,300),vy:Math.sin(q)*R(80,240),l:R(.3,.6),c:i%2?ca:cb,s:R(3,6),g:1})}}
 if(Math.abs(pa-pb)/mx<CHOQUE_CFG.empate){anula(a);anula(b);fxChoque(x,y,ca,cb,mx/60);return}
 const g=pa>pb?a:b,p=g===a?b:a;anula(p);debilitaCh(g,Math.max(CRUCE_CFG.atras,1-Math.min(pa,pb)/mx));fxChoque(x,y,colT(tipoE(g)),colT(tipoE(p)),Math.min(pa,pb)/60,'¡Choque! Gana '+(TY[g.o.t]?TY[g.o.t].n:''))}
// ¿Está el proyectil en el camino del rayo o de la onda?
function enCamino(e,c,B){const o=e.o,F=e.ap||e.tg;if(!F)return false;const L=Math.hypot(F.x-o.x,F.y-o.y)||1,ux=(F.x-o.x)/L,uy=(F.y-o.y)/L,s=(B.x-o.x)*ux+(B.y-o.y)*uy,w=Math.abs((B.x-o.x)*uy-(B.y-o.y)*ux),A=alcanceCh(e,c);
 return s>12&&s<=A+8&&w<(c==='R'?CRUCE_CFG.ancho:CRUCE_CFG.anchoOnda)&&(c==='R'||s>A-CRUCE_CFG.cola)}
function revisaCruces(dt){const L=[];for(const e of ents){if(e.k!=='u'&&e.k!=='p'&&e.k!=='s')continue;const c=claseCh(e);if(c==='R')e._ra=(e._ra||0)+dt;if(c)L.push([e,c])}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let[a,ca]=L[i],[b,cb]=L[j];if(a.o.side===b.o.side||!vivoCh(a)||!vivoCh(b)||ca===cb&&(ca==='P'||ca==='R'))continue;
  if((ca==='S')!==(cb==='S'))continue;                     // los temblores van por el suelo: solo chocan entre ellos
  if(ca==='P'){[a,ca,b,cb]=[b,cb,a,ca]}                     // si hay proyectil, es b
  if(cb==='P'){const B=posProy(b);if(B&&enCamino(a,ca,B))resuelveCh(a,b,B.x,B.y-34,ca==='O');continue}
  if(a.tg!==b.o||b.tg!==a.o)continue;const D=distCh(a),A=alcanceCh(a,ca),B=alcanceCh(b,cb);if(A+B<D)continue;
  const u=clamp01(A/Math.max(1,A+B)),h=ca==='S'?4:34;resuelveCh(a,b,lerp(a.o.x,b.o.x,u),lerp(a.o.y,b.o.y,u)-h,true)}}
{const s0=step;step=function(dt){s0(dt);if(!sinChoques())revisaCruces(dt)}}
// ---- Embestida contra lo que le disparan ----
function frenaCh(m,o){const an=Math.atan2(m.y-o.y,m.x-o.x);
 if(embisteCu(m)){m.sc=null;m.z=0;m.tilt=0;m.sqz=0;m.embiste=false;for(const e of ents)if(e.k==='u'&&e.o===m&&!e.deco)anula(e)}else{m.lhit=true;m.lunge=0;m.plan=null}
 m.kx=(m.kx||0)+Math.cos(an)*CHOQUE_CFG.rebote*.8;m.ky=(m.ky||0)+Math.sin(an)*CHOQUE_CFG.rebote*.8;m.freeze=Math.max(m.freeze||0,.3)}
// El disparo de "o" que acaba de dar a "tg"
function disparoCh(o,tg,t){let r=null,d=1e9;for(const e of ents){if(e.o!==o||!vivoCh(e)||tipoE(e)!==t)continue;if(e.k==='p'||e.k==='s'){const q=e.k==='p'?Math.hypot(e.x-tg.x,e.y-tg.y):0;if(q<d&&q<80){d=q;r=e}}else if(e.k==='u'&&(e.rayo||e._ra||e.bola||e._bo||(frenteDe(e)&&!esSuelo(e)))){if(d>1){d=1;r=e}}}return r}
{const h0=hit;hit=function(tg,dm,t,o,e){
 if(tg&&o&&tg!==o&&dm>0&&tg.side!==o.side&&!(e&&(e.area||e.cho||e.anulado))&&!MEGA_ANIM&&!tg.inv&&!tg.prot&&embiste(tg)&&!embiste(o)){const x=disparoCh(o,tg,t);
  if(x){const P=planEmb(tg),tm=P.t||'normal',pm=fuerzaChoque(P.p,tm,t,tg)*azarChoque(),px=fzE(x,{k:'p',t:tm})*azarChoque(),mx=Math.max(pm,px),X=tg.x+(o.x-tg.x)*.12,Y=tg.y-34;
   if(Math.abs(pm-px)/mx<CHOQUE_CFG.empate){anula(x);frenaCh(tg,o);fxChoque(X,Y,colT(tm),colT(t),mx/60);return}
   const k=Math.max(CRUCE_CFG.atras,1-Math.min(pm,px)/mx);
   if(pm>px){anula(x);if(embisteCu(tg))tg.chDeb=k*(tg.chDeb||1);else if(tg.plan)tg.plan={...tg.plan,p:tg.plan.p*k};fxChoque(X,Y,colT(tm),colT(t),px/60,'¡Se abre paso!');return}
   debilitaCh(x,k);dm*=k;frenaCh(tg,o);fxChoque(X,Y,colT(t),colT(tm),pm/60,'¡Frenado!')}}
 return h0(tg,dm,t,o,e)}}
// Un proyectil custom quita e.bola justo antes de golpear: se apunta que lo era
{const u0=upFx;upFx=function(e,dt){if(e.k==='u'&&e.bola)e._bo=1;return u0(e,dt)}}
