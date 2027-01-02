// TERACRISTALIZACIÓN. Va DESPUÉS de movimientos-z-estado.js (usa la cinemática de las Megas y los ganchos).
//  · Cada carta tiene un teratipo (u.tera; en el simulador se elige, si no, su primer tipo). Una vez por combate y por equipo, un Pokémon se teracristaliza.
//    Compatible con la Mega y el Z del mismo combate.
//  · Al teracristalizar: su tipo defensivo pasa a ser el teratipo · sus ataques del teratipo tienen STAB (y si ya era de su tipo, x2 en vez de x1,5)
//    · sigue teniendo STAB con sus tipos de antes · los ataques del teratipo con menos de 60 de potencia suben a 60 · Teraexplosión pasa a ser de su teratipo.
//  · Astral (stellar): no cambia sus tipos; la PRIMERA vez que usa un ataque de cada tipo hace x2 (si es de su tipo) o x1,2 (si no). Terapagos no tiene ese límite.
//    Los ataques Astral hacen x2 a los teracristalizados y x1 al resto. Teraexplosión Astral: 100 de potencia y luego −1 Ataque y −1 At. Esp.
//  · Sigue teracristalizado aunque se retire y vuelva. Cristal encima del sprite y una corona con el tipo.
//  · Terapagos: siempre Astral; pasa a Forma Astral (Teracero: borra clima y terreno) y su Teraclúster pasa a ser Astral.
//    Ogerpon: el teratipo lo marca su máscara y al teracristalizar gana Evocación (+1 a una estadística según la máscara).
//  · Jugador: botón TERA (o tecla T). La IA lo hace cuando le conviene (defensa contra el rival o ataque fuerte).
const TERA_CFG={dur:3.2,cambio:2.0,iaEspera:1.2,iaTarde:10,ia:true};   // ia: false = la IA nunca teracristaliza
const TERA_TIPOS=['normal','fire','water','elec','leaf','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy','stellar'];
TCOL.stellar='#bae6fd';TC.stellar='#0e7490';NT.stellar='Astral';
const TERA_ARCO=['#ef4444','#f97316','#facc15','#22c55e','#38bdf8','#8b5cf6','#ec4899'];
const teraUsada=[0,0];let campoTera=null;
const syncTera=()=>{if(campo!==campoTera){campoTera=campo;teraUsada[0]=teraUsada[1]=0}};
const esTerapagos=m=>especieDe(m)===1024||[10276,10277].includes(idPoke(m)),esOgerpon=m=>especieDe(m)===1017||[10273,10274,10275].includes(idPoke(m));
const MASCARA=m=>{const n=(nomB(m)||'')+' '+(m.forma||'')+' '+idPoke(m);return/wellspring|10273/.test(n)?'wellspring':/hearthflame|10274/.test(n)?'hearthflame':/cornerstone|10275/.test(n)?'cornerstone':'teal'};
const MASC_TIPO={teal:'leaf',wellspring:'water',hearthflame:'fire',cornerstone:'rock'},MASC_STAT={teal:'spe',wellspring:'spd',hearthflame:'atk',cornerstone:'def'};
// Teratipo de un luchador
function teraDe(m){if(esTerapagos(m))return'stellar';if(esOgerpon(m))return MASC_TIPO[MASCARA(m)];
 const u=m.u&&m.u.tera;return TERA_TIPOS.includes(u)?u:((m.types0||m.types||['normal'])[0])}
function puedeTera(m){syncTera();return!!(m&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.teraOn&&!teraUsada[m.side]&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lunge>0)&&!(m.lw>0))}
function teracristaliza(m){if(!puedeTera(m))return false;const t=teraDe(m);
 teraUsada[m.side]=1;if(m.u)m.u.teraOn=t;if(esTerapagos(m))cargaForma('terapagos-stellar');log(`${TY[m.t].n} se teracristaliza (${NT[t]})`);
 MEGA_ANIM={m,f:null,t:0,dur:TERA_CFG.dur,cambio:TERA_CFG.cambio,hecho:false,tipo:'forma',esc:'tera',tt:t,grietas:grietas(),pt:[],aplica:()=>aplicaTera(m,t)};
 return true}
