// PANTALLA DE COMBATE DEL MÓVIL, para el Simulador, los eventos del Gacha y la Aventura: marcador con las caras, el campo a todo lo ancho y, debajo, una
// «consola» del color del modo con los mandos. Con el móvil girado, el campo llena la pantalla y los mandos van encima. Estilos: css/combate.css.
// Solo se enciende en pantallas de móvil (las dos medidas de css/movil.css). En el ordenador, en el Idle y en el Laboratorio siguen hud.js y manual.js.
//  · No decide nada del combate: cada 120 ms (cuelga de pintaManual) mira cómo va el motor, y los botones llaman a lo de siempre (pideAtaque, cambiarA, ponManual…).
//  · La palanca y los botones de Mega, Z, Tera y Dinamax son los de siempre: aquí solo cambian de sitio y de ropa.
//  · Los botones del final (Revancha, Continuar…) salen de los que cada modo pone en #ban: un modo nuevo no tiene que hacer nada.
//  · Para saber desde otro archivo si está puesta: enConsola() (js/nucleo/movil.js).
// Va DESPUÉS de menu-modos.js (usa sus colores) y de js/datos/retratos.js.
const Consola=(()=>{
const G=$('#game'),CW=$('.cw'),CU=document.body;
const MOVIL=matchMedia('(max-width:560px),(orientation:landscape) and (max-height:520px)'),GIRADO=matchMedia('(orientation:landscape) and (max-height:520px)');
let on=false,gir=false,N=null,combate=null,esc=false;

// ---------- Dibujos en píxel ----------
const DIB={
pausa:`xxx.xxx
 xxx.xxx
 xxx.xxx
 xxx.xxx
 xxx.xxx
 xxx.xxx
 xxx.xxx
 xxx.xxx`,
cambio:`......x....
 ......xx...
 xxxxxxxxx..
 xxxxxxxxxx.
 xxxxxxxxx..
 ......xx...
 ...x..x....
 ..xx.......
 .xxxxxxxxxx
 xxxxxxxxxxx
 .xxxxxxxxxx
 ..xx.......
 ...x.......`,
mando:`...xxx.....xxx...
 .xxxxxxxxxxxxxxx.
 xxxxxxxxxxxxxxxxx
 xxx.xxxxxxxx.xxxx
 xx...xxxxxx.x.xxx
 xxx.xxxxxxxx.xxxx
 xxxxxxxxxxxxxxxxx
 xxxxxxxxxxxxxxxxx
 xxxxx.......xxxxx
 xxxx.........xxxx
 .xx...........xx.`,
listo:`.......xx
 ......xxx
 .....xxx.
 xx..xxx..
 xxxxxx...
 .xxxx....
 ..xx.....`,
seguir:`xx.......
 xxxx.....
 xxxxxx...
 xxxxxxxx.
 xxxxxxxxx
 xxxxxxxx.
 xxxxxx...
 xxxx.....
 xx.......`,
salir:`xxxxxxx.....
 x.....x.....
 x.....x..x..
 x........xx.
 x...xxxxxxxx
 x...xxxxxxxx
 x........xx.
 x.....x..x..
 x.....x.....
 xxxxxxx.....`,
casa:`.....xx.....
 ....xxxx....
 ...xxxxxx...
 ..xxxxxxxx..
 .xxxxxxxxxx.
 xxxxxxxxxxxx
 .xxxxxxxxxx.
 .xxxx..xxxx.
 .xxxx..xxxx.
 .xxxx..xxxx.`,
candado:`..xxxx..
 .xx..xx.
 .xx..xx.
 xxxxxxxx
 xxxxxxxx
 xxx..xxx
 xxx..xxx
 xxxxxxxx`,
sube:`...x...
 ..xxx..
 .xxxxx.
 xxxxxxx`,
baja:`xxxxxxx
 .xxxxx.
 ..xxx..
 ...x...`,
bola:`.rrrrr.
 rrwrrrr
 rrrrrrr
 kkkwkkk
 wwwwwww
 wwwwwww
 .wwwww.`};
const ic=(k,c='#ffffff',e=2)=>Pixel.dib(DIB[k],{x:c},e),OSC='#2a1c3c';
const bola=(v,e=2)=>Pixel.dib(DIB.bola,v?{r:'#ff4d4d',w:'#ffffff',k:'#1d1530'}:{r:'#574a75',w:'#6d5f8d',k:'#1d1530'},e);
// Dibujo del fondo de la consola en cada modo
const TRAMA={simulador:`................
 ................
 ..x...x...x...x.
 ................
 ................
 ................
 x...x...x...x...
 ................
 ................
 ................
 ..x...x...x...x.
 ................
 ................
 ................
 x...x...x...x...
 ................`,
gacha:`.....xxxx.......
 ...xx....xx.....
 ..x........x....
 ..x........x....
 .xxxxxxxxxxxx...
 .x..........x...
 ..x........x....
 ..x........x....
 ...xx....xx.....
 .....xxxx.......
 ................
 .............x..
 ............xxx.
 .............x..
 ................
 ................`,
aventura:`x...............
 .x..............
 ..x.............
 ................
 ....x...........
 .....x..........
 ................
 .......x........
 ........x.......
 ................
 ..........x.....
 ...........x....
 .............x.x
 .............xx.
 .............x.x
 ................`};
const mez=(a,b,t)=>'#'+[1,3,5].map(i=>{const p=parseInt(a.slice(i,i+2),16),q=parseInt(b.slice(i,i+2),16);return Math.round(p+(q-p)*t).toString(16).padStart(2,'0')}).join('');
function lienzo(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return`url(${c.toDataURL()})`}
const trama=(k,fondo,col)=>{const L=TRAMA[k].split(/\s*\n\s*/);return lienzo(16,L.length,g=>{g.fillStyle=fondo;g.fillRect(0,0,16,99);g.fillStyle=col;L.forEach((l,y)=>[...l].forEach((x,i)=>{if(x!=='.')g.fillRect(i,y,1,1)}))})};
// Círculos hechos con píxeles, para la palanca: [radio, color, x, y] de fuera a dentro
const discos=(w,h,L,mas)=>lienzo(w,h,g=>{for(const[r,c,X,Y]of L){g.fillStyle=c;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x-X)**2+(y-Y)**2<=(r+.35)**2)g.fillRect(x,y,1,1)}if(mas)mas(g)});
const palancaBase=()=>discos(63,63,[[31,'#1d1530',31,31],[29,'#5a4c86',31,31],[27,'#33284f',31,31],[22,'#2a2044',31,31]],g=>{g.fillStyle='#8b7cc0';
 for(let i=0;i<4;i++){const a=3-i;for(let k=-i;k<=i;k++){g.fillRect(31+k,6+i,1,1);g.fillRect(31+k,56-i,1,1);g.fillRect(6+i,31+k,1,1);g.fillRect(56-i,31+k,1,1)}}});
