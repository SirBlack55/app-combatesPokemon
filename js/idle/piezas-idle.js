// PIEZAS DEL CUADERNO DE VIAJE (modo Idle): iconos en píxel, sellos, fotos, botones, cinta y ventanas. Devuelven HTML; los estilos están en css/idle.css.
//  · PiezasIdle.ic('album',2) un icono (si no está aquí, lo busca en los de los demás modos) · PiezasIdle.sello('ruta1',2) el sello de una zona (docs/dibujos/sellos.py)
//  · PiezasIdle.cara(25) la foto pequeña de un Pokémon (emo:'Happy' = contento) · PiezasIdle.spr(25) su dibujo de los juegos (c:'sombra' = solo la silueta) · PiezasIdle.cosa('exp') un objeto de la tienda
//  · PiezasIdle.btn(acción,dato,texto,clase) un botón: js/modos/idle.js decide qué hace cada acción · ventana, pregunta y avisa: ver js/inicio/ventanas.js
// Va DESPUÉS de js/aventura/piezas-av.js y de sellos-datos.js.
const PiezasIdle=(()=>{
const PAL={k:'#1f2b1c',w:'#fffdf4',W:'#d6d0bb',r:'#e5485d',R:'#a82a48',b:'#4d9df2',B:'#2a63b5',y:'#ffcb3d',Y:'#d98b1f',g:'#6fd65a',G:'#36923f',o:'#f2a25a',O:'#b8642a',c:'#8fe0f7',C:'#3aa6d0',p:'#f59cc8',P:'#c04d8e',v:'#b78be2',V:'#7449a6',s:'#c3ccc4',S:'#87938a',n:'#8a5e3e',N:'#5f3d2a'};
const DIB={
ruta:`......kkk.......
 ......knk.......
 .kkkkkknkkkkk...
 .kgggggggggggk..
 .kgwwgwwgwwgggk.
 .kgwwgwwgwwggggk
 .kGGGGGGGGGGGGk.
 .kkkkkknkkkkkk..
 ......knk.......
 ...kkkknkkkkkkk.
 ..kyyyyyyyyyyyk.
 .kyyywwywwywwyk.
 kyyyywwywwywwyk.
 .kYYYYYYYYYYYYk.
 ..kkkkknkkkkkkk.
 ......kNk.......`,
album:`.kkkkkkkkkkkkkk.
 koooOoooooooooOk
 koooOoooooooooOk
 koooOoookkkoooOk
 koooOookrrrkooOk
 koooOokrrwrrkoOk
 koooOokrrrrrkoOk
 koooOokkkwkkkoOk
 koooOokwwwwwkoOk
 koooOookwwwkooOk
 koooOoookkkoooOk
 koooOoooooooooOk
 kOOOOOOOOOOOOOOk
 kwwwwwwwwwwwwwWk
 kWWWWWWWWWWWWWWk
 .kkkkkkkkkkkkkk.`,
tienda:`....kkkkkkk.....
 ...kv.....vk....
 ...kv.....vk....
 .kkkvkkkkkvkkk..
 .kvvvvvvvvvvvVk.
 .kvvvvvvvvvvvVk.
 .kvvwwwvvvvvvVk.
 .kvvwvvwvwwwvVk.
 .kvvwwwvvwvwvVk.
 .kvvwvvvvwwwvVk.
 .kvvwvvvvwvvvVk.
 .kvvvvvvvwvvvVk.
 .kvvvvvvvvvvvVk.
 .kVVVVVVVVVVVVk.
 ..kkkkkkkkkkkk..`,
espadas:`kkk.........kkk
 kwwk.......kwwk
 kwwwk.....kwwwk
 .kwwWk...kWwwk.
 ..kwwWk.kWwwk..
 ...kwwWkWwwk...
 ....kwwWwwk....
 .kk..kwwwk..kk.
 .kykkWwwwWkkyk.
 ..kykWk.kWkyk..
 ...kyk...kyk...
 ..kkkyk.kykkk..
 .knnkkk.kkknnk.
 .knnk.....knnk.
 ..kk.......kk..`,
copa:`..kkkkkkkkkkk..
 .kyyyyyyyyyyYk.
 kkywyyyyyyyyYkk
 kykywyyyyyyYkyk
 kykywyyyyyyYkyk
 kykkywyyyyYkkyk
 .kkkkyyyyyYkkk.
 ....kyyyyYk....
 .....kyyYk.....
 ......kyk......
 ......kyk......
 ....kkkykkk....
 ...knnnnnNNk...
 ...knnnnnNNk...
 ...kkkkkkkkk...`,
luna:`.....kkkkk.....
 ...kkyyyykk....
 ..kyyyykk......
 .kyyywk........
 .kyyyk.........
 kyyyk......k...
 kyywk.....kwk..
 kyyyk....kwwwk.
 kyyyk.....kwk..
 kyyyyk.....k...
 .kyywyk........
 .kyyyyyk...kk..
 ..kyyyyyykkYk..
 ...kkyyyyYkk...
 .....kkkkk.....`,
diario:`..kkkkkkkkkkk..
 .kgggggggggggk.
 kwkwwwwwwwwwGk.
 .kgwkkkkkkkwGk.
 kwkwwwwwwwwwGk.
 .kgwkkkkkwwwGk.
 kwkwwwwwwwwwGk.
 .kgwkkkkkkkwGk.
 kwkwwwwwwwwwGk.
 .kgwkkkkwwwwGk.
 kwkwwwwwwwwwGk.
 .kgwwwwwwwwwGk.
 kwkGGGGGGGGGGk.
 .kkkkkkkkkkkkk.`,
pin:`...kkkk...
 ..krrrRk..
 ..krwrRk..
 ..krrrRk..
 ...krRk...
 .kkrrrRkk.
 krrrrrrRRk
 .kkkkkkkk.
 ....kk....
 ....kk....
 ....k.....`,
exp:`..kkkkkkkkkkkk..
 .kbbbbbbbbbbbBk.
 .kbkkkkkkkkkbBk.
 .kbkcccyccckbBk.
 .kbkccyyycckbBk.
 .kbkyyyyyyykbBk.
 .kbkcyyyyyckbBk.
 .kbkcyycyyckbBk.
 .kbkkkkkkkkkbBk.
 .kbbbbbbbbbbbBk.
 .kbrrbbbbwwwbBk.
 .kbrrbbbbwwwbBk.
 .kBBBBBBBBBBBBk.
 ..kkkkkkkkkkkk..`,
mon:`....kkkkkkk....
 ..kkrr...rrkk..
 .krrk.....krrk.
 .krk.......krk.
 .krrk.kkk.krrk.
 ..krrkyyykrrk..
 ...kkyyyyykk...
 ..kyyywwwyyYk..
 ..kyywyyyyyYk..
 .kyyywyyyyyyYk.
 .kyyywyyyyyyYk.
 ..kyywyyyyyYk..
 ..kyyywwwyyYk..
 ...kkYYYYYkk...
 .....kkkkk.....`,
cura:`.....kkkkk.....
 .....kSSSk.....
 .kkkkkkkkkkkkk.
 kwwwwwwwwwwwwWk
 kwwwwwwwwwwwwWk
 kwwwrr.wrrwwwWk
 kwwrrrrrrrrwwWk
 kwwrrrrrrrrwwWk
 kwwwrrrrrrwwwWk
 kwwwwrrrrwwwwWk
 kwwwwwrrwwwwwWk
 kwwwwwwwwwwwwWk
 kWWWWWWWWWWWWWk
 .kkkkkkkkkkkkk.`,
guar:`.....kkkkk.....
 ...kkwwwwwkk...
 ..kwwwwwgggwk..
 .kwwwwwwggggwk.
 .kwggwwwgggwWk.
 kwggggwwwwwwwWk
 kwggggwwwwwwwWk
 kwwggwwwwggwwWk
 kwwwwwwwggggwWk
 kwwwwwwwggggwWk
 .kwwggwwwggwWk.
 .kwwggwwwwwwWk.
 ..kkWwwwwwWkk..
 ....kkkkkkk....`,
iris:`.......k.......
 ......kwk......
 ......kyk......
 .....kyyyk.....
 kkkkkkyyykkkkkk
 krrrooyyyggbbvk
 .krroowwwggbvk.
 ..kroowwwggbk..
 ..kooyywggbbk..
 .krooyygggbbvk.
 .kroyykkkgbbvk.
 kroykk...kkbbvk
 kkk.........kkk`,
mt:`.....kkkkk.....
 ...kkbaaaakk...
 ..kbbaaaaaack..
 .kbbaaaaaaacck.
 .kbaaaaaaaaack.
 kbaaaakkkaaaack
 kaaaakwwwkaaaak
 kaaaakw.wkaaaak
 kaaaakwwwkaaaak
 kcaaaakkkaaaabk
 .kcaaaaaaaaabk.
 .kccaaaaaaabbk.
 ..kcaaaaaabbk..
 ...kkaaaabkk...
 .....kkkkk.....`,
mega:`....kkkkk....
 ..kkwwbbbkk..
 .kwwbbbbaaak.
 .kwbbyybaaak.
 kwbbykkybaack
 kbbbykkkybaak
 kbbaaykkyaaak
 kbaaaykkkyack
 kaaaaaykkyack
 .kaaaayyaaak.
 .kcaaaaaacck.
 ..kkcccccck..
 ....kkkkk....`,
sobre:`kkkkkkkkkkkkkkk
 kwwwwwwwwwwwwWk
 kkwwwwwwwwwwWkk
 kwkwwwwwwwwWkWk
 kwwkwwwwwwWkwWk
 kwwwkkrrkkkwwWk
 kwwwwwrrrwwwwWk
 kwwwwwwrwwwwwWk
 kwwwwwwwwwwwwWk
 kWWWWWWWWWWWWWk
 kkkkkkkkkkkkkkk`};
const esc=PiezasMD.esc,suena=PiezasMD.suena,ic=(k,z=2)=>DIB[k]?Pixel.dib(DIB[k],PAL,z):PiezasAV.ic(k,z);
// Dibujos de fondo que usa el CSS: la tela de la tapa, el papel cuadriculado (claro y oscuro), las anillas y las huellas del progreso
function fondos(){
 const L=Pixel.lienzo,hue=(g,x,y,c)=>{g.fillStyle=c;for(const[a,b,w,h]of[[2,0,2,2],[7,0,2,2],[0,2,2,2],[9,2,2,2],[4,2,3,1],[3,3,5,1],[2,4,7,3],[3,7,2,1],[6,7,2,1]])g.fillRect(x+a,y+b,w,h)};
 const anilla=(w,h,F)=>L(w,h,g=>F.forEach((f,y)=>[...f].forEach((c,x)=>{const C={k:PAL.k,w:'#ffffff',s:'#c3ccc4',d:'#7c8a80',h:'#2c3a29'}[c];if(C){g.fillStyle=C;g.fillRect(x,y,1,1)}})));
 const pauta=(p,l)=>L(8,8,g=>{g.fillStyle=p;g.fillRect(0,0,8,8);g.fillStyle=l;g.fillRect(0,7,8,1);g.fillRect(7,0,1,8)});
 return{'--tela':L(16,16,g=>{g.fillStyle='#37772a';g.fillRect(0,0,16,16);g.fillStyle='#3d812f';for(let y=0;y<16;y+=4)for(let x=(y/4%2)*2;x<16;x+=4)g.fillRect(x,y,2,1);g.fillStyle='#326d26';for(let y=2;y<16;y+=4)for(let x=(y/4%2|0)*2+1;x<16;x+=4)g.fillRect(x,y,2,1)}),
  '--pauta':pauta('#fbf8ec','#e6ece0'),'--pautaN':pauta('#27333c','#303e48'),
  '--anH':anilla(12,11,['....kkkk....','...kwsdk....','...kwsdk....','...kwsdk....','...kwsdk....','...kwsdk....','..hkwsdkh...','..hhwsdhh...','..hhhhhhh...','...hhhhh....','............']),
  '--anV':anilla(20,12,['....................','.hhh............hhh.','hhhkkkkkkkkkkkkkkhhh','hhkwwwwwwwwwwwwwwkhh','hhkssssssssssssssk.h','hhkddddddddddddddkhh','hhhkkkkkkkkkkkkkkhhh','.hhh............hhh.','....................','....................','....................','....................']),
  '--mata':L(30,30,g=>{g.fillStyle='rgba(168,42,72,.8)';for(let y=0;y<30;y++)for(let x=0;x<30;x++){const d=Math.hypot(x-14.5,y-14.5);if(d<14.6&&d>12.9||d<10.4&&d>9.3)g.fillRect(x,y,1,1)}const h=['..xxxx..','.xxxxxx.','xxxxxxxx','xxx..xxx','xxx..xxx','........','.xxxxxx.','..xxxx..'];h.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='x')g.fillRect(x+11,y+11,1,1)}));for(const x of[14,15])for(const y of[2,27])g.fillRect(x,y-(y>9?0:0),1,1)}),
  '--hu0':L(14,8,g=>hue(g,1,0,'rgba(60,40,10,.20)')),'--hu1':L(14,8,g=>hue(g,1,0,'#7a4a1c'))}}
