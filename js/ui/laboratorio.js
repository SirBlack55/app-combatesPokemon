// Laboratorio de ataques: prueba cualquier ataque sobre dos Pokémon que no mueren.
// Modo 2v2 (botón 👥): cuatro Pokémon (🔵1 y 🔵2 contra 🔴1 y 🔴2). "Atacante" pasa por los cuatro y "Objetivo" elige a quién va el ataque
// (también al aliado, para probar ataques de apoyo). Los ataques en área se reparten como en un combate 2v2 (dobles-area.js).
// 💥 Choque: atacante y objetivo se lanzan a la vez (el rival usa el "Ataque del rival", o el mismo si está vacío): para ver los choques de choques.js.
let lab=0,labT=null,labSide=0,labAuto=true,labMv=null,labIdle=0,lab2=false,labTg=null,labMv2=null,labChq=false;
const labNom=i=>{const m=mons[i];return m?`${m.side?'🔴':'🔵'}${m.slot?2:1} ${TY[m.t]?TY[m.t].n:''}`:'—'};
const labRival=i=>{const m=mons[i];return mons.findIndex(o=>o&&o.side!==m.side)};
function labPinta(){$('#lsw').textContent='Atacante: '+(lab2?labNom(labSide):(labSide?'🔴':'🔵'));
 $('#ltg').style.display=lab2?'':'none';$('#ltg').textContent='Objetivo: '+labNom(labTg!=null&&labTg!==labSide?labTg:labRival(labSide));
 $('#l2v2').textContent='👥 2v2: '+(lab2?'sí':'no');$('#la2').parentNode.style.display=$('#lb2').parentNode.style.display=lab2?'':'none'}
// La esfera de protección dura 1,5 s pero no es un ataque "en curso": no debe bloquear el siguiente ataque
const labPers=e=>e.cu=='protect'||e.deco;   // deco: restos visuales que se quedan en el campo (hielo, flechas…), no cuentan como ataque en curso
const labBusy=()=>mons.some(m=>m.sc||m.lw>0||m.lunge>0||m.freeze>0)||ents.some(e=>e.k!='v'&&!labPers(e));
// ¿Está ESE Pokémon en mitad de un ataque? (el otro puede lanzar el suyo mientras tanto: así se prueba Protección contra un ataque en marcha)
const labBusyDe=m=>!!(m.sc||m.lw>0||m.lunge>0||m.freeze>0||ents.some(e=>e.o===m&&e.k!='v'&&!labPers(e)));
const labObj=()=>lab2?mons[labTg!=null&&labTg!==labSide&&mons[labTg]?labTg:labRival(labSide)]:mons[1-labSide];
function labLanza(m,o,base){if(!m||!o||!base)return;m.tg=o;let mv={...base,acc:100};if(m.dmx)mv=maxDe(m,mv);m.mv=[mv];m.mc=[0];m.pi=0;m.plan=mv;m.freeze=0;m.cd=0;atk(m)}
function labFire(){if(!labMv)return;if(labChq)return labChoque();const m=mons[labSide],o=labObj();if(!m||!o)return;o.tg=m;labLanza(m,o,labMv)}
function labChoque(){const m=mons[labSide],o=labObj();if(!m||!o||!labMv)return;labLanza(m,o,labMv);labLanza(o,m,labMv2||labMv)}
async function labMove(name){name=name.trim().toLowerCase().replace(/\s+/g,'-');let mv=null;try{mv=await mvData({n:name,u:API+'move/'+name+'/'})}catch(e){}if(!mv&&CUSTOM[name])mv=CUSTOM[name].fallback();return mv}
async function labStart(){const a=+$('#la').value||18,b=+$('#lb').value||143;$('#setup').style.display=$('#go').style.display=$('#srch').style.display='none';$('#game').style.display='block';$('#game').classList.add('lab');$('#lst').textContent='Cargando Pokémon…';
 try{const ka=await loadSp(a),kb=await loadSp(b);mons=[];ents=[];ps=[];txt=[];rg=[];scars=[];campo=nuevoCampo();logs=[];team=[[],[]];over=true;paused=false;inGame=true;lab=1;bn=null;$('#ban').style.display='none';rs();
  spawn(0,{t:ka,s:[0],used:false});spawn(1,{t:kb,s:[0],used:false});
  if(lab2){const ka2=await loadSp(+$('#la2').value||6),kb2=await loadSp(+$('#lb2').value||9);spawn(0,{t:ka2,s:[0],used:false});spawn(1,{t:kb2,s:[0],used:false})}
  if(typeof enDobles!=='undefined'){enDobles=lab2;teamDobles=lab2?team:null}
  mons.forEach((m,i)=>{const y=(lab2?(i<2?160:300):230)*CAMPO_ESC;m.slot=i<2?0:1;m.lab=1;m.enter=0;m.y=y;m.home={x:m.x,y};m.mv=[];m.mc=[];m.max=m.hp=99999});
  mons[0].tg=mons[1];mons[1].tg=mons[0];if(lab2){mons[2].tg=mons[1];mons[3].tg=mons[0]}if(labSide>=mons.length)labSide=0;labTg=null;labPinta();$('#lst').textContent=labMv?'Listo. Pulsa ▶ Probar para repetir.':'Escribe el ID de un ataque y pulsa ▶ Probar.';
  clearInterval(labT);labT=setInterval(()=>{if(!lab)return;if(labBusy()){labIdle=0;return}labIdle+=200;if(labAuto&&labMv&&labIdle>=1400){labIdle=0;labFire()}},200)}catch(e){$('#lst').textContent=ERR}}
