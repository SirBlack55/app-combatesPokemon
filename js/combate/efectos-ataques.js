// EFECTOS PROPIOS DE ALGUNOS ATAQUES. Va DESPUÉS de impacto-estados.js (envuelve atk, wt, secundarios y dotDano).
//  · Salazón (salt-cure): el rival queda en salmuera y pierde PS cada segundo; el doble si es de Agua o Acero.
//  · Tajo Metralla (ceaseless-edge): deja una capa de púas en el lado del rival (hasta tres, como Púas).
//  · Hachazo Pétreo (stone-axe): deja Trampa Rocas en el lado del rival.
//  · Relámpago Súbito (thunderclap) y Golpe Bajo (sucker-punch): fallan si el rival no va a atacar. La IA solo los elige cuando pueden servirle.
//  · Bastión Final (no-retreat): sube todo +1 y ya no puede retirarse (ni repetirlo). · Estruendo Escama (clangorous-soul): sube todo +1 y gasta 1/3 de los PS.
//  · Recogearena (shore-up): cura 2/3 con tormenta de arena. · Pico Cañón (beak-blast): quema a quien lo toque mientras calienta el pico.
const EFEC_CFG={salazon:.02,salazonX:2,dura:15,maxPuas:3,antesDe:.35};   // salazonX = cuánto se multiplica contra Agua y Acero · antesDe = s antes de poder atacar en los que ya cuenta
VOL.sal={n:'En salmuera',c:'#e2e8f0',tag:'SAL',l:EFEC_CFG.dura,dot:EFEC_CFG.salazon};
SEC_X['salt-cure']='sal';SEC_X['ceaseless-edge']='puas';SEC_X['stone-axe']='rocas';
{const d0=dotDano;dotDano=function(m,f,c){return d0(m,c===VOL.sal.c&&f===VOL.sal.dot&&(m.types||[]).some(t=>t==='water'||t==='steel')?f*EFEC_CFG.salazonX:f,c)}}
{const s0=secundarios;secundarios=function(s,o,tg,d,primero){s0(s,o,tg,d,primero);if(!primero||!s||!s.x)return;
 if(s.x==='sal'&&!tg.dead&&tg.hp>0){if(aplicarEst(tg,'sal',o)&&typeof seVe==='function'&&!ents.some(e=>e.cu==='_salmuera'&&e.o===tg&&e.life>0)&&CUSTOM['_salmuera'])nuevaFx('_salmuera',tg,null,{deco:true,life:9})}
 else if(s.x==='rocas'){const l=1-o.side,h=campo.haz[l];if(h.rocks)return;h.rocks=1;txt.push({x:tg.x,y:tg.y-74,s:'¡Rocas en el campo rival!',c:'#d6d3d1',l:1.3,sm:1});
  if(CUSTOM['_rocas']&&!ents.some(q=>q.cu==='_rocas'&&q.lado===l&&q.life>0&&!q.adios))nuevaFx('_rocas',o,null,{deco:true,life:9,lado:l,R:Array.from({length:9},(_,i)=>({a:i/9*PI*2,s:R(12,17),v:R(-9,9),r:R(-.4,.4)})),v:new Set(mons),G:[]})}
 else if(s.x==='puas'){const l=1-o.side,h=campo.haz[l];if((h.spikes||0)>=EFEC_CFG.maxPuas)return;h.spikes=(h.spikes||0)+1;txt.push({x:tg.x,y:tg.y-74,s:'¡Púas en el campo rival!',c:'#fdba74',l:1.3,sm:1});
  if(CUSTOM['_puas']){const q=ents.find(e=>e.cu==='_puas'&&e.lado===l&&!e.adios);if(q)q.n=Math.max(q.n,h.spikes);else nuevaFx('_puas',o,null,{deco:true,life:9,lado:l,n:h.spikes,v:new Set(mons),G:null})}}}}
// ¿Va a atacar? Tiene elegido un ataque de daño, lo está lanzando, o le falta un suspiro para poder lanzarlo
function vaAtacar(x){if(!x||x.dead||(x.ail&&(x.ail.k==='slp'||x.ail.k==='frz')))return false;
 if(x.plan)return x.plan.cat!=='sta';
 if(x.lw>0||x.lunge>0)return true;if(x.sc)return!!(x.last&&x.last.cat!=='sta');
 return x.cd<=EFEC_CFG.antesDe&&(x.mv||[]).some((v,i)=>v&&v.cat!=='sta'&&!(x.mc&&x.mc[i]>0))}
const SI_ATACA=new Set(['thunderclap','sucker-punch']);
{const a0=atk;atk=function(m){const p=m.plan;if(p&&SI_ATACA.has(p.key)&&p.cat!=='sta'&&!m.lab&&!vaAtacar(m.tg)){m.plan={...p,cat:'sta',ef:{nada:1},cu:null,dt:null,rep:null};txt.push({x:m.x,y:m.y-60,s:'¡El rival no iba a atacar!',c:'#cbd5e1',l:1.2,sm:1})}return a0.apply(this,arguments)}}
{const w0=wt;wt=function(m,v,i){return SI_ATACA.has(v.key)&&v.cat!=='sta'&&!vaAtacar(m.tg)?0:w0(m,v,i)}}

