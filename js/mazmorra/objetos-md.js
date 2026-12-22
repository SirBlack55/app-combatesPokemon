// MUNDO MISTERIOSO · Objetos de las mazmorras (datos). Los efectos están en motor-md.js (función usarObjeto).
// peso = probabilidad de aparecer en el suelo · ef = qué hace al usarlo
//   barriga: llena la barriga (n puntos, o 'max' para llenarla del todo) · curaPct: cura ese % de los PS
//   pp: recupera todos los PP · revivir: se usa sola cuando el Pokémon se debilita
//   lanzar: se tira en línea (10 casillas) y hace ese daño fijo · explota: daña a todos los rivales de alrededor (% de sus PS)
const OBJETOS_MD={
  manzana:     {n:'Manzana',           icono:'🍎',peso:26,ef:{barriga:50},        desc:'Llena 50 de barriga.'},
  manzanaG:    {n:'Manzana Grande',    icono:'🍏',peso:5, ef:{barriga:'max'},     desc:'Llena la barriga del todo.'},
  aranja:      {n:'Baya Aranja',       icono:'🫐',peso:24,ef:{curaPct:50},        desc:'Recupera la mitad de los PS.'},
  zidra:       {n:'Baya Zidra',        icono:'🍋',peso:6, ef:{curaPct:100},       desc:'Recupera todos los PS.'},
  elixir:      {n:'Elixir Máx.',       icono:'🧪',peso:6, ef:{pp:true},           desc:'Recupera los PP de todos los ataques.'},
  revivir:     {n:'Semilla Revivir',   icono:'🌱',peso:4, ef:{revivir:true},      desc:'Si un Pokémon de tu equipo se debilita, lo revive con todos los PS (se usa sola).'},
  explosiva:   {n:'Semilla Explosiva', icono:'💥',peso:9, ef:{explota:40},        desc:'Daña a los rivales de alrededor (40 % de sus PS).'},
  gravilla:    {n:'Piedra Gravilla',   icono:'🪨',peso:20,ef:{lanzar:10},         desc:'Se lanza hacia delante (10 casillas) y hace 10 de daño.'},
};
const MOCHILA_MAX=20,BARRIGA_MAX=100,ALMACEN_MAX=200;
// Dinero del suelo (no va a la mochila: se suma a los Poké de la expedición)
OBJETOS_MD.poke={n:'Poké',icono:'💰',peso:20,ef:{},desc:'Dinero.',dinero:true};
// Precios de la tienda (se vende por la mitad). El que no tiene precio no se vende en la tienda.
const PRECIOS_MD={manzana:50,manzanaG:150,aranja:60,zidra:250,elixir:300,revivir:400,explosiva:150,gravilla:10,cura:120};
// Objeto extra para los estados alterados
OBJETOS_MD.cura={n:'Semilla Cura',icono:'🌿',peso:8,ef:{curaEstado:true},desc:'Cura el estado alterado (sueño, veneno, parálisis...).'};

// Estados alterados que funcionan en las mazmorras (t = turnos que duran; los de sueño/congelación se sortean entre 2 y 4)
const ESTADOS_MD={
  slp:{n:'Dormido',      ic:'💤',c:'#a5b4fc',dur:[2,4]},
  frz:{n:'Congelado',    ic:'❄️',c:'#67e8f9',dur:[2,4]},
  par:{n:'Paralizado',   ic:'⚡',c:'#fde047',dur:[12,12]},
  psn:{n:'Envenenado',   ic:'☠️',c:'#c084fc',dur:[15,15]},
  tox:{n:'Muy envenenado',ic:'☠️',c:'#a855f7',dur:[15,15]},
  brn:{n:'Quemado',      ic:'🔥',c:'#fb923c',dur:[15,15]},
  cnf:{n:'Confuso',      ic:'💫',c:'#f9a8d4',dur:[3,5]},
};
// Trampas: escondidas hasta que alguien de tu equipo las pisa (los enemigos no las activan)
const TRAMPAS_MD={
  veneno:  {n:'Trampa Veneno',      ic:'☠️',peso:3,desc:'Envenena'},
  sueno:   {n:'Trampa Sueño',       ic:'💤',peso:3,desc:'Duerme'},
  paralisis:{n:'Trampa Parálisis',  ic:'⚡',peso:2,desc:'Paraliza'},
  tele:    {n:'Trampa Teletransporte',ic:'🌀',peso:3,desc:'Te lleva a otra sala'},
  bomba:   {n:'Trampa Bomba',       ic:'💣',peso:2,desc:'Explota y daña a todos los de alrededor'},
  hambre:  {n:'Trampa Hambre',      ic:'🍽️',peso:2,desc:'Vacía 20 de barriga'},
};
