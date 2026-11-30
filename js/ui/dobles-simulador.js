// Interruptor 1 contra 1 / 2 contra 2 en el simulador y arranque del combate en dobles. Va DESPUÉS de js/ui/gigamax-simulador.js.
// Para jugar 2v2 cada equipo necesita al menos 2 Pokémon (si no, el combate es 1v1).
{const b=document.createElement('button');b.id='dob';b.style.cssText='display:block;margin:8px auto 0;padding:8px 16px;border-radius:12px;border:2px solid #64748b;background:#0f172a;color:#e2e8f0;font-weight:700;cursor:pointer';
 const pinta=()=>{b.textContent=modoDobles?'👥 Modo: 2 contra 2':'⚔️ Modo: 1 contra 1';b.style.borderColor=modoDobles?'#a855f7':'#64748b'};
 b.onclick=()=>{modoDobles=!modoDobles;try{localStorage.setItem('combate-dobles',modoDobles?'1':'0')}catch(e){}pinta()};pinta();
 const go=$('#go');go.parentNode.insertBefore(b,go.nextSibling);
 {const t0=toSetup;toSetup=function(){t0();b.style.display='block'}}
 {const s0=start;start=function(){enDobles=modoDobles&&!alTerminarCombate&&TM[0].length>=2&&TM[1].length>=2;b.style.display='none';
  // start() crea los equipos y saca al primero de cada lado; en 2v2 sale también el segundo
  teamDobles=enDobles?'pend':null;s0();teamDobles=team;
  if(enDobles){for(let s=0;s<2;s++){const u=team[s].find(x=>!x.used);if(u)spawn(s,u)}sendD[0]=sendD[1]=DOBLES_CFG.relevo;ui()}}}
 $('#go').onclick=()=>start()}
