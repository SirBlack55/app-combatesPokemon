// PIEZAS DE LAS PANTALLAS de la Aventura: iconos en píxel, Poké Balls, medallas, caras, entrenadores y ventanas. Devuelven HTML; los estilos están en css/aventura.css.
//  · PiezasAV.ic('cueva',2) un icono (los de zona son hierba, bosque, monte, cueva, mar, ciudad y pueblo) · PiezasAV.cosa('casa0',2) una pieza de img/aventura/cosas.png
//  · PiezasAV.obj('superball') un objeto (también los objetos clave y las megapiedras) · PiezasAV.medalla('Roca',2,true) una medalla (false = su hueco) · PiezasAV.retrato(25,'Happy') la cara de un Pokémon
//  · PiezasAV.ataque('ember') la tarjeta de un ataque; {at:'data-v="ember"'} la hace botón y {d:1} añade lo que hace · PiezasAV.mecanica({id,nv,mega…}) qué hará un rival en combate: un objeto clave de CLAVE o null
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
 .kkkkkkkkkkk.`,
piedra:`....kkkkkkk....
 ..kkwwwbbbbkk..
 .kwwwbbbbaaaak.
 .kwwbbbyyyaaak.
 kwwbbyyyyyyaaak
 kwbbyyzzzyyaaak
 kbbbyzzzzzyaaak
 kbbayzzzyyyaaak
 kbaayzzyyyaaack
 kaaayyzzaaaaack
 kaaaayyzzzaaack
 .kaaaaayyzaack.
 .kcaaaaaaaaack.
 ..kkcccccccck..
 ....kkkkkkk....`};
const{esc,suena,barra}=PiezasMD,ZONAS={hierba:'hierba',bosque:'bosque',monte:'monte',cueva:'cueva',mar:'mar',ciudad:'ciudad'};
const ic=(k,z=2)=>DIB[k]?Pixel.dib(DIB[k],P,z):PiezasMD.ic(k,z);
const zona=(n,z=2)=>ic(n.tipo==='pueblo'?'pueblo':ZONAS[n.zona]||'hierba',z);   // n = un lugar de regiones.js
// Una pieza de la hoja, a z píxeles de pantalla por píxel
const cosa=(k,z=2,c='',m='')=>{const h=COSAS_AV[k];return h?`<i class="av-co ${c}" style="--x:${h[0]};--y:${h[1]};--w:${h[2]};--h:${h[3]};--z:${z}${m}"></i>`:''};

// ---------- Objetos ----------
if(typeof OBJETOS!=='undefined'){OBJETOS.pokeball=OBJETOS.pokeball||['Poké Ball','⚪'];OBJETOS.superball=OBJETOS.superball||['Super Ball','🔵'];OBJETOS.ultraball=OBJETOS.ultraball||['Ultra Ball','🟡']}
const BOLA={pokeball:'poke',superball:'super',ultraball:'ultra'};
// Objetos clave: lo que hace falta para transformarse en combate. k = la mecánica (js/combate/permisos.js) · de = la región donde se dará · hace = lo que dice de un rival que la usa · d = para qué sirve · g = cómo se usa
const CLAVE={megapulsera:{k:'mega',de:'Kalos',hace:'Megaevoluciona',d:'Uno de tus Pokémon megaevoluciona en combate si llevas su megapiedra',g:'En cada combate puede megaevolucionar uno de los tuyos, si llevas su megapiedra.'},
 'orbe-tera':{k:'tera',de:'Paldea',hace:'Se teracristaliza',d:'Uno de tus Pokémon se teracristaliza en cada combate',g:'En cada combate puede teracristalizarse uno de los tuyos: su teratipo pega mucho más fuerte.'},
 maximunequera:{k:'dmx',de:'Galar',hace:'Se dinamaxiza',d:'Uno de tus Pokémon se dinamaxiza en cada combate',g:'En cada combate puede dinamaxizarse uno de los tuyos: durante tres ataques es gigante y tiene el doble de PS.'}};
if(typeof OBJETOS!=='undefined'){OBJETOS.megapulsera=['Megapulsera','💠'];OBJETOS['orbe-tera']=['Orbe Teracristal','🔮'];OBJETOS.maximunequera=['Maximuñequera','🔴'];for(const k in MEGA)if(!OBJETOS[k])OBJETOS[k]=[MEGA[k][2],'💎']}
const mecanica=e=>e.mega?'megapulsera':e.tera?'orbe-tera':e.dmx?'maximunequera':null;
// Una megapiedra, con los colores de los tipos de su Pokémon. Las que son dos (X e Y) se distinguen por el remolino
const piedra=(k,z=2)=>{const t=(DEX[MEGA[k][0]]||{t:['normal']}).t.map(x=>Pixel.TONO[x]||Pixel.TONO.normal),a=t[0],b=/-x$/.test(k)?Pixel.TONO.dragon:/-y$/.test(k)?Pixel.TONO.elec:t[1]||['#ff8ac0'];return`<span class="av-pi">${Pixel.dib(DIB.piedra,{k:P.k,w:'#ffffff',b:a[1],a:a[0],c:a[2],y:'#fff6de',z:b[0]},z)}</span>`};
const obj=(k,z=1)=>BOLA[k]?cosa(BOLA[k]+'0',2*z,'av-bo'):CLAVE[k]?cosa('o_'+CLAVE[k].k,2*z):MEGA[k]?piedra(k,2*z):Piezas.obj(k,z);
const PLURAL={'Poké Ball':'Poké Balls','Super Ball':'Super Balls','Ultra Ball':'Ultra Balls'};
const plural=n=>PLURAL[n]||n.split(' ').map((w,i)=>i<2&&!/s$/.test(w)&&(i===0||/^(pequeño|mediano|grande|extragrande)$/.test(w))?w+'s':w).join(' ');
const cuantos=(k,n)=>CLAVE[k]||MEGA[k]?esc(objetoNombre(k)):`${n} ${esc(n===1?objetoNombre(k):plural(objetoNombre(k)))}`;   // de los objetos clave y las megapiedras solo hay uno
const dinero=v=>`<span class="av-mon">${ic('dinero')}<b>${v}</b></span>`;
// Medallas de Kanto, en el orden de los juegos. Una de otra región, sin dibujo, sale con el de la Tierra
const MEDALLAS=['Roca','Cascada','Trueno','Arcoíris','Alma','Pantano','Volcán','Tierra'],clave=m=>'m_'+m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const medalla=(m,z=2,si=true)=>cosa(COSAS_AV[clave(m)]?clave(m):'m_tierra',z,si?'':'hue');

// ---------- Pokémon y personas ----------
const cara=(id,emo='Normal')=>SpritesMD.retrato(id).replace('Normal',emo);
const retrato=(id,emo,c='')=>`<img class="av-re ${c}" alt="" src="${cara(id,emo)}" onerror="this.onerror=null;this.src='${emo&&emo!=='Normal'?cara(id):SPR+id+'.png'}'">`;
const grande=(id,c='')=>`<img class="av-spr ${c}" alt="" src="${SPR+id}.png">`;   // el de los juegos, 96 × 96
const tipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="av-ty" style="--a:${T[0]};--c:${T[2]}">${NT[t]||t}</span>`};
const teratipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="av-tt" style="--a:${T[0]};--b:${T[1]};--c:${T[2]}">Teratipo ${NT[t]||t}</span>`};
const tono=PiezasMD.tono,genero=(g,z=2)=>Piezas.genero(g,z);
// Primera palabra del nombre → su sprite en entrenadores.js
const CLASES={Cazabichos:'bugcatcher',Joven:'youngster',Excursionista:'hiker',Chica:'lass',Recluta:'rocketgrunt',Marinero:'sailor',Pescador:'fisherman',Motorista:'biker',Luchador:'blackbelt',Nadador:'swimmer',Nadadora:'swimmerf',Dominguera:'picnicker',Dominguero:'camper',Caballero:'gentleman',Científico:'scientist',Entrenador:'acetrainer',Entrenadora:'acetrainerf',Pokémaníaco:'pokemaniac',Mecánico:'worker',Médium:'medium',Ornitólogo:'birdkeeper'};
// Píxeles vacíos que tienen por debajo de los pies (los sprites son de 80 × 80): así todos pisan el suelo
const PIES={brock:15,rocketgrunt:7,bugcatcher:5,misty:3,koga:8,ltsurge:0,blaine:0,giovanni:0,bruno:5,lance:2,'lorelei-gen3':9,'agatha-gen3':11},pies=n=>PIES[n]??1;
const quien=t=>t.sprite||CLASES[String(t.nombre||'').split(' ')[0]]||'acetrainer';
const persona=(n,c='')=>`<img class="av-pe ${c}" alt="" style="--pie:${pies(n)}" src="${ENTRENADORES.url(n)}" onerror="this.onerror=null;this.src='${asset('img/inicio/silueta.png')}'">`;
// ---------- Ataques ----------
const CONV={},datosAtaque=k=>CONV[k]=CONV[k]||conv(AtaquesDatos.api(k));   // un ataque ya convertido por el juego
const HACE={par:'paralizar',brn:'quemar',psn:'envenenar',tox:'envenenar gravemente',slp:'dormir',frz:'congelar',cnf:'confundir',net:'atrapar',trap:'atrapar',seed:'drenar',inf:'enamorar'},STAT={atk:'Ataque',def:'Defensa',spa:'At. esp.',spd:'Def. esp.',spe:'Velocidad',acc:'Precisión',eva:'Evasión'};
const VARIA={peso:'Más fuerte cuanto más pesa el rival',pesoRel:'Más fuerte cuanto más pesas',gyro:'Más fuerte cuanto más lento eres',electro:'Más fuerte cuanto más rápido eres',flail:'Más fuerte cuantos menos PS te quedan',poder:'Más fuerte si te has subido características',castigo:'Más fuerte si el rival se ha subido características',psRival:'Más fuerte cuantos más PS tiene el rival',psAtq:'Más fuerte cuantos más PS tienes',magnitud:'Su fuerza sale al azar'};
// Lo que hace, en una frase corta
function explica(k){const v=datosAtaque(k);if(v.cat==='sta')return v.ef&&v.ef.d||'';const s=v.sec||{},f=v.fx||{},o=[],L=x=>Object.keys(x).map(q=>STAT[q]).join(' y ');
 if(f.k==='fijo')o.push('Quita una parte fija de los PS');if(f.k==='mitad')o.push('Quita la mitad de los PS que le queden');if(f.k==='ohko')o.push('Si acierta, debilita de un golpe');if(f.k==='kamik'||f.k==='gambito')o.push('Quien lo usa se debilita');if(f.k==='pot'&&VARIA[f.f])o.push(VARIA[f.f]);
 if(v.hits)o.push(v.hits[0]===v.hits[1]?`${v.hits[0]} golpes`:`De ${v.hits[0]} a ${v.hits[1]} golpes`);if(v.pr)o.push('Golpea antes');if(v.cr)o.push('Más golpes críticos');if(v.dt)o.push('Se prepara antes de golpear');
 if(s.a&&HACE[s.a])o.push(s.pa>=100?`Consigue ${HACE[s.a]}`:`Puede ${HACE[s.a]}`);if(s.f)o.push('Puede hacer retroceder');if(s.dr>0)o.push('Recupera PS');if(s.dr<0)o.push('También se hace daño');
 if(s.so)o.push(`${s.ps<100?'Puede bajar':'Baja'} ${L(s.so)} al rival`);if(s.ss)o.push(Object.values(s.ss)[0]>0?`${s.ps<100?'Puede subir':'Sube'} su ${L(s.ss)}`:`Luego pierde ${L(s.ss)}`);
 return o.slice(0,2).join('. ')||'Sin efectos añadidos'}
// Su tarjeta. o = {at: atributos (entonces es un botón), d: con lo que hace, c: clase, mas: html al final}
function ataque(k,o={}){const v=datosAtaque(k),T=o.at?'button':'div';return`<${T} class="av-at ${o.c||''}" style="${tono(v.t)}" ${o.at||''}><img alt="${esc(NT[v.t]||'')}" src="${ICO[v.t]||ICO.normal}"><b>${esc(v.n)}</b><span>${v.p>0?`<small>Daño</small>${Math.round(v.p)}`:'<small>De estado</small>'}</span>${o.d?`<em>${esc(explica(k))}</em>`:''}${o.mas||''}</${T}>`}
// Los nombres largos, con la letra más pequeña: se llama cuando las tarjetas ya están puestas
const cabeAtaque=e=>{const L=[...e.querySelectorAll('.av-at b')];for(const b of L)b._w=b.clientWidth;for(const b of L)if(b._w>0)b.style.fontSize=Pixel.talla(b.textContent,b._w,b.closest('.av-apr')?[26,24,22,20,18,16]:[22,21,20,19,18,17,16,15,14,13])+'px'};
const dice=(n,h,c='')=>`<div class="av-dice ${c}">${persona(n)}<p>${h}</p></div>`;
const V=Ventanas(()=>document.getElementById('mm-aventura'),'av');
return{esc,suena,barra:(v,m,c)=>barra(v,m,c).replace('md-ba','av-ba'),ic,zona,cosa,obj,cuantos,dinero,MEDALLAS,medalla,retrato,grande,tipo,teratipo,tono,genero,quien,pies,persona,dice,BOLA,CLAVE,mecanica,piedra,datosAtaque,explica,ataque,cabeAtaque,
 ventana:V.ventana,pregunta:V.pregunta,avisa:V.avisa,cierraVentanas:V.cierraTodas,hayVentana:()=>V.abierta};
})();