// ---- Bastión Final, Estruendo Escama, Recogearena y Pico Cañón ----
const TODO_1={atk:1,def:1,spa:1,spd:1,spe:1};
X('no-retreat','+1 a todo; ya no puede retirarse',{s:TODO_1,bastion:1});
X('clangorous-soul','Gasta 1/3 de PS: +1 a todo',{s:TODO_1,cost:1/3});
VOL.bastion={n:'Bastión Final',c:'#f87171',tag:'BASTIÓN',l:9999};
{const a0=applySt;applySt=function(m,tg,p){const ef=p&&p.ef;
 if(ef&&ef.bastion){if(m.vol&&m.vol.bastion){fallo(m);return}const r=a0.apply(this,arguments);(m.vol=m.vol||{}).bastion={l:9999,t:0};return r}
 if(p&&p.key==='shore-up'&&ef&&ef.h===.5&&campo.cl&&campo.cl.k==='sand')return a0.call(this,m,tg,{...p,ef:{...ef,h:.667}});
 return a0.apply(this,arguments)}}
{const a0=atrapado;atrapado=function(m){return a0(m)||(m.vol&&m.vol.bastion&&!m.types.includes('ghost')?'No se retira: Bastión Final':false)}}
for(const k of ['shore-up','no-retreat','clangorous-soul','victory-dance','snowscape','mist','minimize','mimic','defense-curl','barrier','focus-energy','amnesia','acid-armor','conversion','sketch','mind-reader','conversion-2','perish-song','lock-on','sandstorm','safeguard','baton-pass','psych-up','stockpile','swallow','hail','follow-me','helping-hand','ingrain','recycle','imprison','refresh','grudge','camouflage','mud-sport','aromatherapy','water-sport','gravity','acupressure','embargo','power-trick','lucky-chant','aqua-ring','defend-order','heal-order','wide-guard','wonder-room','rage-powder','magic-room','after-you','quick-guard','ally-switch','heal-pulse','reflect-type','cotton-guard','rototiller','flower-shield','ion-deluge','crafty-shield','grassy-terrain','misty-terrain','fairy-lock','aromatic-mist','magnetic-flux','happy-hour','electric-terrain','celebrate','hold-hands','floral-healing','spotlight','laser-focus','gear-up','psychic-terrain','purify','instruct','stuff-cheeks','teatime','decorate','life-dew','coaching','jungle-healing','shelter','lunar-blessing','dragon-cheer'])EST_PROPIO.add(k);   // hacen efecto al terminar la animación
{const w0=wt;wt=function(m,v,i){return v.key==='no-retreat'&&m.vol&&m.vol.bastion?0:w0(m,v,i)}}
{const h0=hit;hit=function(tg,dm,t,o,e){const r=h0.apply(this,arguments);
 if(tg&&o&&tg!==o&&!o.dead&&o.side!==tg.side&&(!e||e.f)&&tg.sc&&tg.sc.id==='beak-blast'&&tg.sc.t<CUSTOM['beak-blast'].cali&&o.last&&(o.last.tk||o.last.est==='contacto'))aplicarEst(o,'brn',tg);return r}}

// ---- Furia (rage): si le pegan mientras su último ataque fue Furia, le sube el Ataque ----
{const h0=hit;hit=function(tg,dm,t,o,e){const v=tg&&tg.hp,r=h0.apply(this,arguments);
 if(tg&&o&&tg!==o&&!tg.dead&&o.side!==tg.side&&tg.hp<v&&tg.last&&tg.last.key==='rage'&&T-(tg._furia||-9)>.8&&(tg.stg&&tg.stg.atk||0)<6){tg._furia=T;stg(tg,{atk:1})}return r}}

// ---- Metrónomo, Espejo, Adaptación y Ayuda: primero su animación y, al acabar, el ataque que les toque ----
// CUSTOM[…].run llama a llamaYa(m,p): entonces se lanza de verdad y el motor elige el ataque (al azar, o el último del rival).
// Si el Pokémon cae o lo cortan antes, no sale nada. Espejo sin nada que copiar falla al momento, sin animación.
const LLAMAN=new Set(['metronome','mirror-move','nature-power','assist','copycat','me-first']);let llamando=false;
function llamaYa(m,p){m.sc=null;if(!m.tg||m.tg.dead)return;const q=m._yoP;m._yoP=null;m.plan=q&&p.key==='me-first'?{...q,cd:p.cd}:p;if(m.plan!==p)avisoA(m,p.n+' → '+q.n);llamando=true;try{atk(m)}finally{llamando=false}}
{const a0=atk;atk=function(m){const p=m.plan,tg=m.tg;if(llamando||!p||!p.cu||!LLAMAN.has(p.key)||!CUSTOM[p.key]||!tg)return a0.apply(this,arguments);
 if(p.ef&&p.ef.cp){const q=sinMax(tg.last);if(!q||(q.ef&&q.ef.cp))return a0.apply(this,arguments)}
 // Yo Primero: el ataque se elige al empezar (cuando acabe la animación, el rival ya lo habrá lanzado). En el laboratorio, el último del rival
 if(p.key==='me-first'){let q=eligeLlamada(m,p,'yoprimero');if(!q&&m.lab){const u=sinMax(tg.last)||CUSTOM.tackle.fallback();q=u.cat!=='sta'&&llamable(u)?{...u,p:Math.round(u.p*1.5)}:null}if(!q)return a0.apply(this,arguments);m._yoP=q}
 m.cd=Math.max(m.cd,1);m.mc[m.pi]=p.cd;m.say=1.2;m.sayT=p.n;m.plan=null;CUSTOM[p.key].start(m,tg,p)}}

