// ELEGIR CAMPO DE BATALLA (campos.js): una ventana con las miniaturas. La abren la pantalla de equipos (js/ui/equipos.js), los Ajustes y el botón del laboratorio.
// Va DESPUÉS de dobles-simulador.js y de js/inicio/pixel.js. El campo elegido vale para los combates del simulador y los eventos del gacha; el modo Idle pone el de cada ruta.
const EligeCampo=(()=>{
document.head.append(Object.assign(document.createElement('style'),{textContent:`
 #cps{--o:#1d1530;--marco:0 -4px 0 var(--o),0 4px 0 var(--o),-4px 0 0 var(--o),4px 0 0 var(--o);position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;background:rgba(20,12,40,.78);
  padding:calc(14px + env(safe-area-inset-top,0px)) calc(14px + env(safe-area-inset-right,0px)) calc(18px + env(safe-area-inset-bottom,0px)) calc(14px + env(safe-area-inset-left,0px));color:#fff;font:400 20px/1 "Jersey 10",system-ui,sans-serif;user-select:none;-webkit-user-select:none}#cps.on{display:flex}
 #cps .v{width:100%;max-width:860px;max-height:100%;display:flex;flex-direction:column;background:repeating-conic-gradient(#2b2050 0 25%,#30255a 0 50%) 0 0/16px 16px;box-shadow:inset 0 4px 0 #6a55b8,var(--marco)}
 #cps .c{display:flex;align-items:center;justify-content:space-between;padding:14px 14px 8px 16px;font-size:32px}
 #cps button{margin:0;padding:0;border:0;border-radius:0;color:#fff;font:inherit;cursor:pointer}#cps button:active{transform:none}
 #cps .c button{width:44px;height:36px;display:grid;place-items:center;padding-bottom:3px;background:#e04a5c;box-shadow:inset 0 4px 0 #ff929b,inset 4px 0 0 #ff929b,inset -4px 0 0 #b02c40,inset 0 -6px 0 #b02c40,var(--marco)}#cps svg{display:block}
 #cps .g{overflow:auto;overscroll-behavior:contain;padding:8px 16px 18px;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));grid-auto-rows:max-content;gap:16px 14px;scrollbar-width:none}#cps .g::-webkit-scrollbar{display:none}
 #cps .g button{position:relative;overflow:hidden;display:flex;flex-direction:column;background:#3a2f6b;box-shadow:var(--marco)}
 #cps .g i{display:block;width:100%;aspect-ratio:200/112;background-size:400% 500%;font-style:normal}#cps .g .az i{color:#fff;display:grid;place-items:center;font-size:52px;line-height:1;background:repeating-conic-gradient(#6a4bc0 0 25%,#5a3dab 0 50%) 0 0/16px 16px;text-shadow:0 4px 0 #33206e}
 #cps .g span{flex:1;display:grid;place-items:center;width:100%;min-height:28px;padding:4px 4px 6px;font-size:18px;box-shadow:inset 0 4px 0 var(--o)}
 #cps .g button[aria-pressed=true]{background:#ffcb3d;color:#2a1c3c}#cps .g button[aria-pressed=true]::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 4px #ffcb3d}
 #cps button:focus-visible{outline:4px solid #fff;outline-offset:4px}`}));
const v=document.createElement('div');v.id='cps';v.innerHTML=`<div class="v" role="dialog" aria-modal="true" aria-label="Campo de batalla"><div class="c">Campo de batalla<button data-x="1" aria-label="Cerrar">${Pixel.x}</button></div><div class="g"></div></div>`;document.body.append(v);
const l=document.createElement('button');l.id='lcpo';($('#lter')||$('#lauto')).after(l);
function pinta(){l.textContent='🏟️ '+Campos.act.n;l.title='Cambiar el campo de batalla';rend()}
let foco=null,pausado=false;
function abre(){foco=document.activeElement;pausado=inGame&&!paused;if(pausado)paused=true;const m=`url("${asset('img/campos/_miniaturas.webp')}")`;
 v.querySelector('.g').innerHTML=`<button class="az" data-c="azar" aria-pressed="${Campos.elegido==='azar'}"><i>?</i><span>Al azar</span></button>`+CAMPOS.map((c,i)=>`<button data-c="${c.id}" aria-pressed="${Campos.elegido===c.id}"><i data-i="${i}"></i><span>${c.n}</span></button>`).join('');
 for(const e of v.querySelectorAll('[data-i]')){const i=+e.dataset.i;e.style.backgroundImage=m;e.style.backgroundPosition=`${i%4/3*100}% ${(i>>2)/4*100}%`}
 v.classList.add('on');v.querySelector('[aria-pressed=true]').focus()}
function cierra(){v.classList.remove('on');if(pausado)paused=false;pausado=false;if(foco&&foco.focus)foco.focus({preventScroll:true})}
l.onclick=abre;
v.onclick=e=>{const x=e.target.closest('button');if(e.target===v||x&&x.dataset.x)return cierra();if(!x)return;Campos.elige(x.dataset.c);if(lab)Campos.combate();pinta();cierra()};
addEventListener('keydown',e=>{if(!v.classList.contains('on'))return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();cierra()}
 else if(e.key==='Tab'){const B=[...v.querySelectorAll('button')],i=B.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===B.length-1||i<0){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
{const s0=start;start=function(){Campos.combate();s0.apply(this,arguments)}}
{const s0=labStart;labStart=function(){if(!lab)Campos.combate();return s0.apply(this,arguments)};$('#la').onchange=$('#lb').onchange=()=>labStart()}
Campos.alCambiar(()=>{pinta();setTimeout(()=>Campos.prepara(),4000)});pinta();
addEventListener('load',()=>setTimeout(()=>Campos.prepara(),1500));   // deja descargado el del próximo combate
return{abre};
})();
