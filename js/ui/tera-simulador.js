// TERATIPO en el simulador: selector en la ficha de cada Pokémon (o.tera) y se pasa a la carta del combate. Va DESPUÉS de js/modos/simulador.js.
// Por defecto (vacío) = su primer tipo. Terapagos (Astral) y Ogerpon (según su máscara) lo tienen fijo.
{const h0=haPanel;haPanel=function(o){const h=h0(o);if(typeof TERA_TIPOS==='undefined')return h;const y=TY[o.t]||{},esp=y.esp||parseInt(String(o.t).slice(1)),fijo=esp===1024?'Astral (fijo)':esp===1017?'según su máscara (fijo)':null;
 const op=t=>`<option value="${t}"${o.tera===t?' selected':''}>${t==='stellar'?'🌈':'💎'} ${NT[t]}</option>`;
 return h+`<div class="mh">Teratipo</div><div style="display:flex;gap:8px;align-items:center;margin:6px 0">`+(fijo?`<span style="opacity:.8">💎 ${fijo}</span>`
  :`<select id="tera-sel" style="flex:1;max-width:260px"><option value="">💎 Su tipo (${NT[(y.types||['normal'])[0]]||'—'})</option>${TERA_TIPOS.map(op).join('')}</select>`)+`</div>`}}
$('#setup').addEventListener('change',e=>{if(e.target.id!=='tera-sel')return;const o=saCur();if(o)o.tera=e.target.value||null});
{const s0=start;start=function(){s0();team.forEach((a,s)=>a.forEach((u,i)=>{const o=TM[s]&&TM[s][i];if(o&&o.tera)u.tera=o.tera}))}}
$('#go').onclick=()=>start();   // el botón guardaba la función start original: así usa la versión con estos añadidos
