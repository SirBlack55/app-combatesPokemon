// MODO IDLE · PRIMERA PRUEBA (solo rendimiento). Tu equipo pelea solo contra salvajes, uno detrás de otro, en la arena de siempre.
// Todavía no hay inicial, rutas, capturas, gimnasios, guardado ni progreso sin conexión: sirve para ver si va fluido, si calienta el móvil y si aburre.
// Usa el motor de combate con sus opciones de js/combate/modo-ligero.js (ponLigero, ponVelocidad y RUTAS) y al salir las deja como estaban.
//  · Los PS de tu equipo se conservan de un combate a otro. Si caen los seis, se cura entero y sigue.
//  · Entre combate y combate se tira todo lo del anterior (Pokémon, clima, trampas, golpes pendientes…); solo se deja acabar la animación del último golpe.
//  · Los combates van con el bucle del juego, sin temporizadores: con la pantalla apagada o en otra pestaña se paran.
// Va antes de ajustes.js. Su entrada está en MODOS (menu-modos.js).
const ModoIdle=(()=>{
const CFG={
 equipo:[6,9,3,26,94,68],                                   // tu equipo de prueba (números de la Pokédex)
 salvajes:[17,20,24,28,42,44,49,53,57,61,64,75,77,93,111,117],   // salvajes: sale uno al azar cada vez
 espera:.35,esperaCompleto:1.3,                             // s entre que cae un salvaje y sale el siguiente (ligero / completo)
 atasco:120};                                               // s: un combate que dure más se salta y no cuenta
let cont,volver,vivo=false,turno=0;
let caja=[],libres_=[],ultimo=null;                          // caja: mi equipo {t,s,ps} (ps de 0 a 1) · libres_: salvajes ya cargados
let espera=null,sigue=-1,dur=0;
let est,ganados,caidas,sesion,fps,tUlt,tSeg,dib0;
const OP={vel:1,ligero:false,transf:false};                    // lo elegido en ⚙️ Ajustes → Idle (los botones de velocidad y ligero también lo cambian)
const seguido=()=>LIGERO.on||!RUTAS.transf;                  // combates seguidos: el que gana se queda en el campo. Con transformaciones, cada combate empieza de cero
const modo=()=>LIGERO.on?'lig':'com';
const ceros=()=>{est={lig:{f:0,ms:0,n:0,t:0},com:{f:0,ms:0,n:0,t:0}};ganados=caidas=sesion=0;fps=null;tSeg=0;tUlt=performance.now();dib0=MOTOR.dibujos};

// ---- Combates ----
// Ataques para la prueba: cuatro de daño, primero los que tienen animación propia (sin Explosión y parecidos, que debilitan al que los usa)
function kit(t){const P=TY[t].pool.map((a,i)=>[i,mkmv(t,a)]).filter(([,v])=>v.cat!=='sta'&&!(v.fx&&(v.fx.k==='kamik'||v.fx.k==='gambito')));
 return P.sort((a,b)=>(b[1].cu?1:0)-(a[1].cu?1:0)||a[0]-b[0]).slice(0,4).map(p=>p[0])}
const ficha=p=>({t:p.t,s:p.s,hab:null,obj:null,ctrl:'ia',used:false,dead:p.ps<=0,
 vida:p.ps>0&&p.ps<1?{hp:Math.max(1,Math.round(p.ps*MH(p.t))),ail:null,obj:null,objPropio:false,objGK:null,objGDyo:false,mc:null,liv:0}:null});   // vida = lo que cambios.js guarda del que vuelve a entrar
function salvaje(){const L=libres_.length>1?libres_.filter(t=>t!==ultimo):libres_;ultimo=L[Math.floor(Math.random()*L.length)];return ficha({t:ultimo,s:kit(ultimo),ps:1})}
// Apunta en la caja cómo ha quedado cada uno
function recoge(){(team[0]||[]).forEach((u,i)=>{const p=caja[i],m=mons.find(x=>x.u===u&&!x.dead);if(p)p.ps=u.dead?0:m?Math.max(0,m.hp)/m.max:u.vida?Math.max(0,u.vida.hp)/MH(u.t):p.ps})}
// Deja listos los equipos del siguiente combate; el motor no los saca hasta que lo diga nuevo()
function prepara(){team=[caja.map(ficha),[salvaje()]];if(sigue>=0)team[0][sigue].used=true;send=[1e9,1e9]}
// El motor avisa de que ha caído uno de los dos lados (w = lado que gana)
function fin(w){$('#ban').style.display='none';over=false;recoge();
 if(w===0){ganados++;const e=est[modo()];e.n++;e.t+=dur;const m=mons.find(x=>x.side===0&&!x.dead);sigue=m?team[0].indexOf(m.u):-1}
 else{caidas++;sigue=-1;for(const p of caja)p.ps=1}
 prepara();espera={t:seguido()&&w===0?CFG.espera:CFG.esperaCompleto};pinta()}
const suelto=m=>!m.sc&&!(m.lunge>0)&&!(m.lw>0)&&!(m.z>0)&&!m.inv&&!m.hide;   // no está a mitad de un ataque
// Empieza un combate. corte = sin nada que ver con el anterior (al entrar en el modo, al cambiar de modo o si caen los seis)
function nuevo(corte){const viejo=mons.find(m=>m.side===0&&!m.dead),lig=seguido()&&!corte;espera=null;dur=0;
 // En ligero se deja que acaben solas la animación del último golpe y la caída del derrotado (como mucho duran un combate más); lo demás, fuera
 const caidos=lig?mons.filter(m=>m.dead&&m.fade>0):[],finales=lig?ents.filter(e=>!e._fin&&e.life>0&&(e.k==='v'||(e.k==='u'&&!e.deco&&e.cu[0]!=='_'&&e.o===viejo))):[];
 mons=[];ents=[];scars=[];pulsos.length=0;estPend=[];MEGA_ANIM=null;campo=nuevoCampo();hs=cz=dim=shk=sfl=0;bn=null;logs=[];send=[0,0];over=false;modoManual=false;
 if(!lig){ps=[];txt=[];rg=[];for(const k of['luces','humos','dest','ondas','esc'])FXK[k]=[];FXK.cintas.clear();CAM.ok=false;ESPV.avisos=[];ESPV.anun=null;ESPV.inicio=!seguido()}
 spawn(1,team[1][0]);
 const u=(sigue>=0&&team[0][sigue])||siguienteDe(0),n=ps.length;u.used=false;spawn(0,u);
 // En ligero, el que ha ganado sigue donde estaba, sin volver a entrar
 const m=mons[1];if(lig&&viejo&&sigue>=0){ps.length=n;for(const k of['x','y','a','dir','sx','fl','ph'])m[k]=viejo[k];m.enter=0}
 for(const e of finales){e._fin=1;if(e.o===viejo)e.o=m;ents.push(e)}
 sigue=-1;mons=[m,mons[0],...caidos];ui()}
function paso(dt){if(seguido())CAM.m0=mons[0];   // la cámara no da saltos al cambiar de Pokémon
 if(!espera){dur+=dt;if(dur<CFG.atasco)return;recoge();sigue=-1;prepara();nuevo(true);return}
 espera.t-=dt;if(espera.t>0)return;const m=mons.find(x=>x.side===0&&!x.dead);if(!m||suelto(m)||espera.t<-1.5)nuevo(sigue<0&&caja.every(p=>p.ps===1))}
{const s0=step;step=function(dt){s0(dt);if(vivo)paso(dt)}}
{const p0=spawn;spawn=function(){const r=p0.apply(this,arguments);if(vivo)mons[mons.length-1].ctrl='ia';return r}}

// ---- Medidas ----
{const d0=draw;draw=function(){const r=d0.apply(this,arguments);if(vivo)mide();return r}}
function mide(){const n=performance.now(),d=n-tUlt;tUlt=n;if(paused||d>1000){tSeg=0;dib0=MOTOR.dibujos;return}   // en pausa o con la pantalla apagada no cuenta
 sesion+=d;tSeg+=d;if(tSeg<1000)return;const f=MOTOR.dibujos-dib0,e=est[modo()];fps=f*1000/tSeg;e.f+=f;e.ms+=tSeg;tSeg=0;dib0=MOTOR.dibujos;pinta()}

// ---- Pantalla ----
document.head.append(Object.assign(document.createElement('style'),{textContent:`
 body[data-modo="idle"].idle-on main>#game{display:block!important}
 body[data-modo="idle"] #game>:is(#bar,#labui,#mvp,#ctl,#log){display:none!important}
 body[data-modo="idle"].idle-on .cw{max-width:max(320px,calc((100vh - 125px)*1.77));margin:0 auto}
 #mm-idle .id-c{text-align:center;padding:34px 10px}#mm-idle .id-c p{margin:0 0 12px}
 #mm-idle .id-p{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
 #mm-idle .id-p>div{background:linear-gradient(#1e293b,#0f172a);border:2px solid var(--bd);border-radius:12px;padding:7px 3px;text-align:center;min-width:0}
 #mm-idle .id-p b{display:block;font-size:20px;line-height:1.2;font-variant-numeric:tabular-nums}
 #mm-idle .id-p small{display:block;font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums}
 #mm-idle .id-b{display:flex;gap:6px;margin-top:8px}#mm-idle .id-b button{min-height:46px;white-space:nowrap;padding:9px 6px}
 #mm-idle .id-v{display:flex;gap:4px;flex:3 1 0}#mm-idle .id-v button{flex:1}#mm-idle .id-l{flex:3 1 0}#mm-idle .id-s{flex:2 1 0}
 #mm-idle button[aria-pressed=true]{background:#7c3aed;border-color:#a78bfa;color:#fff}#mm-idle .id-l[aria-pressed=true]{background:#15803d;border-color:#4ade80}
 #mm-idle .id-n{font-size:12px;color:#94a3b8;margin:8px 2px 0;line-height:1.5;font-variant-numeric:tabular-nums}`}));
const q=s=>cont.querySelector(s),num=(x,d)=>x.toFixed(d).replace('.',','),pon=(s,t)=>{const e=q(s);if(e&&e.textContent!==t)e.textContent=t};
const reloj=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
function monta(){cont.innerHTML=`<div class="id-p"><div><b data-k="fps">—</b><small>FPS</small><small data-k="fpsm"></small></div><div><b data-k="dur">—</b><small>por combate</small><small>(a x1)</small></div>
 <div><b data-k="gan">0</b><small>ganados</small><small data-k="cai"></small></div><div><b data-k="ses">0:00</b><small>de sesión</small></div></div>
 <div class="id-b"><div class="id-v" role="group" aria-label="Velocidad">${[1,2,3].map(n=>`<button data-v="${n}">x${n}</button>`).join('')}</div><button class="id-l" data-l="1"></button><button class="id-s" data-s="1">⌂ Salir</button></div><p class="id-n" data-k="nota"></p>`;botones()}
function botones(){for(const b of cont.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',spd===+b.dataset.v);const l=q('[data-l]');l.setAttribute('aria-pressed',LIGERO.on);l.textContent='🍃 Ligero: '+(LIGERO.on?'sí':'no');l.setAttribute('aria-label','Modo ligero: '+(LIGERO.on?'sí':'no'))}
function pinta(){if(!q('.id-p'))return;const e=est[modo()];pon('[data-k=fps]',fps==null?'—':String(Math.round(fps)));pon('[data-k=fpsm]',e.ms?'media '+Math.round(e.f*1000/e.ms):'');
 pon('[data-k=dur]',e.n?num(e.t/e.n,1)+' s':'—');pon('[data-k=gan]',String(ganados));pon('[data-k=cai]',caidas?caidas+(caidas===1?' caída':' caídas'):'');pon('[data-k=ses]',reloj(sesion));
 // Con datos de los dos modos, la comparación
 const r=k=>{const x=est[k];return Math.round(x.f*1000/x.ms)+' FPS, '+(x.n?num(x.t/x.n,1)+' s por combate':'sin combates')};
 pon('[data-k=nota]',(est.lig.ms>4000&&est.com.ms>4000?`Ligero: ${r('lig')} · Completo: ${r('com')}. `:'')+(CALIDAD.modo==='auto'&&CALIDAD.nivel>1?'La calidad gráfica automática ha bajado al mínimo porque el móvil iba justo. ':'')+(sinCandado?'Este navegador no deja mantener la pantalla encendida: quita el bloqueo automático del móvil para la prueba.':''))}
function aviso(t,b){cont.innerHTML='<div class="id-c"><p></p></div>';q('p').textContent=t;for(const [s,f] of b||[]){const e=document.createElement('button');e.textContent=s;e.onclick=f;e.style.margin='0 4px';q('.id-c').append(e)}}

// ---- Que no se apague la pantalla durante la prueba (si el navegador lo permite) ----
let candado=null,sinCandado=false;
async function pantalla(on){try{if(on){candado=await navigator.wakeLock.request('screen');sinCandado=false;if(!vivo)pantalla(false)}else if(candado){const c=candado;candado=null;await c.release()}}catch(e){candado=null;sinCandado=on}}
document.addEventListener('visibilitychange',()=>{if(vivo&&document.visibilityState==='visible')pantalla(true)});

// ---- Entrar y salir ----
async function abrir(c,v){cont=c;volver=v;const yo=++turno;cont.onclick=toca;if(typeof lab!=='undefined'&&lab)$('#lex').onclick();
 const carga=async id=>{const t=await loadSp(id),i=TY[t].fi;if(!i.complete)await new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true});setTimeout(r,4000)});return t};
 const S=[...CFG.salvajes].sort(()=>Math.random()-.5),total=CFG.equipo.length+2;let n=0;const salir=()=>volver&&volver();
 const uno=async id=>{const t=await carga(id);n++;if(yo===turno)pon('p',`Preparando los Pokémon… ${n}/${total}`);return t};
 aviso(`Preparando los Pokémon… 0/${total}`,[['⌂ Salir',salir]]);
 try{const E=await Promise.all(CFG.equipo.map(uno));libres_=await Promise.all(S.splice(0,2).map(uno));if(yo!==turno)return;caja=E.map(t=>({t,s:kit(t),ps:1}))}
 catch(e){if(yo===turno)aviso(ERR,[['Reintentar',()=>abrir(c,v)],['⌂ Salir',salir]]);return}
 empieza();
 for(const id of S){if(yo!==turno)return;try{libres_.push(await carga(id))}catch(e){}}}   // el resto de salvajes se carga mientras juegas
