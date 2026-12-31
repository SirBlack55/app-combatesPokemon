// 2 CONTRA 2 en el simulador: el interruptor (el botón está en js/ui/equipos.js y en Ajustes) y el arranque del combate. Va DESPUÉS de js/modos/simulador.js.
// Para jugar 2v2 cada equipo necesita al menos 2 Pokémon (si no, el combate es 1v1).
function ponDobles(v){modoDobles=v;try{localStorage.setItem('combate-dobles',v?'1':'0')}catch(e){}rend()}
{const s0=start;start=function(){enDobles=modoDobles&&!alTerminarCombate&&TM[0].length>=2&&TM[1].length>=2;
 // start() crea los equipos y saca al primero de cada lado; en 2v2 sale también el segundo
 teamDobles=enDobles?'pend':null;s0();teamDobles=team;
 if(enDobles){for(let s=0;s<2;s++){const u=team[s].find(x=>!x.used);if(u)spawn(s,u)}sendD[0]=sendD[1]=DOBLES_CFG.relevo;ui()}}}