// ---- Rizo Defensa: después, Rodar y Bola Hielo pegan el doble (mientras no se retire) ----
{const a0=applySt;applySt=function(m,tg,p){const r=a0.apply(this,arguments);if(p&&p.key==='defense-curl'&&m&&!m.dead)m._rizo=1;return r}}
{const p0=potEsp;potEsp=function(f,o,t,fx){const v=p0.apply(this,arguments);return f==='rollout'&&o&&o._rizo?v*2:v}}

// ---- Falso Tortazo y Clemencia: nunca debilitan, dejan al rival con 1 PS ----
// Mientras dura el golpe, el rival aguanta como con Aguante (si ya estaba protegido de verdad, no se toca).
const PERDONA=new Set(['false-swipe','hold-back']);
{const h0=hit;hit=function(tg,dm,t,o,e){if(!tg||tg.dead||tg.prot||!o||o===tg||!o.last||!PERDONA.has(o.last.key)||!(e&&e.cat))return h0.apply(this,arguments);
 const pr=tg.prot={k:'endure',l:9,vis:1};try{return h0.apply(this,arguments)}finally{if(tg.prot===pr)tg.prot=null}}}

// ---- Estímulo y Espabila: pegan el doble al paralizado / dormido y, después, se lo quitan ----
const DESPIERTA={'smelling-salts':'par','wake-up-slap':'slp'};
{const h0=hit;hit=function(tg,dm,t,o,e){const k=o&&o.last&&DESPIERTA[o.last.key],hp=tg&&tg.hp,si=k&&tg&&tg!==o&&e&&e.cat&&tg.ail&&tg.ail.k===k,r=h0.apply(this,arguments);
 if(si&&!tg.dead&&tg.hp<hp&&tg.ail&&tg.ail.k===k){tg.ail=null;tg._salT=T;txt.push({x:tg.x,y:tg.y-62,s:k==='par'?'¡Ya no está paralizado!':'¡Se despertó!',c:'#fde68a',l:1.1,sm:1})}return r}}

// ---- Camuflaje: coge el tipo del campo activo (Eléctrico, Planta, Hada o Psíquico); sin campo, Normal ----
const CAMUFLA={elec:'elec',leaf:'leaf',mist:'fairy',psy:'psychic'};
{const a0=applySt;applySt=function(m,tg,p){const t=p&&p.key==='camouflage'&&p.ef&&p.ef.tys&&campo.te&&CAMUFLA[campo.te.k];
 return t?a0.call(this,m,tg,{...p,ef:{...p.ef,tys:t}}):a0.apply(this,arguments)}}

// ---- Aromaterapia y Cascabel Cura: curan los estados de TODO el equipo (también los que esperan y, en 2v2, el aliado) ----
const CURA_EQUIPO=new Set(['aromatherapy','heal-bell']);
const malosEquipo=m=>(team[m.side]||[]).filter(u=>!u.dead&&u.vida&&u.vida.ail);
function curaEquipo(m){const L=malosEquipo(m);for(const u of L)u.vida.ail=null;
 for(const x of mons)if(x!==m&&x.side===m.side&&!x.dead&&!x.lab&&x.ail){x.ail=null;L.push(x)}
 if(L.length)txt.push({x:m.x,y:m.y-78,s:'¡Equipo curado!',c:'#bbf7d0',l:1.4,sm:1})}
{const a0=applySt;applySt=function(m,tg,p){const r=a0.apply(this,arguments);if(p&&CURA_EQUIPO.has(p.key)&&m&&!m.lab){
 if(estCola&&EST_PROPIO.has(p.key))estCola.push({m,tg:m,propio:1,f:()=>curaEquipo(m)});else curaEquipo(m)}return r}}
{const w0=wt;wt=function(m,v,i){const r=w0(m,v,i);return v&&CURA_EQUIPO.has(v.key)&&!r&&!(m.mc[i]>0)&&!(m.vol&&m.vol.taunt)&&malosEquipo(m).length?.8:r}}

// ---- Frío Polar: no afecta a los de tipo Hielo ----
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&o&&o!==tg&&o.last&&o.last.key==='sheer-cold'&&e&&e.cat&&tg.types.includes('ice')){if(e.f!==false)fallo(tg,'No afecta');return}return h0.apply(this,arguments)}}

// ---- Psicocambio: pasar el estado espera a que llegue la burbuja ----
for(const k of ['psycho-shift','power-swap','guard-swap','heart-swap','guard-split','power-split','quash','bestow','electrify','topsy-turvy','powder','venom-drench','speed-swap','corrosive-gas'])EST_ENTERO.add(k);   // y los intercambios de estadísticas, a que se crucen

