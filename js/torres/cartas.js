// DUELO DE TORRES · Cartas y números del modo. Para añadir un Pokémon basta una línea en CARTAS: su vida, daño, velocidad y COSTE salen solos de sus
// estadísticas base (s) y de su papel (rol). Los hechizos llevan sus números escritos.
// Va el primero de js/torres/.
const TORRES_CFG={
 ancho:18,alto:28,            // campo en casillas (el tuyo es la mitad de abajo)
 rio:[13,15],puentes:[3.5,14.5],anchoPuente:2.6,
 tiempo:180,doble:60,extra:60, // segundos de partida, los últimos con energía doble, y la prórroga
 energia:{ini:5,max:10,cada:2.8},
 mazo:8,mano:4,
 torre:{vida:1900,dano:84,cad:.8,alc:6.6,r:1.4,id:81,t:'elec'},   // Magnemite en las dos de los lados
 rey:{vida:3000,dano:100,cad:1,alc:6.6,r:1.9,id:34,t:'poison'},    // Nidoking en la del centro
 tipos:{4:1.5,2:1.3,1:1,.5:.8,.25:.65,0:.5},   // eficacia suavizada
 espera:1,                     // lo que tarda en activarse un Pokémon al sacarlo
 vista:5.5,
};
// vida y dano multiplican lo que sale de sus estadísticas; cad = segundos entre golpes; alc = alcance en casillas; area = radio del golpe
const TORRES_ROL={
 tanque:{n:'Tanque',d:'Aguanta muchísimo y pega despacio.',vida:1.9,dano:.82,cad:1.5,alc:.7},
 rompe:{n:'Rompetorres',d:'Va directo a las torres y no hace caso a nadie.',vida:1.75,dano:1.4,cad:1.5,alc:.7,solo:'torres'},
 luchador:{n:'Luchador',d:'Pega muy fuerte de cerca.',vida:1.1,dano:1.42,cad:1.2,alc:.7},
 veloz:{n:'Veloz',d:'Rápido, con golpes seguidos.',vida:.78,dano:1.5,cad:.8,alc:.7,vel:.35},
 distancia:{n:'A distancia',d:'Ataca desde lejos, también a los que vuelan.',vida:.5,dano:1.15,cad:1.1,alc:5},
 explosivo:{n:'Explosivo',d:'Sus ataques alcanzan a todos los que estén juntos.',vida:.5,dano:.88,cad:1.5,alc:4.5,area:1.5},
 artillero:{n:'Artillero',d:'Aguanta bien y dispara desde lejos.',vida:.8,dano:1,cad:1.4,alc:4.6},
 volador:{n:'Volador',d:'Cruza el río por donde quiera. Los de cuerpo a cuerpo no le alcanzan.',vida:.9,dano:.9,cad:1.4,alc:3.2,area:1.2,vuela:1},
 grupo:{n:'Grupo',d:'Salen tres a la vez. Baratos, pero caen con cualquier golpe en área.',vida:.42,dano:1,cad:1,alc:.6,num:3},
 bandada:{n:'Bandada',d:'Salen tres a la vez, y vuelan.',vida:.46,dano:1.05,cad:1.1,alc:.8,num:3,vuela:1},
};
// s = [PS, ataque, defensa, at. esp., def. esp., velocidad] · t = tipos · a = tipo de su ataque · fx = dibujo del ataque
// mas = coste de más y aj = fuerza x aj: retoques después de medir miles de partidas
// r_ = rareza (c común, r rara, e épica, l legendaria) · ar = arena desde la que puede tocar en las Poké Balls
const CARTAS=[
 {k:'rattata',id:19,n:'Rattata',rol:'grupo',t:['normal'],a:'normal',atq:'Hipercolmillo',fx:'mordisco',r_:'c',ar:1,s:[30,56,35,25,35,72]},
 {k:'pikachu',id:25,n:'Pikachu',rol:'distancia',t:['elec'],a:'elec',atq:'Impactrueno',fx:'rayo',r_:'c',ar:1,aj:1.1,s:[35,55,40,50,50,90]},
 {k:'zubat',id:41,n:'Zubat',rol:'bandada',t:['poison','flying'],a:'flying',atq:'Ataque Ala',fx:'tajo',r_:'c',ar:1,s:[40,45,35,30,40,55]},
 {k:'sandslash',id:28,n:'Sandslash',rol:'luchador',t:['ground'],a:'ground',atq:'Excavar',fx:'tajo',r_:'c',ar:1,aj:.9,s:[75,100,110,45,55,65]},
 {k:'victreebel',id:71,n:'Victreebel',rol:'distancia',t:['leaf','poison'],a:'leaf',atq:'Hoja Afilada',fx:'hoja',r_:'c',ar:1,s:[80,105,65,100,70,70]},
 {k:'blastoise',id:9,n:'Blastoise',rol:'artillero',t:['water'],a:'water',atq:'Pistola Agua',fx:'gota',r_:'r',ar:1,s:[79,83,100,85,105,78]},
 {k:'golem',id:76,n:'Golem',rol:'rompe',t:['rock','ground'],a:'rock',atq:'Lanzarrocas',fx:'roca',r_:'r',ar:1,aj:.96,s:[80,120,130,55,65,45]},
 {k:'geodude',id:74,n:'Geodude',rol:'grupo',t:['rock','ground'],a:'rock',atq:'Lanzarrocas',fx:'roca',r_:'c',ar:1,s:[40,80,100,30,30,20]},
 {k:'beedrill',id:15,n:'Beedrill',rol:'veloz',t:['bug','poison'],a:'bug',atq:'Ataque Furia',fx:'tajo',r_:'c',ar:1,s:[65,90,40,45,80,75]},
 {k:'onix',id:95,n:'Onix',rol:'tanque',t:['rock','ground'],a:'rock',atq:'Atadura',fx:'roca',r_:'r',ar:1,mas:1,s:[35,45,160,30,45,70]},
 {k:'poliwrath',id:62,n:'Poliwrath',rol:'luchador',t:['water','fighting'],a:'water',atq:'Cascada',fx:'puno',r_:'c',ar:2,aj:.94,s:[90,95,95,70,90,70]},
 {k:'starmie',id:121,n:'Starmie',rol:'explosivo',t:['water','psychic'],a:'psychic',atq:'Psicorrayo',fx:'psi',r_:'r',ar:2,aj:.97,s:[60,75,85,100,85,115]},
 {k:'gyarados',id:130,n:'Gyarados',rol:'volador',t:['water','flying'],a:'water',atq:'Hidrobomba',fx:'gota',r_:'e',ar:2,s:[95,125,79,60,100,81]},
 {k:'raichu',id:26,n:'Raichu',rol:'explosivo',t:['elec'],a:'elec',atq:'Chispazo',fx:'rayo',r_:'r',ar:3,s:[60,90,55,90,80,110]},
 {k:'jolteon',id:135,n:'Jolteon',rol:'distancia',t:['elec'],a:'elec',atq:'Rayo',fx:'rayo',r_:'r',ar:3,s:[65,65,60,110,95,130]},
 {k:'machamp',id:68,n:'Machamp',rol:'luchador',t:['fighting'],a:'fighting',atq:'Tajo Cruzado',fx:'puno',r_:'r',ar:3,aj:.97,s:[90,130,80,65,85,55]},
 {k:'vileplume',id:45,n:'Vileplume',rol:'artillero',t:['leaf','poison'],a:'leaf',atq:'Danza Pétalo',fx:'hoja',r_:'c',ar:4,s:[75,80,85,110,90,50]},
 {k:'exeggutor',id:103,n:'Exeggutor',rol:'rompe',t:['leaf','psychic'],a:'leaf',atq:'Bomba Germen',fx:'puno',r_:'r',ar:4,s:[95,95,85,125,75,55]},
 {k:'scyther',id:123,n:'Scyther',rol:'veloz',t:['bug','flying'],a:'bug',atq:'Tijera X',fx:'tajo',r_:'r',ar:4,s:[70,110,80,55,80,105]},
 {k:'gengar',id:94,n:'Gengar',rol:'explosivo',t:['ghost','poison'],a:'ghost',atq:'Bola Sombra',fx:'bola',r_:'e',ar:4,aj:.94,s:[60,65,60,130,75,110]},
 {k:'hitmonlee',id:106,n:'Hitmonlee',rol:'veloz',t:['fighting'],a:'fighting',atq:'Patada Salto',fx:'puno',r_:'c',ar:5,aj:1.07,s:[50,120,53,35,110,87]},
 {k:'magneton',id:82,n:'Magneton',rol:'distancia',t:['elec','steel'],a:'elec',atq:'Bola Voltio',fx:'rayo',r_:'c',ar:5,s:[50,60,95,120,70,70]},
 {k:'kangaskhan',id:115,n:'Kangaskhan',rol:'luchador',t:['normal'],a:'normal',atq:'Puño Mareo',fx:'puno',r_:'r',ar:5,aj:.92,s:[105,95,80,40,80,90]},
 {k:'alakazam',id:65,n:'Alakazam',rol:'distancia',t:['psychic'],a:'psychic',atq:'Psíquico',fx:'psi',r_:'e',ar:5,aj:.94,s:[55,50,45,135,95,120]},
 {k:'snorlax',id:143,n:'Snorlax',rol:'tanque',t:['normal'],a:'normal',atq:'Golpe Cuerpo',fx:'puno',r_:'e',ar:5,aj:.89,s:[160,110,65,65,110,30]},
 {k:'weezing',id:110,n:'Weezing',rol:'explosivo',t:['poison'],a:'poison',atq:'Bomba Lodo',fx:'bola',r_:'c',ar:6,aj:1.05,s:[65,90,120,85,70,60]},
 {k:'magmar',id:126,n:'Magmar',rol:'artillero',t:['fire'],a:'fire',atq:'Puño Fuego',fx:'fuego',r_:'c',ar:6,aj:1.05,s:[65,95,57,100,85,93]},
 {k:'arcanine',id:59,n:'Arcanine',rol:'veloz',t:['fire'],a:'fire',atq:'Colmillo Ígneo',fx:'mordisco',r_:'r',ar:6,s:[90,110,80,100,80,95]},
 {k:'charizard',id:6,n:'Charizard',rol:'volador',t:['fire','flying'],a:'fire',atq:'Lanzallamas',fx:'fuego',r_:'e',ar:6,aj:1.08,s:[78,84,78,109,85,100]},
 {k:'rhydon',id:112,n:'Rhydon',rol:'rompe',t:['ground','rock'],a:'ground',atq:'Megacuerno',fx:'puno',r_:'r',ar:7,aj:.89,s:[105,130,120,45,45,40]},
 {k:'lapras',id:131,n:'Lapras',rol:'artillero',t:['water','ice'],a:'ice',atq:'Rayo Hielo',fx:'hielo',r_:'e',ar:7,aj:1.06,s:[130,85,80,85,95,60]},
 {k:'dragonite',id:149,n:'Dragonite',rol:'volador',t:['dragon','flying'],a:'dragon',atq:'Pulso Dragón',fx:'bola',r_:'e',ar:7,s:[91,134,95,100,100,80]},
 {k:'articuno',id:144,n:'Articuno',rol:'volador',t:['ice','flying'],a:'ice',atq:'Ventisca',fx:'hielo',r_:'l',ar:7,aj:1.05,s:[90,85,100,95,125,85]},
 {k:'zapdos',id:145,n:'Zapdos',rol:'volador',t:['elec','flying'],a:'elec',atq:'Trueno',fx:'rayo',r_:'l',ar:7,s:[90,90,85,125,90,100]},
 {k:'moltres',id:146,n:'Moltres',rol:'volador',t:['fire','flying'],a:'fire',atq:'Ataque Celestial',fx:'fuego',r_:'l',ar:7,s:[90,100,90,125,85,90]},
 {k:'mewtwo',id:150,n:'Mewtwo',rol:'explosivo',t:['psychic'],a:'psychic',atq:'Onda Mental',fx:'psi',r_:'l',ar:7,mas:1,s:[106,110,90,154,90,130]},
 {k:'terremoto',n:'Terremoto',hechizo:1,a:'ground',r_:'c',ar:1,coste:4,r:3,dano:500,aTorre:.35,dura:.9,suelo:1,d:'Daño en área. No afecta a los que vuelan.'},
 {k:'ventisca',n:'Ventisca',hechizo:1,a:'ice',r_:'r',ar:2,coste:3,r:3.2,dano:250,aTorre:.35,dura:.7,hiela:2.5,lento:3,d:'Congela 2,5 segundos a los que pille y los deja lentos 3 más.'},
 {k:'trueno',n:'Trueno',hechizo:1,a:'elec',r_:'c',ar:3,coste:2,r:2.2,dano:310,aTorre:.35,dura:.4,d:'Barato y muy rápido, en una zona pequeña.'},
 {k:'deseo',n:'Deseo',hechizo:1,a:'fairy',r_:'c',ar:4,coste:3,r:3.2,dano:0,cura:700,aTorre:0,dura:.6,d:'Cura a tus Pokémon de la zona. No arregla torres.'},
 {k:'cometa-draco',n:'Cometa Draco',corto:'C. Draco',hechizo:1,a:'dragon',r_:'e',ar:6,coste:6,r:3,dano:1050,aTorre:.4,dura:1.3,d:'Meteoritos que arrasan todo lo que haya debajo, pero tardan en caer.'},
];
const CARTA={};
for(const c of CARTAS){CARTA[c.k]=c;if(c.hechizo)continue;
 const R=TORRES_ROL[c.rol],[ps,atq,def,ae,de,vel]=c.s,num=c.num=R.num||1;
 c.vida=Math.round((ps*2+def+de)*4.5*R.vida);
 c.cad=R.cad;c.dano=Math.round(Math.max(atq,ae)*R.dano*R.cad);   // Math.max/cad = daño por segundo
 c.alc=R.alc;c.area=R.area||0;c.vuela=!!R.vuela;c.solo=R.solo;c.lejos=R.alc>1.5;
 c.vel=.72+vel*.0072+(R.vel||0);c.r=num>1?.45:c.vida>1900?.8:.6;c.d=R.d;
 // Coste: lo que vale en combate (aguante × daño), más lo que ganan el alcance, el área, volar y ser rápido
 const val=Math.sqrt(c.vida*num*c.dano/c.cad*num)*(1+(c.lejos?.12*c.alc:0)+(c.area?.25:0)+(c.vuela?.2:0)+(R.vel||0)*.4)*(c.solo?.8:c.rol==='tanque'?1.14:1)*(num>1?.72:1);
 c.val=val;c.coste=Math.max(1,Math.min(9,Math.round(val/118)+(c.mas||0)));
 if(c.aj){c.vida=Math.round(c.vida*c.aj);c.dano=Math.round(c.dano*c.aj)}
}
const MAZO_INICIAL=['rattata','pikachu','zubat','sandslash','victreebel','blastoise','golem','terremoto'];
// Arenas: copas para llegar y colores del campo (campo en dibujo-torres.js)
const ARENAS=[{n:'Ciudad Plateada',c:0,tema:'roca'},{n:'Ciudad Celeste',c:100,tema:'agua'},{n:'Ciudad Carmín',c:250,tema:'arena'},{n:'Ciudad Azulona',c:450,tema:'flores'},{n:'Ciudad Azafrán',c:700,tema:'ciudad'},{n:'Isla Canela',c:1000,tema:'lava'},{n:'Meseta Añil',c:1350,tema:'noche'}];
// Contra quién te toca en cada arena: [sprite (js/inicio/entrenadores.js), clase, m o f]. El nombre se sortea. Solo es el dibujo: las reglas del rival están en coleccion-torres.js
const RIVALES_TO=[
 [['youngster','Joven','m'],['lass','Chica','f'],['hiker','Montañero','m'],['bugcatcher','Cazabichos','m'],['camper','Campista','m'],['picnicker','Dominguera','f']],
 [['swimmerf','Nadadora','f'],['swimmerm','Nadador','m'],['fisherman','Pescador','m'],['beauty','Bella','f'],['parasollady','Señorita','f'],['lass','Chica','f']],
 [['sailor','Marinero','m'],['gentleman','Caballero','m'],['guitarist','Guitarrista','m'],['engineer','Ingeniero','m'],['fisherman','Pescador','m'],['lady','Dama','f']],
 [['aromalady','Aromática','f'],['gardener','Jardinero','m'],['gambler','Jugador','m'],['beauty','Bella','f'],['picnicker','Dominguera','f'],['pokemonbreeder','Criapokémon','f']],
 [['psychic','Médium','m'],['psychicf','Médium','f'],['blackbelt','Karateka','m'],['battlegirl','Luchadora','f'],['scientist','Científico','m'],['juggler','Malabarista','m']],
 [['burglar','Ladrón','m'],['biker','Motorista','m'],['firebreather','Tragafuegos','m'],['scientistf','Científica','f'],['supernerd','Supernecio','m'],['kindler','Pirómano','m']],
 [['acetrainer','Entrenador guay','m'],['acetrainerf','Entrenadora guay','f'],['dragontamer','Domadragón','m'],['veteran','Veterano','m'],['veteranf','Veterana','f'],['tamer','Domador','m']]];
const NOMBRES_TO={m:['Hugo','Leo','Mario','Iván','Óscar','Bruno','Dani','Álex','Rubén','Nico','Saúl','Marcos','Tomás','Jaime','Raúl','Pablo'],f:['Lucía','Noa','Carla','Irene','Marta','Vera','Alba','Nora','Sara','Elena','Julia','Inés','Clara','Aitana','Lola','Ana']};
const FINAL_TO={mewtwo:['giovanni','Giovanni','Jefe Rocket'],articuno:['lorelei-gen3','Lorelei','Alto Mando'],zapdos:['ltsurge','Lt. Surge','Líder'],moltres:['blaine','Blaine','Líder']};   // la final de cada torneo: sprite, nombre y clase
const RAREZA={c:{n:'Común',col:'#cbd5e1'},r:{n:'Rara',col:'#fb923c'},e:{n:'Épica',col:'#c084fc'},l:{n:'Legendaria',col:'#5eead4'}};
const fuerzaNivel=n=>1+.05*((n||1)-1);   // cada nivel, un 5 % más de vida y daño (6 niveles: hasta un 25 %)
