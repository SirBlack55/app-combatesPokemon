// PIEZAS DE LAS PANTALLAS DEL GACHA: iconos en píxel, objetos, cartas, carteles, premios y ventanas. Devuelven HTML; los estilos están en css/gacha.css.
//  · Piezas.ic('caja',2) un icono · Piezas.obj('fire-stone') un objeto del inventario · Piezas.premios({pokecoin:3}) una lista de premios
//  · Piezas.carta(carta,{k:'carta:p1'}) una carta con su marco según la rareza · Piezas.cartel({t,s,ids}) un cartel con Pokémon grandes
//  · await Piezas.ventana({t:'Título',h:'<p>…</p>',b:[['no','Cancelar'],['si','Sí','oro']]}) una ventana: devuelve lo que se pulsa ('' si se cierra)
//  · Lo que se puede tocar lleva data-k="acción:dato": quien dibuja la pantalla decide qué hace.
// Los iconos están escritos con letras (PAL dice el color de cada una). Los objetos, en img/gacha/objetos.png (30 × 30 cada uno, 8 por fila, en el orden de HOJA).
const Piezas=(()=>{
const{dib,mez,TONO,x:EQUIS}=Pixel,PAL={k:'#1d1530',r:'#e5485d',R:'#a82a48',w:'#fff6de',W:'#d9cba6',b:'#4d9df2',B:'#2a63b5',y:'#ffcb3d',Y:'#d98b1f',g:'#5fd96a',G:'#33934c',p:'#f078b4',P:'#b8427f',o:'#ffb06a',O:'#c9702c',c:'#6fd6f2',v:'#a573f2',V:'#7443c4',l:'#c4a6ff',s:'#b9c2e6',S:'#8690c0'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DIB={
inicio:`.......kk.......
 ......krrk......
 .....krrRRk.....
 ....krrrRRRk....
 ...krrrrRRRRk...
 ..krrrrrRRRRRk..
 .krrrrrrRRRRRRk.
 kkkkkkkkkkkkkkkk
 ..kwwwwwwwwwwk..
 ..kwbbwwwyyywk..
 ..kwbbwwwyYywk..
 ..kwwwwwwyyYwk..
 ..kwwwwwwyyywk..
 ..kkkkkkkkkkkk..`,
maquina:`....kkkkkkkk....
 ...kyyyyyyyyk...
 ...kyYYYYYYyk...
 .kkkkkkkkkkkkkk.
 .krrrrrrrrrrrRk.
 .krkkkkkkkkkkRk.
 .krkbbbbbbbbkRk.
 .krkbbbppbbbkRk.
 .krkbggppoobkRk.
 .krkggccooggkRk.
 .krkkkkkkkkkkRk.
 .krrrrrrrrrrrRk.
 .krywwyrrkkkkRk.
 .krywwyrrkkkkRk.
 .krrrrrrrrrrrRk.
 .kkkkkkkkkkkkkk.`,
caja:`......kkkkkkkkk.
 ......kllllllllk
 ...kkkkkkkkklllk
 ...kvvvvvvvvklllk
 ...kvvvvvvvvVkllk
 kkkkkkkkkkvvVkllk
 kwwwwwwwwkvvVkllk
 kwwwwyywwWkvVkllk
 kwwwyyyywWkvVkkk.
 kwyyyyyyyWkvVk...
 kwwyyyyywWkkkk...
 kwwyywyywWk......
 kwwywwwywWk......
 kWWWWWWWWWk......
 kkkkkkkkkkk......`,
eventos:`kkk..........kkk
 kwwk........kwwk
 kwwwk......kwwwk
 .kwwWk....kWwwk.
 ..kwwWk..kWwwk..
 ...kwwWkkWwwk...
 ....kwwWWwwk....
 .....kwwwwk.....
 .....kwwwwk.....
 .kk.kWwwwwWk.kk.
 .kokkwwkkwwkkok.
 ..kokWk..kWkok..
 ...kok....kok...
 ..kokkk..kkkok..
 .kok...kk...kok.
 .kk..........kk.`,
misiones:`..kkkkkkkkkkkk..
 .kyyyyyyyyyyyyk.
 .kyYYYYYYYYYYyk.
 kkyYwwwwwwwwYykk
 kyyYwkkkwwgwYyyk
 kyyYwwwwwggwYyyk
 kkyYwkkwgggwYykk
 .kyYwwwggggwYyk.
 .kyYwkkwggwwYyk.
 kkyYwwwwwwwwYykk
 kyyYwkkkkkwwYyyk
 kyyYwwwwwwwwYyyk
 kkyYYYYYYYYYYykk
 .kyyyyyyyyyyyyk.
 ..kkkkkkkkkkkk..`,
fiesta:`....kkk..kkk....
 ...krrrkkrrrk...
 ...krkkrrkkrk...
 ....krrrrrrk....
 .kkkkkkkkkkkkkk.
 .kpppppyypppppk.
 .kPPPPPyyPPPPPk.
 .kkkkkkkkkkkkkk.
 ..kppppyyppppk..
 ..kppppyyppppk..
 ..kppppyyppPPk..
 ..kppppyyppPPk..
 ..kPPPPyyPPPPk..
 ..kkkkkkkkkkkk..`,
mochila:`.....kkkkkk.....
 ....kook.kook...
 ....kok...kok...
 ..kkkkkkkkkkkk..
 .kggggggggggggk.
 .kgGGGGGGGGGGgk.
 .kgGGGGkkGGGGgk.
 .kkkkkkyykkkkkk.
 .kgggggyygggggk.
 .kgkkkkkkkkkkgk.
 .kgkGGGGGGGGkgk.
 .kgkGGGGGGGGkgk.
 .kGkkkkkkkkkkGk.
 .kGGGGGGGGGGGGk.
 ..kkkkkkkkkkkk..`,
tienda:`.kkkkkkkkkkkkkk.
 krrwwrrwwrrwwrrk
 krrwwrrwwrrwwrrk
 krrwwrrwwrrwwrrk
 kRRWWRRWWRRWWRRk
 .kRkkWkkRkkWkkRk
 ..kkkkkkkkkkkk..
 ..kccccccccccck.
 ..kckkkkkcyyyck.
 ..kckbbbkcyYyck.
 ..kckbbbkcyyYck.
 ..kckkkkkcyyyck.
 ..kccccccyyyyck.
 ..kkkkkkkkkkkkk.`,
disco:`kkkkkkkkkkkkkk..
 kbbkwwwwwwkbbbk.
 kbbkwwwkkwkbbbbk
 kbbkwwwkkwkbbBBk
 kbbkwwwwwwkbbBBk
 kbbkkkkkkkkbbBBk
 kbbbbbbbbbbbbBBk
 kbkkkkkkkkkkkbBk
 kbkwwwwwwwwwkbBk
 kbkwssssssswkbBk
 kbkwwwwwwwwwkbBk
 kbkwsssssswwkbBk
 kbkwwwwwwwwwkBBk
 kkkkkkkkkkkkkkkk`,
datos:`.kkkkkkkkkkkkk.
 .kwwwwwwwwwwwk.
 .kwkkkwwwwwwwk.
 .kwkykwkkkkkwk.
 .kwkkkwwwwwwwk.
 .kwwwwwkkkkkwk.
 .kwkkkkkkkkkwk.
 .kwwwwwwwwwwwk.
 .kwkkkkkkkkkwk.
 .kwwwwwwwwwwwk.
 .kwkkkkkkwwwwk.
 .kwwwwwwwwwwwk.
 .kkkkkkkkkkkkk.`,
ataques:`.....kkkkkkk...
 ....kyyyyyyk...
 ....kyyyyyk....
 ...kyyyyyk.....
 ...kyyyykkkkk..
 ..kyyyyyyyyyk..
 ..kkkkyyyyyk...
 .....kyyyyk....
 .....kyyyk.....
 ....kyyyk......
 ....kyyk.......
 ...kyyk........
 ...kkk.........`,
entrenar:`.kk.........kk.
 kbbk.......kbbk
 kbbkk.....kkbbk
 kbbkbk...kbkbbk
 kbbkbkkkkkbkbbk
 kbbkbwwwwwbkbbk
 kbbkbsssssbkbbk
 kbbkbkkkkkbkbbk
 kbbkbk...kbkbbk
 kbbkk.....kkbbk
 kbbk.......kbbk
 .kk.........kk.`,
fusion:`.......k.......
 ......kyk......
 .kkk..kyk..kkk.
 krrrk.kyk.kbbbk
 krrrrkkykkbbbbk
 krwrrrkykbbwbbk
 krrrrrpppbbbbbk
 krrrrpppppbbbbk
 krrrrrpppbbbbbk
 krrrrrkykbbbbbk
 .krrrkkykkbbbk.
 ..kkk.kyk.kkk..
 ......kyk......
 .......k.......`,
evolucion:`......kk.......
 .....kggk......
 ....kggggk.....
 ...kggggggk....
 ..kggggggggk...
 .kkkkggggkkkk..
 ....kggggk.....
 ....kggggk.kk..
 ....kGGGGkkggk.
 ....kkkkkkggggk
 ...kgggk.kkggkk
 ...kgggk..kggk.
 ...kGGGk..kGGk.
 ...kkkkk..kkkk.`,
candado:`...kkkkk...
 ..kwwwwwk..
 .kwkkkkkwk.
 .kwk...kwk.
 .kwk...kwk.
 kkkkkkkkkkk
 kyyyyyyyyyk
 kyyykkkyyyk
 kyyykkkyyYk
 kyyyykyyyYk
 kyyyyyyyYYk
 kkkkkkkkkkk`,
abierto:`......kkkkk
 .....kwwwwk
 ....kwkkkwk
 ....kwk.kwk
 ....kkk.kwk
 kkkkkkkkkk.
 kssssssssk.
 ksskkkkssk.
 ksskkkssSk.
 ksssskssSk.
 ksssssSSSk.
 kkkkkkkkkk.`,
compa:`.kkk...kkk.
 krrrk.krrrk
 krwrrkrrrrk
 krwrrrrrrrk
 krrrrrrrrRk
 krrrrrrrrRk
 .krrrrrrRk.
 ..krrrrRk..
 ...krrRk...
 ....kRk....
 .....k.....`,
moneda:`...kkkkkk...
 .kkyyyyyykk.
 .kyrrrrrrYk.
 kyrrrrrrrrYk
 kyrrrkkrrrYk
 kykkkwwkkkYk
 kykkkwwkkkYk
 kywwwkkwwwYk
 kywwwwwwwsYk
 .kywwwwwsYk.
 .kkYYYYYYkk.
 ...kkkkkk...`,
reloj:`kkkkkkkkk
 kyyyyyyyk
 .kwwwwwk.
 .kwoookk.
 ..kwowk..
 ...kok...
 ..kwwwk..
 .kwwowwk.
 .kwoookk.
 kyyyyyyyk
 kkkkkkkkk`,
escudo:`kkkkkkkkkkk
 kyyyyyYYYYk
 kybbbbBBBYk
 kybbwwwBBYk
 kybwwwwwBYk
 kybbwwwBBYk
 kybbwBwBBYk
 .kybbbBBYk.
 .kybbbBBYk.
 ..kybbBYk..
 ...kybYk...
 ....kkk....`,
regalo:`.kkk.kkk.
 krrrkrrrk
 krkrrrkrk
 kkkkkkkkk
 kppyyyppk
 kppyyyppk
 kkkkkkkkk
 kppyyyppk
 kppyyyPPk
 kPPyyyPPk
 kkkkkkkkk`,
fisico:`..kkkkkkk.
 .kookokook
 kookokokok
 kookokokok
 kookookokk
 kkkooooook
 kooooooook
 koooooookk
 .koooooOk.
 ..kkkkkk..`,
especial:`.....kk....
 ....kcck...
 ....kcck...
 .kkkcccckk.
 kcccwwccck.
 .kccwwcck..
 ..kcccck...
 .kcckkcck..
 .kck..kck..
 .kk....kk..`,
artillero:`...kkkkk...
 .kkrrrrrkk.
 .krrkkkrrk.
 krrkwkwkrrk
 krkwwkwwkrk
 krkkkrkkkrk
 krkwwkwwkrk
 krrkwkwkrrk
 .krrkkkrrk.
 .kkrrrrrkk.
 ...kkkkk...`,
asaltante:`.......kkk.
 ......kyyk.
 .kkk.kyyk..
 ..kkkyykkk.
 kkk.kyyyyk.
 ..kkkkyyk..
 .....kyyk..
 ....kyyk...
 ...kyyk....
 ...kkk.....`,
macho:`..xxx
...xx
.xx.x
x..x.
x..x.
.xx..`,
hembra:`.xxx.
x...x
x...x
.xxx.
..x..
.xxx.
..x..`,
compaV:`.xxx...xxx.
xxxxx.xxxxx
xxxxxxxxxxx
xxxxxxxxxxx
xxxxxxxxxxx
.xxxxxxxxx.
..xxxxxxx..
...xxxxx...
....xxx....
.....x.....`,
est:`...x...
..xxx..
xxxxxxx
.xxxxx.
.xx.xx.
xx...xx`,
si:`......xx
.....xxx
xx..xxx.
xxxxxx..
.xxxx...
..xx....`,
no:`xx..xx
xxxxxx
.xxxx.
.xxxx.
xxxxxx
xx..xx`,
flecha:`....xx....
....xxxx..
xxxxxxxxxx
xxxxxxxxxx
....xxxx..
....xx....`};
const hechos={},ic=(n,z=2)=>hechos[n+z]=hechos[n+z]||dib(DIB[n],PAL,z),uno=(n,c,z=2)=>hechos[n+z+c]=hechos[n+z+c]||dib(DIB[n],{x:c},z);
const GEN_={M:['macho','#5fb8ff','Macho'],F:['hembra','#ff86b8','Hembra']},genero=(g,z=2)=>GEN_[g]?uno(GEN_[g][0],GEN_[g][1],z):'';

// ---------- Colores ----------
const tono=t=>{const T=TONO[t]||TONO.normal;return`--a:${T[0]};--b:${T[1]};--c:${T[2]};--d:${T[3]}`};
const tipo=t=>`<span class="gc-ty" style="${tono(t)}">${NT[t]||t}</span>`,rareza=r=>`<em class="gc-ra gc-${r}">${r}</em>`;

// ---------- Objetos ----------
const HOJA='leaf-stone ice-stone fire-stone water-stone thunder-stone moon-stone sun-stone shiny-stone dusk-stone dawn-stone cable-link corona-iman corona-roca kings-rock metal-coat protector dragon-scale up-grade dubious-disc electirizer magmarizer reaper-cloth deep-sea-tooth deep-sea-scale sachet whipped-dream caramelo-s caramelo-m caramelo-l caramelo-xl black-augurite tart-apple sweet-apple syrupy-apple metal-alloy auspicious-armor malicious-armor'.split(' ');
const web=k=>{const g=/^gem-(.+)$/.exec(k);return SPR.replace(/pokemon\/$/,'items/')+(g?TNR[g[1]]+'-gem':/ium-z$/.test(k)?k+'--bag':k)+'.png'};
// z = 1: 30 píxeles de lado; 2: el doble. La Pokécoin, en pequeño, es un icono; en grande, su dibujo de 50 píxeles
function obj(k,z=1){if(k==='pokecoin')return z>1?`<img class="gc-px gc-pkc" alt="" src="${asset(POKECOIN_IMG)}" width="${25*z}" height="${25*z}">`:`<span class="gc-ob gc-mon">${ic('moneda')}</span>`;
 const i=HOJA.indexOf(k);if(i>=0)return`<i class="gc-ob" style="--x:${i%8};--y:${i>>3};--z:${z}"></i>`;
 const e=(OBJETOS[k]||[0,'?'])[1];return`<img class="gc-ob gc-web" alt="" src="${web(k)}" style="--z:${z}" onerror="this.outerHTML='<span class=&quot;gc-ob gc-emo&quot;>${e}</span>'">`}
const premios=(p,c='')=>`<span class="gc-prs ${c}">${Object.entries(p||{}).map(([k,n])=>`<span class="gc-pr" title="${esc(objetoNombre(k))}">${obj(k)}<b>${n}</b></span>`).join('')}</span>`;
const lista=p=>Object.entries(p).map(([k,n])=>n+' × '+objetoNombre(k)).join(', ');

// ---------- Cartas ----------
const estrellas=(n,z=2)=>uno('est','#ffcb3d',z).repeat(n||0);
// Los nombres largos van con la letra algo más pequeña donde la carta es estrecha: 1 = largo, 2 = larguísimo (css/gacha.css)
const largos={},lapiz=document.createElement('canvas').getContext('2d');
function largo(n){if(largos[n]!=null)return largos[n];lapiz.font='18px "Jersey 10"';const w=lapiz.measureText(n).width,l=w>76?2:w>67?1:0;if(!document.fonts||document.fonts.check('18px "Jersey 10"'))largos[n]=l;return l}
// o.k = qué pasa al tocarla · o.et = etiqueta de encima ('Nuevo') · o.c = clases de más · o.pie = lo que va debajo del nombre en vez de su nivel
function carta(c,o={}){const id=c.especieId,r=Cartas.rz(id),n=Cartas.nombre(id),e=o.k?'button':'div';
 return`<${e} class="gc-c gc-${r} ${o.c||''}"${o.k?` data-k="${o.k}"`:''} style="${tono(Cartas.tipos(id)[0])}" aria-label="${esc(n)}, ${r}${c.nivel?', nivel '+c.nivel:''}"><span class="f">${Equipos.cara(id)}</span><em>${r}</em>${GEN_[c.genero]?`<i class="g">${genero(c.genero)}</i>`:''}${c.arquetipo?`<i class="q" title="${esc(Cartas.nombreArq(c.arquetipo))}">${DIB[c.arquetipo]?ic(c.arquetipo):''}</i>`:''}${o.et?`<u>${o.et}</u>`:''}<b data-l="${largo(n)}">${esc(n)}</b><small>${o.pie!=null?o.pie:`Nv ${c.nivel}<span>${estrellas(c.estrellas,1)}</span>`}</small>${c.bloqueado?`<i class="b">${ic('candado',1)}</i>`:''}</${e}>`}
// Un Pokémon grande, con los pies en el suelo de su hueco
const grande=(id,c='')=>`<img class="gc-spr ${c}" alt="${esc(Cartas.nombre(id))}" src="${SPR+id}.png" data-id="${id}">`;
// Cartel: título en grande, dos o tres Pokémon y rayos del color del primero
function cartel(o){const T=o.tipo||(o.ids&&o.ids[0]?Cartas.tipos(o.ids[0])[0]:'psychic');
 return`<button class="gc-car ${o.c||''}" data-k="${o.k}" style="${tono(T)}"><i class="ra"></i><span class="ps">${(o.ids||[]).slice(0,3).map(id=>grande(id)).join('')}</span><span class="tx"><b>${esc(o.t)}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.cinta?`<em>${o.cinta}</em>`:''}${o.aviso?`<u>${o.aviso}</u>`:''}</button>`}
const barra=(v,m,c='')=>`<i class="gc-ba ${c}" style="--q:${Math.max(0,Math.min(1,m?v/m:0)).toFixed(4)}"></i>`;

// ---------- Ventanas y avisos ----------
const casa=()=>document.getElementById('mm-gacha')||document.body,abiertas=[];
function ventana({t='',h='',b=[['si','Vale','oro']],c='',alPoner,k}){return new Promise(ok=>{const foco=document.activeElement,V=document.createElement('div');V.className='gc-ven '+c;
 V.innerHTML=`<div class="gc-v" role="dialog" aria-modal="true" aria-label="${esc(t)}">${t?`<header><h3>${t}</h3><button class="rel rojo gc-b" data-v="" aria-label="Cerrar">${EQUIS}</button></header>`:''}<div class="gc-vq">${h}</div>${b.length?`<footer>${b.map(([v,n,cl])=>`<button class="rel ${cl||'azul'}" data-v="${v}">${n}</button>`).join('')}</footer>`:''}</div>`;
 const cierra=v=>{const i=abiertas.indexOf(W);if(i<0)return;abiertas.splice(i,1);V.remove();if(foco&&foco.isConnected)foco.focus({preventScroll:true});ok(v)},W={V,cierra};abiertas.push(W);
 V.onclick=e=>{if(e.target===V)return cierra('');const x=e.target.closest('button,[data-k]');if(!x||!V.contains(x))return;if(x.dataset.v!==undefined)return cierra(x.dataset.v);if(x.dataset.k&&k){const[a,...r]=x.dataset.k.split(':');if(k[a])k[a](r.join(':'),x,cierra)}};
 casa().append(V);if(alPoner)alPoner(V,cierra);const f=V.querySelector('footer .oro')||V.querySelector('footer button')||V.querySelector('header button');if(f&&foco&&foco.matches&&foco.matches(':focus-visible'))f.focus({preventScroll:true})})}
addEventListener('keydown',e=>{const W=abiertas[abiertas.length-1];if(!W||!W.V.isConnected||!W.V.offsetParent&&!W.V.clientWidth)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();W.cierra('')}
 else if(e.key==='Tab'){const B=[...W.V.querySelectorAll('button:not(:disabled),input,select')],i=B.indexOf(document.activeElement);if(B.length&&(e.shiftKey?i<=0:i===B.length-1||i<0)){e.preventDefault();B[e.shiftKey?B.length-1:0].focus()}}},true);
const pregunta=(t,h,si='Sí',c='oro')=>ventana({t,h:`<p>${h}</p>`,b:[['','Cancelar'],['si',si,c]]}).then(v=>v==='si');
let tA;function avisa(h,c=''){let A=casa().querySelector('.gc-avi');if(!A){A=document.createElement('div');A.setAttribute('role','status');casa().append(A)}clearTimeout(tA);A.className='gc-avi';void A.offsetWidth;A.innerHTML=h;A.className='gc-avi on '+c;tA=setTimeout(()=>{A.className='gc-avi'},Math.max(2400,A.textContent.length*62))}
const suena=(k,n)=>{try{if(Snd.activo('menus'))SFX[k](n)}catch(e){}};
return{esc,ic,uno,genero,tono,tipo,rareza,obj,premios,lista,carta,estrellas,grande,cartel,barra,ventana,pregunta,avisa,suena,get abierta(){return abiertas.length>0}};
})();
