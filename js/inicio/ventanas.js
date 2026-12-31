// VENTANAS Y AVISOS de las pantallas nuevas. Cada modo crea los suyos y les da su aspecto en su CSS: todas las clases empiezan por el prefijo p.
//   const V=Ventanas(()=>document.getElementById('mm-mazmorra'),'md');
//  · await V.ventana({t:'Título',h:'<p>…</p>',b:[['','Cancelar'],['si','Sí','oro']],c:'clase',k:{acción:f},alPoner:f}) devuelve lo que se pulsa ('' si se cierra)
//    tecla:'KeyI' = otra tecla que también la cierra (Escape siempre lo hace)
//    Lo que se toca dentro lleva data-v="valor" (cierra) o data-k="acción:dato" (llama a k.acción(dato,elemento,cerrar)).
//  · await V.pregunta('¿Seguro?','Explicación','Sí','rojo') → true o false · V.avisa('Texto','mal') un aviso corto · V.abierta: ¿hay alguna puesta?
// Clases: p-ven (fondo), p-v (la ventana: header, .p-vq y footer) y p-avi (el aviso; .on cuando se ve)
const Ventanas=(casa,p)=>{
 const abiertas=[],sitio=()=>casa()||document.body;let tA;
 function ventana({t='',h='',b=[['si','Vale','oro']],c='',alPoner,k,tecla}){return new Promise(ok=>{const foco=document.activeElement,V=document.createElement('div');V.className=`${p}-ven ${c}`;
  V.innerHTML=`<div class="${p}-v" role="dialog" aria-modal="true" aria-label="${String(t).replace(/<[^>]*>|"/g,'')}">${t?`<header><h3>${t}</h3><button class="rel rojo ${p}-b" data-v="" aria-label="Cerrar">${Pixel.x}</button></header>`:''}<div class="${p}-vq">${h}</div>${b.length?`<footer>${b.map(([v,n,cl])=>`<button class="rel ${cl||'azul'}" data-v="${v}">${n}</button>`).join('')}</footer>`:''}</div>`;
  const cierra=v=>{const i=abiertas.indexOf(W);if(i<0)return;abiertas.splice(i,1);V.remove();if(foco&&foco.isConnected)foco.focus({preventScroll:true});ok(v)},W={V,cierra,tecla};abiertas.push(W);
  V.onclick=e=>{if(e.target===V)return cierra('');const x=e.target.closest('button,[data-k]');if(!x||!V.contains(x))return;if(x.dataset.v!==undefined)return cierra(x.dataset.v);if(x.dataset.k&&k){const[a,...r]=x.dataset.k.split(':');if(k[a])k[a](r.join(':'),x,cierra)}};
  sitio().append(V);if(alPoner)alPoner(V,cierra);const f=V.querySelector('footer .oro')||V.querySelector('footer button')||V.querySelector('header button');if(f&&foco&&foco.matches&&foco.matches(':focus-visible'))f.focus({preventScroll:true})})}
 addEventListener('keydown',e=>{const W=abiertas[abiertas.length-1];if(!W||!W.V.isConnected||!W.V.clientWidth||document.querySelector('#aj.on'))return;if(e.key==='Escape'||W.tecla&&e.code===W.tecla){e.preventDefault();e.stopImmediatePropagation();W.cierra('')}
  else if(e.key==='Tab'){const B=[...W.V.querySelectorAll('button:not(:disabled),input,select,a[href]')],i=B.indexOf(document.activeElement);if(B.length&&(e.shiftKey?i<=0:i===B.length-1||i<0)){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}
  else if(!/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||'')&&e.key!=='Enter'&&e.key!==' ')e.stopImmediatePropagation()},true);
 return{ventana,pregunta:(t,h,si='Sí',c='oro')=>ventana({t,h:`<p>${h}</p>`,b:[['','Cancelar'],['si',si,c]]}).then(v=>v==='si'),
  avisa(h,c=''){let A=sitio().querySelector(`:scope>.${p}-avi`);if(!A){A=document.createElement('div');A.setAttribute('role','status');sitio().append(A)}clearTimeout(tA);A.className=p+'-avi';void A.offsetWidth;A.innerHTML=h;A.className=`${p}-avi on ${c}`;tA=setTimeout(()=>{A.className=p+'-avi'},Math.max(2400,A.textContent.length*62))},
  cierraTodas(){while(abiertas.length)abiertas[abiertas.length-1].cierra('')},get abierta(){return abiertas.length>0}}};
