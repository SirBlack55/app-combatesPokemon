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
const CARTAS=[
 {k:'rattata',id:19,n:'Rattata',rol:'grupo',t:['normal'],a:'normal',atq:'Hipercolmillo',fx:'mordisco',s:[30,56,35,25,35,72]},
 {k:'pikachu',id:25,n:'Pikachu',rol:'distancia',t:['elec'],a:'elec',atq:'Impactrueno',fx:'rayo',s:[35,55,40,50,50,90]},
 {k:'zubat',id:41,n:'Zubat',rol:'bandada',t:['poison','flying'],a:'flying',atq:'Ataque Ala',fx:'tajo',s:[40,45,35,30,40,55]},
 {k:'sandslash',id:28,n:'Sandslash',rol:'luchador',t:['ground'],a:'ground',atq:'Excavar',fx:'tajo',s:[75,100,110,45,55,65]},
 {k:'victreebel',id:71,n:'Victreebel',rol:'distancia',t:['leaf','poison'],a:'leaf',atq:'Hoja Afilada',fx:'hoja',s:[80,105,65,100,70,70]},
 {k:'gengar',id:94,n:'Gengar',rol:'explosivo',t:['ghost','poison'],a:'ghost',atq:'Bola Sombra',fx:'bola',s:[60,65,60,130,75,110]},
 {k:'scyther',id:123,n:'Scyther',rol:'veloz',t:['bug','flying'],a:'bug',atq:'Tijera X',fx:'tajo',s:[70,110,80,55,80,105]},
 {k:'blastoise',id:9,n:'Blastoise',rol:'artillero',t:['water'],a:'water',atq:'Pistola Agua',fx:'gota',s:[79,83,100,85,105,78]},
 {k:'machamp',id:68,n:'Machamp',rol:'luchador',t:['fighting'],a:'fighting',atq:'Tajo Cruzado',fx:'puno',s:[90,130,80,65,85,55]},
 {k:'golem',id:76,n:'Golem',rol:'rompe',t:['rock','ground'],a:'rock',atq:'Lanzarrocas',fx:'roca',s:[80,120,130,55,65,45]},
 {k:'charizard',id:6,n:'Charizard',rol:'volador',t:['fire','flying'],a:'fire',atq:'Lanzallamas',fx:'fuego',s:[78,84,78,109,85,100]},
 {k:'snorlax',id:143,n:'Snorlax',rol:'tanque',t:['normal'],a:'normal',atq:'Golpe Cuerpo',fx:'puno',s:[160,110,65,65,110,30]},
 {k:'terremoto',n:'Terremoto',hechizo:1,a:'ground',atq:'Terremoto',coste:4,r:3,dano:500,aTorre:.35,dura:.9,suelo:1,d:'Daño en área. No afecta a los que vuelan.'},
 {k:'ventisca',n:'Ventisca',hechizo:1,a:'ice',atq:'Ventisca',coste:3,r:3.2,dano:170,aTorre:.35,dura:.7,hiela:2.5,lento:3,d:'Congela 2,5 segundos a los que pille y los deja lentos 3 más.'},
];
const CARTA={};
for(const c of CARTAS){CARTA[c.k]=c;if(c.hechizo)continue;
 const R=TORRES_ROL[c.rol],[ps,atq,def,ae,de,vel]=c.s,num=c.num=R.num||1;
 c.vida=Math.round((ps*2+def+de)*4.5*R.vida);
 c.cad=R.cad;c.dano=Math.round(Math.max(atq,ae)*R.dano*R.cad);   // Math.max/cad = daño por segundo
 c.alc=R.alc;c.area=R.area||0;c.vuela=!!R.vuela;c.solo=R.solo;c.lejos=R.alc>1.5;
 c.vel=.72+vel*.0072+(R.vel||0);c.r=num>1?.45:c.vida>1900?.8:.6;c.d=R.d;
 // Coste: lo que vale en combate (aguante × daño), más lo que ganan el alcance, el área, volar y ser rápido
 const val=Math.sqrt(c.vida*num*c.dano/c.cad*num)*(1+(c.lejos?.12*c.alc:0)+(c.area?.25:0)+(c.vuela?.3:0)+(R.vel||0)*.4)*(c.solo?.8:c.rol==='tanque'?1.14:1)*(num>1?.72:1);
 c.val=val;c.coste=Math.max(1,Math.min(9,Math.round(val/118)));
}
const MAZO_INICIAL=['rattata','pikachu','sandslash','gengar','blastoise','charizard','snorlax','terremoto'];
