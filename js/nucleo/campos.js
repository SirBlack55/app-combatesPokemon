// CAMPOS DE BATALLA: qué imagen se ve de fondo y de qué está hecho su suelo (los colores con los que se rompe, terreno.js).
// Va justo DESPUÉS de dibujo.js y de datos/campos-decorado.js. Son solo visuales: no cambian el combate.
//   Campos.usa('volcan')     pone ese campo (cuando su imagen ha cargado; hasta entonces sigue el anterior)
//   Campos.elegido           lo que ha elegido el jugador para el simulador: 'azar' o un id (se recuerda; se elige en js/ui/campos-selector.js)
//   Campos.paraZona(b,id)    campo de una ruta según su suelo · Campos.paraTipo(t) el de un gimnasio según su tipo
// Campo nuevo: imagen de 16:9 en img/campos/<id>.webp con las líneas donde las demás (los Pokémon se mueven por x 100–700, y 100–350 de 800x450) y una
// línea en CAMPOS. Sin su decorado en campos-decorado.js funciona igual, pero los cráteres se dibujan también encima de los árboles y muros. Con él hace
// falta también <id>-roto.webp, la misma imagen sin los objetos que se rompen.
// Suelos: T = del más superficial al más hondo · pasto = pisado · labio / fondo = borde con luz / en sombra · terron = tierra que salta · piedra = cascotes · grano = terrones de los surcos (si no, piedra) · polvo
const SUELOS={
 hierba:{T:['#b98250','#93623a','#6b4529','#4a3222','#241913'],pasto:'#3c8f3a',labio:'#dba86c',fondo:'#3a2616',terron:'#a87444',piedra:['#3b3631','#8d857c','#b9b1a6','#6a635b'],grano:['#4a3018','#a87444','#d6a268','#7d5230'],polvo:'#a8845a'},
 arena:{T:['#d3a055','#b07c3e','#87592e','#5c3d23','#2c1d13'],pasto:'#c0914a',labio:'#f7dc9f',fondo:'#4a3019',terron:'#dcb062',piedra:['#5c4a34','#a58c68','#d8c39a','#7d6748'],polvo:'#d3a86a'},
 rojo:{T:['#a04c2c','#7f3b27','#5e2b20','#40201a','#1e0f0f'],pasto:'#87402a',labio:'#e8965a',fondo:'#331612',terron:'#c06a3c',piedra:['#4d241b','#a65a3a','#d98a5a','#743a28'],polvo:'#b8683f'},
 hielo:{T:['#6db4e0','#4a90c8','#2f6ba6','#1d4677','#0c2344'],pasto:'#83c2ea',labio:'#f0fbff',fondo:'#173a66',terron:'#d8f1fd',piedra:['#4a90c8','#bfe4f7','#ffffff','#86bfe4'],polvo:'#d8f1fd'},
 losa:{T:['#8b8680','#6f675f','#5a4a3c','#40332a','#1f1814'],pasto:'#858079',labio:'#dad6ce',fondo:'#332b26',terron:'#a9a49c',piedra:['#3f3c3a','#8f8b86','#c9c5be','#67625d'],polvo:'#a8a29e'},
 toxico:{T:['#573465','#432952','#31203f','#20142d','#0e0917'],pasto:'#39274c',labio:'#a274b8',fondo:'#160d20',terron:'#6d4480',piedra:['#1f1630','#5a4a7a','#8f7db0','#3b2e55'],polvo:'#6d5a86'},
 lava:{T:['#54454a','#3d3035','#7a2a14','#d9541a','#ffb52e'],pasto:'#584a4c',labio:'#938082',fondo:'#241a1e',terron:'#6d5c5e',piedra:['#211c24','#565060','#837c8c','#3a3542'],polvo:'#57494d'},   // al fondo, magma
 musgo:{T:['#4c5e50','#3a4a42','#2e3a35','#212a28','#0e1414'],pasto:'#435648',labio:'#a0b594',fondo:'#18211f',terron:'#6b7f69',piedra:['#1f2a28','#5a6b60','#8ea08c','#3b4a43'],polvo:'#6f8272'},
 metal:{T:['#3a4254','#2b3242','#1f2533','#10303f','#1590ab'],pasto:'#2f3646',labio:'#8a99b3',fondo:'#0b0f18',terron:'#566178',piedra:['#141924','#4b566b','#8593ab','#2e3646'],polvo:'#64748b'},   // debajo de las placas, energía
 nieve:{T:['#74829c','#5a677f','#465166','#323b4d','#191f2c'],pasto:'#6f7d96',labio:'#e6eefa',fondo:'#262d3c',terron:'#c3d0e4',piedra:['#323b4d','#7f8ca4','#dfe8f5','#55617a'],polvo:'#cbd5e1'},
 vacio:{T:['#4d4380','#3a3268','#2c2352','#5b21b6','#c084fc'],pasto:'#443b74',labio:'#b3aae6',fondo:'#1a1236',terron:'#6a5fa3',piedra:['#1f1840','#5b5190','#9a90cc','#3a3268'],polvo:'#7c6cc0'}};   // al fondo, energía del vacío