// ---- Laboratorio: Don Natural sin baya sale con un tipo al azar (en combate, sin baya falla) ----
{const f0=OB_PRE['natural-gift'];OB_PRE['natural-gift']=function(m,p){if(m.lab&&!DON_NATURAL[m.obj]){const L=Object.values(DON_NATURAL),D=L[Math.floor(Math.random()*L.length)];return{...p,t:D[0],p:D[1],fx:undefined}}return f0(m,p)}}

// ---- Amago (y Golpe Umbrío, Golpe Fantasma, Paso y Cerco Dimensión): atraviesan la protección del rival y la rompen ----
const ROMPE_PROT=new Set(['feint','phantom-force','shadow-force','hyperspace-hole','hyperspace-fury','hyper-drill']);
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&o&&o.side!==tg.side&&tg.prot&&tg.prot.k!=='endure'&&tg.prot.k!=='maxguard'&&!(tg.z>30)&&o.last&&ROMPE_PROT.has(o.last.key)&&e&&e.cat){
 tg.prot=null;tg._roT=T;txt.push({x:tg.x,y:tg.y-78,s:'¡Protección rota!',c:'#bfdbfe',l:1.2,sm:1})}return h0.apply(this,arguments)}}

// ---- Acua Aro: su propio estado (antes compartía el de Arraigo y salía «¡Raíces!»); se pueden tener los dos a la vez ----
VOL.acuaro={n:'Acua Aro',c:'#38bdf8',tag:'ACU',l:20,heal:.03};
X('aqua-ring','Recupera 3% de PS por segundo',{v:'acuaro',yo:1});

// ---- Pirotecnia: en 2 contra 2, las brasas quitan 1/16 de los PS al compañero del que recibe el golpe ----
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,r=h0.apply(this,arguments);
 if(tg&&o&&o!==tg&&o.last&&o.last.key==='flame-burst'&&e&&e.cat&&tg.hp<hp&&dob()){const al=aliadoDe(tg);
  if(al&&!al.prot){const d=Math.max(1,Math.round(al.max/16));al.hp-=d;al.flash=.08;txt.push({x:al.x,y:al.y-44,s:'-'+d,c:'#fdba74',l:.9});if(al.hp<=0)debilitar(al,o)}}return r}}

// ---- Pulso Cura: en 2 contra 2 cura al compañero (si está entero y uno mismo no, a uno mismo) ----
const CURA_ALI=new Set(['heal-pulse','floral-healing']);
const pulsoA=m=>{const al=dob()&&aliadoDe(m);return al&&!(al.enter>0)&&(al.hp<al.max||m.hp>=m.max)?al:m};
{const a0=applySt;applySt=function(m,tg,p){const al=p&&CURA_ALI.has(p.key)&&m&&!m.lab?pulsoA(m):m;if(al===m)return a0.apply(this,arguments);
 const f=()=>{const x=al.dead?m:al;a0(x,tg,p)};
 if(estCola)estCola.push({m,tg:m,propio:1,f});else f()}}
{const w0=wt;wt=function(m,v,i){if(v&&CURA_ALI.has(v.key)&&dob()&&!m.lab&&!(m.mc[i]>0)&&!(m.vol&&(m.vol.taunt||m.vol.hblock))){const al=pulsoA(m),q=al.hp/al.max;return q<.45?1.3:q<.65?.7:0}return w0(m,v,i)}}

// ---- Guardia Baja, Espada Santa y Lariat Oscuro: no hacen caso de los cambios de Defensa y Def. Esp. del rival ----
const IGNORA_DEF=new Set(['chip-away','sacred-sword','darkest-lariat']);
{const h0=hit;hit=function(tg,dm,t,o,e){const g=tg&&tg.stg;if(!g||tg===o||!o||!o.last||!IGNORA_DEF.has(o.last.key)||!(g.def||g.spd))return h0.apply(this,arguments);
 const d=g.def,s=g.spd,l=v=>Math.max(-6,Math.min(6,v));g.def=g.spd=0;try{return h0.apply(this,arguments)}finally{g.def=l(g.def+d);g.spd=l(g.spd+s)}}}

// ---- Caída Libre: a los de tipo Volador los sube, pero no les hace daño ----
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&o&&o!==tg&&o.last&&o.last.key==='sky-drop'&&tg.types.includes('flying')){if(!e||e.f!==false)fallo(tg,'No afecta');return}return h0.apply(this,arguments)}}

// ---- Plancha Voladora: es de tipo Lucha y Volador a la vez (se multiplican las dos eficacias) ----
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&o&&o!==tg&&o.last&&o.last.key==='flying-press'&&t!=='flying'){const q=efTipo('flying',tg);if(q!==1&&q>0){dm*=q;if(efTipo(t,tg)===1&&(!e||e.f!==false))txt.push({x:tg.x,y:tg.y-48,s:q>1?'¡Súper eficaz!':'Poco eficaz',c:q>1?'#fde047':'#e2e8f0',l:1.2,sm:1})}}return h0.call(this,tg,dm,t,o,e)}}

// ---- Laboratorio: Escudo Tatami cuenta siempre como recién entrado ----
{const a0=applySt;applySt=function(m,tg,p){if(p&&p.key==='mat-block'&&m&&m.lab){m.entT=T;m.pt=null}return a0.apply(this,arguments)}}

