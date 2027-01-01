// PIEZAS DE LAS PANTALLAS de la Aventura: iconos en píxel, Poké Balls, medallas, caras, entrenadores y ventanas. Devuelven HTML; los estilos están en css/aventura.css.
//  · PiezasAV.ic('cueva',2) un icono (los de zona son hierba, bosque, monte, cueva, mar, ciudad y pueblo) · PiezasAV.cosa('casa0',2) una pieza de img/aventura/cosas.png
//  · PiezasAV.obj('superball') un objeto · PiezasAV.medalla('Roca',2,true) una medalla (false = su hueco) · PiezasAV.retrato(25,'Happy') la cara de un Pokémon
//  · PiezasAV.persona('brock') el sprite de un entrenador · PiezasAV.quien(entrenador) el nombre de su sprite, según sus datos o su clase
//  · PiezasAV.dice('oak','¡Hola!') alguien hablando · ventana, pregunta y avisa: ver js/inicio/ventanas.js
const PiezasAV=(()=>{
const P={k:'#1d1530',w:'#fff6de',W:'#d9cba6',r:'#e5485d',R:'#a82a48',b:'#7fc4f0',B:'#3d86cc',y:'#ffcb3d',Y:'#d98b1f',g:'#6fd65a',G:'#36923f',l:'#b8f08a',o:'#c99463',O:'#8f5f3c',c:'#4fb4ea',C:'#c6f1ff',D:'#2c1d4a',s:'#c9c6da',S:'#8d89a8'};
const DIB={
hierba:`.......kk.......
 ..kk..kggk......
 .kggk.kgGk..kk..
 .kglk.kgGk.kggk.
 ..kglkglGkkglGk.
 k.kgGkglGkglGk..
 gkkgGglgGgglGkgk
 kgkglgGgGgGgkggk
 .kgglgGggGgGgGk.
 .kGgGgGgGgGgGGk.
 ..kGGGGGGGGGGk..
 ...kkkkkkkkkk...`,
bosque:`.....kkkkk.....
 ...kkgggggkk...
 ..kgglllggggk..
 .kggllggggGGk..
 .kgglgggggGGGk.
 kgggggggGGGGGk.
 kggggGgggGGGGk.
 kgGgggGGgGGGGk.
 .kGGGGGGGGGGk..
 ..kkGGGGGGkk...
 ....kkOokk.....
 .....kOok......
 .....kOok......
 .....kkkk......`,
monte:`.......kk.......
 ......kwwk......
 .....kwwWWk.....
 .....kwwWWk.k...
 ....kwowOWOkokk.
 ....koooOOOkooOk
 ...kooooOOOOkoOk
 ..koooooOOOOkOOk
 ..kooooooOOOOkOk
 .kooooooOOOOOOkk
 kooooooooOOOOOOk
 kkkkkkkkkkkkkkkk`,
cueva:`....kkkkkkk.....
 ..kksssssssSkk..
 .ksssssssssSSSk.
 ksssskkkkkkSSSSk
 kssskDDDDDDkSSSk
 kssskDDDDDDkSSSk
 ksskDDDDDDDDkSSk
 ksskDDDDDDDDkSSk
 ksskDDDDDDDDkSSk
 ksskDDDDDDDDkSSk
 kkkkkkkkkkkkkkkk`,
mar:`......kkkk......
 ....kkCCCCkk....
 ...kCCccccCCk.kk
 ..kCccckkkcckkCk
 .kCccck...kkkCck
 kCcccck.....kcck
 kccccckkkkkkccck
 kcccccccccccccBk
 kccBBcccBBcccBBk
 kBBBBBBBBBBBBBBk
 kkkkkkkkkkkkkkkk`,
ciudad:`....kkkkkk......
 ....ksssSk......
 ....kCsCSk.kkkkk
 kkkkksssSk.krrRk
 kyyYkCsCSkkrrrRR
 kCyCksssSkkkkkkk
 kyyYkCsCSkkwwWk.
 kCyCksssSkkCwCk.
 kyyYkCsCSkkwwWk.
 kCyCksssSkkCwCk.
 kkkkkkkkkkkkkkk.`,
pueblo:`......kk..kkk...
 .....krrk.kOk...
 ....krrrrkkOk...
 ...krrrrrrkOk...
 ..krrrrrrRRkk...
 .krrrrrrrRRRk...
 kkkkkkkkkkkkkk..
 .kwwwwwwwwwWk...
 .kwCcwwOokwWk...
 .kwccwwOokwWk...
 .kwwwwwOokwWk...
 .kkkkkkkkkkkk...`,
gimnasio:`.......kkk......
 .......krrk.....
 .......krRk.....
 ....kkkkkkkk....
 ..kksssswsSSkk..
 .kssssyyysSSSSk.
 .ksssyywyySSSSk.
 kkkkkkkkkkkkkkkk
 .kwwkwwwwwwkwWk.
 .kwwkwkkkkwkwWk.
 .kwwkwkDDkwkwWk.
 .kwwkwkDDkwkwWk.
 .kkkkkkkkkkkkkk.`,
dinero:`...kkkkk...
 .kkyyyyykk.
 .kywyyyyYk.
 kywyyYyyyYk
 kywyYwyyyYk
 kyyyYwyyyYk
 kyyyYwyyyYk
 kyyyYwyyYYk
 .kyyyyyYYk.
 .kkYYYYYkk.
 ...kkkkk...`,
alas:`.......kkkkkk..
 ....kkkwwwwwwk.
 ..kkwwwwwwwwwwk
 .kwwwwwwwwwwwwk
 kwwwwwwwwwwwwk.
 .kkkwwwwwwwwwk.
 .kwwwwwwwwwWk..
 ..kkkwwwwwWk...
 ..kwwwwwWWk....
 ...kkkWWkk.....
 .....kkk.......`,
centrar:`.....ww.....
 .....ww.....
 ...wwwwww...
 ..ww....ww..
 ..w......w..
 www..ww..www
 www..ww..www
 ..w......w..
 ..ww....ww..
 ...wwwwww...
 .....ww.....
 .....ww.....`,
lista:`ww.wwwwwwww
 ww.wwwwwwww
 ...........
 ...........
 ww.wwwwwwww
 ww.wwwwwwww
 ...........
 ...........
 ww.wwwwwwww
 ww.wwwwwwww`,
primero:`.....kkk.....
 ....kyyyk....
 kk..kywyk..kk
 kykkyywyykkyk
 kyykywyyykyyk
 kyyyyyyyyyyyk
 .kyyyyyyyyYk.
 .kyryybyyrYk.
 .kYYYYYYYYYk.
 .kkkkkkkkkkk.`};
const{esc,suena,barra}=PiezasMD,ZONAS={hierba:'hierba',bosque:'bosque',monte:'monte',cueva:'cueva',mar:'mar',ciudad:'ciudad'};
const ic=(k,z=2)=>DIB[k]?Pixel.dib(DIB[k],P,z):PiezasMD.ic(k,z);
const zona=(n,z=2)=>ic(n.tipo==='pueblo'?'pueblo':ZONAS[n.zona]||'hierba',z);   // n = un lugar de regiones.js
// Una pieza de la hoja, a z píxeles de pantalla por píxel
const cosa=(k,z=2,c='',m='')=>{const h=COSAS_AV[k];return h?`<i class="av-co ${c}" style="--x:${h[0]};--y:${h[1]};--w:${h[2]};--h:${h[3]};--z:${z}${m}"></i>`:''};

// ---------- Objetos ----------
if(typeof OBJETOS!=='undefined'){OBJETOS.pokeball=OBJETOS.pokeball||['Poké Ball','⚪'];OBJETOS.superball=OBJETOS.superball||['Super Ball','🔵'];OBJETOS.ultraball=OBJETOS.ultraball||['Ultra Ball','🟡']}
const BOLA={pokeball:'poke',superball:'super',ultraball:'ultra'};
const obj=(k,z=1)=>BOLA[k]?cosa(BOLA[k]+'0',2*z,'av-bo'):Piezas.obj(k,z);
const PLURAL={'Poké Ball':'Poké Balls','Super Ball':'Super Balls','Ultra Ball':'Ultra Balls'};
const plural=n=>PLURAL[n]||n.split(' ').map((w,i)=>i<2&&!/s$/.test(w)&&(i===0||/^(pequeño|mediano|grande|extragrande)$/.test(w))?w+'s':w).join(' ');
const cuantos=(k,n)=>`${n} ${esc(n===1?objetoNombre(k):plural(objetoNombre(k)))}`;
const dinero=v=>`<span class="av-mon">${ic('dinero')}<b>${v}</b></span>`;
// Medallas de Kanto, en el orden de los juegos. Una de otra región, sin dibujo, sale con el de la Tierra
const MEDALLAS=['Roca','Cascada','Trueno','Arcoíris','Alma','Pantano','Volcán','Tierra'],clave=m=>'m_'+m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const medalla=(m,z=2,si=true)=>cosa(COSAS_AV[clave(m)]?clave(m):'m_tierra',z,si?'':'hue');

// ---------- Pokémon y personas ----------
const cara=(id,emo='Normal')=>SpritesMD.retrato(id).replace('Normal',emo);
const retrato=(id,emo,c='')=>`<img class="av-re ${c}" alt="" src="${cara(id,emo)}" onerror="this.onerror=null;this.src='${emo&&emo!=='Normal'?cara(id):SPR+id+'.png'}'">`;
const grande=(id,c='')=>`<img class="av-spr ${c}" alt="" src="${SPR+id}.png">`;   // el de los juegos, 96 × 96
const tipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="av-ty" style="--a:${T[0]};--c:${T[2]}">${NT[t]||t}</span>`};
const tono=PiezasMD.tono,genero=(g,z=2)=>Piezas.genero(g,z);
// Primera palabra del nombre → su sprite en entrenadores.js
const CLASES={Cazabichos:'bugcatcher',Joven:'youngster',Excursionista:'hiker',Chica:'lass',Recluta:'rocketgrunt',Marinero:'sailor',Pescador:'fisherman',Motorista:'biker',Luchador:'blackbelt',Nadador:'swimmer',Nadadora:'swimmerf',Dominguera:'picnicker',Dominguero:'camper',Caballero:'gentleman',Científico:'scientist',Entrenador:'acetrainer',Entrenadora:'acetrainerf',Pokémaníaco:'pokemaniac',Mecánico:'worker',Médium:'medium',Ornitólogo:'birdkeeper'};
// Píxeles vacíos que tienen por debajo de los pies (los sprites son de 80 × 80): así todos pisan el suelo
const PIES={brock:15,rocketgrunt:7,bugcatcher:5,misty:3,koga:8,ltsurge:0,blaine:0,giovanni:0,bruno:5,lance:2,'lorelei-gen3':9,'agatha-gen3':11},pies=n=>PIES[n]??1;
const quien=t=>t.sprite||CLASES[String(t.nombre||'').split(' ')[0]]||'acetrainer';
const persona=(n,c='')=>`<img class="av-pe ${c}" alt="" style="--pie:${pies(n)}" src="${ENTRENADORES.url(n)}" onerror="this.onerror=null;this.src='${asset('img/inicio/silueta.png')}'">`;
const dice=(n,h,c='')=>`<div class="av-dice ${c}">${persona(n)}<p>${h}</p></div>`;
const V=Ventanas(()=>document.getElementById('mm-aventura'),'av');
return{esc,suena,barra:(v,m,c)=>barra(v,m,c).replace('md-ba','av-ba'),ic,zona,cosa,obj,cuantos,dinero,MEDALLAS,medalla,retrato,grande,tipo,tono,genero,quien,pies,persona,dice,BOLA,
 ventana:V.ventana,pregunta:V.pregunta,avisa:V.avisa,cierraVentanas:V.cierraTodas,hayVentana:()=>V.abierta};
})();
