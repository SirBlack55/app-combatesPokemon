// LAS PANTALLAS DEL TEST de personalidad: la bienvenida, las preguntas, el dedo en la luz, el Pokémon que sale y la ficha del resultado.
// Las preguntas y las cuentas están en test-md.js; el fondo y la esfera, en aura-md.js; los estilos, al final de la parte común de css/mazmorra.css (todo empieza por ts-).
// M = lo que presta el armazón (js/modos/mazmorra.js): pon(pantalla), cab({t,atras}), vez, nm(id), cajon(), ANCHO
//  · PantallaTest(M).abre({alElegir:(id,caracter,ficha)=>…, aMano:f, sale:f, libre:true, …ficha})
//    alElegir = le gusta el que ha salido; con …ficha se puede volver a ella más tarde · aMano = prefiere elegirlo
//    sale = volver atrás desde la bienvenida (nada = salir del modo) · libre = solo es una prueba: no lleva a ningún sitio
const PantallaTest=M=>{
const{esc,tipo,ventana,suena,retrato}=PiezasMD,CAR=TestMD.CARACTER,q=s=>M.cajon().querySelector(s),pausa=ms=>new Promise(ok=>setTimeout(ok,ms)),quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// La nota de cada carácter: tus respuestas hacen una melodía, que vuelve a sonar al poner el dedo en la luz
const nota=(k,d=.55)=>{try{if(Snd.activo('menus'))Snd.toca(null,.34,s=>{s.tono({f:CAR[k].nota,d,v:.34,tipo:'triangle'});s.tono({f:CAR[k].nota*2,d:d*.5,v:.07})},{eco:1,bus:'menus'})}catch(e){}};
const color=(k,t)=>`<b style="color:${Pixel.mez(CAR[k].c,'#ffffff',.3)}">${t}</b>`,minus=k=>CAR[k].n.toLowerCase();

function abre(o){
 let V,T=TestMD.nuevo(),R=null,opciones=[],paso='',ocupado=false,yo=0,ob,intentos=0;
 const mio=()=>M.vez===yo,zeta=()=>M.ANCHO.matches?innerWidth>=2300&&innerHeight>=1100?4:3:2;let apretada=false;   // apretada = el dedo sigue en la luz: al levantarlo no cuenta como un toque

 // ---------- Texto que se va escribiendo; tocar en cualquier sitio lo acaba ----------
 let frase=null;const callar=()=>{if(frase){cancelAnimationFrame(frase.raf);frase=null}};
 function escribe(h,f){
  callar();const p=q('.ts-t');p.innerHTML=h;q('.ts-oc').textContent=p.textContent;const L=[];
  (function anda(n){for(const x of[...n.childNodes])if(x.nodeType===3){const t=document.createDocumentFragment();for(const c of x.data){const s=document.createElement('span');s.textContent=c;L.push(s);t.append(s)}x.replaceWith(t)}else anda(x)})(p);
  const F=frase={i:0,raf:0,fin(){for(const s of L)s.className='v';callar();if(f)f()}};if(quieto())return F.fin();
  let t0=0;const va=ms=>{if(frase!==F||!mio())return;t0=t0||ms;const n=Math.min(L.length,Math.floor((ms-t0)*.085));while(F.i<n)L[F.i++].className='v';if(n>=L.length)return F.fin();F.raf=requestAnimationFrame(va)};F.raf=requestAnimationFrame(va)}
 const caja=(x='')=>`<div class="md-w ts-tx ${x}"><p class="ts-t" aria-hidden="true"></p><p class="ts-oc" role="status"></p><i class="ts-mas" hidden></i></div>`;

 // ---------- Dónde va la esfera: en medio de lo que deja libre el texto ----------
 function coloca(ya){
  const c=M.cajon(),u=q('.ts-cu');if(!V||!u)return;const w=c.clientWidth,h=c.clientHeight,lado=u.offsetLeft>w*.25,a=lado?u.offsetLeft:w,b=lado?h:u.offsetTop,poke=paso==='sale'||paso==='fin',gr=paso==='toca'?.27:poke?.25:.2;
  const r=Math.max(24,Math.min(Math.min(a*1.05,b)*gr,w>1700&&h>900?168:w>=700&&h>=560?122:84)),x=a/2,esc=lado&&!M.ANCHO.matches?a<250?2:3:M.ANCHO.matches?w>1700&&h>940?4:3:h<540?2:w>=700?4:3;V.ajusta({esc});   // esc = el tamaño del Pokémon: el mismo mientras sale y en la ficha
  const y=poke?b/2+(10*esc+3)*V.z-r*.62:b/2;V.sitio({x,y,r},ya);const l=q('.ts-luz');l.style.cssText=`left:${x}px;top:${y}px;width:${r*2.9}px;height:${r*2.9}px`}
 // Cambia de paso. h = lo que va en el cuadro de texto y debajo
 function pinta(p,h){paso=p;const c=M.cajon();c.dataset.paso=p;q('.ts-cu').innerHTML=h;q('.ts-luz').hidden=p!=='toca'&&p!=='fin';coloca()}
 const dosColores=()=>V.colores([[CAR[R.c].c,.66],[CAR[R.m].c,.34]]);   // al salir el Pokémon, la esfera se queda con el de tu carácter y el de su toque
 const tiñe=()=>{V.colores(T.aura().map(([k,v])=>[CAR[k].c,v]));V.luces(T.dadas.map(a=>CAR[a.c].c))};

 // ---------- 1. Bienvenida ----------
 function hola(){
  T=TestMD.nuevo();R=null;V.quita();tiñe();M.cab({t:'Mundo Misterioso',atras:o.sale});
  pinta('hola',`${caja()}<div class="ts-bo"><button class="rel oro" data-k="empieza">Empezar el test</button>${o.aMano?'<button class="md-enl" data-k="amano">Prefiero elegir yo</button>':''}</div>`);
  escribe('¿Me oyes? Estás a punto de entrar en un mundo donde solo viven Pokémon, y tendrás que convertirte en uno. Responde sin pensarlo mucho y sabremos cuál se parece más a ti.')}

 // ---------- 2. Preguntas ----------
 function pregunta(){
  const P=T.pregunta(),ult=P.n===T.total;ocupado=true;M.cab({t:'¿Quién eres?',atras:()=>{if(ocupado&&!frase)return;if(T.n){T.deshaz();tiñe();pregunta()}else hola()}});
  pinta('pregunta',`<p class="ts-n">${ult?'La última pregunta':`Pregunta ${P.n} de ${T.total}`}</p>${caja()}<div class="ts-ops">${P.r.map((r,i)=>`<button class="ts-op" data-k="r:${i}" style="--i:${i}"><kbd>${i+1}</kbd><span>${esc(r.t)}</span></button>`).join('')}</div>`);
  escribe(esc(P.p),()=>{const O=q('.ts-ops');if(O){O.classList.add('si');ocupado=false}})}
 async function responde(i){
  if(frase)return frase.fin();if(ocupado||paso!=='pregunta')return;const B=M.cajon().querySelectorAll('.ts-op'),b=B[i];if(!b)return;ocupado=true;
  const a=T.responde(i),c=M.cajon().getBoundingClientRect(),r=b.getBoundingClientRect();B.forEach(x=>x.classList.add(x===b?'el':'no'));b.blur();
  V.chispa(r.left+r.width/2-c.left,r.top+r.height/2-c.top,CAR[a.c].c,()=>{if(mio()){tiñe();nota(a.c)}});
  await pausa(quieto()?250:620);if(!mio())return;ocupado=false;if(T.acabado)toca();else pregunta()}

 // ---------- 3. El dedo en la luz ----------
 function toca(){
  R=T.resultado();opciones=[R,...R.parecidos];R.lista=V.prepara(R.id);new Image().src=SpritesMD.retrato(R.id);intentos=0;M.cab({t:'¿Quién eres?',atras:()=>{V.toca(null);T.deshaz();tiñe();pregunta()}});
  pinta('toca',caja());escribe('Ya te voy conociendo… Ahora mantén pulsada la luz y no la sueltes.');const l=q('.ts-luz');l.setAttribute('aria-label','Mantén pulsada la luz');l.focus({preventScroll:true});
  const M_=T.dadas.map(a=>a.c);V.toca({nota:i=>{nota(M_[i],.4);if(i===3)escribe('Así, muy bien…');if(i===6)escribe('Un poco más…')},llena:()=>{if(mio())sale()}})}
 function pulsa(si){if(paso!=='toca')return;const l=q('.ts-luz');l.classList.toggle('on',si);if(frase)frase.fin();V.pulsa(si);
  if(!si){if(++intentos>3)V.acaba();else if(V.carga<1)escribe(V.carga<.12?'Déjalo puesto un momento, sin soltar.':'¡No la sueltes todavía!')}}

 // ---------- 4. Sale tu Pokémon ----------
 let sigue=null;const toque=ms=>new Promise(ok=>{const ya=()=>{clearTimeout(t);if(sigue===ya){sigue=null;ok()}},t=ms&&setTimeout(ya,ms);sigue=ya});   // espera un toque, o ms milisegundos
 const dicho=(h,ms)=>new Promise(ok=>escribe(h,async()=>{const m=q('.ts-mas');if(m)m.hidden=false;await toque(ms);if(mio())ok()}));
 async function sale(){
  pinta('sale',caja());M.cab({t:'¿Quién eres?',atras:()=>fin(true)});dosColores();V.sombra();suena('psique',.7);const r=R;
  await dicho(`Tu aura brilla en ${color(r.c,CAR[r.c].tono)}, el color de la ${color(r.c,minus(r.c))}, con un toque ${CAR[r.m].tono} de ${color(r.m,minus(r.m))}.`,9000);if(paso!=='sale')return;
  await dicho('Y el Pokémon que más se parece a ti es…',quieto()?300:1100);await Promise.race([r.lista,pausa(5000)]);if(!mio()||paso!=='sale')return;
  V.revela();suena('tachan',0);q('.ts-cu').innerHTML=`<h3 class="ts-nom">¡${esc(M.nm(r.id))}!</h3>`;await toque(2100);if(mio()&&paso==='sale')fin()}

 // ---------- 5. La ficha ----------
 // ya = sin escena: se pone el Pokémon de golpe
 function fin(ya){
  callar();sigue=null;dosColores();const r=R;if(ya)V.prepara(r.id).then(()=>{if(mio()&&R===r)V.revela(true)});M.cab({t:'Tu Pokémon',atras:o.libre?o.sale:otros});
  const A=r.aura.slice(0,3),tot=r.aura.reduce((a,[,v])=>a+v,0);
  pinta('fin',`<div class="md-w ts-fi"><div><header><h3>${esc(M.nm(r.id))}</h3><span>${DEX[r.id].t.map(tipo).join('')}</span></header><p class="ts-ca">${color(r.c,CAR[r.c].n)} con un toque de ${color(r.m,minus(r.m))}</p><p>${CAR[r.c].m}</p><p>${r.frase}</p>
   <div class="ts-au" role="img" aria-label="Tu aura: ${r.aura.map(([k,v])=>`${minus(k)} ${Math.round(v/tot*100)} %`).join(', ')}">${r.aura.map(([k,v])=>`<i style="flex:${v.toFixed(3)};--a:${CAR[k].c};--b:${Pixel.mez(CAR[k].c,'#ffffff',.4)}"></i>`).join('')}</div>
   <p class="ts-le" aria-hidden="true">${A.map(([k,v])=>`<span><i style="--a:${CAR[k].c}"></i>${CAR[k].n} ${Math.round(v/tot*100)} %</span>`).join('')}</p></div></div>
   <footer class="ts-pie">${o.libre?'<button class="rel azul" data-k="repite">Repetir</button><button class="rel oro" data-k="listo">Volver</button>':'<button class="rel azul" data-k="otros">No me convence</button><button class="rel oro" data-k="listo">¡Me gusta!</button>'}</footer>`);
  q('.ts-luz').setAttribute('aria-label',M.nm(r.id))}
 // Los otros tres que más se parecen, repetir o elegir a mano
 async function otros(){
  const v=await ventana({t:'¿No te convence?',c:'ts-v',b:[],h:`<p>También te pareces mucho a estos tres:</p><div class="md-g ts-3">${opciones.filter(x=>x!==R).map(x=>`<button class="md-c" data-v="${opciones.indexOf(x)}">${retrato(x.id)}<b>${esc(M.nm(x.id))}</b></button>`).join('')}</div><button class="rel azul md-an" data-v="repite">Repetir el test</button>${o.aMano?'<button class="rel azul md-an" data-v="mano">Elegir entre los 56</button>':''}`});
  if(!mio()||v==='')return;if(v==='repite')return repite();if(v==='mano')return o.aMano();
  R={...opciones[+v],aura:R.aura,lista:null};opciones[+v]=R;await V.prepara(R.id);if(!mio())return;fin();V.revela();suena('tachan',0)}
 function repite(){T=TestMD.nuevo();R=null;V.quita();tiñe();pregunta()}

 // ---------- Se pone en marcha ----------
 const teclas=e=>{
  if(!mio()||PiezasMD.hayVentana()||document.querySelector('#aj.on')||e.ctrlKey||e.altKey||e.metaKey)return;const abajo=e.type==='keydown',esp=e.key===' '||e.key==='Enter';
  if(paso==='toca'&&esp){e.preventDefault();if(!e.repeat)pulsa(abajo);return}if(!abajo||e.repeat)return;
  if(paso==='pregunta'&&/^[1-4]$/.test(e.key)){e.preventDefault();responde(+e.key-1)}
  else if(paso==='pregunta'&&/^Arrow/.test(e.key)&&!ocupado){const B=[...M.cajon().querySelectorAll('.ts-op')],i=B.indexOf(document.activeElement),dos=B[1].offsetTop===B[0].offsetTop,d={ArrowDown:dos?2:1,ArrowUp:dos?-2:-1,ArrowRight:1,ArrowLeft:-1}[e.key];e.preventDefault();B[i<0?0:(i+d+4)%4].focus()}
  else if(esp&&!/^(BUTTON|A|INPUT|SELECT)$/.test(e.target.tagName)){e.preventDefault();avanza()}};
 const avanza=()=>{if(apretada)return;if(frase)frase.fin();else if(sigue)sigue()};
 const suelta=()=>{setTimeout(()=>{apretada=false},60);const l=q('.ts-luz');if(l&&l.classList.contains('on')){l.classList.remove('on');pulsa(false)}};
 yo=M.pon({t:'Mundo Misterioso',c:'test',solo:true,atras:o.sale,fin:()=>{callar();V&&V.para();ob&&ob.disconnect();for(const t of['keydown','keyup'])removeEventListener(t,teclas);delete M.cajon().dataset.paso},
  h:'<div class="ts" data-k="sigue"><canvas class="ts-cv"></canvas><button class="ts-luz" data-k="luz" hidden></button><div class="ts-cu"></div></div>',
  k:{sigue:avanza,empieza:()=>{suena('brillo',.2);pregunta()},amano:()=>o.aMano(),r:i=>responde(+i),luz:()=>{if(paso==='fin')V.salta();else avanza()},otros,repite,listo:()=>{if(o.libre)return o.sale();const{c,m,id}=R;o.alElegir(id,{c,m,aura:Object.fromEntries(R.aura.map(([k,v])=>[k,+v.toFixed(3)]))},{otra:R,opciones})}}});
 V=AuraMD.vista(q('.ts-cv'),{z:zeta(),n:T.total});
 const l=q('.ts-luz');l.addEventListener('pointerdown',e=>{if(paso!=='toca'||e.button>0)return;e.preventDefault();try{l.setPointerCapture(e.pointerId)}catch(_){}apretada=true;pulsa(true)});for(const t of['pointerup','pointercancel','lostpointercapture'])l.addEventListener(t,suelta);
 q('.ts').addEventListener('contextmenu',e=>e.preventDefault());   // en Android, dejar el dedo puesto abre un menú
 for(const t of['keydown','keyup'])addEventListener(t,teclas);
 ob=new ResizeObserver(()=>{if(mio()){V.ajusta({z:zeta()});coloca(true)}});ob.observe(M.cajon());
 if(o.otra){R=o.otra;opciones=o.opciones||[R];fin(true)}else hola();coloca(true)}
return{abre}};
