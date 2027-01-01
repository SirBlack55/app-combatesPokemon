// COMBATES 2 CONTRA 2. Va DESPUÉS de eternamax.js (y de js/ui/manual.js). El interruptor y el arranque están en js/ui/dobles-simulador.js.
//  · Dos Pokémon por lado, cada uno en su puesto (arriba / abajo). Cuando cae uno, entra el siguiente del banquillo en su sitio.
//    Se gana cuando el rival se queda sin nadie. Mega, Z, Tera y Dinamax siguen siendo uno por equipo y combate.
//  · Objetivos: la IA elige al rival que más le conviene (el más tocado, al que mejor le pega por tipo, el más cerca) y lo revisa cada
//    DOBLES_CFG.objetivoCada segundos. En manual, tú eliges a quién apuntas: tecla E (o tocar al rival en la arena).
//  · Manual: controlas a UNO de tus dos Pokémon; el otro lo lleva la IA. Tecla Q (o tocar a tu otro Pokémon) para cambiar a cuál controlas.
//    Si cae el tuyo, pasas a controlar al compañero.
//  · Los ataques y habilidades que afectan a "los dos rivales" o "al aliado" son el siguiente paso (de momento se aplican a un solo rival).
const DOBLES_CFG={objetivoCada:2.5,relevo:1.4,yArriba:165*CAMPO_ESC,yAbajo:290*CAMPO_ESC};
let modoDobles=false;try{modoDobles=localStorage.getItem('combate-dobles')==='1'}catch(e){}
let enDobles=false,teamDobles=null;
const dob=()=>enDobles&&(team===teamDobles||teamDobles==='pend');   // solo el combate que se empezó en 2v2 (no el gacha ni la aventura)
const sendD=[DOBLES_CFG.relevo,DOBLES_CFG.relevo];
const vivosLado=s=>mons.filter(m=>m.side===s&&!m.dead&&!m.lab);
function rivalesDe(m){return mons.filter(o=>o.side!==m.side&&!o.dead&&!o.lab&&!(o.enter>0)&&!o.oculto)}   // oculto: Tatsugiri dentro de Dondozo (Comandar)
const aliadoDe=m=>mons.find(o=>o!==m&&o.side===m.side&&!o.dead&&!o.lab)||null;
const manualDob=()=>dob()&&typeof modoManual!=='undefined'&&modoManual;
// ---- Puestos y quién controla ----
{const s0=spawn;spawn=function(side,u){s0(side,u);const m=mons[mons.length-1];if(!dob()||!m||m.lab)return;
 const otro=mons.find(o=>o!==m&&o.side===side&&!o.dead&&!o.lab);m.slot=otro?1-(otro.slot||0):0;
 m.y=m.ty=m.slot?DOBLES_CFG.yAbajo:DOBLES_CFG.yArriba;
 if(side===0&&manualDob()&&m.ctrl==='jugador'&&mons.some(o=>o!==m&&o.side===0&&!o.dead&&o.ctrl==='jugador')){m.ctrl='ia';m.plan=null}
 if(typeof ui==='function')ui()}}
{const p0=ponManual;ponManual=function(v){p0(v);if(!dob())return;let ya=false;for(const m of vivosLado(0)){if(m.ctrl==='jugador'){if(ya){m.ctrl='ia';m.plan=null}ya=true}}}}
// ---- Entra el siguiente cuando queda uno solo ----
{const s0=step;step=function(dt){s0(dt);if(!dob()||over||MEGA_ANIM||hs>0)return;
 for(let s=0;s<2;s++){if(vivosLado(s).length!==1){sendD[s]=DOBLES_CFG.relevo;continue}
  const nx=siguienteDe(s);if(!nx)continue;
  if(s===0&&typeof JUG!=='undefined'&&JUG.koT!=null)continue;   // el jugador está eligiendo quién entra
  if((sendD[s]-=dt)<=0){spawn(s,nx);sendD[s]=DOBLES_CFG.relevo;if(s===0&&typeof eleccion!=='undefined')eleccion[0]=null}}}}