// ---- Aguijón Letal: si debilita al rival, el Ataque sube tres niveles ----
{const h0=hit;hit=function(tg,dm,t,o,e){const viva=tg&&!tg.dead,r=h0.apply(this,arguments);if(viva&&tg.dead&&o&&o!==tg&&!o.dead&&o.last&&o.last.key==='fell-stinger')stg(o,{atk:3});return r}}

// ---- Fertilizante y Defensa Floral: en 2 contra 2 valen para todos los de tipo Planta que haya en el campo; si no hay ninguno, fallan ----
{const a0=applySt;applySt=function(m,tg,p){const ts=p&&p.ef&&p.ef.ts;if(!ts||!m)return a0.apply(this,arguments);
 const f=()=>{const L=mons.filter(x=>!x.dead&&!(x.enter>0)&&x.types.includes(ts.t));if(!L.length)fallo(m,'¡Pero no pasó nada!');for(const x of L)stg(x,ts.s)};
 if(estCola&&EST_PROPIO.has(p.key))estCola.push({m,tg:m,propio:1,f});else f()}}

// ---- Campos (Hierba, Niebla…): el adorno del suelo sale siempre que hay campo, lo ponga un ataque o una habilidad ----
// El adorno es CUSTOM['_te_'+clave] (ver campo-de-hierba.js) y se quita solo. En modo ligero, o sin restos, no sale.
{const t0=tickCampo;tickCampo=function(dt){t0.apply(this,arguments);const k=campo.te&&'_te_'+campo.te.k;
 if(k&&CUSTOM[k]&&mons[0]&&(typeof seVe!=='function'||seVe('restos'))&&!ents.some(q=>q.cu===k&&!q.adios))nuevaFx(k,mons[0],null,{deco:true,life:9})}}
if(typeof LIGERO_RESTOS!=='undefined')for(const k of ['_te_leaf','_te_mist','_te_elec','_te_psy'])LIGERO_RESTOS.add(k);

// ---- Trampa Venenosa: solo hace efecto contra un rival envenenado (en el laboratorio, siempre). La IA la elige entonces ----
const venenoso_=x=>!!(x&&x.ail&&(x.ail.k==='psn'||x.ail.k==='tox'));
{const a0=applySt;applySt=function(m,tg,p){if(!p||p.key!=='venom-drench'||!tg||m.lab)return a0.apply(this,arguments);
 const f=()=>venenoso_(tg)?a0(m,tg,p):fallo(tg,'¡No está envenenado!');
 if(estCola&&tg!==m&&!tg.dead)estCola.push({m,tg,f});else f()}}
{const w0=wt;wt=function(m,v,i){return v&&v.key==='venom-drench'&&!venenoso_(m.tg)?0:w0(m,v,i)}}

// ---- Aura Magnética y Piñón Auxiliar: en 2 contra 2 también se lo ponen al compañero ----
{const a0=applySt;applySt=function(m,tg,p){const r=a0.apply(this,arguments);if(p&&(p.key==='magnetic-flux'||p.key==='gear-up')&&p.ef&&p.ef.s&&dob()){
 const f=()=>{const al=aliadoDe(m);if(al)stg(al,p.ef.s)};
 if(estCola&&EST_PROPIO.has(p.key))estCola.push({m,tg:m,propio:1,f});else f()}return r}}

// ---- Cura Floral: cura la mitad de los PS; con Campo de Hierba, dos tercios ----
X('floral-healing','Cura 50% PS (67% con Campo de Hierba); en 2 contra 2, al compañero',{h:.5,cd:18});
{const a0=applySt;applySt=function(m,tg,p){if(p&&p.key==='floral-healing'&&campo.te&&campo.te.k==='leaf'&&p.ef&&p.ef.h===.5)p={...p,ef:{...p.ef,h:2/3}};return a0.call(this,m,tg,p)}}

// ---- Llama Final y Electropalmas: al dar, el Pokémon gasta su tipo y lo pierde hasta que vuelva a entrar; sin ese tipo no se pueden usar ----
const DEJA_TIPO={'burn-up':'fire','double-shock':'elec'};
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,r=h0.apply(this,arguments),q=o&&o!==tg&&o.last&&DEJA_TIPO[o.last.key];
 if(q&&e&&e.cat&&tg&&tg.hp<hp&&!o.dead&&!o.lab&&!o.tera&&o.types.includes(q)){o.types=o.types.filter(x=>x!==q);txt.push({x:o.x,y:o.y-62,s:q==='fire'?'¡Se quedó sin fuego!':'¡Se quedó sin electricidad!',c:'#d6d3d1',l:1.4,sm:1})}return r}}
{const w0=wt;wt=function(m,v,i){const q=v&&DEJA_TIPO[v.key];return q&&!m.types.includes(q)?0:w0(m,v,i)}}

