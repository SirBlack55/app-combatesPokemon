// Modo simulador: combates automáticos por equipos.
function start(){mons=[];ents=[];ps=[];txt=[];logs=[];rg=[];scars=[];campo=nuevoCampo();shk=0;sfl=0;over=false;paused=false;$('#pa').textContent='Pausa';send=[0,0];$('#ban').style.display='none';team=TM.map(a=>a.map(o=>({t:o.t,s:o.s,hab:o.hab,obj:o.obj,cid:o.cid,used:false,dead:false})));
 $('#setup').style.display=$('#go').style.display=$('#srch').style.display='none';$('#game').style.display='block';if(window.scrollTo)scrollTo(0,0);inGame=true;rs();spawn(0,team[0][0]);spawn(1,team[1][0])}   // arriba del todo: el botón de empezar está al final de una página larga
function toSetup(){$('#game').style.display='none';$('#setup').style.display='flex';$('#go').style.display='block';$('#srch').style.display='block';over=true;inGame=false;rend()}
$('#bar').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id=='sp'){spd=spd==1?2:spd==2?3:spd==3?.5:1;b.textContent='Velocidad x'+spd}
 else if(b.id=='pa'){paused=!paused;b.textContent=paused?'Seguir':'Pausa'}
 else if(b.id=='tg'){showMv=!showMv;$('#mvp').style.display=showMv?'flex':'none';b.textContent=showMv?'Ocultar ataques':'Mostrar ataques'}else if(b.id=='rs')alSalirCombate?alSalirCombate():toSetup()};
$('#ban').onclick=e=>{if(e.target.id=='rv')start();if(e.target.id=='ch')toSetup()};
$('#go').onclick=start;
// Combate montado por otro modo (la aventura): eqs = [equipo azul, equipo rojo], cada uno una lista de {t, s, uid…}. Pasa por start(), que es quien
// prepara el campo, y deja como estaban los equipos elegidos en el simulador.
function iniciarCombate(eqs){const g=TM;TM=eqs;try{start();team.forEach((a,s)=>a.forEach((u,i)=>{u.uid=eqs[s][i].uid}))}finally{TM=g}}