// f = color de más allá de la imagen (se ve cuando tiembla la pantalla y en las escenas que alejan la cámara) · fuego = el de sus antorchas, si no es naranja
const CAMPOS=[
 {id:'pradera',n:'Pradera',s:'hierba',f:'#2f7d34',img:'img/campo.jpg'},
 {id:'canon',n:'Cañón Rojo',s:'rojo',f:'#7a3524'},
 {id:'cascada',n:'Claro de la Cascada',s:'arena',f:'#2f7d34'},
 {id:'hielo',n:'Lago Helado',s:'hielo',f:'#cfe6f7'},
 {id:'bosque',n:'Patio del Bosque',s:'losa',f:'#2f7d34'},
 {id:'toxica',n:'Cueva Tóxica',s:'toxico',f:'#1a1230'},
 {id:'cerezos',n:'Santuario de los Cerezos',s:'hierba',f:'#2f7d34'},
 {id:'huesos',n:'Gruta de los Fósiles',s:'arena',f:'#5a2a18'},
 {id:'volcan',n:'Volcán',s:'lava',f:'#2c2630'},
 {id:'setas',n:'Gruta Luminosa',s:'rojo',f:'#1c1220'},
 {id:'gargolas',n:'Templo de las Gárgolas',s:'losa',f:'#2f7d34'},
 {id:'templo',n:'Templo Hundido',s:'musgo',f:'#0d1a1f'},
 {id:'plaza',n:'Plaza del Gimnasio',s:'losa',f:'#2f7d34'},
 {id:'laboratorio',n:'Laboratorio',s:'metal',f:'#10131c'},
 {id:'dojo',n:'Dojo de los Cerezos',s:'arena',f:'#2f7d34'},
 {id:'perdidas',n:'Ruinas Perdidas',s:'musgo',f:'#101a1a'},
 {id:'jardin',n:'Jardín del Estanque',s:'hierba',f:'#2f7d34'},
 {id:'cumbre',n:'Cumbre del Cielo',s:'losa',f:'#9cc9ea'},
 {id:'nevada',n:'Fortaleza Nevada',s:'nieve',f:'#8fb0dc',fuego:['#2563eb','#38bdf8','#e0f2fe']},
 {id:'vacio',n:'Altar del Vacío',s:'vacio',f:'#2a1158',fuego:['#7e22ce','#c084fc','#faf5ff']}];
const Campos=(()=>{
const CLAVE='campo-batalla',IMG={pradera:BG},oyen=[];let act=CAMPOS[0],quiere='pradera',elegido='azar',bolsa=[];
const busca=id=>CAMPOS.find(c=>c.id===id);
try{const v=localStorage.getItem(CLAVE);if(busca(v))elegido=v}catch(e){}
const imagen=c=>IMG[c.id]||(IMG[c.id]=Object.assign(new Image(),{src:asset(c.img||`img/campos/${c.id}.webp`)}));
const SIN={},sinObjetos=c=>SIN[c.id]||(SIN[c.id]=Object.assign(new Image(),{src:asset(`img/campos/${c.id}-roto.webp`)}));
function cambia(c){if(act===c)return;act=c;BG=imagen(c);for(const f of oyen)f(c)}
function usa(id){const c=busca(id)||CAMPOS[0];quiere=c.id;if(act===c)return;const I=imagen(c);if(I.complete&&I.naturalWidth)return cambia(c);
 I.addEventListener('load',()=>{if(quiere===c.id)cambia(c)},{once:true});I.addEventListener('error',()=>{delete IMG[c.id]},{once:true})}   // si no carga, se queda el que había y se vuelve a intentar otro día
// Al azar sin repetir hasta que hayan salido todos. El siguiente se descarga antes de hacer falta
function saca(){if(!bolsa.length){bolsa=CAMPOS.map(c=>c.id);for(let i=bolsa.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bolsa[i],bolsa[j]]=[bolsa[j],bolsa[i]]}if(bolsa[bolsa.length-1]===act.id)bolsa.unshift(bolsa.pop())}return bolsa}
const prepara=()=>{const c=busca(elegido==='azar'?saca().slice(-1)[0]:elegido);if(c)imagen(c)};
function combate(){usa(elegido==='azar'?saca().pop():elegido)}
function elige(id){elegido=busca(id)?id:'azar';try{localStorage.setItem(CLAVE,elegido)}catch(e){}prepara()}
// Campos que pegan con cada suelo del mapa (b de kanto.js) y con cada tipo de gimnasio. Una zona tiene siempre el mismo
const ZONA={hierba:['pradera','cascada','jardin','cerezos'],monte:['canon','cumbre','huesos'],bosque:['bosque','gargolas'],cueva:['setas','huesos','templo'],mar:['cascada','jardin'],ciudad:['plaza','dojo'],metal:['laboratorio'],torre:['toxica'],nieve:['hielo','nevada'],lava:['volcan']};
const TIPO={rock:'canon',water:'cascada',elec:'laboratorio',leaf:'jardin',poison:'toxica',psychic:'templo',fire:'volcan',ground:'huesos',ice:'nevada',fighting:'dojo',ghost:'toxica',dragon:'cumbre',normal:'plaza',flying:'cumbre',bug:'bosque',steel:'laboratorio',dark:'vacio',fairy:'cerezos'};
const paraZona=(b,id)=>{const L=ZONA[b]||ZONA.hierba;let h=0;for(const q of String(id||''))h=(h*31+q.charCodeAt(0))>>>0;return L[h%L.length]},paraTipo=t=>TIPO[t]||'plaza';
return{sinObjetos,usa,combate,elige,prepara,busca,paraZona,paraTipo,alCambiar:f=>oyen.push(f),get act(){return act},get elegido(){return elegido}};
})();