// ---- Campo Psíquico: los ataques con prioridad no alcanzan a los que tocan el suelo ----
const enSuelo_=m=>!(m.types.includes('flying')||gancho('inmune',m,'ground')||(m.vol&&(m.vol.levit||m.vol.telek)));
const frenaPsy=(tg,p)=>!!(campo.te&&campo.te.k==='psy'&&p&&p.pr>0&&p.cat!=='sta'&&tg&&enSuelo_(tg));
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&o&&o.side!==tg.side&&e&&e.cat&&frenaPsy(tg,o.last)){if(!(tg._psyT>T-.4))txt.push({x:tg.x,y:tg.y-62,s:'¡Campo Psíquico!',c:'#f5d0fe',l:1.1,sm:1});tg._psyT=T;o.failT=T;return}return h0.apply(this,arguments)}}
{const w0=wt;wt=function(m,v,i){return v&&frenaPsy(m.tg,v)?0:w0(m,v,i)}}

// ---- Purificación: quita el estado propio (o el del compañero en 2 contra 2, si él está peor) y, si había algo que curar, recupera la mitad de los PS ----
const malo_=x=>!!(x&&(x.ail||(x.vol&&(x.vol.cnf||x.vol.inf))));
const purificaA=m=>{const al=dob()&&aliadoDe(m);return al&&!(al.enter>0)&&malo_(al)&&!(m.ail&&!al.ail)?al:m};
X('purify','Cura un estado alterado (propio o del compañero) y recupera 50% PS; si no hay nada que curar, falla',{cur:1,cd:18});
{const a0=applySt;applySt=function(m,tg,p){if(!p||p.key!=='purify')return a0.apply(this,arguments);
 const f=()=>{const x=purificaA(m);if(!malo_(x)&&!m.lab){fallo(m,'¡No hay nada que purificar!');return}
  a0(x,tg,{...p,ef:{cur:1}});a0(m,tg,{...p,ef:{h:.5}})};
 if(estCola)estCola.push({m,tg:m,propio:1,f});else f()}}
{const w0=wt;wt=function(m,v,i){if(v&&v.key==='purify'&&!(m.mc[i]>0)&&!(m.vol&&m.vol.taunt))return malo_(purificaA(m))?2.6:0;return w0(m,v,i)}}

// ---- Coraza Trampa: mientras espera, si el rival le da un golpe físico, la trampa salta (ver coraza-trampa.js) ----
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,r=h0.apply(this,arguments),c=(e&&e.cat)||(o&&o.last&&o.last.cat);
 if(tg&&o&&tg!==o&&!tg.dead&&o.side!==tg.side&&tg.sc&&tg.sc.id==='shell-trap'&&!tg.sc.fin&&tg.sc.t<CUSTOM['shell-trap'].cali&&c==='phy'&&tg.hp<hp){tg.sc.pum=1;if(!o.dead)tg.tg=o}return r}}
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);return w&&v.key==='shell-trap'?(m.tg&&m.tg.mv&&m.tg.mv.some(x=>x.cat==='phy'&&x.p>0)?w*.6:0):w}}

// ---- Robasombra: antes de pegar se queda con todas las mejoras del rival ----
{const h0=hit;hit=function(tg,dm,t,o,e){if(tg&&!tg.dead&&!tg.prot&&!(tg.z>30)&&!(tg.vol&&tg.vol.sub)&&o&&o!==tg&&o.last&&o.last.key==='spectral-thief'&&e&&e.cat&&efTipo(t,tg)!==0){
 const R0={};for(const k in tg.stg)if(tg.stg[k]>0){R0[k]=tg.stg[k];tg.stg[k]=0}
 if(Object.keys(R0).length){txt.push({x:tg.x,y:tg.y-74,s:'¡Le robó las mejoras!',c:'#ddd6fe',l:1.3,sm:1});stg(o,R0)}}return h0.apply(this,arguments)}}
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);return w&&v.key==='spectral-thief'&&m.tg&&Object.values(m.tg.stg).some(x=>x>0)?w*2:w}}

// ---- Cabeza Sorpresa, Metaláser y Clorofiláser: al usarlos se pierde un cuarto de los PS máximos (en los juegos, la mitad: no compensaba) ----
const COSTE_PS={parte:1/4},COSTE_PROPIO=new Set(['mind-blown','steel-beam','chloroblast']);
{const h0=hit;hit=function(tg,dm,t,o,e){const r=h0.apply(this,arguments);if(o&&o!==tg&&!o.dead&&o.last&&COSTE_PROPIO.has(o.last.key)&&e&&e.cat&&!(o._cosT>T-1.2)){o._cosT=T;
 if(!o.lab){const d=Math.ceil(o.max*COSTE_PS.parte);o.hp-=d;o.flash=.12;txt.push({x:o.x,y:o.y-30,s:'-'+d,c:'#f87171',l:1});if(o.hp<=0)debilitar(o,null)}}return r}}
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);return w&&COSTE_PROPIO.has(v.key)?(m.hp>m.max*(COSTE_PS.parte+.05)?w*.8:w*.12):w}}