const palancaBola=()=>discos(29,31,[[14,'#1d1530',14,16],[14,'#1d1530',14,14],[12,'#b9c2d6',14,14],[12,'#eef2fb',14,13],[9,'#d5dbea',14,14]]);

// ---------- Ayudas ----------
const nodo=(c,h,t)=>{const e=document.createElement(t||'div');e.className=c;if(h)e.innerHTML=h;return e};
const clase=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)};
const html=(e,s)=>{if(e._h!==s){e._h=s;e.innerHTML=s}},texto=(e,s)=>{if(e._h!==s){e._h=s;e.textContent=s}};
const pon=(e,k,v)=>{const q='$'+k;if(e[q]!==v){e[q]=v;e.style.setProperty(k,v)}};
// Tamaño de letra más grande de la lista T con el que un texto cabe en w píxeles
const med=document.createElement('canvas').getContext('2d');
const talla=(s,w,T)=>{for(const t of T){med.font=t+'px "Jersey 10"';if(med.measureText(s).width<=w)return t}return T[T.length-1]};
const reloj=()=>performance.now();
// Texto oscuro o claro según lo clara que sea la chapa
const tinta=c=>{const n=parseInt(c.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>125?'#1d1530':'#ffffff'};
// Color de cada tipo (el de su icono) en los botones, con su luz, su sombra y el fondo del nombre
const TONO=Object.fromEntries(Object.entries({normal:'#8f938f',fire:'#e8392f',water:'#2f83ea',elec:'#f2b90f',leaf:'#44a62d',ice:'#38c3ea',fighting:'#f07f1a',poison:'#9346cc',ground:'#9a5a28',flying:'#6fa6ea',
 psychic:'#ee4a80',bug:'#8f9f1c',rock:'#a39c74',ghost:'#75477f',dragon:'#5a69e6',dark:'#5c4d49',steel:'#5b9bb3',fairy:'#e86ae4'}).map(([k,c])=>[k,[c,mez(c,'#ffffff',.42),mez(c,'#1d1530',.38),mez(c,'#1d1530',.66)]]));
// Qué modo ha montado el combate: el Gacha usa la pantalla del Simulador, pero sus cartas llevan claves propias (eventos-pantallas.js)
const modo=()=>CU.dataset.modo==='aventura'?'aventura':(team[0]||[]).some(u=>/^ev-/.test(u.t))?'gacha':'simulador';

// ---------- Encender y apagar ----------
const toca=()=>{const m=CU.dataset.modo;return MOVIL.matches&&G.style.display==='block'&&!lab&&!G.classList.contains('lab')&&(m==='simulador'||m==='aventura'&&CU.classList.contains('av-combate'))};
function revisa(){const v=toca();if(v!==on){on=v;clase(CU,'consola',v);v?enciende():apaga()}
 if(on&&(gir!==GIRADO.matches||!CU.classList.contains(gir?'cb-h':'cb-v'))){gir=GIRADO.matches;clase(CU,'cb-h',gir);clase(CU,'cb-v',!gir);coloca()}}
const TEMA=document.querySelector('meta[name=theme-color]'),tema0=TEMA&&TEMA.content;   // el color de la barra del navegador
function enciende(){if(!N)monta();if(TEMA)TEMA.content='#2b2149';montaManual();N.pal.append($('#joy'));const c=modo(),K=MODOS.find(m=>m.id===c).col;
 K.forEach((x,i)=>G.style.setProperty('--m'+(i+1),x));const f=mez(K[2],'#1d1530',.12);G.style.setProperty('--trama',trama(c,f,mez(f,K[0],.3)));
 combate=null;gir=GIRADO.matches;clase(CU,'cb-h',gir);clase(CU,'cb-v',!gir);coloca();pinta()}
function apaga(){if(TEMA)TEMA.content=tema0;for(const c of['cb-h','cb-v','cb-esc'])CU.classList.remove(c);esc=false;CW.append($('#joy'),...[...N.tr.children]);cv.style.width='';Object.assign(VISOR,ENTERO);rs();pintaManual()}
// Con el móvil girado el lienzo sobra por arriba y por abajo: la cámara cuenta solo con lo que se ve (VISOR, en camara.js)
const ENTERO={w:W,h:H,dx:0,y:58};let visto=ENTERO;
function coloca(){const w0=G.clientWidth,h0=G.clientHeight;if(!on||!w0||!h0)return;let w=w0;
 if(gir){w=Math.max(w0,Math.ceil(h0*W/H));const h=w*H/W;visto={w:W*w0/w,h:H*h0/h,dx:0,y:(H-H*h0/h)/2+120*W/w};CW.style.setProperty('--esc',Math.min(1,h0/h,w0/w))}else visto=ENTERO;
  cv.style.width=gir?w+'px':'';olvida();rs()}
const olvida=()=>{for(const e of N.atk)e._v=null;for(const L of N.ren)for(const e of L)e._v=null;for(const s of N.fic)for(const F of s)F.nm=null;N.lcd._t=null};
for(const q of[MOVIL,GIRADO])q.addEventListener?q.addEventListener('change',revisa):q.addListener(revisa);
if(window.ResizeObserver)new ResizeObserver(()=>{if(on){revisa();coloca()}}).observe(G);
new MutationObserver(revisa).observe(G,{attributes:true,attributeFilter:['style','class']});
new MutationObserver(revisa).observe(CU,{attributes:true,attributeFilter:['data-modo','class']});

// ---------- Montaje (una sola vez) ----------
function monta(){
 const r=nodo('');r.id='cb';
 r.innerHTML=`<div class="cb-marc"><div class="cb-l" data-s="0"></div><div class="cb-l" data-s="1"></div></div>
 <div class="cb-arr"><div class="cb-ch"></div><div class="cb-ch"></div><div class="cb-cl"></div><div class="cb-inf"></div><div class="cb-car"></div></div>
 <div class="cb-bis"><i class="cb-led"></i><div class="cb-lcd" role="status"><span></span></div><button class="rel oro cb-pau" aria-label="Pausa">${ic('pausa',OSC)}</button></div>
 <div class="cb-con">
  <div class="cb-mano"><div class="cb-izq"><button class="rel azul cb-cam" aria-label="Cambiar de Pokémon">${ic('cambio')}<span>Cambiar</span></button><div class="cb-pal"></div>
   <button class="rel azul cb-sol" aria-label="Soltar el mando">${ic('mando')}<span>Soltar</span></button></div>
   <div class="cb-der"><div class="cb-tr"></div>${'<button class="rel cb-atk"><img alt=""><em></em><u></u><strong></strong><span></span></button>'.repeat(4)}</div></div>
  <div class="cb-auto">${[0,1].map(s=>`<div class="cb-ren" data-s="${s}">${'<div class="rel cb-r"><u></u><img alt=""><span></span><b></b></div>'.repeat(4)}</div>`).join('')}
   <div class="cb-pie"><button class="rel oro cb-tom" aria-label="Tomar el mando">${ic('mando',OSC)}<span>Tomar el mando</span></button><button class="rel azul cb-vel" aria-label="Velocidad"></button></div></div>
  <div class="cb-banco"></div><div class="cb-menu"></div><div class="cb-fin"></div></div>`;
 G.append(r);const q=s=>r.querySelector(s),qq=s=>[...r.querySelectorAll(s)];
 const partes=e=>Object.assign(e,{im:e.querySelector('img'),ta:e.querySelector('u'),se:e.querySelector('strong,b'),no:e.querySelector('span'),po:e.querySelector('em')});
 N={r,marc:q('.cb-marc'),lad:qq('.cb-l'),ch:qq('.cb-ch'),cl:q('.cb-cl'),inf:q('.cb-inf'),car:q('.cb-car'),led:q('.cb-led'),lcd:q('.cb-lcd span'),con:q('.cb-con'),izq:q('.cb-izq'),der:q('.cb-der'),pal:q('.cb-pal'),tr:q('.cb-tr'),
  atk:qq('.cb-atk').map(partes),ren:qq('.cb-ren').map(e=>[...e.children].map(partes)),aut:qq('.cb-ren'),cam:q('.cb-cam'),vel:q('.cb-vel'),banco:q('.cb-banco'),menu:q('.cb-menu'),fin:q('.cb-fin'),fic:[[],[]]};
 G.style.setProperty('--pal0',palancaBase());G.style.setProperty('--pal1',palancaBola());
 // Atacar, nada más tocar
 N.der.addEventListener('pointerdown',e=>{const b=e.target.closest('.cb-atk');if(!b)return;e.preventDefault();const i=N.atk.indexOf(b),m=jugador();if(!m||paused||over)return;
  const no=puedeUsar(m,i);if(no!==true&&!JUG.zArm&&no!=='Recargando')avisa(m.mv[i].n+': '+no.toLowerCase());pideAtaque(i);pinta()});
 r.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;
  if(x.classList.contains('cb-pau'))return para(!paused);
  if(x===N.cam){if(!libres(0).length)return avisa('No queda nadie en el banquillo');const m=jugador(),no=m?puedeCambiar(m):true;if(no!==true&&!JUG.menu)avisa(no);JUG.menu=!JUG.menu;return pinta()}
  if(x.classList.contains('cb-sol'))return ponManual(false);
  if(x.classList.contains('cb-tom'))return ponManual(true);
  if(x===N.vel){$('#sp').click();return pinta()}
  if(x.dataset.u){const u=(team[0]||[])[+x.dataset.u];if(u){const m=activo0(),no=m&&JUG.koT==null?puedeCambiar(m):true;if(no!==true)return avisa(no);eligeBanquillo(u)}return}
  if(x.dataset.x){JUG.menu=false;return pinta()}
  if(x.dataset.v){Ajustes.pon('r-vel',x.dataset.v);return pinta()}
  if(x.dataset.f){const b=$('#'+x.dataset.f);if(b)b.click();return}
  if(x.dataset.o)return opcion(x.dataset.o,x);
  const F=x.classList.contains('cb-p')&&N.fic.flat().find(f=>f.e===x);if(F)tocaFicha(F)});
 // Si sales del juego a media pelea, se queda en pausa
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&on&&!over&&!paused&&modoManual)para(true)});
 if(document.fonts&&document.fonts.load)document.fonts.load('20px "Jersey 10"').then(()=>{if(N)olvida()}).catch(()=>{})}

