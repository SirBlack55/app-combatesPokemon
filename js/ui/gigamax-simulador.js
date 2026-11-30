// FACTOR GIGAMAX en el simulador: casilla en la ficha de las especies que tienen forma Gigamax (o.gmax) y se pasa a la carta del combate.
// Va DESPUÉS de js/ui/tera-simulador.js.
{const h0=haPanel;haPanel=function(o){const h=h0(o);if(typeof gmaxDe!=='function')return h;let g=null;try{g=gmaxDe({t:o.t,u:{}})}catch(e){}
 if(!g)return h;
 return h+`<div class="mh">Gigamax</div><label style="display:flex;gap:8px;align-items:center;margin:6px 0;cursor:pointer">
  <input type="checkbox" id="gmax-sel"${o.gmax?' checked':''}> 🟣 Factor Gigamax <span style="opacity:.7">(al dinamaxizarse usa ${g.n})</span></label>`}}
$('#setup').addEventListener('change',e=>{if(e.target.id!=='gmax-sel')return;const o=saCur();if(o)o.gmax=!!e.target.checked});
{const s0=start;start=function(){s0();team.forEach((a,s)=>a.forEach((u,i)=>{const o=TM[s]&&TM[s][i];if(o&&o.gmax)u.gmax=true}))}}
$('#go').onclick=()=>start();   // el botón guardaba la función start original: así usa la versión con estos añadidos