// Tras un KO en manual: lo que elijas entra en el hueco (no cambia al que sigue en pie)
{const e0=eligeBanquillo;eligeBanquillo=function(u){if(!dob())return e0(u);
 if(JUG.koT!=null){eleccion[0]=u;JUG.koT=null;JUG.menu=false;pintaManual();return}
 const m=jugador();if(m){const r=puedeCambiar(m);if(r!==true){txt.push({x:m.x,y:m.y-46,s:r,c:'#cbd5e1',l:1,sm:1});return}cambiarA(m,u)}
 JUG.menu=false;pintaManual()}}
// ---- Objetivos ----
function valorObjetivo(m,r){let ef=0;for(const v of m.mv)if(v&&v.cat!=='sta')ef=Math.max(ef,tEff(v.t,r.types));
 return(1-r.hp/r.max)*1.6+(ef>0?Math.log2(ef)*.6:-3)-Math.hypot(r.x-m.x,r.y-m.y)/900+(r===m.tg?.25:0)}   // un poco de "fidelidad" al que ya tenía
function mejorObjetivo(m,R){R=R||rivalesDe(m);let b=null,bv=-1e9;for(const r of R){const v=valorObjetivo(m,r);if(v>bv){bv=v;b=r}}return b}
{const u0=upM;upM=function(m,dt){
 if(dob()&&!m.dead&&!m.lab){
  if(manualDob()&&m.side===0&&!jugador()){m.ctrl='jugador';m.plan=null}   // cayó el que controlabas: pasas al compañero
  if(!(m.enter>0)&&!m.sc&&!(m.lw>0)&&!(m.lunge>0)){const R=rivalesDe(m);
   if(R.length){if(m.ctrl==='jugador'){if(!JUG.obj||!R.includes(JUG.obj))JUG.obj=m.tg&&R.includes(m.tg)?m.tg:mejorObjetivo(m,R);m.tg=JUG.obj}
    else if(!m.tg||!R.includes(m.tg)||T>=(m.tgT||0)){m.tg=mejorObjetivo(m,R);m.tgT=T+DOBLES_CFG.objetivoCada}}}}
 return u0(m,dt)}}
// ---- Manual: cambiar a quién controlas y a quién apuntas ----
function cambiaControl(){if(!manualDob())return;const a=jugador(),b=a&&aliadoDe(a);if(!b||b.enter>0)return;
 a.ctrl='ia';a.plan=null;b.ctrl='jugador';b.plan=null;JUG.obj=null;ring(b.x,b.y-20,'#fde047',60,.5,6);pintaManual();if(typeof ui==='function')ui()}
function cambiaObjetivo(r){const m=jugador();if(!m||!dob())return;const R=rivalesDe(m).sort((a,b)=>a.y-b.y);if(!R.length)return;
 JUG.obj=r&&R.includes(r)?r:R[(R.indexOf(JUG.obj)+1)%R.length];m.tg=JUG.obj;ring(JUG.obj.x,JUG.obj.y,'#ef4444',50,.4,5);if(typeof ui==='function')ui()}