// ---------- Pausa y menú ----------
let huye=0;
function para(v){if(over&&v)return;paused=v;$('#pa').textContent=v?'Seguir':'Pausa';huye=0;pinta()}
function opcion(k,x){
 if(k==='seguir')return para(false);
 if(k==='ajustes')return Ajustes.abre();
 if(k==='modos')return irA('menu');
 if(k==='equipos')return toSetup();
 if(k==='huir'){if(reloj()-huye<3000){huye=0;paused=false;if(alSalirCombate)alSalirCombate(true);return}huye=reloj();return pinta()}}
function pintaMenu(){const c=modo(),s=huye&&reloj()-huye<3000,b=(k,i,t,cl='azul')=>`<button class="rel ${cl}" data-o="${k}">${i}${t}</button>`;
 html(N.menu,`<div>${b('seguir',ic('seguir',OSC),'Seguir','oro')}</div><div>${[.5,1,2,3].map(v=>`<button class="rel azul${v===spd?' on':''}" data-v="${v}" aria-pressed="${v===spd}">x${String(v).replace('.',',')}</button>`).join('')}</div>
 <div>${c==='simulador'?b('equipos',bola(1),'Equipos'):c==='aventura'?b('huir',ic('salir'),s?'¿Seguro?':'Huir',s?'rojo':'azul'):''}${b('ajustes',Pixel.ajustes,'Ajustes')}${c==='aventura'?'':b('modos',ic('casa'),'Modos')}</div>`);
 const A=foco(0),R=foco(1),f=(m,k)=>{if(!m)return'';const g=m.stg[k],F=g?`<span class="${g>0?'su':'ba'}">${g>0?'+':'−'}${Math.abs(g)}</span>`:'',n=Math.round(stat(m,k));return[n,F]};
 html(N.inf,`<h3>Pausa</h3><table>${[['atk','Ataque'],['def','Defensa'],['spa','At. especial'],['spd','Def. especial'],['spe','Velocidad']].map(([k,n])=>{const a=f(A,k),r=f(R,k);return`<tr><td>${a?a[1]+' '+a[0]:''}</td><td>${n}</td><td>${r?r[0]+' '+r[1]:''}</td></tr>`}).join('')}</table><small>Caras: PMD Sprite Repository (PMDCollab)</small>`)}

