// MODOS DEL JUEGO y paso de uno a otro. La pantalla de inicio, donde se eligen, se dibuja en js/inicio/inicio.js.
// No toca el simulador: solo lo oculta o lo muestra con una clase en <body> (data-modo).
// Para añadir un modo nuevo: añade una entrada a MODOS (con `abrir` si dibuja pantallas propias: recibe su contenedor; y con `cerrar` si al salir tiene que dejar algo como estaba).
//   dib = su dibujo en el botón (45 píxeles de alto) · col = colores del botón: color, luz, sombra y franja del nombre · el icono de su pestaña en Ajustes está en js/ui/ajustes.js (ICONO)
// Va el ÚLTIMO en la lista de scripts de index.html.
const MODOS=[
  {id:'simulador',nombre:'Simulador',desc:'Combates por equipos en la arena',
   dib:'img/inicio/simulador.png',col:['#f0803c','#ffb67c','#c45a20','#7a2f0e']},
  {id:'gacha',nombre:'Gacha',desc:'Banners, box, eventos y entrenamiento',
   dib:'img/inicio/gacha.png',col:['#8a5be0','#b896ff','#6238b4','#3d1f80'],
   abrir:c=>Gacha.abrir(c,()=>irA('menu')),cerrar:()=>Gacha.cerrar()},
  {id:'aventura',nombre:'Aventura',desc:'Explora Kanto a tu aire: rutas, capturas y gimnasios',
   dib:'img/inicio/aventura.png',col:['#2aa5d8','#7fdcf7','#1a7cab','#0f4c70'],
   abrir:c=>ModoAventura.abrir(c,()=>irA('menu')),cerrar:()=>ModoAventura.cerrar()},
  {id:'mazmorra',nombre:'Mundo Misterioso',desc:'Mazmorras por turnos: explora, recluta y baja pisos',
   dib:'img/inicio/mazmorra.png',col:['#4a58bd','#8b98f0','#333f94','#1f2763'],
   abrir:c=>ModoMazmorra.abrir(c,()=>irA('menu')),cerrar:()=>ModoMazmorra.cerrar()},
  {id:'idle',nombre:'Idle',desc:'Tu equipo recorre Kanto y pelea solo, también cuando no estás',
   dib:'img/inicio/idle.png',col:['#5fb53c','#a5e47a','#418a27','#235412'],
   abrir:c=>ModoIdle.abrir(c,()=>irA('menu')),cerrar:()=>ModoIdle.cerrar()},
  {id:'torres',nombre:'Duelo de Torres',desc:'Saca Pokémon de tu mazo y tira las torres del rival',
   dib:'img/inicio/torres.png',col:['#e04a5c','#ff929b','#b02c40','#6e1526'],
   abrir:c=>ModoTorres.abrir(c,()=>irA('menu')),cerrar:()=>ModoTorres.cerrar()},
];

(function(){
  const main=document.querySelector('main')||document.body;
  const conAbrir=MODOS.filter(m=>m.abrir);
  document.head.append(Object.assign(document.createElement('style'),{textContent:`
    body[data-modo]:not([data-modo="simulador"]) main>*:not(script):not(.mm){display:none!important}
    .mm{display:none}
    body[data-modo="menu"] #mm-menu{display:block}
    ${conAbrir.map(m=>`body[data-modo="${m.id}"] #mm-${m.id}`).join(',')}{display:block}
    body[data-modo="simulador"] #mm-volver{display:block}
    #mm-volver{position:fixed;left:10px;bottom:10px;z-index:9990;opacity:.9}
    /* Combate dentro de la aventura: se oculta el mapa y se enseña la arena del simulador */
    body[data-modo="aventura"].av-combate #mm-aventura{display:none!important}
    body[data-modo="aventura"].av-combate main>#game{display:block!important}
    body[data-modo="menu"]{overflow:hidden}body[data-modo="menu"] #aj-b{display:none}`}));   /* el inicio tiene su propio botón de ajustes */

  const menu=document.createElement('div');menu.id='mm-menu';menu.className='mm';
  Inicio.monta(menu,MODOS,id=>irA(id));

  const conts={};   // un contenedor por cada modo con pantallas propias
  for(const m of conAbrir){const d=document.createElement('div');d.id='mm-'+m.id;d.className='mm';conts[m.id]=d}
  const volver=document.createElement('button');volver.id='mm-volver';volver.textContent='⌂ Modos';
  volver.onclick=()=>irA('menu');
  volver.className='mm';   // solo se ve en el laboratorio del simulador (lo controla el CSS de arriba y el de cada pantalla)
  main.append(menu,...Object.values(conts),volver);

  window.irA=id=>{
    const antes=MODOS.find(x=>x.id===document.body.dataset.modo);
    if(antes&&antes.id!==id&&antes.cerrar)antes.cerrar();
    document.body.dataset.modo=id;
    const m=MODOS.find(x=>x.id===id);
    if(id==='menu')Inicio.entra();
    if(m&&m.abrir)m.abrir(conts[id]);
    window.scrollTo&&window.scrollTo(0,0);
  };
  irA('menu');
})();