// ---- Ataques del compañero de Let's Go: al dar, dejan además su efecto ----
//  Espeaura: Pantalla de Luz · Umbreozona: Reflejo · Leafitobombas: Drenadoras · Glaceoprisma: los cambios de estadísticas a cero · Sylveotornado: cura los estados del equipo
const REGALO_COMP={
 'glitzy-glow':(o)=>ponDefensa(o,'lscreen'),
 'baddy-bad':(o)=>ponDefensa(o,'reflect'),
 'sappy-seed':(o,tg)=>{if(!tg.dead)aplicarEst(tg,'seed',o)},
 'freezy-frost':(o,tg)=>{for(const x of [o,tg])for(const k in x.stg)x.stg[k]=0;txt.push({x:tg.x,y:tg.y-78,s:'¡Estadísticas reiniciadas!',c:'#e0f2fe',l:1.3,sm:1})},
 'sparkly-swirl':(o)=>{if(o.ail){o.ail=null;txt.push({x:o.x,y:o.y-62,s:'¡Curado!',c:'#bbf7d0',l:1.2,sm:1})}curaEquipo(o);if(o.lab&&!o.ail)txt.push({x:o.x,y:o.y-78,s:'¡Equipo curado!',c:'#bbf7d0',l:1.4,sm:1})},
};
function ponDefensa(o,k){aplicarEst(o,k,o);if(dob()){const al=aliadoDe(o);if(al)aplicarEst(al,k,o)}}
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,sb=tg&&tg.vol&&tg.vol.sub,r=h0.apply(this,arguments);
 if(tg&&o&&o!==tg&&!o.dead&&!sb&&o.last&&REGALO_COMP[o.last.key]&&e&&e.cat&&(e.f===undefined||e.f)&&tg.hp<hp)REGALO_COMP[o.last.key](o,tg);return r}}

// ---- Alquitranazo: baja la Velocidad y, mientras lo lleve encima, los ataques de Fuego le hacen el doble ----
VOL.brea={n:'Alquitrán',c:'#a8a29e',tag:'ALQ',l:30};
X('tar-shot','Rival: −1 Velocidad y, durante 30 s, los ataques de Fuego le hacen el doble',{o:{spe:-1},v:'brea',of:1});
{const e0=efTipo;efTipo=function(t,tg){const q=e0(t,tg);return t==='fire'&&tg&&tg.vol&&tg.vol.brea?q*2:q}}

// ---- Laboratorio: Atiborramiento funciona aunque no lleve baya ----
{const a0=applySt;applySt=function(m,tg,p){if(p&&p.key==='stuff-cheeks'&&m&&m.lab&&!esBaya(m.obj))p={...p,ef:{s:{def:2}}};return a0.call(this,m,tg,p)}}

// ---- Disparo Certero: no lo desvían Señuelo, Polvo Ira ni Foco ----
{const i0=ignoraCentro;ignoraCentro=function(m,c){return !!(m.plan&&m.plan.key==='snipe-shot')||i0(m,c)}}

// ---- Gota Vital, Cura Selvática y Plegaria Lunar: en 2 contra 2 curan también al compañero (las dos últimas, además, los estados) ----
const CURA_DOS=new Set(['life-dew','jungle-healing','lunar-blessing']);
X('jungle-healing','Cura 25% PS y los estados (también al compañero en 2 contra 2)',{h:.25,cur:1,cd:18});
const gotaVital=(m,p)=>{const al=dob()&&aliadoDe(m);if(al&&!al.dead&&p.ef&&p.ef.cur&&malo_(al)){al.ail=null;if(al.vol){delete al.vol.cnf;delete al.vol.inf}txt.push({x:al.x,y:al.y-58,s:'¡Curado!',c:'#bbf7d0',l:1.2,sm:1})}if(al&&!al.dead&&!(al.enter>0)&&al.hp<al.max&&!(al.vol&&al.vol.hblock)){const r=Math.min(Math.round(al.max*(p.ef&&p.ef.h||.25)),al.max-al.hp);al.hp+=r;txt.push({x:al.x,y:al.y-40,s:'+'+r,c:'#4ade80',l:1.1})}};
{const a0=applySt;applySt=function(m,tg,p){const r=a0.apply(this,arguments);if(p&&CURA_DOS.has(p.key)&&m){if(estCola&&EST_PROPIO.has(p.key))estCola.push({m,tg:m,propio:1,f:()=>gotaVital(m,p)});else gotaVital(m,p)}return r}}
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);if(v&&CURA_DOS.has(v.key)&&w<1&&dob()&&!(m.mc[i]>0)&&!(m.vol&&(m.vol.taunt||m.vol.hblock))){const al=aliadoDe(m);if(al&&(al.hp<al.max*.5||(v.key!=='life-dew'&&malo_(al))))return 1.6}return v&&v.key!=='life-dew'&&CURA_DOS.has(v.key)&&!(m.mc[i]>0)&&!(m.vol&&m.vol.taunt)&&malo_(m)?Math.max(w,1.4):w}}

// ---- Laboratorio: Gas Corrosivo enseña su efecto aunque el rival no lleve objeto ----
{const a0=applySt;applySt=function(m,tg,p){if(p&&p.key==='corrosive-gas'&&m&&m.lab&&tg&&!tg.obj){const f=()=>txt.push({x:tg.x,y:tg.y-56,s:'¡Objeto corroído!',c:'#c084fc',l:1.3,sm:1});if(estCola)estCola.push({m,tg,f});else f();return}return a0.apply(this,arguments)}}

