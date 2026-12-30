// PANTALLA DE INICIO: tu entrenador en el centro de uno de los campos de batalla y el botón «Modos», del que salen los botones de cada modo.
//   Inicio.monta(caja,modos,ir)  la dibuja una vez (la llama menu-modos.js) · Inicio.entra()  cada vez que se vuelve a ella
// Cada modo sale de MODOS (menu-modos.js): nombre, dib (su dibujo en img/inicio, 45 píxeles de alto) y col (color, luz, sombra, franja del nombre).
// El campo de fondo cambia cada vez. AIRE = lo que flota en cada uno; LUCES = sus antorchas y faroles, en % de la imagen (sacado de campos-decorado.js).
const Inicio=(()=>{
const AIRE={pradera:['cae','#c7ee7a','#8fd65a'],canon:['cae','#f0b27a','#d98a5a'],cascada:['sube','#dff6ff','#9fdcff'],hielo:['cae','#ffffff','#dff3ff'],bosque:['cae','#a9d86a','#7ccf5a'],toxica:['sube','#c58bff','#8fe36b'],
 cerezos:['cae','#ffc4dc','#ff9cc4'],huesos:['cae','#ffe2a8','#e8b878'],volcan:['sube','#ffd23f','#ff7a2f'],setas:['flota','#a8ffd8','#ffe9a0'],gargolas:['cae','#a9d86a','#7ccf5a'],templo:['flota','#a8ffe6','#fff3a0'],
 plaza:['cae','#fff3cf','#ffcb3d'],laboratorio:['sube','#5ee7ff','#b8f6ff'],dojo:['cae','#ffc4dc','#ff9cc4'],perdidas:['flota','#fff3a0','#c8ff9a'],jardin:['cae','#ffd1e3','#ffffff'],cumbre:['cae','#ffffff','#ffe9b0'],
 nevada:['cae','#ffffff','#dff3ff'],vacio:['sube','#d9a6ff','#8f6bff']};
const LUCES={cerezos:'35 8 65 8 40.4 87 59.6 87',volcan:'35.2 5 64.5 5 14 82 85.5 82 40.2 87 60 87',templo:'62 9 66.6 88',plaza:'35 7 65 7 8 28 92 28 40 86 59.6 86',dojo:'36 12 63.6 12 8 41 92 41 40 86 60 86',
 jardin:'35.8 9 64 9 35.6 82 64 82',cumbre:'40.2 9 59.2 9 39 85 60.2 85',nevada:'39 7 60 7 9 19 90.5 19 5.5 64 94 64 38.8 84 61.4 84',vacio:'10.4 16 89.4 16 40 15 60 15 3 74 96.5 74 37.5 80 62.5 80'};
const LLAMA={nevada:'rgba(90,190,255,.62)',vacio:'rgba(190,110,255,.62)'},BONITOS=['plaza','cumbre','dojo','vacio','cerezos','nevada'];
const $$=s=>caja.querySelector(s),quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,az=(a,b)=>a+Math.random()*(b-a);
let caja,M,B,F=[],ir,abierto=false,yendo=false,bolsa=[],prox=null,aviso=0;

// ---- Fondo ----
// La primera vez sale uno de los más vistosos; después, todos al azar sin repetir. El siguiente se deja descargado
function saca(){if(!bolsa.length){const L=CAMPOS.map(c=>c.id).sort(()=>Math.random()-.5);bolsa=prox?L.filter(x=>x!==prox.id):L;if(!prox){const b=BONITOS[Math.random()*BONITOS.length|0];bolsa=[...L.filter(x=>x!==b),b]}}
 const id=bolsa.pop(),c=CAMPOS.find(x=>x.id===id),i=new Image();i.src=asset(c.img||`img/campos/${c.id}.webp`);return prox={id,c,i}}
function fondo(){const {id,c,i}=prox||saca(),D=$$('.in-campo');caja.style.background=c.f;D.classList.remove('ya');
 const pon=()=>{D.style.backgroundImage=`url("${i.src}")`;D.innerHTML=(LUCES[id]||'').split(' ').reduce((h,n,k,L)=>k%2?h+`<b style="left:${L[k-1]}%;top:${n}%;--l:${LLAMA[id]||'rgba(255,176,70,.6)'};animation-delay:-${az(0,1.5).toFixed(2)}s"></b>`:h,'');D.classList.add('ya')};
 if(i.complete&&i.naturalWidth)pon();else i.addEventListener('load',pon,{once:true});
 const [n,c1,c2]=AIRE[id]||AIRE.plaza;
 $$('.in-motas').innerHTML=Array.from({length:18},(_,k)=>`<i style="--n:in-${n};--x:${az(0,100).toFixed(1)}%;--y:${az(15,85).toFixed(0)}vh;--v:${az(-70,70).toFixed(0)}px;--t:${k%3?6:8}px;--c:${k%2?c1:c2};--d:${az(7,14).toFixed(1)}s;--r:-${az(0,14).toFixed(1)}s"></i>`).join('');
 saca()}

// ---- Tamaños: el entrenador crece con la pantalla, siempre a medios píxeles exactos ----
function mide(){if(!caja||!caja.offsetHeight)return;const H=caja.offsetHeight,W=caja.offsetWidth,ancho=W/H>1.1,m=x=>Math.round(x*2)/2;
 caja.style.setProperty('--k',Math.max(1.5,Math.min(6,m(H*(ancho?.42:.4)/80),m(W*1.02/80))));caja.style.setProperty('--k2',H<620?1:Math.max(1.5,Math.min(3,Math.floor((H-576)/40)/2)))}

// ---- Abrir y cerrar los modos ----
function abre(q){if(q===abierto||yendo)return;abierto=q;caja.classList.toggle('abierto',q);M.inert=!q;B.setAttribute('aria-expanded',q);B.innerHTML=q?Pixel.x+'Cerrar':Pixel.modos+'Modos';
 if(quieto()||!F[0].animate)return;const o=B.getBoundingClientRect();
 F.forEach((f,i)=>{for(const a of f.getAnimations())a.cancel();const r=f.getBoundingClientRect(),dx=Math.round(o.x+o.width/2-r.x-r.width/2),dy=Math.round(o.y+o.height/2-r.y-r.height/2),lejos=`translate(${dx}px,${dy}px) scale(.12)`;
  if(q)f.animate([{transform:lejos,opacity:0,easing:'cubic-bezier(.2,.8,.4,1)'},{transform:'scale(1.09)',opacity:1,offset:.68},{transform:'scale(.98)',offset:.86},{transform:'none'}],{duration:380,delay:i*42,fill:'backwards'});
  else f.animate([{transform:'none',visibility:'visible',opacity:1},{transform:lejos,visibility:'visible',opacity:0}],{duration:190,delay:(F.length-1-i)*18,easing:'ease-in',fill:'backwards'})})}

// Al elegir un modo, su color sale de su botón, llena la pantalla y al abrirse ya estás dentro
function vete(f,m){if(yendo)return;if(quieto()||!f.animate){ir(m.id);return}yendo=true;
 const r=f.getBoundingClientRect(),x=Math.round(r.x+r.width/2),y=Math.round(r.y+r.height/2),R=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))),T=document.createElement('div');
 T.className='in-tapa';T.style.background=m.col[0];T.innerHTML=`<img alt="" src="${asset(m.dib)}">`;document.body.append(T);
 const fin=()=>{T.remove();yendo=false},en=p=>`circle(${p}px at ${x}px ${y}px)`;
 T.animate([{clipPath:en(30)},{clipPath:en(R)}],{duration:300,easing:'steps(10)'}).onfinish=()=>{try{ir(m.id)}catch(e){fin();throw e}
  setTimeout(()=>{T.style.pointerEvents='none';T.animate([{opacity:1},{opacity:0}],{duration:240}).onfinish=fin},120)};
 setTimeout(fin,2500)}