// ---------- Final ----------
function pintaFin(){const w=(team[0]||[]).some(u=>!u.dead)?0:1,mio=modo()!=='simulador'||modoManual,L=[...$('#ban').querySelectorAll('button')],t=mio?w?'¡Derrota!':'¡Victoria!':`¡Gana el equipo ${w?'rojo':'azul'}!`;
 if(fijo!=='fin'){fijo='fin';cola=[];muestra(mio?w?'Has perdido el combate':'¡Has ganado el combate!':'Fin del combate')}
 html(N.fin,L.map((b,i)=>`<button class="rel ${i?'azul':'oro'}" data-f="${b.id}">${b.textContent}</button>`).join(''));
 const m=(mio?ult[0]:ult[w])[0]||ult[w][0],mal=mio&&w===1,u=m?cara(m,mal?'pierde':'gana'):null,k=[w,mio,u&&u.src,modo()].join();if(N.car._k===k)return;N.car._k=k;
 N.car.className='cb-car'+(mal?' mal':'')+(m&&m.side?' s1':'');N.car.innerHTML=`${u?`<div class="cb-f"><img alt="" class="${u.sp?'sp':''}" src="${u.src}"></div>`:''}<h3>${t}</h3>`;
 const h=N.car.querySelector('h3');h.style.fontSize=talla(h.textContent,N.car.clientWidth-24,[48,40,34,28])+'px'}