// ---- Conjuro Funesto: el último ataque del rival tarda 5 s más en recargarse ----
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,sb=tg&&tg.vol&&tg.vol.sub,r=h0.apply(this,arguments);
 if(tg&&o&&o!==tg&&!tg.dead&&!sb&&o.last&&o.last.key==='eerie-spell'&&e&&e.cat&&tg.hp<hp&&tg.last&&tg.mv&&tg.mc){const i=tg.mv.indexOf(tg.last);if(i>=0){tg.mc[i]=(tg.mc[i]||0)+5;txt.push({x:tg.x,y:tg.y-74,s:'¡'+tg.last.n+' tarda más!',c:'#d9f99d',l:1.3,sm:1})}}return r}}

// ---- Vendaval Gélido, Electormenta y Simún de Arena: con lluvia no fallan ----
const TORMENTAS=new Set(['bleakwind-storm','wildbolt-storm','sandsear-storm']);
{const a0=accEf;accEf=function(m,tg,p){return p&&TORMENTAS.has(p.key)&&campo.cl&&campo.cl.k==='rain'?1e9:a0(m,tg,p)}}

// ---- Última tanda: Extracto Picante, Resarcimiento, Bramido Dragón, Decalcomanía, Bomba Caramelo y Oído Cocina ----
X('spicy-extract','Rival: +2 Ataque y −2 Defensa',{o:{atk:2,def:-2},of:1});
ESP['comeuppance']={k:'contra',cat:'any',m:1.5,t:2,d:'Devuelve x1,5 el daño recibido (2 s)'};
NO_LLAMAR.add('comeuppance');
if(!SONIDO.includes('eerie-spell'))SONIDO.push('eerie-spell');
// Extracto Picante: la IA solo lo usa si el rival ataca más por el lado especial y ella tiene ataques físicos
{const w0=wt;wt=function(m,v,i){if(v&&v.key==='spicy-extract'){const t=m.tg;if(!t||m.mc[i]>0||(m.vol&&m.vol.taunt)||(t.vol&&t.vol.sub)||(t.stg.def||0)<=-4)return 0;const fis=m.mv.some(q=>q&&q.cat==='phy'&&q.p>0);return fis?(t.st&&t.st.spa>t.st.atk?.7:.2):.03}return w0(m,v,i)}}
// Bramido Dragón y Decalcomanía: en 2 contra 2 alcanzan también al compañero
{const a0=applySt;applySt=function(m,tg,p){const r=a0.apply(this,arguments);if(p&&m&&dob()&&!p._area){const al=aliadoDe(m);
 if(al&&!al.dead&&p.key==='dragon-cheer'){const f=()=>{if(!al.dead)aplicarEst(al,'focus',m,true)};if(estCola)estCola.push({m,tg:m,propio:1,f});else f()}
 if(al&&!al.dead&&p.key==='doodle'&&tg){const f=()=>{if(!al.dead&&tg.hab&&cambiable(tg.hab)&&cambiable(al.hab)&&al.hab!==tg.hab){ponerHab(al,tg.hab);txt.push({x:al.x,y:al.y-60,s:'¡Copia la habilidad!',c:'#fef9c3',l:1.3,sm:1})}};if(estCola)estCola.push({m,tg,f});else f()}}return r}}
// Bomba Caramelo: −1 Velocidad cada 3 s, tres veces
const CARAMELO_CFG={cada:3,veces:3};
VOL.caramelo={n:'Caramelizado',c:'#fb7185',tag:'CAR',l:CARAMELO_CFG.cada*CARAMELO_CFG.veces+.4};
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg&&tg.hp,sb=tg&&tg.vol&&tg.vol.sub,r=h0.apply(this,arguments);
 if(tg&&o&&o!==tg&&!tg.dead&&!sb&&o.last&&e&&e.cat&&(e.f===undefined||e.f)&&tg.hp<hp){
  if(o.last.key==='syrup-bomb'&&!(tg.vol&&tg.vol.caramelo)&&aplicarEst(tg,'caramelo',o)&&CUSTOM['_caramelo']&&!ents.some(q=>q.cu==='_caramelo'&&q.o===tg&&q.life>0))nuevaFx('_caramelo',tg,null,{deco:true,life:9});
  if(o.last.key==='order-up'&&!o.dead&&dob()){const al=aliadoDe(o);if(al&&al.oculto===o){const f=typeof varianteMega==='function'?varianteMega(al,978,''):'';stg(o,/droopy/.test(f)?{def:1}:/stretchy/.test(f)?{spe:1}:{atk:1})}}}
 return r}}
// Ataques con carga que suben algo mientras cargan (Rayo Meteórico y Electrorrayo; Cabezazo ya se la da él mismo): con animación propia la carga va dentro y la subida se da aquí
{const u0=upM;upM=function(m,dt){const s=m.sc,c=m.vol&&m.vol.caramelo;
 if(s&&!s._sube&&s.t>.2&&!m.dead&&s.id!=='skull-bash'&&CUSTOM[s.id]&&DT[s.id]&&DT[s.id].s){s._sube=1;stg(m,DT[s.id].s)}
 if(c&&!m.dead){c.q=(c.q||0)+dt;if(c.q>=CARAMELO_CFG.cada&&(c.n||0)<CARAMELO_CFG.veces){c.q=0;c.n=(c.n||0)+1;stg(m,{spe:-1},true)}}
 return u0(m,dt)}}