if(typeof addEventListener==='function'){
 addEventListener('keydown',e=>{if(!inGame||!manualDob()||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const q=e.key.toLowerCase();
  if(q==='q'){cambiaControl();e.preventDefault()}else if(q==='e'||q==='tab'){cambiaObjetivo();e.preventDefault()}});
 const cvx=typeof document!=='undefined'&&document.getElementById&&document.getElementById('cv');
 if(cvx&&cvx.addEventListener)cvx.addEventListener('pointerdown',e=>{if(!inGame||!manualDob())return;const r=cvx.getBoundingClientRect(),P0=pantallaAMundo((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H),x=P0.x,y=P0.y;
  let b=null,bd=60;for(const o of mons){if(o.dead||o.lab)continue;const d=Math.hypot(o.x-x,o.y-20-y);if(d<bd){bd=d;b=o}}
  if(!b)return;if(b.side===1)cambiaObjetivo(b);else if(b.ctrl!=='jugador')cambiaControl()})}
// Marcas en la arena: punto de mira en tu objetivo y flecha sobre el que controlas
{const d0=drawM;drawM=function(m){d0(m);if(!manualDob()||m.dead||m.lab)return;cx.save();cx.translate(m.x,m.y);
 if(m===JUG.obj){cx.strokeStyle='#ef4444';cx.lineWidth=2.5;cx.globalAlpha=.9;cx.rotate(T*1.5);cx.beginPath();cx.ellipse(0,0,30,21,0,0,7);cx.stroke();
  for(let i=0;i<4;i++){cx.rotate(PI/2);cx.beginPath();cx.moveTo(24,0);cx.lineTo(36,0);cx.stroke()}}
 else if(m.ctrl==='jugador'){const y=-95*(m.dmxK||1)+Math.sin(T*5)*3;cx.fillStyle='#fde047';cx.globalAlpha=.95;cx.beginPath();cx.moveTo(-8,y);cx.lineTo(8,y);cx.lineTo(0,y+10);cx.closePath();cx.fill()}
 cx.restore()}}
// ---- Panel de vida de los cuatro ----
{const v0=mvui;mvui=function(){v0();const hud=typeof $==='function'&&$('#hud');if(!hud||lab||enConsola())return;const on=dob()&&inGame;hud.classList.toggle('dobles',on);if(!on)return;
 for(let s=0;s<2;s++){let el=$('#hd'+s);if(!el){el=document.createElement('div');el.id='hd'+s;el.className='hdb';hud.appendChild(el)}
  el.style.setProperty('--c',s?'#ef4444':'#3b82f6');
  const L=vivosLado(s).sort((a,b)=>(a.slot||0)-(b.slot||0));
  const fila=m=>{const y=TY[m.t],q=Math.max(0,m.hp)/m.max,c=q<.2?'#ef4444':q<.5?'#eab308':'#22c55e';
   const marca=(manualDob()&&m.ctrl==='jugador'?'🎮':'')+(manualDob()&&m===JUG.obj?'🎯':'');
   return `<div class="dm${m.enter>0?' ent':''}"><img src="${y.img}"><div class="di"><div class="hn"><b>${marca} ${y.n}</b><span>${y.types.map(t=>TI(t,14)).join('')}</span></div>
    <div class="hbar"><i style="width:${q*100}%;background:${c}"></i></div><div class="dv">${Math.max(0,Math.round(m.hp))} / ${m.max}</div>
    <div class="hst">${estadoHud(m)}${ST.slice(1).filter(([k])=>m.stg[k]).map(([k,l])=>`<span class="ch ${m.stg[k]>0?'up':'dn'}">${l} ${m.stg[k]>0?'▲':'▼'}${Math.abs(m.stg[k])}</span>`).join('')}</div></div></div>`};
  const html=`<div class="dt"><b>${s?'🔴':'🔵'} Equipo ${s+1}</b><span class="balls">${team[s].map(u=>`<span class="pb ${u.dead?'d':u.used?'a':''}"></span>`).join('')}</span></div>`+
   (L.length?L.map(fila).join(''):'<div class="dv">Esperando relevo…</div>');
  if(el._h!==html){el._h=html;el.innerHTML=html}}}}
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.textContent=`
 #hud.dobles>.hb{display:none}#hud .hdb{display:none}#hud.dobles .hdb{display:block;flex:1;min-width:0;padding:5px 8px;border-radius:12px;background:linear-gradient(#1e293b,#0f172a);border:2px solid var(--c);box-shadow:0 0 10px var(--c)}
 .hdb .dt{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:3px}.hdb .dm{display:flex;gap:6px;align-items:center;margin:3px 0}.hdb .dm.ent{opacity:.6}
 .hdb .dm>img{width:38px;height:38px;image-rendering:pixelated}.hdb .di{flex:1;min-width:0}.hdb .hn{display:flex;justify-content:space-between;gap:4px;font-size:12px;white-space:nowrap;overflow:hidden}
 .hdb .hbar{height:7px;border-radius:4px;background:#334155;overflow:hidden}.hdb .hbar i{display:block;height:100%}.hdb .dv{font-size:11px;opacity:.85}.hdb .hst{font-size:10px}
 @media(max-width:560px){.hdb .dm>img{display:none}}`;document.head.appendChild(st)}