// ---------- Caras ----------
const IM=new Map();
function trae(u){let i=IM.get(u);if(!i){i=new Image();i.onerror=()=>{i.no=1};i.src=u;IM.set(u,i)}return i}
const datosCara=m=>{const id=idPoke(m);return Retratos.de(id,m.forma||m.megaF)||null};
// La cara para un gesto, solo si ya está cargada (si no, sigue la de antes); sin retrato, el sprite del Pokémon
function cara(m,g){const R=datosCara(m);for(const x of R?[g,'normal']:[]){const i=trae(Retratos.url(R,x));if(i.complete&&i.naturalWidth)return{src:i.src};if(!i.no&&x===g)trae(Retratos.url(R,'normal'))}
 const y=TY[m.sprT||m.t];return R&&!trae(Retratos.url(R,'normal')).no?null:{src:y.img||TY[m.t].img,sp:1}}
function gesto(F,m){if(m.dead||m.hp<=0)return'mareo';if(over)return(team[m.side]||[]).some(u=>!u.dead)?'gana':'pierde';
 if(F.duele>reloj())return'dolor';if(m.say>.35||m.sc||m.lunge>0||m.lw>0)return'ataca';
 if(m.hp<m.max*.25)return'apuro';if(m.vol&&m.vol.cnf)return'mareo';return'normal'}

// ---------- Marcador ----------
const ult=[[],[]];   // los últimos que han estado en el campo: se siguen viendo mientras llega el relevo
let elegido=[0,0];   // en 2 contra 2 y en automático, de cuál se enseñan los ataques
const en=s=>{const V=vivosLado(s);if(!dob()){if(V[0])ult[s]=[V[0]]}else for(const m of V)ult[s][m.slot?1:0]=m;return ult[s].filter(Boolean)};
// El que manda en cada lado: el que controlas, el rival al que apuntas o, en automático, el elegido
function foco(s){const L=ult[s].filter(Boolean),V=L.filter(m=>!m.dead);if(!dob())return L[0]||null;
 if(modoManual){const m=s?JUG.obj:jugador();if(m&&V.includes(m))return m}const e=ult[s][elegido[s]];return e&&!e.dead?e:V[0]||L[0]||null}
function tocaFicha(F){const m=F.m;if(!dob()||!m||m.dead)return;if(modoManual&&!over){if(m.side)cambiaObjetivo(m);else if(m.ctrl!=='jugador')cambiaControl()}else elegido[m.side]=m.slot?1:0;pinta()}
function ficha(s){const e=nodo('cb-p','<span class="cb-f"><img alt=""><i></i><b></b></span><span class="cb-d"><span class="cb-ps"><u></u><i></i><em></em></span><span class="cb-n"></span><span class="cb-bo"></span></span>','button'),q=c=>e.querySelector(c);
 N.lad[s].append(e);return{e,img:q('.cb-f img'),niv:q('.cb-f i'),est:q('.cb-f b'),ps:q('.cb-ps'),pv:q('.cb-ps em'),nom:q('.cb-n'),bol:q('.cb-bo'),m:null,duele:0}}
