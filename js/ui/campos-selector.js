// ELEGIR CAMPO DE BATALLA (campos.js): botón bajo «Comenzar combate», otro en el laboratorio y una ventana con las miniaturas.
// Va DESPUÉS de dobles-simulador.js. El campo elegido vale para los combates del simulador y los eventos del gacha; el modo Idle pone el de cada ruta.
const EligeCampo=(()=>{
document.head.append(Object.assign(document.createElement('style'),{textContent:`
 #cpo{display:block;margin:8px auto 0;padding:8px 16px;border-radius:12px;border:2px solid #64748b;background:#0f172a}
 #go[style*="display: none"]~#cpo{display:none}
 #cps{position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(2,6,23,.72)}#cps.on{display:flex}
 #cps .v{width:100%;max-width:760px;max-height:88vh;display:flex;flex-direction:column;background:#0f172a;color:#e2e8f0;border:2px solid #475569;border-radius:14px;overflow:hidden}
 #cps .c{display:flex;align-items:center;justify-content:space-between;padding:10px 10px 10px 16px;font-size:18px;font-weight:800;background:#1e293b}#cps .c button{padding:6px 12px}
 #cps .g{overflow:auto;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));grid-auto-rows:max-content;gap:10px}
 #cps .g button{padding:0;overflow:hidden;background:#1e293b;font-size:13px;line-height:1.25;display:flex;flex-direction:column}
 #cps .g i{display:block;width:100%;aspect-ratio:200/112;background-size:400% 500%;image-rendering:auto}#cps .g .az i{display:grid;place-items:center;font:36px/1 system-ui;background:#312e81}
 #cps .g span{flex:1;display:grid;place-items:center;width:100%;padding:7px 6px}
 #cps .g button[aria-pressed=true]{border-color:#a78bfa;background:#7c3aed;color:#fff}
 #cps button:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}`}));
const v=document.createElement('div');v.id='cps';v.innerHTML='<div class="v" role="dialog" aria-modal="true" aria-label="Campo de batalla"><div class="c">🏟️ Campo de batalla<button data-x="1" aria-label="Cerrar">✕</button></div><div class="g"></div></div>';document.body.append(v);
const b=document.createElement('button');b.id='cpo';{const d=$('#dob')||$('#go');d.after(b)}
const l=document.createElement('button');l.id='lcpo';($('#lter')||$('#lauto')).after(l);
const nombre=()=>Campos.elegido==='azar'?'🎲 al azar':Campos.busca(Campos.elegido).n;
function pinta(){b.textContent='🏟️ Campo: '+nombre();l.textContent='🏟️ '+Campos.act.n;l.title='Cambiar el campo de batalla'}
let foco=null,pausado=false;
function abre(){foco=document.activeElement;pausado=inGame&&!paused;if(pausado)paused=true;const m=`url("${asset('img/campos/_miniaturas.webp')}")`;
 v.querySelector('.g').innerHTML=`<button class="az" data-c="azar" aria-pressed="${Campos.elegido==='azar'}"><i>🎲</i><span>Al azar</span></button>`+CAMPOS.map((c,i)=>`<button data-c="${c.id}" aria-pressed="${Campos.elegido===c.id}"><i data-i="${i}"></i><span>${c.n}</span></button>`).join('');
 for(const e of v.querySelectorAll('[data-i]')){const i=+e.dataset.i;e.style.backgroundImage=m;e.style.backgroundPosition=`${i%4/3*100}% ${(i>>2)/4*100}%`}
 v.classList.add('on');v.querySelector('[aria-pressed=true]').focus()}
function cierra(){v.classList.remove('on');if(pausado)paused=false;pausado=false;if(foco&&foco.focus)foco.focus()}
b.onclick=l.onclick=abre;
v.onclick=e=>{const x=e.target.closest('button');if(e.target===v||x&&x.dataset.x)return cierra();if(!x)return;Campos.elige(x.dataset.c);if(lab)Campos.combate();pinta();cierra()};
addEventListener('keydown',e=>{if(!v.classList.contains('on'))return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();cierra()}
 else if(e.key==='Tab'){const B=[...v.querySelectorAll('button')],i=B.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===B.length-1||i<0){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
{const s0=start;start=function(){Campos.combate();s0.apply(this,arguments)};$('#go').onclick=()=>start()}
{const s0=labStart;labStart=function(){if(!lab)Campos.combate();return s0.apply(this,arguments)};$('#labb').onclick=$('#la').onchange=$('#lb').onchange=()=>labStart()}
Campos.alCambiar(()=>{pinta();setTimeout(()=>Campos.prepara(),4000)});pinta();
addEventListener('load',()=>setTimeout(()=>Campos.prepara(),1500));   // deja descargado el del próximo combate
return{abre};
})();