$('#labb').onclick=labStart;$('#la').onchange=$('#lb').onchange=labStart;
// Botones de ataques con animación propia: pestaña "Últimos" (la última tanda, ULTIMOS_ATAQUES) y "Todos" con buscador
const labCustom=()=>Object.keys(CUSTOM).filter(k=>k[0]!=='_'&&CUSTOM[k].fallback&&CUSTOM[k].fallback());
let labPest='ult';
function labLista(){const ult=typeof ULTIMOS_ATAQUES!=='undefined'?ULTIMOS_ATAQUES.filter(k=>CUSTOM[k]):[],tod=labCustom(),f=(($('#lqf')||{}).value||'').toLowerCase();
 const L=labPest==='ult'?ult:tod.filter(k=>!f||k.includes(f)||CUSTOM[k].fallback().n.toLowerCase().includes(f)).sort((a,b)=>CUSTOM[a].fallback().n.localeCompare(CUSTOM[b].fallback().n));
 $('#lqb').innerHTML=L.map(k=>`<button data-k="${k}">${CUSTOM[k].fallback().n}</button>`).join('')||'<small>Nada con ese nombre</small>';
 $('#lqt1').textContent=`🆕 Últimos (${ult.length})`;$('#lqt2').textContent=`📚 Todos (${tod.length})`;
 $('#lqt1').classList.toggle('on',labPest==='ult');$('#lqt2').classList.toggle('on',labPest!=='ult');$('#lqf').style.display=labPest==='ult'?'none':''}
$('#lq').innerHTML=`<div class="lqp"><button id="lqt1"></button><button id="lqt2"></button><input id="lqf" placeholder="Buscar ataque..."></div><div class="lr" id="lqb"></div>`;
$('#lqt1').onclick=()=>{labPest='ult';labLista()};$('#lqt2').onclick=()=>{labPest='tod';labLista()};$('#lqf').oninput=labLista;
labLista();
$('#lq').onclick=e=>{const b=e.target.closest('#lqb button');if(b){$('#lm').value=b.dataset.k;$('#lgo').click()}};
$('#lgo').onclick=async()=>{labChq=false;$('#lst').textContent='Buscando ataque…';const mv=await labMove($('#lm').value);if(!mv){$('#lst').textContent='No se pudo cargar ese ataque (usa el nombre en inglés, ej: fly, flamethrower). Sin conexión solo funcionan los personalizados.';return}
 labMv=mv;$('#lst').textContent=`${mv.n} · ${mv.t} · ${mv.cat=='phy'?'físico':mv.cat=='sta'?'estado':'especial'} · animación: ${mv.cu?'PERSONALIZADA':mv.sty||'—'}${mv.u?' · final':''}`;labIdle=0;if(lab){if(!labBusyDe(mons[labSide]))labFire();else $('#lst').textContent+=' · (espera: ese Pokémon aún está atacando; cambia de atacante con el botón de arriba)'}};
$('#lchq').onclick=async()=>{$('#lst').textContent='Preparando el choque…';if(!labMv||$('#lm').value.trim()!==labMv.key){const a=await labMove($('#lm').value);if(a)labMv=a}
 const v2=$('#lm2').value.trim();labMv2=v2?await labMove(v2):null;if(!labMv){$('#lst').textContent='Escribe primero el ataque del atacante.';return}
 labChq=true;$('#lst').textContent=`💥 Choque: ${labMv.n} contra ${(labMv2||labMv).n}. (▶ Probar vuelve al ataque normal)`;labIdle=0;if(lab&&!labBusy())labChoque()};
$('#lsw').onclick=()=>{labSide=(labSide+1)%(lab2?Math.max(4,mons.length):2);labTg=null;labPinta()};
$('#ltg').onclick=()=>{const n=mons.length;if(!lab2||n<3)return;let i=labTg!=null&&labTg!==labSide?labTg:labRival(labSide);do{i=(i+1)%n}while(i===labSide);labTg=i;labPinta()};
$('#l2v2').onclick=()=>{lab2=!lab2;labSide=0;labTg=null;labPinta();if(lab)labStart()};$('#la2').onchange=$('#lb2').onchange=()=>{if(lab&&lab2)labStart()};labPinta();
$('#lauto').onclick=()=>{labAuto=!labAuto;$('#lauto').textContent='🔁 Auto: '+(labAuto?'sí':'no')};
$('#lslow').onclick=()=>{spd=spd==1?.5:spd==.5?.25:1;$('#lslow').textContent='Velocidad x'+spd};
$('#lex').onclick=()=>{lab=0;if(typeof enDobles!=='undefined'){enDobles=false;teamDobles=null}clearInterval(labT);$('#game').classList.remove('lab');spd=1;$('#lslow').textContent='Velocidad x1';toSetup()};