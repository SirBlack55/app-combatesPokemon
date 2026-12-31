// PIEZAS DE LAS PANTALLAS de Mundo Misterioso: iconos en píxel, objetos, retratos, diálogos y ventanas. Devuelven HTML; los estilos están en css/mazmorra.css.
//  · PiezasMD.ic('mapa',2) un icono · PiezasMD.obj('manzana',2) un objeto, estado o trampa de img/mazmorras/objetos.png (HOJA dice el orden)
//  · PiezasMD.retrato(25,'Happy') la cara de un Pokémon · PiezasMD.dice(352,'¡Hola!') alguien del campamento hablando
//  · PiezasMD.medalla(GremioMD.rango(85),3) la medalla de un rango · PiezasMD.estrellas(3) la dificultad
//  · En el lienzo: PiezasMD.pinta(g,'manzana',x,y) lo dibuja centrado · PiezasMD.emoji('🛡️') cualquier emoji, pasado a píxeles
//  · ventana, pregunta y avisa: ver js/inicio/ventanas.js
const PiezasMD=(()=>{
const P={k:'#1d1530',r:'#e5485d',R:'#a82a48',w:'#fff6de',W:'#d9cba6',b:'#5f73e6',B:'#3646a8',y:'#ffcb3d',Y:'#d98b1f',g:'#5fd96a',G:'#33934c',o:'#e0a05c',O:'#a96c34',c:'#6fd6f2',l:'#c3ccff',s:'#b9c2e6',S:'#8690c0',x:'#ffffff'};
const DIB={
base:`.......krr......
 .......krrr.....
 .......krr......
 ......kbbk......
 .....kbwwbk.....
 ....kbbwwbbk....
 ...kwbbwwbbwk...
 ..kwwbbwwbbwwk..
 .kbwwbbwwbbwwBk.
 kkyyyyyyyyyyyYkk
 .kbbbbkkkkbbBBk.
 .kbbbkkkkkkbBBk.
 .kbbbkkkkkkbBBk.
 .kkkkkkkkkkkkkk.`,
equipo:`....kkk.kkk....
 ...kwwk.kwwk...
 ...kwwk.kwwk...
 kkkkwwk.kwwkkkk
 kwwkkkk.kkkkwwk
 kwwwk.kkk.kwwwk
 .kwwkkwwwkkwwk.
 ..kkkwwwwwkkk..
 ...kwwwwwwwk...
 ..kwwwwwwwwwk..
 ..kwwwwwwwwWk..
 ..kwwwWWWwwWk..
 ...kWWkkkWWk...
 ....kk...kk....`,
gremio:`.kkkkkkkkkkkkkk.
 kwwwwwwwwwwwwwwk
 kwkwwwwwwwwwwkwk
 kwwkkwwwwwwkkwwk
 kwwwwkkwwkkwwwwk
 kwwwwwkrrkwwwwwk
 kwwwwkrrrrkwwwwk
 kwwwwkrrrRkwwwwk
 kwwwwwkrRkwwwwwk
 kWwwwwwkkwwwwwWk
 kWWWWWWWWWWWWWWk
 .kkkkkkkkkkkkkk.`,
mapa:`kkkkk......kkkkk
 kwwwwkkkkkkwwwwk
 kwwwwwWkwwwwwwwk
 kwggwwWkwwwrwrwk
 kwgggwWkwwwwrwwk
 kwwggwWkwwwrwrwk
 kwwwwwWkwrwwwwwk
 kwbbwwWkrwwwwwwk
 kwbbbwrkwwwwggwk
 kwwbbrWkwwwgggwk
 kwwwwwWkwwwwwwwk
 kkkkwwWkwwwkkkkk
 ...kkkkkkkkk....`,
baul:`.kkkkkkkkkkkkkk.
 koooooooooooooOk
 koooooooooooooOk
 kOOOOkkkkkkOOOOk
 kkkkkkyyyykkkkkk
 kooookyYYykooOOk
 kooookyYYykooOOk
 kooookkyykkooOOk
 koooooookoooooOk
 kOOOOOOOOOOOOOOk
 .kkkkkkkkkkkkkk.`,
girar:`....kkkkk......
 ..kkwwwwwkk.kk.
 .kwwwkkkwwwkwk.
 .kwwk...kkwwwk.
 kwwk.....kwwwk.
 kwwk....kwwwwk.
 kkkk....kkkkkk.
 .kkkkkk....kkkk
 .kwwwwk....kwwk
 .kwwwk.....kwwk
 .kwwwkk...kwwk.
 .kwkwwwkkkwwwk.
 .kk.kkwwwwwkk..
 ......kkkkk....`,
escalera:`kkkkkkkkkkkkkk
 kwwwwwwwwwwwwk
 kwwwwwwwwwwwwk
 kkkkkkkkkkkkkk
 kWWWWWWWWWWWBk
 kWWWWWWWWWWWBk
 kkkkkkkkkkkkkk
 ksssssssssssBk
 kkkkkkkkkkkkkk
 kSSSSSSSSSSBBk
 kkkkkkkkkkkkkk`,
bandera:`kk...........
 kokkkkk......
 kowwwwwkkkkk.
 kowwwwwwwwwk.
 kowwwwwwwwk..
 kowwwwwwwk...
 kowwwwwwwwk..
 koWWWWwwwwwk.
 kokkkkWWWWWk.
 kok...kkkkkk.
 kok..........
 kok..........
 kkk..........`,
rescate:`....kkkkkkk....
 ..kkwwrrrwwkk..
 .kwwwwrrrwwwwk.
 .kwwwkkkkkwwwk.
 krwkk.....kkwrk
 krrk.......krrk
 krrk.......krRk
 krrk.......krRk
 krwkk.....kkwrk
 .kwwwkkkkkwwwk.
 .kwwwwrrrwwwwk.
 ..kkwwrrrwwkk..
 ....kkkkkkk....`,
entrega:`...kkk.kkk...
 ..kyyykyyyk..
 ..kykkykkyk..
 ..kkyyyyykk..
 kkkkkkkkkkkkk
 krrrryyyrrrRk
 krrrryyyrrrRk
 kkkkkkkkkkkkk
 .krrryyyrrRk.
 .krrryyyrrRk.
 .krrryyyrrRk.
 .krrryyyrrRk.
 .kkkkkkkkkkk.`,
derrotar:`kkk.......kkk
 kwwk.....kwwk
 kwwwk...kwwwk
 .kwwwk.kwwwk.
 ..kwwwkwwwk..
 ...kwwwwwk...
 ....kwwwk....
 .kkkwwwwwkkk.
 .kykwwkwwkyk.
 ..kyyk.kyyk..
 .kokkyk.kkok.
 kook.kk..kook
 kkk.......kkk`,
menu:`xxxxxxxxxxxxx
 xxxxxxxxxxxxx
 .............
 .............
 xxxxxxxxxxxxx
 xxxxxxxxxxxxx
 .............
 .............
 xxxxxxxxxxxxx
 xxxxxxxxxxxxx`,
esperar:`kkkkkkkkkkk
 kooooooooOk
 kkwwwwwwwkk
 .kwyyyyywk.
 .kwyyyyywk.
 ..kwyyywk..
 ...kwywk...
 ..kwwywwk..
 .kwwwywwwk.
 .kwwyyywwk.
 kkyyyyyyykk
 kooooooooOk
 kkkkkkkkkkk`,
flecha:`......xx......
 .....xxxx.....
 ....xxxxxx....
 ...xxxxxxxx...
 ..xxxxxxxxxx..
 .xxxxxxxxxxxx.
 .....xxxx.....
 .....xxxx.....
 .....xxxx.....
 .....xxxx.....`,
diagonal:`xxxxxxxx...
 xxxxxxx....
 xxxxxx.....
 xxxxxxx....
 xxxxxxxx...
 xxx.xxxxx..
 xx...xxxxx.
 x.....xxxx.
 .......xx..`,
frente:`....xx....
 ...xxxx...
 ..xxxxxx..
 .xxxxxxxx.
 ...xxxx...
 ...xxxx...
 ..........
 ..xxxxxx..
 ..xxxxxx..`,
proyectil:`....xx....
 ...xxxx...
 ..xxxxxx..
 ....xx....
 ..........
 ....xx....
 ..........
 ....xx....
 ....xx....`,
rayo:`....xx....
 ...xxxx...
 ..xxxxxx..
 ....xx....
 ....xx....
 ....xx....
 ....xx....
 ....xx....
 ....xx....`,
sala:`xxx....xxx
 x........x
 x........x
 ....xx....
 ....xx....
 x........x
 x........x
 xxx....xxx`,
medalla:`....kkkkkk....
 ..kkbbbbbbkk..
 .kbbaaaaaabbk.
 .kbaaawwaaack.
 kbaaaawwaaaack
 kbawwwwwwwwack
 kbaawwwwwwaack
 kbaaawwwwaaack
 kbaawwaawwaack
 .kbawaaaawack.
 .kbaaaaaaaack.
 ..kkcccccckk..
 ....kkkkkk....`,
huella:`..xx..xx..
 ..xx..xx..
 xx......xx
 xx..xx..xx
 ...xxxx...
 ..xxxxxx..
 ..xxxxxx..`,
estado:`...xxxxxx...
 ..xxxxxxxx..
 .xxx....xxx.
 xxx......xxx
 xx...xx...xx
 xx..xxxx..xx
 xx..xxxx..xx
 xx...xx...xx
 xxx......xxx
 .xxx....xxx.
 ..xxxxxxxx..
 ...xxxxxx...`,
yo:`...xxxx...
 ..x....x..
 .x..xx..x.
 x..xxxx..x
 x..xxxx..x
 .x..xx..x.
 ..x....x..
 ...xxxx...`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(k,z=2)=>DIB[k]?Pixel.dib(DIB[k],P,z):Piezas.ic(k,z);
const medalla=(r,z=2)=>Pixel.dib(DIB.medalla,{k:P.k,w:'#fff6de',a:r.col[0],b:r.col[1],c:r.col[2]},z);   // r = GremioMD.rango(puntos)
const estrellas=n=>`<span class="md-es" role="img" aria-label="Dificultad ${n} de 5">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'si':''}"></i>`).join('')}</span>`;

// ---------- Objetos, estados y trampas ----------
const HOJA='manzana manzanaG aranja zidra elixir revivir explosiva gravilla cura poke slp frz par psn tox brn cnf aviso jefe lider t-veneno t-sueno t-paralisis t-tele t-bomba t-hambre'.split(' '),N=20;
let IMG;const hoja=()=>IMG||(IMG=Object.assign(new Image(),{src:asset('img/mazmorras/objetos.png')}));
const obj=(k,z=2)=>{const i=Math.max(0,HOJA.indexOf(k));return`<i class="md-ob" style="--x:${i%10};--y:${Math.floor(i/10)};--z:${z}"></i>`};
// En el lienzo, con el centro en x,y
function pinta(g,k,x,y){const i=HOJA.indexOf(k),h=hoja();if(i>=0&&h.complete&&h.naturalWidth)g.drawImage(h,i%10*N,Math.floor(i/10)*N,N,N,Math.round(x)-N/2,Math.round(y)-N/2,N,N)}
// Los emojis que quedan en los datos: los que tienen dibujo van con el suyo; los demás, pasados a píxeles
const DE={'🍎':'manzana','🍏':'manzanaG','🫐':'aranja','🍋':'zidra','🧪':'elixir','🌱':'revivir','💥':'explosiva','🪨':'gravilla','🌿':'cura','💰':'poke','💤':'slp','❄️':'frz','⚡':'par','☠️':'psn','🔥':'brn','💫':'cnf','🌀':'t-tele','💣':'t-bomba','🍽️':'t-hambre'};
const RE=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u20E3|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
const emojis=s=>String(s).match(RE)||[],sinEmoji=s=>String(s).replace(RE,'').replace(/ {2,}/g,' ').trim();
const hechos=new Map();
function emoji(e,n=13){const K=e+n;let c=hechos.get(K);if(c)return c;c=document.createElement('canvas');c.width=c.height=n+2;const g=c.getContext('2d',{willReadFrequently:true});g.textAlign='center';g.textBaseline='middle';g.font=`${n-1}px system-ui,sans-serif`;g.fillText(e,(n+2)/2,(n+2)/2+1);
 const d=g.getImageData(0,0,n+2,n+2),D=d.data,w=n+2,a=[];for(let i=0;i<w*w;i++)a[i]=D[i*4+3]>110;
 for(let i=0;i<w*w;i++){if(a[i])D[i*4+3]=255;else{const x=i%w,v=x&&a[i-1]||x<w-1&&a[i+1]||a[i-w]||a[i+w];D[i*4]=29;D[i*4+1]=21;D[i*4+2]=48;D[i*4+3]=v?255:0}}g.putImageData(d,0,0);hechos.set(K,c);return c}
const emojiHTML=(e,z=1.4)=>{const c=emoji(e);return`<img class="md-emo" alt="" src="${c.toDataURL()}" style="width:${c.width*z}px">`};

// ---------- Pokémon ----------
const cara=(id,emo='Normal')=>SpritesMD.retrato(id).replace('Normal',emo);
const retrato=(id,emo,c='')=>`<img class="md-re ${c}" alt="" src="${cara(id,emo)}" onerror="this.onerror=null;this.src='${emo&&emo!=='Normal'?cara(id):SPR+id+'.png'}'">`;
const tipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="md-ty" style="--a:${T[0]};--c:${T[2]}">${NT[t]||t}</span>`};
const tono=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`--a:${T[0]};--b:${T[1]};--c:${T[2]};--d:${T[3]}`};
const barra=(v,m,c='')=>`<i class="md-ba ${c}" style="--q:${Math.max(0,Math.min(1,m?v/m:0)).toFixed(4)}"></i>`;
const dice=(id,h,emo)=>`<div class="md-dice">${retrato(id,emo)}<p>${h}</p></div>`;
const suena=(k,n)=>{try{if(Snd.activo('menus'))SFX[k](n)}catch(e){}};
return{esc,ic,medalla,estrellas,obj,pinta,hoja,DE,emoji,emojis,emojiHTML,sinEmoji,retrato,tipo,tono,barra,dice,suena,...(V=>({ventana:V.ventana,pregunta:V.pregunta,avisa:V.avisa,cierraVentanas:V.cierraTodas,hayVentana:()=>V.abierta}))(Ventanas(()=>document.getElementById('mm-mazmorra'),'md'))};
})();