function empieza(){RUTAS.on=true;RUTAS.transf=OP.transf;aplicaRendi();ponTope();paused=false;vivo=true;ceros();ultimo=null;sigue=-1;monta();
 $('#game').style.display='block';$('#ban').style.display='none';document.body.classList.add('idle-on');
 alTerminarCombate=fin;alSalirCombate=null;inGame=true;rs();ponLigero(OP.ligero);ponVelocidad(OP.vel);botones();prepara();nuevo(true);pantalla(true)}
function cerrar(){turno++;if(!vivo)return;vivo=false;espera=null;pantalla(false);
 RUTAS.on=false;RUTAS.transf=true;ponLigero(false);aplicaRendi();ponTope();ponVelocidad(RENDI.vel);alTerminarCombate=null;MEGA_ANIM=null;mons=[];ents=[];ps=[];txt=[];rg=[];team=[[],[]];send=[0,0];campo=nuevoCampo();bn=null;
 try{modoManual=localStorage.getItem('combate-manual')==='1'}catch(e){}
 document.body.classList.remove('idle-on');cont.innerHTML='';toSetup()}
function toca(e){const b=e.target.closest('button');if(!b||!vivo)return;const d=b.dataset;
 if(d.v)Ajustes.pon('idle-vel',d.v);else if(d.l)Ajustes.pon('idle-ligero',!OP.ligero);else if(d.s)volver()}
// Lo llama Ajustes. Cambiar de aspecto o quitar transformaciones empieza un combate nuevo (el que va a medias no cuenta)
function ajusta(k,v){OP[k]=v;if(!vivo)return;if(k==='vel')ponVelocidad(v);
 else{recoge();if(k==='ligero')ponLigero(v);else{RUTAS.transf=v;aplicaRendi()}sigue=-1;if(caja.every(p=>p.ps<=0))for(const p of caja)p.ps=1;prepara();nuevo(true);pinta()}
 botones()}
return{abrir,cerrar,ajusta,CFG,datos:()=>({vivo,ganados,caidas,sesion,fps,est,dur,espera,caja,salvajes:libres_.length})}
})();