function aplicaTera(m,t,silencio){if(m.teraOn)return;m.teraOn=t;m.typesT=[...m.types];if(t!=='stellar')m.types=[t];
 if(m.u)m.u.teraOn=t;
 if(esTerapagos(m)){cambiaForma(m,'terapagos-stellar',{silencio:1});ponHab(m,'teraform-zero',silencio)}
 if(esOgerpon(m)){const k=MASCARA(m);ponHab(m,'embody-aspect-'+k,silencio)}
 if(!silencio){txt.push({x:m.x,y:m.y-74,s:'¡Teratipo '+NT[t]+'!',c:TCOL[t],l:1.8,sm:1});burst(m.x,m.y-30,TCOL[t],30,240,true);ring(m.x,m.y-30,'#fff',90,.7,8)}
 if(typeof ui==='function')ui()}
function ponHab(m,k,silencio){if(!HAB[k]||m.hab===k)return;m.hab=k;m.hkE=0;if(!silencio)txt.push({x:m.x,y:m.y-90,s:HAB[k].n,c:'#e0f2fe',l:1.6,sm:1})}
// Las formas que cambian de tipo no le quitan el teratipo
{const c0=cambiaForma;cambiaForma=function(m,f,op){const r=c0(m,f,op);if(m&&m.teraOn&&m.teraOn!=='stellar')m.types=[m.teraOn];return r}}
// Al volver al campo sigue teracristalizado
{const s0=spawn;spawn=function(side,u){s0(side,u);const m=mons[mons.length-1];if(m&&!m.lab&&u&&u.teraOn)aplicaTera(m,u.teraOn,true)}}
// ---- Daño: STAB, Astral ----
const TERA_SRC={danoMul(o,tg,t){const T=o.teraOn;if(!T)return 1;const orig=o.typesT||o.types;
 if(T==='stellar')return o.stelB===t?(orig.includes(t)?2/1.5:1.2):1;
 const cur=o.types.includes(t)?1.5:1,des=orig.includes(t)&&t===T?2:(orig.includes(t)||t===T)?1.5:1;return des/cur}};
{const f0=fuentesH;fuentesH=function(m){const r=f0(m);if(m&&m.teraOn)r.push(TERA_SRC);return r}}
{const e0=efTipo;efTipo=function(t,tg){if(t==='stellar')return tg&&tg.teraOn?2:1;return e0(t,tg)}}
{const a0=atk;atk=function(m){let p=m.plan;const T=m.teraOn;
 if(p&&T){
  if(p.key==='tera-blast')p={...p,t:T,p:T==='stellar'?100:p.p,teraEx:T==='stellar'?1:0};
  if(p.key==='tera-starstorm'&&esTerapagos(m))p={...p,t:'stellar',fx:{k:'stat',mx:1}};
  if(p.t===T&&p.cat!=='sta'&&p.p>0&&p.p<60&&!p.hits&&!(p.pr>0))p={...p,p:60};
  if(T==='stellar'&&p.cat!=='sta'){const U=m.u||(m.stU=m.stU||{}),us=U.stelUsado=U.stelUsado||{};if(esTerapagos(m)||!us[p.t]){us[p.t]=1;m.stelB=p.t}else m.stelB=null}
  m.plan=p}
 const r=a0(m);if(p&&p.teraEx&&!m.dead)stg(m,{atk:-1,spa:-1});return r}}