const NOMBRE={tox:'Tóxico'};
// Estados de un Pokémon, del más al menos importante: [nombre, código, color]
function estados(m){const l=[];if(m.ail)l.push([NOMBRE[m.ail.k]||EST[m.ail.k].n,EST[m.ail.k].tag,EST[m.ail.k].c]);const V=Object.keys(m.vol||{}).filter(k=>VOL[k]).sort((a,b)=>(b==='cnf')-(a==='cnf'));for(const k of V)l.push([VOL[k].n,VOL[k].tag,VOL[k].c]);return l}
function nombreDe(m){const s=TY[m.t].n.replace(/ Nv \d+$/,'');return/^\S+\. \S+$/.test(s)?s:TRF.nombre(m)}
function pintaFicha(F,m,s){const y=TY[m.t],q=Math.max(0,Math.min(1,m.hp/m.max)),n=reloj(),dos=dob();
 if(F.m!==m){F.m=m;F.hp=m.hp;F.duele=0;F.nm=null;F.src=null;const nv=/ Nv (\d+)$/.exec(y.n);texto(F.niv,nv?'Nv'+nv[1]:'');const R=datosCara(m);if(R)for(const g of['normal','ataca','dolor','apuro'])trae(Retratos.url(R,g))}
 if(!F.nm){F.nm=nombreDe(m);texto(F.nom,F.nm);F.nom.style.fontSize=talla(F.nm,F.nom.parentNode.clientWidth-(gir&&!dos?70:0),dos?[18,16,14,12]:[25,22,20,18,16,14])+'px'}
 if(m.hp<F.hp-m.max*.015){F.duele=n+620;F.e.classList.remove('cb-golpe');void F.e.offsetWidth;F.e.classList.add('cb-golpe')}F.hp=m.hp;
 pon(F.ps,'--q',q.toFixed(3));clase(F.ps,'a',q<.5&&q>=.2);clase(F.ps,'r',q<.2);texto(F.pv,Math.max(0,Math.round(m.hp))+'/'+m.max);
 const c=cara(m,gesto(F,m));if(c&&c.src!==F.src){F.src=c.src;F.img.src=c.src;clase(F.img,'sp',c.sp)}
 clase(F.e,'cb-ko',m.dead||m.hp<=0);clase(F.e,'cb-foco',dos&&foco(s)===m);
 const E=m.dead||m.hp<=0?m.u&&!m.u.dead?null:['KO','KO','#c9bbee']:estados(m)[0],k=E?(dos?E[1]:E[0]).toUpperCase():'';if(F.est._h!==k){texto(F.est,k);if(E){F.est.style.background=E[2];F.est.style.color=tinta(E[2]);F.est.style.fontSize=dos?'':talla(k,66,[20,18,16,14,13])+'px'}}}
const bolas=s=>(team[s]||[]).map(u=>u.dead?0:1).join('');
function pintaMarcador(){const dos=dob();clase(N.r,'cb-dos',dos);
 for(const s of[0,1]){const L=en(s),n=dos?2:1;while(N.fic[s].length<n)N.fic[s].push(ficha(s));
  N.fic[s].forEach((F,i)=>{const m=dos?ult[s][i]:L[0];F.e.style.display=i<n&&m?'':'none';if(i<n&&m)pintaFicha(F,m,s)});
  const F=N.fic[s][0],b=bolas(s);if(!dos&&F.bol._k!==b){F.bol._k=b;clase(F.bol,'seis',b.length>5);F.bol.innerHTML=[...b].map(x=>bola(+x)).join('')}
  pintaChapas(s,b,dos)}
 const l=hayEnCampo().map(([n,t])=>`<span>${limpia(n)}${t?' '+Math.ceil(t)+' s':''}</span>`).join('');html(N.cl,l);
 const m=ult[0][0],q=m?m.hp/m.max:1;N.led.className='cb-led'+(paused?' a':!over&&q<.2?' r':'')}
// Chapas en las esquinas del campo: tipos, estados, subidas y bajadas, y trampas en el suelo de ese lado
const chapa=(s,c)=>`<span style="--k:${c};color:${tinta(c)}">${s}</span>`,FL={su:ic('sube','#7dff6a',1),ba:ic('baja','#ff8a80',1)};
function pintaChapas(s,b,dos){const m=foco(s);let h=dos?`<span class="bol">${[...b].map(x=>bola(+x)).join('')}</span>`:'';
 if(m&&!m.dead){h+=m.types.map(t=>`<img alt="" src="${ICO[t]}">`).join('');
  if(m.dmx)h+=chapa(`${m.gmaxOn?'Gigamax':m.etx?'Eternamax':'Max'} ${Math.max(0,m.dmxN)}`,'#c81e2f');else if(m.teraOn)h+=chapa('Tera',m.teraOn==='stellar'?'#d9ccff':TCOL[m.teraOn]);
  h+=estados(m).slice(1).map(e=>chapa(e[1],e[2])).join('')+ST.slice(1).filter(([k])=>m.stg[k]).map(([k,l])=>{const g=m.stg[k];return`<span>${l}${FL[g>0?'su':'ba']}${Math.abs(g)}</span>`}).join('')}
 const z=campo.haz&&campo.haz[s];if(z)h+=Object.entries(z).filter(([k,n])=>n&&NOM_HAZ[k]).map(([k,n])=>chapa(NOM_HAZ[k]+(n>1?' x'+n:''),'#7a2f0e')).join('');
 html(N.ch[s],h)}

