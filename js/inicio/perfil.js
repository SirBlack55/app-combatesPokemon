// TU PERFIL: nombre y entrenador. Es de todo el juego (no de un modo) y se guarda en el navegador.
//   Perfil.nombre · Perfil.avatar (nombre de archivo, ver entrenadores.js) · Perfil.abre() · Perfil.alCambiar(f) · Perfil.pinta(img) pone tu sprite en una imagen
// Va después de entrenadores.js y antes de inicio.js. La ventana se dibuja dentro de la pantalla de inicio (#mm-menu); sus estilos están en css/inicio.css.
const Perfil=(()=>{
const CLAVE='perfil-v1',oyen=[],E=ENTRENADORES,SILUETA='img/inicio/silueta.png',TANDA=60;
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
// Quien ya tenía perfil en el gacha empieza con ese nombre
const heredado=()=>{const a=lee('gacha-perfil-activo'),p=(lee('gacha-perfiles')||[]).find(p=>p.id===a);return p&&p.nombre||''};
let P={nombre:heredado()||'Entrenador',avatar:'red',...lee(CLAVE)},v=null,foco=null,grupo='Protagonistas',busca='',lista=[],puestos=0;
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(P))}catch(e){}for(const f of oyen)f()};

// ---- Datos: nombre en español de cada entrenador, y su autor ----
const ES={},AUTOR={},TODOS=[];
for(const l of Object.values(E.grupos))for(const x of l.split(' ')){const [a,n]=x.split(':');ES[a.split('-')[0]]??=n.replace(/_/g,' ')}
for(const [a,l] of Object.entries(E.autores))for(const n of l.split(' ')){AUTOR[n]=a;TODOS.push(n)}
TODOS.sort();
const titulo=n=>{const [a,...r]=n.split('-');return(ES[a]||a[0].toUpperCase()+a.slice(1))+(r.length?' · '+r.join(' '):'')};
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function pintaImg(i,n){i.onerror=()=>{i.onerror=null;i.src=asset(SILUETA)};i.src=E.url(n)}

// ---- Ventana ----
function monta(){v=document.createElement('div');v.className='pf';
 v.innerHTML=`<div class="pf-v" role="dialog" aria-modal="true" aria-label="Tu perfil"><div class="pf-c">Tu perfil<button class="pf-x rel" aria-label="Cerrar">${Pixel.x}</button></div>
 <div class="pf-yo"><img alt=""><label for="pf-n">Nombre<input id="pf-n" maxlength="14" placeholder="Entrenador" autocomplete="off" spellcheck="false"></label></div>
 <input id="pf-b" type="search" placeholder="Buscar entrenador" aria-label="Buscar entrenador" autocomplete="off">
 <div class="pf-g" role="tablist">${[...Object.keys(E.grupos),'Todos'].map(g=>`<button role="tab" data-g="${g}">${g}</button>`).join('')}</div><div class="pf-l"></div><p class="pf-a"></p></div>`;
 document.getElementById('mm-menu').append(v);const L=v.querySelector('.pf-l'),N=v.querySelector('#pf-n'),B=v.querySelector('#pf-b');
 N.oninput=()=>{P.nombre=N.value.trim()||'Entrenador';guarda()};
 B.oninput=()=>{busca=llano(B.value.trim());llena()};
 L.onscroll=()=>{if(L.scrollTop+L.clientHeight>L.scrollHeight-300)mas()};
 v.onclick=e=>{const b=e.target.closest('button');if(e.target===v||b&&b.classList.contains('pf-x'))return cierra();if(!b)return;
  if(b.dataset.g){grupo=b.dataset.g;busca=B.value='';llena()}else if(b.dataset.n){P.avatar=b.dataset.n;guarda();for(const x of L.children)if(x.dataset.n)x.setAttribute('aria-pressed',x===b);ficha()}}}
function ficha(){pintaImg(v.querySelector('.pf-yo img'),P.avatar);const a=AUTOR[P.avatar];v.querySelector('.pf-a').textContent=(a?`${titulo(P.avatar)}: sprite de ${a}.`:`${titulo(P.avatar)}: sprite de los juegos.`)+' Imágenes de Pokémon Showdown.'}
function llena(){lista=busca?TODOS.filter(n=>n.includes(busca)||llano(titulo(n)).includes(busca)):grupo==='Todos'?TODOS:E.grupos[grupo].split(' ').map(x=>x.split(':')[0]);
 for(const b of v.querySelectorAll('.pf-g button'))b.setAttribute('aria-selected',!busca&&b.dataset.g===grupo);
 const L=v.querySelector('.pf-l');L.textContent='';L.scrollTop=0;puestos=0;mas();if(!lista.length)L.innerHTML='<p>Ninguno se llama así</p>'}
function mas(){const L=v.querySelector('.pf-l'),corto=grupo!=='Todos'&&!busca;
 for(const n of lista.slice(puestos,puestos+=TANDA)){const b=document.createElement('button'),i=new Image(80,80),s=document.createElement('span');i.alt='';i.loading='lazy';pintaImg(i,n);s.textContent=corto?titulo(n).split(' · ')[0]:titulo(n);b.dataset.n=n;b.title=titulo(n);b.setAttribute('aria-pressed',n===P.avatar);b.append(i,s);L.append(b)}}
function abre(){if(!v)monta();foco=document.activeElement;v.querySelector('#pf-n').value=P.nombre==='Entrenador'?'':P.nombre;ficha();llena();v.classList.add('on');v.querySelector('.pf-x').focus({preventScroll:true})}
function cierra(){v.classList.remove('on');if(foco&&foco.focus)foco.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(!v||!v.classList.contains('on'))return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();cierra()}
 else if(e.key==='Tab'){const B=[...v.querySelectorAll('button,input')],i=B.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===B.length-1||i<0){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
return{get nombre(){return P.nombre},get avatar(){return P.avatar},get nuevo(){return!lee(CLAVE)},titulo,pinta:i=>pintaImg(i,P.avatar),abre,alCambiar:f=>oyen.push(f)};
})();
