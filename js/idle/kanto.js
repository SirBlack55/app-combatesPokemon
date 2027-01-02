// KANTO para el modo Idle: SOLO DATOS (zonas, líderes, jefes, tienda y mejoras). Para tocar el juego, casi todo está aquí y en CFG (reglas.js).
// ZONAS (en orden de avance):
//   id · n nombre · b suelo que se ve en el mapa (css/idle.css) · med medallas que hacen falta · tras:[zona, victorias] = hay que ganar tantas veces allí para abrirla
//   nv:[mín,máx] niveles de los salvajes · enc:[[nº de Pokédex, peso]…] cuáles salen (más peso = más a menudo) · liga:1 = solo para campeones
// LIDERES (también el Alto Mando): eq:[[nº, nivel, MT?, tr?]…] · vida, atq = cuánto se multiplican
//   los PS y los golpes de los suyos (así se ajusta lo difícil que es) · da:{dinero, mt, regalo}
//   regalo:'inicial' = uno de los dos iniciales que no elegiste
//   tr = cómo se transforma en combate, igual que en las cartas del Gacha (js/gacha/cartas-tr.js): {mega:'gengarite'} · {giga:1} · {tera:'psychic'}. Solo lo hacen los que lo llevan
const KANTO={
 nombre:'Kanto',iniciales:[1,4,7],
 zonas:[
  {id:'ruta1',n:'Ruta 1',b:'hierba',med:0,nv:[2,4],enc:[[16,50],[19,50]]},
  {id:'ruta22',n:'Ruta 22',b:'monte',med:0,tras:['ruta1',10],nv:[3,5],enc:[[19,20],[21,25],[56,20],[29,17],[32,18]]},
  {id:'ruta2',n:'Ruta 2',b:'hierba',med:0,tras:['ruta1',10],nv:[3,6],enc:[[16,28],[19,28],[10,22],[13,22]]},
  {id:'bosque',n:'Bosque Verde',b:'bosque',med:0,tras:['ruta2',15],nv:[5,8],enc:[[10,24],[13,24],[11,14],[14,14],[16,14],[25,10]]},
  {id:'ruta3',n:'Ruta 3',b:'monte',med:1,nv:[8,11],enc:[[21,28],[16,14],[39,15],[56,15],[27,12],[29,8],[32,8]]},
  {id:'mtmoon',n:'Mt. Moon',b:'cueva',med:1,tras:['ruta3',15],nv:[10,13],enc:[[41,42],[74,26],[46,18],[35,9],[27,5]]},
  {id:'ruta4',n:'Ruta 4',b:'monte',med:1,tras:['mtmoon',20],nv:[12,15],enc:[[19,14],[21,18],[23,22],[27,20],[56,14],[129,12]]},
  {id:'ruta24',n:'Rutas 24 y 25',b:'hierba',med:1,tras:['ruta4',20],nv:[13,17],enc:[[43,18],[69,18],[63,14],[48,18],[17,8],[16,8],[11,8],[14,8]]},
  {id:'ruta5',n:'Rutas 5 y 6',b:'hierba',med:2,nv:[16,19],enc:[[52,24],[17,14],[43,14],[69,14],[56,12],[39,10],[48,12]]},
  {id:'diglett',n:'Cueva Diglett',b:'cueva',med:2,tras:['ruta5',20],nv:[17,21],enc:[[50,92],[51,8]]},
  {id:'puerto',n:'Puerto Carmín',b:'mar',med:2,tras:['ruta5',20],nv:[18,22],enc:[[72,22],[98,20],[90,14],[116,14],[118,14],[60,12],[129,4]]},
  {id:'ruta11',n:'Ruta 11',b:'hierba',med:2,tras:['puerto',20],nv:[19,23],enc:[[96,34],[23,20],[21,14],[20,12],[27,20]]},
  {id:'ruta9',n:'Rutas 9 y 10',b:'monte',med:3,nv:[22,25],enc:[[20,16],[22,16],[100,20],[81,20],[23,10],[27,10],[30,4],[33,4]]},
  {id:'tunel',n:'Túnel Roca',b:'cueva',med:3,tras:['ruta9',20],nv:[23,27],enc:[[41,24],[74,22],[66,26],[95,12],[104,16]]},
  {id:'torre',n:'Torre Pokémon',b:'torre',med:3,tras:['tunel',20],nv:[24,28],enc:[[92,68],[93,12],[104,20]]},
  {id:'ruta8',n:'Rutas 7 y 8',b:'hierba',med:3,tras:['tunel',20],nv:[25,29],enc:[[37,17],[58,17],[52,13],[17,13],[63,8],[64,4],[44,12],[70,12],[133,4]]},
  {id:'ruta12',n:'Rutas 12 a 15',b:'mar',med:4,nv:[28,32],enc:[[48,14],[49,6],[44,15],[70,15],[17,15],[83,10],[79,12],[102,6],[132,4],[108,3]]},
  {id:'bicis',n:'Camino de Bicis',b:'ciudad',med:4,tras:['ruta12',25],nv:[30,34],enc:[[84,28],[85,5],[22,23],[20,20],[77,16],[88,8]]},
  {id:'safari',n:'Zona Safari',b:'hierba',med:4,tras:['bicis',25],nv:[31,36],enc:[[30,14],[33,14],[102,16],[111,16],[47,12],[49,8],[128,5],[123,4],[127,4],[115,3],[147,3],[113,1]]},
  {id:'azafran',n:'Ciudad Azafrán',b:'ciudad',med:5,nv:[35,39],enc:[[106,12],[107,12],[122,16],[124,16],[64,16],[88,10],[109,10],[137,5],[131,3]]},
  {id:'central',n:'Central de Energía',b:'metal',med:5,tras:['azafran',25],nv:[37,41],enc:[[100,16],[101,12],[81,18],[82,12],[125,12],[25,12],[26,4],[89,6],[88,8]]},
  {id:'mar',n:'Rutas 19 y 20',b:'mar',med:6,nv:[40,44],enc:[[72,24],[73,12],[120,16],[116,8],[117,8],[90,8],[98,8],[99,6],[119,6],[130,4]]},
  {id:'espuma',n:'Islas Espuma',b:'nieve',med:6,tras:['mar',25],nv:[42,46],enc:[[86,20],[87,10],[54,16],[55,8],[79,14],[80,6],[42,14],[90,8],[61,4]]},
  {id:'mansion',n:'Mansión Pokémon',b:'lava',med:6,tras:['espuma',25],nv:[43,47],enc:[[58,12],[37,12],[77,12],[109,16],[110,6],[88,14],[89,6],[126,12],[132,5],[20,5]]},
  {id:'fosil',n:'Laboratorio de Isla Canela',b:'monte',med:6,tras:['mansion',30],nv:[44,48],enc:[[138,40],[140,40],[142,20]]},
  {id:'ruta21',n:'Ruta 21',b:'mar',med:7,nv:[46,50],enc:[[114,34],[17,16],[20,12],[119,14],[73,16],[18,8]]},
  {id:'rocket',n:'Guarida Rocket',b:'metal',med:7,tras:['ruta21',25],nv:[48,52],enc:[[24,20],[42,20],[110,16],[89,16],[53,16],[97,12]]},
  {id:'ruta23',n:'Ruta 23',b:'monte',med:8,nv:[51,55],enc:[[22,16],[24,14],[28,16],[57,16],[132,8],[64,8],[85,10],[97,12]]},
  {id:'victoria',n:'Calle Victoria',b:'cueva',med:8,tras:['ruta23',30],nv:[54,59],enc:[[67,20],[75,18],[95,16],[105,14],[42,14],[49,10],[112,8]]},
  {id:'celeste',n:'Cueva Celeste',b:'cueva',med:8,liga:1,nv:[62,68],enc:[[82,14],[101,14],[26,8],[28,8],[40,8],[112,12],[113,4],[132,8],[47,10],[148,8],[105,6]]},
 ],
 lideres:[
  {id:'brock',n:'Brock',c:'Ciudad Plateada',t:'rock',medalla:'Roca',tras:['bosque',20],vida:1.3,atq:1.65,eq:[[74,11],[95,13,'rock-tomb']],da:{dinero:1500,mt:'rock-tomb'}},
  {id:'misty',n:'Misty',c:'Ciudad Celeste',t:'water',medalla:'Cascada',tras:['ruta24',25],vida:1.2,atq:1.6,eq:[[118,18],[120,19],[121,21,'water-pulse']],da:{dinero:4000,mt:'water-pulse',regalo:'inicial'}},
  {id:'surge',n:'Lt. Surge',c:'Ciudad Carmín',t:'elec',medalla:'Trueno',tras:['ruta11',25],vida:1.8,atq:2.4,eq:[[100,23],[81,23],[25,24],[26,26,'shock-wave']],da:{dinero:7000,mt:'shock-wave'}},
  {id:'erika',n:'Erika',c:'Ciudad Azulona',t:'leaf',medalla:'Arcoíris',tras:['ruta8',30],vida:1.4,atq:1.75,eq:[[70,30],[114,31],[71,32],[45,33,'giga-drain',{giga:1}]],da:{dinero:12000,mt:'giga-drain',regalo:'inicial'}},
  {id:'koga',n:'Koga',c:'Ciudad Fucsia',t:'poison',medalla:'Alma',tras:['safari',30],vida:1.35,atq:2.7,eq:[[24,38],[42,39],[49,39],[89,40],[110,42,'sludge-bomb']],da:{dinero:20000,mt:'sludge-bomb'}},
  {id:'sabrina',n:'Sabrina',c:'Ciudad Azafrán',t:'psychic',medalla:'Pantano',tras:['central',30],vida:1.25,atq:2.0,eq:[[64,42],[97,42],[122,43],[80,44],[65,46,'psychic',{tera:'psychic'}]],da:{dinero:28000,mt:'psychic'}},
  {id:'blaine',n:'Blaine',c:'Isla Canela',t:'fire',medalla:'Volcán',tras:['mansion',30],vida:1.75,atq:3.5,eq:[[58,47],[77,47],[126,49],[78,50],[59,52,'fire-blast',{giga:1}]],da:{dinero:38000,mt:'fire-blast'}},
  {id:'giovanni',n:'Giovanni',c:'Ciudad Verde',t:'ground',medalla:'Tierra',tras:['rocket',30],vida:1.35,atq:1.75,eq:[[53,53],[51,53],[31,54],[34,55],[115,55],[112,57,'earthquake',{tera:'ground'}]],da:{dinero:50000,mt:'earthquake'}},
  {id:'lorelei',n:'Lorelei',c:'Alto Mando',t:'ice',alto:1,tras:['victoria',40],vida:1.15,atq:2.1,eq:[[87,58],[91,58],[80,58],[124,59],[131,60,'blizzard',{giga:1}]],da:{dinero:60000}},
  {id:'bruno',n:'Bruno',c:'Alto Mando',t:'fighting',alto:1,antes:'lorelei',vida:1.3,atq:2.5,eq:[[95,59],[107,60],[106,60],[62,60],[68,61,'stone-edge',{giga:1}]],da:{dinero:70000}},
  {id:'agatha',n:'Agatha',c:'Alto Mando',t:'ghost',alto:1,antes:'bruno',vida:1.2,atq:2.4,eq:[[94,60],[42,60],[93,60],[24,61],[94,62,'shadow-ball',{mega:'gengarite'}]],da:{dinero:80000}},
  {id:'lance',n:'Lance',c:'Alto Mando',t:'dragon',alto:1,antes:'agatha',vida:1.2,atq:1.7,eq:[[130,61],[148,61],[148,61],[142,62],[149,64,'dragon-claw',{mega:'dragoninite'}]],da:{dinero:90000}},
  {id:'azul',n:'Azul',c:'Campeón de la Liga',t:'normal',alto:1,campeon:1,antes:'lance',vida:1.15,atq:1.45,eq:[[18,63],[65,63],[112,64],[103,63],[130,64,null,{tera:'water'}],['inicial',67]],da:{dinero:150000}},
 ],
 // Jefes: un solo Pokémon enorme (mv = sus ataques; mejor sin los que suben sus propias estadísticas, como Poder Pasado: en un combate tan largo
 // las sube tanto que ya da igual tu nivel). Al ganar hay una tirada de captura que mejora en cada intento. tr = cómo se transforma; prob = en cuántos combates lo hace.
 jefes:[
  {id:'snorlax',b:'hierba',e:143,nv:40,tr:{giga:1,prob:.5},vida:6,atq:1.4,med:4,tras:['ruta12',40],mv:['body-slam','earthquake','crunch','hyper-beam'],c:'Ruta 12',txt:'Duerme en mitad del camino y no deja pasar a nadie.'},
  {id:'zapdos',b:'metal',e:145,nv:52,tr:{tera:'elec',prob:.5},vida:6.4,atq:1.4,med:7,tras:['central',60],mv:['thunderbolt','drill-peck','heat-wave','hurricane'],c:'Central de Energía',txt:'El rugido de la tormenta sale de la sala de máquinas.'},
  {id:'articuno',b:'nieve',e:144,nv:54,tr:{tera:'ice',prob:.5},vida:8,atq:1.2,med:7,tras:['espuma',60],mv:['ice-beam','hurricane','freeze-dry','water-pulse'],c:'Islas Espuma',txt:'Donde aletea, el aire se congela.'},
  {id:'moltres',b:'lava',e:146,nv:60,tr:{tera:'fire',prob:.5},vida:8,atq:1.5,med:8,tras:['victoria',60],mv:['heat-wave','air-slash','solar-beam','sky-attack'],c:'Calle Victoria',txt:'Ilumina la cueva entera con sus alas.'},
  {id:'mewtwo',b:'cueva',e:150,nv:75,tr:{tera:'psychic',prob:.5},vida:8,atq:0.8,med:8,liga:1,tras:['celeste',80],mv:['psystrike','aura-sphere','ice-beam','shadow-ball'],c:'Cueva Celeste',txt:'El Pokémon más fuerte jamás creado.'},
  {id:'mew',b:'mar',e:151,nv:70,tr:{tera:'psychic',prob:.5},vida:6.4,atq:1.45,med:8,liga:1,dex:150,mv:['psychic','flamethrower','thunderbolt','ice-beam'],c:'Isla Suprema',txt:'Solo se deja ver ante quien ha atrapado a todos los demás.'},
 ],
 // Tienda: med = medallas que hacen falta para que se venda
 // Mejoras (para siempre): max = niveles · precio = base · por^nivel
 mejoras:[
  {id:'exp',n:'Repartir Experiencia',i:'exp-share',d:'Cada nivel da un 10 % más de experiencia a todos.',max:10,base:1500,por:2.1},
  {id:'mon',n:'Moneda Amuleto',i:'amulet-coin',d:'Cada nivel da un 10 % más de dinero.',max:10,base:1200,por:2.1},
  {id:'cura',n:'Botiquín',i:'potion',d:'Tu equipo recupera más PS tras cada victoria.',max:5,base:1000,por:3},
  {id:'bola',n:'Mejores Poké Balls',i:'great-ball',d:'Cada nivel atrapa un 50 % más que la Poké Ball normal.',max:4,base:4000,por:6},
  {id:'guar',n:'Guardería',i:'lucky-egg',d:'Los de la caja ganan un 10 % de la experiencia por nivel.',max:5,base:5000,por:3,med:2},
  {id:'iris',n:'Amuleto Iris',i:'shiny-charm',d:'Cada nivel hace que los shinies salgan más a menudo.',max:3,base:60000,por:4,med:4},
 ],
 objetos:[['moon-stone',1,6000],['thunder-stone',2,9000],['water-stone',2,9000],['fire-stone',3,12000],['leaf-stone',3,12000],['cable-link',4,20000]],
 mts:[['brick-break',1,8000],['aerial-ace',2,10000],['dig',2,10000],['x-scissor',3,16000],['rock-slide',4,24000],['shadow-ball',4,28000],['dragon-claw',4,28000],['energy-ball',4,28000],['surf',5,36000],
  ['thunderbolt',5,40000],['ice-beam',5,40000],['flamethrower',5,40000],['poison-jab',5,34000],['dark-pulse',6,46000],['flash-cannon',6,46000],['focus-blast',7,60000],['stone-edge',7,60000],['hyper-beam',8,80000],['giga-impact',8,80000],['blizzard',8,80000],['thunder',8,80000]],
 // Para dinamaxizarse y teracristalizar: [clave, medallas, precio]. Una sola compra vale para todo el equipo; en cada combate se usa una vez
 claves:[['maximunequera',3,12000],['orbe-tera',5,30000]],
 // Megapiedras: [clave, especie, medallas, precio]. Solo se usan en gimnasios y jefes, y solo una por combate
 megas:[['venusaurite',3],['charizardite-x',6],['charizardite-y',6],['blastoisinite',9],['beedrillite',15],['pidgeotite',18],['raichunite-x',26],['raichunite-y',26],['clefablite',36],['alakazite',65],['victreebelite',71],
  ['slowbronite',80],['gengarite',94],['kangaskhanite',115],['starminite',121],['pinsirite',127],['gyaradosite',130],['aerodactylite',142],['dragoninite',149],['mewtwonite-x',150],['mewtwonite-y',150]].map(([k,e])=>[k,e,8,150000]),
};
if(typeof module!=='undefined')module.exports=KANTO;