// ---------- Pantallita: el último mensaje del registro ----------
const limpia=s=>String(s).replace(/<[^>]*>/g,' ').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,'').replace(/¡\s+/g,'¡').replace(/\s+/g,' ').trim();
let cola=[],tLcd=0,fijo='';
function avisa(s){cola=[];tLcd=0;muestra(s.charAt(0).toUpperCase()+s.slice(1))}
function muestra(s){tLcd=reloj();const e=N.lcd,w=e.parentNode.clientWidth-20;e._t=s;e.textContent=s;e.className='';if(w<=0)return;
 e.style.fontSize=talla(s,w,[20,18])+'px';const x=e.offsetWidth-w;if(x>0){e.style.setProperty('--x',-x+'px');e.style.setProperty('--d',(1.4+x/70)/Math.max(1,spd)+'s');void e.offsetWidth;e.className='corre'}}
function pintaLcd(){const n=reloj();if(fijo==='fin'&&over)return;if(paused){if(fijo!=='pausa'){fijo='pausa';muestra('En pausa')}return}
 if(fijo){fijo='';if(!cola.length&&logs[0])cola.push(limpia(logs[0]))}
 if(cola.length&&n-tLcd>(cola.length>1?420:650)/Math.max(1,spd))muestra(cola.shift());else if(N.lcd._t==null&&logs[0])muestra(limpia(logs[0]))}
{const l0=log;log=function(s){const r=l0.apply(this,arguments);if(on){cola.push(limpia(s));if(cola.length>3)cola.splice(0,cola.length-3)}return r}}

// ---------- Ataques ----------
function pintaAtaque(e,m,i,mano){const v=m&&m.mv[i];clase(e,'nada',!v);if(!v){e._v=null;return}
 const k=v.n+'|'+v.t+'|'+(v.p|0);if(e._v!==k){e._v=k;e._m=m;const T4=TONO[v.t]||TONO.normal;['a','b','c','d'].forEach((x,j)=>e.style.setProperty('--'+x,T4[j]));e.im.src=ICO[v.t]||ICO.normal;texto(e.no,v.n);
  e.no.style.fontSize=talla(v.n,mano?e.clientWidth-10:e.clientWidth-(gir?44:80),mano?gir?[20,18,16,14,12]:[20,18,17,16,15,14,12]:gir?[18,16,14,12]:[22,20,18,16,14,12])+'px';if(e.po)texto(e.po,mano&&v.p?String(Math.round(v.p)):'')}
 const r=Math.max(0,m.mc[i]),no=r>0?'':puedeUsar(m,i),blo=!r&&no!==true;
 pon(e,'--q',(r>0?Math.min(1,r/(v.cd||r)):blo?1:0).toFixed(3));html(e.se,r>900||blo?ic('candado','#ffffff',mano?3:2):r>0?String(Math.ceil(r)):mano?'':ic('listo'));
 clase(e,'rec',r>0||blo);clase(e,'on',m.plan===v&&!over);
 const l=!r&&!blo;if(l&&e._l===false&&e._m===m){e.classList.remove('lista');void e.offsetWidth;e.classList.add('lista')}e._l=l;e._m=m}
function pintaMano(){const m=jugador()||foco(0);N.atk.forEach((e,i)=>pintaAtaque(e,m,i,true));
 const z=JUG.zArm&&m&&puedeZ(m)?opcionesZ(m).map(o=>o.i):[];N.atk.forEach((e,i)=>clase(e,'zop',z.includes(i)));
 for(const b of[megaBtn,zBtn,teraBtn,dmxBtn])if(b&&b.parentNode!==N.tr)N.tr.append(b);
 const k=String([...N.tr.children].filter(b=>b.classList.contains('on')).length);if(N.tr.dataset.n!==k)N.tr.dataset.n=k;
 clase(N.cam,'apag',!libres(0).length)}
function pintaAuto(){for(const s of[0,1]){const m=foco(s);N.ren[s].forEach((e,i)=>pintaAtaque(e,m,i,false))}texto(N.vel,'x'+String(spd).replace('.',','))}

