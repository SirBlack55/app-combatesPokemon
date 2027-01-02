// Modo simulador: combates automáticos por equipos.
// Enseña la pantalla de equipos (true, js/ui/equipos.js) o la del combate (false)
function verEquipos(v){$('#setup').hidden=!v;$('#game').style.display=v?'none':'block'}
function start(){mons=[];ents=[];ps=[];txt=[];logs=[];rg=[];scars=[];campo=nuevoCampo();shk=0;sfl=0;over=false;paused=false;$('#pa').textContent='Pausa';send=[0,0];$('#ban').style.display='none';team=TM.map(a=>a.map(o=>({t:o.t,s:o.s,hab:o.hab,obj:o.obj,cid:o.cid,...(o.tera&&{tera:o.tera}),...(o.gmax&&{gmax:true}),...(o.piedra&&{piedra:o.piedra}),...(o.mec&&{mec:o.mec}),...(o.teraOn&&{teraOn:o.teraOn}),used:false,dead:false})));
 verEquipos(false);if(window.scrollTo)scrollTo(0,0);inGame=true;rs();spawn(0,team[0][0]);spawn(1,team[1][0])}
function toSetup(){verEquipos(true);over=true;inGame=false;rend()}
$('#bar').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id=='sp'){spd=spd==1?2:spd==2?3:spd==3?.5:1;b.textContent='Velocidad x'+spd}
 else if(b.id=='pa'){paused=!paused;b.textContent=paused?'Seguir':'Pausa'}
 else if(b.id=='tg'){showMv=!showMv;$('#mvp').style.display=showMv?'flex':'none';b.textContent=showMv?'Ocultar ataques':'Mostrar ataques'}else if(b.id=='rs')alSalirCombate?alSalirCombate():toSetup()};
$('#ban').onclick=e=>{if(e.target.id=='rv')start();if(e.target.id=='ch')toSetup()};
// Combate montado por otro modo (la aventura): eqs = [equipo azul, equipo rojo], cada uno una lista de {t, s, uid, obj, tera, mec…}. mec = qué mecánicas puede usar
// (js/combate/permisos.js) · teraOn:'fire' = sale ya teracristalizado. Pasa por start(), que es quien
// prepara el campo, y deja como estaban los equipos elegidos en el simulador.
function iniciarCombate(eqs){const g=TM;TM=eqs;try{start();team.forEach((a,s)=>a.forEach((u,i)=>{u.uid=eqs[s][i].uid}))}finally{TM=g}}