// ---- Habilidades de Terapagos y Ogerpon ----
Object.assign(HAB,{
 'tera-shell':{n:'Teracaparazón',g:'Formas',d:'Con los PS al máximo, todos los ataques le hacen poco efecto.',rompible:1,
  danoRec(tg,o,t){if(tg.hp<tg.max)return 1;const e=efTipo(t,tg);return e>.5?.5/e:1}},
 'teraform-zero':{n:'Teracero',g:'Formas',d:'Al pasar a la Forma Astral, borra el clima y el terreno.',
  entra(m){if(campo.cl||campo.te){campo.cl=null;campo.te=null;txt.push({x:m.x,y:m.y-56,s:'¡Teracero! Ni clima ni terreno',c:'#bae6fd',l:1.5,sm:1})}}},
 ...Object.fromEntries(Object.entries(MASC_STAT).map(([k,s])=>['embody-aspect-'+k,{n:'Evocación ('+{teal:'Turquesa',wellspring:'Fuente',hearthflame:'Horno',cornerstone:'Cimiento'}[k]+')',g:'Formas',
  d:'Al teracristalizarse, sube su '+{spe:'Velocidad',spd:'Defensa Especial',atk:'Ataque',def:'Defensa'}[s]+'.',entra(m){if(m.teraOn)stg(m,{[s]:1})}}])),
});
// ---- IA (y tu equipo en automático) ----
function teraUtil(m){const t=teraDe(m),r=m.tg;if(esTerapagos(m)||esOgerpon(m))return 1;if(!r||r.dead)return 0;
 let s=0;for(const rt of r.types)s+=tEff(rt,m.types)-tEff(rt,t==='stellar'?m.types:[t]);   // ¿resiste mejor al rival?
 if(t!=='stellar'&&m.mv.some(v=>v&&v.t===t&&v.cat!=='sta'&&tEff(t,r.types)>=2))s+=1;   // ¿le pega fuerte?
 if(m.types.includes(t)&&m.mv.some(v=>v&&v.t===t&&v.cat!=='sta'))s+=.5;
 return s}
{const u0=upM;upM=function(m,dt){u0(m,dt);syncTera();
 if(m.dead||m.lab)return;
 if(m.teraOn==='stellar'&&esTerapagos(m)&&m.forma!=='terapagos-stellar'&&!m.formaPend)cambiaForma(m,'terapagos-stellar',{silencio:1});
 if(!TERA_CFG.ia||m.ctrl==='jugador'||MEGA_ANIM||!puedeTera(m))return;const e=T-(m.entT||0);if(e<TERA_CFG.iaEspera)return;
 const q=teraUtil(m),ya=m.u&&m.u.mec&&m.u.mec.tera==='ya';   // 'ya' (permisos.js): es lo suyo, así que lo hace en cuanto puede salvo que le venga mal, y a los 4 s en cualquier caso
 if(q>0||ya&&(q>-1||e>4)||(e>TERA_CFG.iaTarde&&rnd()<.004))teracristaliza(m)}}
// ---- Lo que se ve (la escena, el sprite de cristal y las coronas) está en js/transformaciones/tera.js y tera-coronas.js ----
let spriteTera=()=>null;   // spriteTera(imagen, tipo) → sprite de cristal
// ---- Interfaz: estado en el HUD, botón TERA y tecla T ----
{const e0=estadoHud;estadoHud=function(m){const s=e0(m),t=m&&m.teraOn;
 return t?`<span class="ch" style="background:${TC[t]};color:#fff">💎 ${NT[t]}</span>`+s:s}}
let teraBtn=null;
function montaTeraBtn(){if(teraBtn||typeof $!=='function'||!$('.cw'))return;
 const st=document.createElement('style');st.textContent=`#teraBtn{display:none;position:absolute;right:12px;bottom:126px;padding:9px 13px;border-radius:12px;border:3px solid #fff;
  font:900 15px system-ui;color:#fff;letter-spacing:1px;background:linear-gradient(135deg,var(--tc,#38bdf8),#e0f2fe 50%,var(--tc,#38bdf8));
  box-shadow:0 0 16px var(--tc,#38bdf8);text-shadow:0 1px 3px #000;clip-path:polygon(50% 0,100% 30%,100% 75%,50% 100%,0 75%,0 30%);animation:teraLat 1.3s ease-in-out infinite;touch-action:pan-x pan-y}
  #teraBtn.on{display:block}@keyframes teraLat{50%{transform:scale(1.08);filter:brightness(1.25)}}`;
 document.head.appendChild(st);teraBtn=document.createElement('button');teraBtn.id='teraBtn';teraBtn.textContent='TERA';teraBtn.title='Teracristalizar (T)';
 teraBtn.addEventListener('pointerdown',e=>{e.preventDefault();const m=typeof jugador==='function'&&jugador();if(m)teracristaliza(m)});
 $('.cw').appendChild(teraBtn);
 addEventListener('keydown',e=>{if(!inGame||e.key.toLowerCase()!=='t'||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const m=typeof jugador==='function'&&jugador();if(m)teracristaliza(m)})}
{const v0=mvui;mvui=function(){v0();montaTeraBtn();if(teraBtn){const m=typeof jugador==='function'&&jugador(),ok=!!(inGame&&m&&puedeTera(m));teraBtn.classList.toggle('on',ok);
 if(ok){const t=teraDe(m);teraBtn.style.setProperty('--tc',t==='stellar'?'#a78bfa':TCOL[t]);teraBtn.title='Teracristalizar · '+NT[t]+' (T)'}}}}
