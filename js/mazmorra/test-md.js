// TEST DE PERSONALIDAD de Mundo Misterioso: los caracteres, qué Pokémon sale, las preguntas y las cuentas. Solo datos y lógica: lo que se ve está en pantalla-test.js y aura-md.js.
//  · Hay 8 caracteres (CARACTER). Al acabar cuentan los dos que más pesan: el primero es tu carácter y el segundo, su toque.
//    Cada pareja es un Pokémon distinto: 8 × 7 = 56, elegidos a mano (QUIEN). Son también los que se pueden elegir sin hacer el test y los que pueden ser tu compañero.
//  · Cambiar un Pokémon: su número y su frase en QUIEN. Que sea de primera etapa y que a nivel 5 tenga algún ataque que haga daño.
//  · Añadir una pregunta: una entrada más en PREGUNTAS, con 4 respuestas. Delante de cada una van el carácter que suma (2 puntos) y su toque (1 punto).
//    Hay dos preguntas por cada grupo de cuatro caracteres, y cada pareja carácter + toque sale dos veces: así nadie parte con ventaja. Lo mejor es añadirlas copiando los cuatro de otra.
//  · T=TestMD.nuevo() empieza un test: T.pregunta() la que toca · T.responde(i) · T.deshaz() la anterior · T.acabado · T.resultado()
const TestMD=(()=>{
const TOTAL=9;   // preguntas por test: 8 repartidas por igual y una última que enfrenta a los caracteres que van ganando

// n = nombre · tono = de qué color es su aura, dicho con palabras · c = ese color · nota = cómo suena (Hz) · m = cómo es quien lo tiene
const CARACTER={
 valor:{n:'Valentía',tono:'rojo',c:'#f2483c',nota:523,m:'Cuando algo da miedo, das un paso adelante. También te tiemblan las piernas, pero hay cosas que te importan más.'},
 alegria:{n:'Alegría',tono:'amarillo',c:'#ffd03a',nota:784,m:'Contagias las ganas de pasarlo bien. Donde los demás ven un día de lluvia, tú ves charcos para saltar.'},
 calma:{n:'Calma',tono:'verde',c:'#4fc964',nota:392,m:'Vas a tu ritmo y no hay prisa que te lo cambie. Cuando todo el mundo corre en círculos, a ti se te ocurre qué hacer.'},
 timidez:{n:'Timidez',tono:'azul',c:'#4f7df5',nota:1175,m:'Hablas poco y te fijas en todo. Te cuesta arrancar con gente nueva, pero quien llega a conocerte se queda.'},
 curiosidad:{n:'Curiosidad',tono:'turquesa',c:'#36cfe0',nota:880,m:'Para ti el mundo está lleno de puertas y quieres abrirlas todas. Preguntas, pruebas, te equivocas y vuelves a preguntar.'},
 picardia:{n:'Picardía',tono:'violeta',c:'#a45cf0',nota:1047,m:'Tienes chispa y la usas. Si hay un atajo, un truco o una broma de por medio, lo has visto antes que nadie.'},
 bondad:{n:'Bondad',tono:'rosa',c:'#ff7fb8',nota:659,m:'Te sale solo cuidar de los demás. Te acuerdas de lo que le pasa a cada uno y duermes mejor si todos están bien.'},
 empeno:{n:'Determinación',tono:'naranja',c:'#ff8f2b',nota:587,m:'Cuando se te mete algo en la cabeza, sale. Te caes, te levantas y lo vuelves a intentar un poco mejor.'}};
const TODOS=Object.keys(CARACTER);

// QUIEN[carácter][toque] = [número de Pokédex, en qué se parece a ti]
const QUIEN={
 valor:{
  alegria:[498,'Tepig se mete en la pelea con una sonrisa y sale preguntando qué hay de comer. Así vas tú por la vida.'],
  calma:[258,'Mudkip nota el peligro antes que nadie y se planta delante sin perder los nervios. Tú tampoco necesitas hacer ruido.'],
  timidez:[403,'Cuando Shinx se asusta, brilla más que nunca. Por dentro tiemblas, pero los demás solo ven la luz.'],
  curiosidad:[371,'Bagon sueña con volar y se tira de cabeza a probarlo una y otra vez. Tú tampoco te quedas con la duda.'],
  picardia:[158,'Totodile se lanza a todo con la boca abierta y cara de estar tramando algo. Casi siempre es verdad. ¿Te suena?'],
  bondad:[4,'La llama de Charmander arde más fuerte cuando defiende a quien quiere. A ti te pasa lo mismo.'],
  empeno:[447,'Riolu puede correr toda la noche sin rendirse. Tú también llegas hasta el final, cueste lo que cueste.']},
 alegria:{
  valor:[813,'Scorbunny no sabe estarse quieto: calienta las patas y sale disparado. Tú también te apuntas primero y preguntas después.'],
  calma:[194,'Wooper va por el mundo con la misma sonrisa todos los días. Pase lo que pase, tú también le encuentras algo bueno.'],
  timidez:[255,'Torchic va dando saltitos detrás de quien más quiere. Necesitas coger confianza, pero cuando la tienes no hay quien te pare.'],
  curiosidad:[300,'Skitty persigue todo lo que se mueve, incluida su propia cola. A ti también te hace feliz cualquier cosa nueva.'],
  picardia:[390,'Chimchar salta, trepa y la lía con gracia. Contigo nadie se aburre, aunque a veces haya que recoger después.'],
  bondad:[25,'Pikachu saluda a sus amigos juntando las colas y compartiendo chispas. A tu lado, la gente se siente en casa.'],
  empeno:[728,'Popplio ensaya con sus globos de agua hasta que le salen perfectos. Tú también te esfuerzas en lo que te divierte.']},
 calma:{
  valor:[252,'Treecko no aparta la mirada ni ante un rival enorme. No levantas la voz, pero a ti nadie te mueve de tu sitio.'],
  alegria:[909,'Fuecoco se toma la vida con buen humor y sin prisa, sobre todo si hay comida. Un plan perfecto también para ti.'],
  timidez:[831,'Si hay jaleo, Wooloo se hace una bola y se va rodando. Tú también prefieres la paz a tener razón.'],
  curiosidad:[656,'Froakie parece en las nubes, pero no se le escapa nada de lo que pasa a su alrededor. A ti tampoco.'],
  picardia:[446,'Munchlax parece que solo piensa en comer, y entre el pelo lleva escondida la merienda de otro. Qué bien disimuláis.'],
  bondad:[1,'Bulbasaur pone paz allá donde va. A ti también te buscan cuando hace falta alguien que escuche.'],
  empeno:[387,'Turtwig va despacio, pero va. Paso a paso acabas llegando más lejos que quienes salieron corriendo.']},
 timidez:{
  valor:[155,'Cyndaquil se hace una bola cuando se asusta, pero si hace falta enciende el lomo. Tú también guardas ese fuego.'],
  alegria:[35,'Clefairy se esconde de casi todos y baila las noches de luna llena. Con la gente de confianza, tú también eres una fiesta.'],
  calma:[722,'Rowlet está a gusto en sitios pequeños y tranquilos, como dentro de una mochila. Tú también tienes tu rincón favorito.'],
  curiosidad:[54,'Psyduck le da tantas vueltas a todo que le duele la cabeza. ¿Te suena? Lo bueno es que de ahí salen ideas geniales.'],
  picardia:[37,'Cuando algo le supera, Vulpix se hace el herido y se escabulle. A ti también te sobran trucos para irte sin dar la nota.'],
  bondad:[816,'Cuando llora Sobble, lloran todos. Tú también lo sientes todo mucho, y por eso entiendes tan bien a los demás.'],
  empeno:[104,'Cubone es de pocas palabras y mucho aguante. Tú también sigues adelante en silencio, y eso tiene mucho mérito.']},
 curiosidad:{
  valor:[650,'Chespin mete la cabeza en todas partes, que para eso la tiene tan dura. Tú también investigas primero y te preocupas luego.'],
  alegria:[610,'Axew prueba los colmillos en todo lo que encuentra y se lo pasa en grande. Tú también descubres el mundo jugando.'],
  calma:[495,'Snivy observa, piensa y solo entonces se mueve. Tú también quieres entender las cosas antes de tocarlas.'],
  timidez:[677,'Espurr lo mira todo con los ojos muy abiertos y no dice ni mu. Tú también te enteras de más de lo que cuentas.'],
  picardia:[443,'Gible muerde lo que no conoce, solo para ver qué es. Tú también aprendes probando, aunque alguien se queje.'],
  bondad:[133,'Eevee puede llegar a ser muchas cosas distintas. Tú también te interesas por todo y te llevas bien con cualquiera.'],
  empeno:[653,'Fennekin mordisquea ramitas como quien muerde el lápiz al estudiar. Cuando un tema te engancha, no paras hasta dominarlo.']},
 picardia:{
  valor:[7,'Squirtle moja a todo el mundo y se parte de risa, pero si hay un incendio llega el primero. Contigo pasa igual.'],
  alegria:[906,'Sprigatito pone carita y consigue que todos le hagan caso. Tú también tienes ese encanto peligroso, y lo sabes.'],
  calma:[453,'Croagunk prepara la broma sin cambiar la cara. Tú tampoco necesitas reírte para que los demás se partan.'],
  timidez:[570,'Zorua se disfraza de cualquiera para que no sepan cómo es de verdad. A ti también te sirve el humor de escondite.'],
  curiosidad:[810,'Grookey trastea con todo lo que encuentra y, si hace ruido, mejor. Tú también conviertes cualquier cosa en un juego.'],
  bondad:[674,'Pancham pone cara de malo y se le escapa la sonrisa en cuanto lo acarician. Tu fachada tampoco engaña a nadie.'],
  empeno:[52,'Meowth siempre tiene un plan, y si acaba en monedas, mejor. Si te falla el A, tú también tienes un B y un C.']},
 bondad:{
  valor:[58,'Growlithe planta cara a quien sea para defender a los suyos. Contigo cerca, la gente se siente a salvo.'],
  alegria:[231,'Phanpy da cariño a golpe de trompa, sin medir su fuerza. Tú también quieres a lo grande.'],
  calma:[152,'La hoja de Chikorita huele tan bien que calma a cualquiera. Estar contigo tiene el mismo efecto.'],
  timidez:[704,'Goomy es blandito, le da vergüenza todo y se pega a quien le cae bien. Tú también quieres mucho y haces poco ruido.'],
  curiosidad:[333,'Swablu se posa en la cabeza de la gente que le cae bien. Tú también te acercas sin miedo a preguntar qué tal.'],
  picardia:[835,'Yamper ayuda a todo el mundo y, si cae una galleta, mejor. Tú también echas una mano con sonrisa traviesa.'],
  empeno:[532,'Timburr se lo pasa en grande ayudando en las obras. Si alguien tiene mudanza, tú ya estás cargando cajas.']},
 empeno:{
  valor:[66,'Machop levanta rocas por gusto, y cada día una más grande. Tú también te creces cuando te lo ponen difícil.'],
  alegria:[501,'Oshawott practica con su vieira hasta que le sale, y luego presume un poquito. Tú también te lo ganas.'],
  calma:[246,'Larvitar se come una montaña entera, bocado a bocado. Tú también sabes que lo grande se hace con paciencia.'],
  timidez:[725,'Litten va por libre y no enseña lo que siente hasta que se fía de alguien. Pero cuando quiere algo, no lo suelta.'],
  curiosidad:[957,'Tinkatink rehace su martillo una y otra vez hasta que le gusta. Tú también desmontas las cosas para montarlas mejor.'],
  picardia:[393,'Piplup se tropieza, saca pecho y sigue como si nada. A ti tampoco te para un resbalón, ni lo piensas admitir.'],
  bondad:[912,'Quaxly trabaja duro y lo deja todo en su sitio. Si prometes algo, los demás ya lo dan por hecho.']}};

// p = la pregunta · r = {'carácter toque':'respuesta'}
const PREGUNTAS=[
 // valor, calma, curiosidad y bondad
 {p:'Estalla una tormenta en mitad de la excursión.',r:{'valor empeno':'Seguimos. Solo es agua.','calma timidez':'Busco un techo y espero a que pase.','curiosidad calma':'Cuento los segundos entre rayo y trueno.','bondad valor':'Tapo a los demás con mi chaqueta.'}},
 {p:'Encuentras un huevo solo en mitad del bosque.',r:{'valor empeno':'Hago guardia toda la noche.','calma bondad':'Me siento cerca, por si vuelve su madre.','curiosidad timidez':'Le pego la oreja, sin hacer ruido.','bondad calma':'Lo abrigo y le hablo bajito.'}},
 // alegría, timidez, picardía y determinación
 {p:'Tienes que hablar delante de un montón de gente.',r:{'alegria picardia':'Empiezo con un chiste y me vengo arriba.','timidez valor':'Me tiembla la voz, pero salgo.','picardia timidez':'Convenzo a alguien para que salga por mí.','empeno timidez':'Ensayo a solas hasta sabérmelo de memoria.'}},
 {p:'Se acerca tu cumpleaños.',r:{'alegria bondad':'¡Fiesta! Y que venga todo el mundo.','timidez alegria':'Solo con los de siempre. Ahí sí me suelto.','picardia curiosidad':'Digo que no quiero nada, a ver qué traman.','empeno calma':'Me compro eso para lo que llevo meses ahorrando.'}},
 // valor, alegría, curiosidad y picardía
 {p:'De una cueva oscura sale un ruido muy raro.',r:{'valor bondad':'Entro delante, por si acaso.','alegria curiosidad':'Grito «¡hola!» para oír el eco.','curiosidad valor':'Enciendo una luz y sigo el ruido.','picardia valor':'Hago yo un ruido peor.'}},
 {p:'Hoy, y solo hoy, puedes hacer lo que quieras.',r:{'valor timidez':'Algo que siempre me ha dado miedo.','alegria calma':'Juntar a mi gente y que surja lo que sea.','curiosidad alegria':'Ir a un sitio que no salga en las guías.','picardia alegria':'Todas las bromas que tengo pendientes.'}},
 // calma, timidez, bondad y determinación
 {p:'Llevas horas andando y todavía queda camino.',r:{'calma curiosidad':'Hago una parada y miro el paisaje.','timidez empeno':'Me duelen los pies, pero no digo nada.','bondad curiosidad':'Pregunto a los demás qué tal van.','empeno valor':'Un poco más. Hasta aquella colina.'}},
 {p:'Se te rompe algo que te costó semanas hacer.',r:{'calma empeno':'Respiro hondo y recojo los trozos.','timidez picardia':'Escondo los trozos antes de que los vean.','bondad calma':'Lo primero, que nadie se haya cortado.','empeno curiosidad':'Lo repito, cambiando lo que falló.'}},
 // valor, alegría, calma y timidez
 {p:'Llegas a una fiesta y no conoces a nadie.',r:{'valor alegria':'Voy y me presento.','alegria empeno':'No paro hasta que baile todo el mundo.','calma valor':'Me siento en el mejor sitio, sin prisa.','timidez curiosidad':'Me quedo junto a la puerta, mirando.'}},
 {p:'La noria se para contigo en lo más alto.',r:{'valor curiosidad':'Me asomo. ¡Qué pequeño se ve todo!','alegria picardia':'Saludo a gritos a los de abajo.','calma alegria':'Mejor, así dura más.','timidez empeno':'Aprieto los dientes y cuento hasta mil.'}},
 // curiosidad, picardía, bondad y determinación
 {p:'Encuentras un mapa viejo con una cruz roja.',r:{'curiosidad empeno':'No paro hasta saber quién lo dibujó.','picardia timidez':'Me lo guardo y no digo ni pío.','bondad curiosidad':'Busco a su dueño. Lo echará de menos.','empeno valor':'No duermo hasta llegar a la cruz.'}},
 {p:'Un Snorlax dormido ocupa todo el camino.',r:{'curiosidad calma':'Me siento a contar cada cuánto ronca.','picardia curiosidad':'Le pongo comida un poco más allá.','bondad timidez':'Doy un rodeo para no despertarlo.','empeno picardia':'Le hago cosquillas hasta que se aparte.'}},
 // valor, timidez, curiosidad y determinación
 {p:'Un Pokémon enorme te mira fijamente.',r:{'valor calma':'Le aguanto la mirada.','timidez calma':'Doy un paso atrás. Muy despacio.','curiosidad bondad':'¿Qué comerá? ¿Tendrá hermanos?','empeno alegria':'¡Algún día seré así de grande!'}},
 {p:'Solo falta una prueba, y es la que peor se te da.',r:{'valor timidez':'Salgo ya, antes de que me dé miedo.','timidez bondad':'Animo desde el banquillo, si puede ser.','curiosidad picardia':'Me fijo en el truco de quien lo hace mejor.','empeno alegria':'¡Genial! Así demuestro que puedo.'}},
 // alegría, calma, picardía y bondad
 {p:'Queda un solo trozo de tarta en la mesa.',r:{'alegria empeno':'¡Nos lo jugamos a piedra, papel o tijera!','calma picardia':'Espero. Al final nunca lo coge nadie.','picardia alegria':'«¡Mirad ahí fuera!» Y ya no hay tarta.','bondad alegria':'¡A cachitos! Así hay para todos.'}},
 {p:'Alguien de tu equipo tiene mal día y no quiere hablar.',r:{'alegria bondad':'Hago tonterías hasta que se ría.','calma bondad':'Me siento a su lado, sin decir nada.','picardia bondad':'Le pico un poco hasta que lo suelta.','bondad alegria':'Le preparo su comida favorita.'}},
 // valor, calma, picardía y determinación
 {p:'Vas perdiendo por mucho y queda muy poco.',r:{'valor picardia':'Me la juego a todo o nada.','calma alegria':'Ha sido un buen rato. No pasa nada.','picardia empeno':'Busco algún truco en las reglas.','empeno picardia':'Que se confíen. Aún queda tiempo.'}},
 {p:'Hay una cola larguísima para entrar.',r:{'valor curiosidad':'Voy hasta el principio a ver qué pasa.','calma empeno':'Espero. Tengo todo el día.','picardia valor':'«Perdón, me estaban guardando el sitio».','empeno calma':'He venido a esto y de aquí no me muevo.'}},
 // alegría, timidez, curiosidad y bondad
 {p:'Un Pokémon salvaje se acerca mientras comes.',r:{'alegria timidez':'Le sonrío con la boca llena.','timidez bondad':'Ni me muevo, para que no se asuste.','curiosidad bondad':'Le ofrezco de todo, a ver qué prefiere.','bondad picardia':'Le doy lo mío y digo que no tenía hambre.'}},
 {p:'Viajas en un tren lleno de gente desconocida.',r:{'alegria curiosidad':'Acabo sabiéndome el nombre de medio vagón.','timidez calma':'Ventanilla, música y a mis cosas.','curiosidad picardia':'Me invento la vida de cada pasajero.','bondad picardia':'Finjo que me bajo, para dejar mi asiento.'}},
 // valor, alegría, bondad y determinación
 {p:'Minutos antes del partido, vuestro capitán se pone malo.',r:{'valor calma':'Ya me pongo yo.','alegria calma':'¡Pues hoy mandamos todos!','bondad empeno':'Hoy ganamos y se lo dedicamos.','empeno bondad':'Reparto los puestos. Aún podemos ganar.'}},
 {p:'Hay que cruzar un río y el puente está roto.',r:{'valor alegria':'Cojo carrerilla y salto.','alegria valor':'¡Al agua! Con el calor que hace…','bondad valor':'Ayudo a pasar a quien no sepa nadar.','empeno bondad':'Arreglo el puente, tarde lo que tarde.'}},
 // calma, timidez, curiosidad y picardía
 {p:'Un ruido te despierta en plena noche.',r:{'calma valor':'Me doy la vuelta y sigo durmiendo.','timidez curiosidad':'Me tapo hasta las orejas y escucho.','curiosidad valor':'Me levanto a ver qué ha sido.','picardia calma':'Ya que estoy, asalto la nevera.'}},
 {p:'Puedes construir tu casa donde quieras.',r:{'calma curiosidad':'Junto al mar, para ver pasar los barcos.','timidez picardia':'En un bosque, y que no salga en los mapas.','curiosidad timidez':'En un faro lleno de libros.','picardia bondad':'Junto a la de mis amigos, con un túnel secreto.'}},
 // valor, timidez, picardía y bondad
 {p:'Jugando en casa de otra persona, rompes un jarrón.',r:{'valor bondad':'Doy la cara: he sido yo.','timidez valor':'Me muero de vergüenza, pero lo digo.','picardia empeno':'Lo pego y lo giro para que no se note.','bondad empeno':'Pido perdón y le hago otro a mano.'}},
 {p:'Alguien empieza a contar una historia de miedo.',r:{'valor picardia':'¡Apagad la luz, que así da más!','timidez alegria':'Me río muy alto, para que no se me note.','picardia calma':'Espero al mejor momento y… ¡BU!','bondad timidez':'Doy la mano a quien tenga más miedo que yo.'}},
 // alegría, calma, curiosidad y determinación
 {p:'De repente tienes toda la tarde libre.',r:{'alegria timidez':'Pongo música y bailo, que nadie me ve.','calma picardia':'Siesta. Y si llaman, no estoy.','curiosidad alegria':'Me pierdo por calles que no conozco.','empeno timidez':'Me encierro a acabar lo que tenía a medias.'}},
 {p:'Encuentras una máquina rarísima con un botón.',r:{'alegria valor':'¡Lo pulso!','calma timidez':'Ni lo toco. Estoy bien así.','curiosidad empeno':'La desmonto para ver cómo funciona.','empeno curiosidad':'De aquí no me voy sin encenderla.'}}
].map(({p,r})=>({p,r:Object.entries(r).map(([k,t])=>{const[c,m]=k.split(' ');return{t,c,m}})}));

// ---------- Un test ----------
function nuevo(azar=Math.random){
 const puestas=[],dadas=[],mezcla=l=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(azar()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const grupo=q=>q.r.map(x=>x.c).sort().join(),menos=(l,f)=>{let m=Infinity,o=[];for(const x of l){const v=f(x);if(v<m){m=v;o=[x]}else if(v===m)o.push(x)}return o[Math.floor(azar()*o.length)]};
 // Puntos de cada carácter, y los ocho de más a menos. A igualdad de puntos va delante el que se ha elegido más tarde
 function puntos(){const P=Object.fromEntries(TODOS.map(k=>[k,0]));for(const a of dadas){P[a.c]+=2;P[a.m]+=1}return P}
 function orden(){const P=puntos(),U={};dadas.forEach((a,i)=>{U[a.m]=Math.max(U[a.m]||0,i+.5);U[a.c]=i+1});return[...TODOS].sort((a,b)=>P[b]-P[a]||(U[b]||0)-(U[a]||0))}
 function busca(){
  const libres=PREGUNTAS.filter(q=>!puestas.some(x=>x.q===q));
  if(dadas.length===TOTAL-1){const g=orden().slice(0,3);return menos(libres,q=>-q.r.filter(x=>g.includes(x.c)).length)}   // la última: entre los tres que van ganando
  const n={};for(const x of puestas)for(const y of x.q.r)n[y.c]=(n[y.c]||0)+1;   // las demás: los caracteres que menos han salido, sin repetir grupo
  const ya=puestas.map(x=>grupo(x.q)),l=libres.filter(q=>!ya.includes(grupo(q)));return menos(l.length?l:libres,q=>q.r.reduce((a,x)=>a+(n[x.c]||0),0))}
 const T={
  total:TOTAL,get n(){return dadas.length},get acabado(){return dadas.length>=TOTAL},get dadas(){return dadas},
  // La pregunta que toca: {n: cuál es (desde 1), p, r:[{t respuesta, c carácter, m toque}]}, con las respuestas barajadas
  pregunta(){const i=dadas.length;if(!puestas[i]){const q=busca();puestas[i]={q,r:mezcla(q.r)}}return{n:i+1,p:puestas[i].q.p,r:puestas[i].r}},
  responde(i){const a=T.pregunta().r[i];dadas.push(a);return a},
  deshaz(){if(dadas.length){dadas.pop();puestas.length=dadas.length+1}},
  puntos,orden,
  // Los colores del aura: [[carácter, parte de 0 a 1], …] de más a menos
  aura(){const P=puntos(),s=Object.values(P).reduce((a,b)=>a+b,0)||1;return orden().filter(k=>P[k]).map(k=>[k,P[k]/s])},
  // {c,m,id,frase, aura, parecidos: los tres siguientes que más se parecen, igual que este}
  resultado(){const P=puntos(),o=orden(),v=(c,m)=>P[c]*2+P[m]-o.indexOf(c)*.02-o.indexOf(m)*.01,L=[];
   for(const c of TODOS)for(const m of TODOS)if(c!==m)L.push([v(c,m),c,m]);L.sort((a,b)=>b[0]-a[0]);
   const[yo,...otros]=L.slice(0,4).map(([,c,m])=>({c,m,id:QUIEN[c][m][0],frase:QUIEN[c][m][1]}));return{...yo,aura:T.aura(),parecidos:otros}}};
 return T}
// LISTA = los 56 por orden de Pokédex: los que se pueden elegir a mano y los que pueden ser tu compañero
return{CARACTER,QUIEN,PREGUNTAS,TOTAL,nuevo,LISTA:Object.values(QUIEN).flatMap(x=>Object.values(x).map(([id])=>id)).sort((a,b)=>a-b)};
})();
if(typeof module!=='undefined')module.exports=TestMD;