// ---------- Sellos ----------
const IDS=SELLOS.ids.split(' ');
const sello=(id,z=2,c='')=>{const i=Math.max(0,IDS.indexOf(id));return`<i class="id-se ${c}" style="--x:${i%SELLOS.col};--y:${i/SELLOS.col|0};--z:${z}"></i>`};
// ---------- Pokémon ----------
const E=KANTO_ESP,foto=(e,emo='Normal')=>{const R=emo!=='Normal'&&typeof Retratos!=='undefined'&&Retratos.de(e);return R?Retratos.url(R,'gana'):SpritesMD.retrato(e)};   // contento: el gesto que tenga (js/datos/retratos.js)
// La cara, en su foto. t = lado en píxeles de pantalla (80 entera; menos, recortada) · o.emo:'Happy' contento · o.sh shiny · o.no todavía no es tuyo
const cara=(e,t=80,o={})=>`<span class="id-ca${o.no?' no':''}${o.c?' '+o.c:''}" style="--t:${t}px"><img alt="" src="${foto(e,o.emo)}" ${o.ya?'':'loading="lazy"'} draggable="false" onerror="this.onerror=null;this.src='${SPR+e}.png'">${o.sh?brillo:''}</span>`;
const brillo='<svg class="id-sh" aria-hidden="true" width="18" height="18" viewBox="0 0 9 9" shape-rendering="crispEdges"><path fill="#1f2b1c" d="M3 0h3v3h3v3h-3v3h-3v-3h-3v-3h3z"/><path fill="#ffe25a" d="M4 1h1v3h3v1h-3v3h-1v-3h-3v-1h3z"/></svg>';
const spr=(e,o={})=>`<img class="id-spr ${o.c||''}" src="${SPR}${o.sh?'shiny/':''}${e}.png" alt="${o.mudo?'':E[e].n}" width="96" height="96" draggable="false"${o.ya?'':' loading="lazy"'}>`;
const tipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="id-ty" style="--a:${T[0]};--c:${T[2]}">${NT[t]}</span>`};
const estrellas=(n,z=2)=>`<span class="id-est" role="img" aria-label="${n} de 5 estrellas">${[1,2,3,4,5].map(i=>Pixel.ic('estrella',i<=n?'#f2a71b':'rgba(90,110,90,.28)',z)).join('')}</span>`;
// ---------- Objetos de la tienda ----------
const disco=(k,t,z)=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return Pixel.dib(DIB[k],{...PAL,a:T[0],b:T[1],c:T[2],y:'#fff3c8'},z)};
const BOLAS=['poke0','super0','ultra0','ultra0','ultra0'];
const cosa=(k,z=2)=>({exp:()=>ic('exp',z),mon:()=>ic('mon',z),cura:()=>ic('cura',z),guar:()=>ic('guar',z),iris:()=>ic('iris',z)}[k]||(()=>Piezas.obj(k,z)))();
const caramelo=(z=1)=>Piezas.obj('caramelo-m',z);
const medalla=(l,z=2,si=true)=>PiezasAV.medalla(l.medalla,z,si);
// ---------- Botones y demás ----------
const btn=(a,x,t,c='verde',m='')=>`<button class="rel ${c}" data-a="${a}"${x!==''&&x!=null?` data-x="${x}"`:''}${m}>${t}</button>`;
const enl=(a,x,t,c='')=>`<button class="id-enl ${c}" data-a="${a}"${x!==''&&x!=null?` data-x="${x}"`:''}>${t}</button>`;
const barra=(f,c='',t='')=>`<i class="id-ba ${c}"${t?` role="img" aria-label="${t}"`:''} style="--q:${Math.max(0,Math.min(1,f||0)).toFixed(4)}"></i>`;
const cinta=(t,s='',c='')=>`<h4 class="id-cin ${c}"><span>${t}</span>${s?`<small>${s}</small>`:''}</h4>`;
const V=Ventanas(()=>document.getElementById('mm-idle'),'id');
return{PAL,esc,suena,ic,fondos,sello,cara,spr,tipo,estrellas,disco,cosa,caramelo,medalla,BOLAS,btn,enl,barra,cinta,brillo,foto,persona:PiezasAV.persona,dice:PiezasAV.dice,pieza:PiezasAV.cosa,genero:PiezasAV.genero,
 ventana:V.ventana,pregunta:V.pregunta,avisa:V.avisa,cierraVentanas:V.cierraTodas,hayVentana:()=>V.abierta};
})();