function pronto(b,t){clearTimeout(aviso);for(const e of caja.querySelectorAll('.in-aviso'))e.remove();const s=document.createElement('span');s.className='in-aviso';s.setAttribute('role','status');s.textContent=t;b.append(s);aviso=setTimeout(()=>s.remove(),1700)}
function yo(){Perfil.pinta($$('.in-av img'));$$('.in-nom span').textContent=Perfil.nuevo?'Elige tu entrenador':Perfil.nombre;$$('.in-av').setAttribute('aria-label','Tu entrenador: '+Perfil.titulo(Perfil.avatar)+'. Cambiar')}

function monta(c,modos,f){caja=c;ir=f;
 c.innerHTML=`<div class="in-campo"></div><div class="in-motas" aria-hidden="true"></div><div class="in-velo"></div><h1 class="in-logo"><span>Arena</span> Aérea</h1><button class="mm-aj rel" aria-label="Ajustes">${Pixel.ajustes}</button>
 <div class="in-yo"><span class="in-som"></span><span class="in-aro"></span><button class="in-av"><img alt=""></button><button class="in-nom rel"><span></span>${Pixel.lapiz}</button></div>
 <div class="in-modos" id="in-modos"></div>
 <div class="in-pie"><button class="in-lado rel" data-l="perfil">${Pixel.perfil}Perfil</button><button class="mm-boton rel" aria-expanded="false" aria-controls="in-modos">${Pixel.modos}Modos</button><button class="in-lado rel" data-l="datos">${Pixel.datos}Estadísticas</button></div><small class="in-ver"></small>`;
 M=$$('.in-modos');B=$$('.mm-boton');M.inert=true;
 F=modos.map(m=>{const b=document.createElement('button'),[a,l,s,d]=m.col;b.className='mm-ficha rel';b.title=m.desc;b.style.cssText=`--a:${a};--b:${l};--c:${s};--d:${d}`;b.innerHTML=`<i><img alt="" src="${asset(m.dib)}"></i><span>${m.nombre}</span>`;b.onclick=()=>vete(b,m);M.append(b);return b});
 if(typeof VERSION_JUEGO!=='undefined')$$('.in-ver').textContent='Versión '+VERSION_JUEGO;   // está en index.html
 B.onclick=()=>{abre(!abierto);if(abierto&&B.matches(':focus-visible'))F[0].focus()};
 $$('.in-velo').onclick=()=>abre(false);$$('.mm-aj').onclick=()=>Ajustes.abre('general');$$('.in-av').onclick=()=>abierto?abre(false):Perfil.abre();$$('.in-nom').onclick=()=>Perfil.abre();
 $$('[data-l=perfil]').onclick=()=>Perfil.abre();$$('[data-l=datos]').onclick=e=>pronto(e.currentTarget,'Próximamente');
 addEventListener('keydown',e=>{if(e.key==='Escape'&&abierto&&document.body.dataset.modo==='menu'){abre(false);B.focus()}});
 addEventListener('resize',mide);Perfil.alCambiar(yo);yo()}
function entra(){if(abierto){abierto=false;caja.classList.remove('abierto');M.inert=true;B.setAttribute('aria-expanded',false);B.innerHTML=Pixel.modos+'Modos';for(const f of F)for(const a of f.getAnimations?f.getAnimations():[])a.cancel()}mide();fondo()}
return{monta,entra};
})();