// ---------- Banquillo ----------
function pintaBanco(){const L=libres(0),ko=JUG.koT!=null||!activo0(),m=activo0(),no=ko||!m?true:puedeCambiar(m);clase(N.banco,'no',no!==true);
 html(N.banco,`<div class="cb-tit"><span>${ko?'¡Elige quién entra!':'¿Quién entra?'}</span>${ko?'<span class="cb-cta"><i></i></span>':`<button class="rel azul" data-x="1" aria-label="Cerrar">${Pixel.x}</button>`}</div><div class="cb-bq">${L.map(u=>{const f=u.vida?Math.max(0,u.vida.hp)/MH(u.t):1,p={t:u.t,hp:1,max:1},c=cara(p,f<.25?'apuro':'normal')||{src:TY[u.t].img},E=u.vida&&u.vida.ail&&EST[u.vida.ail.k];
  return`<button class="rel cb-re" data-u="${team[0].indexOf(u)}"><img alt="" src="${c.src}"><span><b>${nombreDe(p)}</b><i style="--q:${f.toFixed(2)};--v:${f<.2?'#ff6a5e':f<.5?'#ffd447':'#5be36a'}"></i></span>${E?`<em style="background:${E.c}">${E.tag}</em>`:''}</button>`}).join('')||'<span>No queda nadie</span>'}</div>`);
 const c=N.banco.querySelector('.cb-cta');if(c)pon(c,'--q',JUG.koT==null?1:Math.max(0,1-(T-JUG.koT)/MANUAL_CFG.eleccion).toFixed(2));
 for(const b of N.banco.querySelectorAll('.cb-re b'))if(!b._a){b._a=1;b.style.fontSize=talla(b.textContent,b.clientWidth,[22,20,18,16,14,12])+'px'}}

// ---------- Cada 120 ms ----------
const enEscena=()=>{const A=MEGA_ANIM;return!!A&&mons.includes(A.m)&&A.t<A.dur-(A.propia?.05:.35)};
function pinta(){if(!on||!N)return;
 if(campo!==combate){combate=campo;ult[0]=[];ult[1]=[];elegido=[0,0];cola=logs.length?[limpia(logs[0])]:[];tLcd=0;fijo='';huye=0;N.car._k=null;N.r.classList.remove('cb-abre');void N.marc.offsetWidth;N.r.classList.add('cb-abre')}
 const B=$('#ban'),p=over&&B.style.display!=='none'&&B.querySelector('button')?'fin':paused&&!over?'pausa':!modoManual?'auto':JUG.menu&&!over?'banco':'mano';
 if(G.dataset.pant!==p){G.dataset.pant=p;for(const L of N.ren)for(const e of L)e._v=null;for(const e of N.atk)e._v=null}
 for(const s of[0,1])en(s);pintaMarcador();pintaLcd();({fin:pintaFin,pausa:pintaMenu,auto:pintaAuto,banco:pintaBanco,mano:pintaMano})[p]();if(gir)aparta(p)}
// Girado: si un Pokémon queda debajo de los mandos, se transparentan
function aparta(p){const L=p==='mano'?[N.izq,N.der]:p==='auto'?N.aut:[];visto.dx=p==='mano'?34:0;
 const w=cv.clientWidth,k=w/W,x0=(w-G.clientWidth)/2,y0=(cv.clientHeight-G.clientHeight)/2;
 L.forEach(e=>{const b=e.getBoundingClientRect(),c=[b.left,b.top,b.right,b.bottom];clase(e,'tras',!enEscena()&&mons.some(m=>{if(m.dead)return false;const P=TRF.posPant(m),x=P.x*k-x0,y=P.y*k-y0,r=30*CAM.z*k*(m.dmxK||1);return x+r*.6>c[0]&&x-r*.6<c[2]&&y+r>c[1]&&y-r<c[3]}))})}
// Antes de dibujar: qué parte del lienzo se ve. En una escena de transformación, entero (la escena usa las cuatro esquinas)
{const d0=draw;draw=function(){if(on){const e=enEscena();if(e!==esc){esc=e;clase(CU,'cb-esc',e)}Object.assign(VISOR,e?ENTERO:visto)}return d0.apply(this,arguments)}}

// ---------- Letra del campo: la del juego y más grande (en vertical el campo mide la mitad que en el ordenador) ----------
{const P=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font'),V=new Map();
 Object.defineProperty(cx,'font',{configurable:true,get(){return P.get.call(this)},set(v){if(!on)return P.set.call(this,v);const k=(gir?'h':'v')+v;let f=V.get(k);
  if(!f){const m=/([\d.]+)px/.exec(v),n=m?+m[1]:0;f=n?(n*(n<20&&!gir?1.8:1.36)).toFixed(1)+'px "Jersey 10",system-ui,sans-serif':v;if(V.size>400)V.clear();V.set(k,f)}P.set.call(this,f)}})}

revisa();
return{get on(){return on},get vertical(){return on&&!gir},pinta,avisa}})();
