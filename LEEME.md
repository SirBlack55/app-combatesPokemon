# Arena Pokémon — simulador de combates

Simulador web de combates Pokémon en vista aérea. Usa la PokéAPI (necesita internet), ataques con animación propia
y un laboratorio para probarlos. Todo es HTML + CSS + JavaScript normal: no hace falta instalar nada.

## Cómo abrirlo
* **Doble clic en `index.html`.**
* Para tener **un solo archivo** (compartirlo, subirlo a una web…): `python3 construir.py` crea `equipos-api.html`
  con todo incrustado. Hazlo cada vez que cambies algo y quieras ese archivo actualizado.

## Estructura
```
index.html              pantallas y lista de scripts (el ORDEN importa)
construir.py            junta todo en un único archivo
css/estilo.css          estilos (tema oscuro)
css/movil.css           arreglos para el móvil, comunes a todos los modos
css/ajustes.css         ventana de Ajustes
css/combate.css         pantalla de combate (lo común y el móvil)
css/combate-pc.css      pantalla de combate en el ordenador
css/equipos.css         pantalla de equipos del simulador
css/laboratorio.css     el laboratorio de ataques
css/gacha.css           el modo Gacha
css/mazmorra.css        el modo Mundo Misterioso
css/aventura.css        el modo Aventura (va la última)
img/                    campo.jpg, tipos/<tipo>.png (iconos de tipo), caras/<región>.webp (las caras de los 1.025 Pokémon), gacha/ (la máquina, el salón y los objetos) y aventura/ (el mapa de Kanto y sus piezas)
js/
  nucleo/               base (utilidades), aleatorio (semilla), estado (variables globales),
                        efectos (partículas, ondas, explosiones), dibujo (canvas), bucle (paso fijo 1/60 s)
  datos/                tipos (colores, tabla de efectividad), iconos, movimientos genéricos,
                        estadisticas (TY = Pokémon cargados), pokeapi (carga), conversor (ataque API → ataque del juego),
                        pokedex (DEX: nombre, tipos y región de los 1.025), ataques-datos (los datos de todos los ataques),
                        ataques-por-nivel (cuáles aprende cada Pokémon y a qué nivel), formas-nombres y estadisticas-base (las seis de cada especie)
  combate/              luchadores (spawn), ia (elige ataque), movimiento (cada paso), ataque, dano,
                        estados (curar/subir stats), entidades (proyectiles, rayos, ondas…), permisos (quién puede transformarse)
  ataques/              _ayudas.js (registro CUSTOM + ayudas) y UN archivo por ataque con animación propia
                        _plantilla.js = modelos para copiar (no se carga)
  ui/                   hud (el registro del combate), consola (pantalla de combate), seleccion (qué hay en cada equipo),
                        equipos (la pantalla para elegirlos), ficha (cada Pokémon del equipo) y laboratorio (abajo, su apartado)
  modos/                un archivo por modo, y menu-modos.js: la lista MODOS y el paso de uno a otro
  gacha/                las piezas del modo Gacha (abajo, su apartado)
  mazmorra/             las piezas de Mundo Misterioso (abajo, su apartado)
  aventura/             las piezas de la Aventura (abajo, su apartado)
  idle/                 las piezas del Idle (abajo, su apartado)
  inicio/               pantalla de inicio: inicio.js, perfil.js (nombre y entrenador), entrenadores.js (lista), pixel.js (iconos) y ventanas.js (ventanas y avisos para las pantallas nuevas)
  principal.js          arranque
docs/guia-animaciones.md   guía para crear ataques
docs/datos/             el programa (Python) que saca qué ataques aprende cada Pokémon y a qué nivel
docs/dibujos/           los programas (Python) que pintan las imágenes propias: el campamento, los objetos y la Central Abandonada de Mundo Misterioso, la máquina y el salón del Gacha, el mapa y los paisajes de la Aventura, los sellos del Idle, los castillos y campos de Duelo de Torres y los iconos del laboratorio
```

## Añadir un ataque con animación propia
1. Copia un modelo de `js/ataques/_plantilla.js` a un archivo nuevo, p. ej. `js/ataques/bote.js`.
2. Cambia el ID (el nombre del ataque en la PokéAPI, en inglés y con guiones) y escribe tu animación.
3. Añade `<script src="js/ataques/bote.js"></script>` en `index.html`, junto a los demás ataques
   (antes de `ui/hud.js`).
4. Ábrelo, entra en el **Simulador** y pulsa el matraz: es el **Laboratorio**. Busca tu ataque por su nombre o por su ID y tócalo.
Detalles, trucos y errores típicos: `docs/guia-animaciones.md`.

## Ataques por nivel
`js/datos/ataques-por-nivel.js` dice qué aprende cada uno de los 1.025 y a qué nivel, como en el último juego principal en el que sale cada uno. Lo usan la **Aventura** y **Mundo Misterioso**; en el Simulador y el Gacha se sigue eligiendo.
* Lo genera `docs/datos/ataques-por-nivel.py`, así que no se cambia a mano: las funciones están en `ataques-por-nivel.plantilla.js` y las correcciones (ataques fuertes que los juegos dan «a nivel 1» solo para recordarlos), en el `.py`.
* `PorNivel.salvaje(id,nivel)`: los cuatro con los que sale uno salvaje o de un entrenador. `mejores`: los cuatro que más le convienen. `sabe`: todos los que ya ha aprendido. `siguiente`: el próximo.

## En el móvil
`css/movil.css` y `js/nucleo/movil.js`, para todos los modos. Dos tamaños: vertical (hasta 560 px de ancho) y horizontal (hasta 520 px de alto).
* **Sin zoom**: ni pellizco ni doble toque. No usar `touch-action:manipulation` (deja pellizcar): `pan-x pan-y`, o `none` en palancas y mapas.
* **Nada más ancho que la pantalla**: si algo se sale, el móvil encoge la página entera. En rejillas, `minmax(0,1fr)` en vez de `1fr`.
* **Combate** (Simulador, eventos del Gacha, Aventura y gimnasios del Idle): pantalla propia, abajo.
* **Gacha, Mundo Misterioso, Aventura e Idle**: pantallas propias, con su CSS. Los márgenes de la muesca van en las variables `--st --sb --sl --sr`.

## Pantalla de combate
`js/ui/consola.js`, con `css/combate.css` y `css/combate-pc.css`. Tiene tres repartos, según la ventana, y `<body>` lleva la clase del que toca:
* `cb-v`, móvil de pie (o ventana más alta que ancha): marcador con las caras de los Pokémon, el campo a todo lo ancho y una consola del color del modo con los mandos.
* `cb-h`, móvil girado: el campo llena la pantalla y los mandos van encima.
* `cb-pc`, ordenador: el campo llena la ventana; arriba, la vida de los dos y el reloj de la muerte súbita; a los lados, los seis de cada equipo; abajo, los ataques de los dos y la consola, con las teclas a la vista. Todo se mide en `--u`, que crece con el monitor.

* Solo dibuja y llama a lo de siempre: no decide nada del combate. `enConsola()` dice si está puesta; entonces `hud.js`, `manual.js` y `dobles.js` no dibujan lo suyo.
* `#game[data-pant]` = `mano`, `auto`, `banco`, `pausa` o `fin`: lo que enseña la consola.
* Los botones del final salen de los que cada modo pone en `#ban`: un modo nuevo no tiene que hacer nada.
* Las caras son del PMD Sprite Repository (piden que se les cite: sale en la pausa). `js/datos/retratos.js` dice cuáles existen de cada Pokémon.
* `VISOR` (`js/nucleo/camara.js`) es la parte del campo que se ve de verdad cuando llena la pantalla.

## Pantalla de equipos del simulador
Como la de elegir luchador en un juego de pelea: los dos equipos arriba y las caras de todos los Pokémon debajo. Se dibuja dentro de `#setup`, con su propio reparto para móvil de pie, móvil girado y ordenador (`css/equipos.css`).
* `js/ui/seleccion.js` guarda lo elegido (`TM`), los filtros y el sorteo, y no dibuja nada. Quien cambie `TM` por su cuenta llama a `rend()`.
* `js/ui/equipos.js` dibuja la pantalla. `js/ui/ficha.js`, lo que sale al tocar a uno del equipo: ataques, habilidad, objeto, teratipo, forma y Gigamax.
* Los equipos y los filtros se recuerdan en el navegador (`equipos-puestos-v1` y `equipos-v1`).
* `pokedex.js`, `ataques-datos.js` y `formas-nombres.js` están generados con los datos de la PokéAPI. Al elegir un Pokémon solo se descargan sus estadísticas y qué ataques aprende.
* `verEquipos(true)` enseña esta pantalla y `verEquipos(false)`, el combate.

## Laboratorio de ataques
Se entra con el matraz de la pantalla de equipos. El campo se ve siempre; debajo (o al lado, en el ordenador y con el móvil girado) están los Pokémon, los mandos y cuatro páginas: Ataques, Choques, Transformar y Campo. Cuelga de `#game.lab`, con sus estilos en `css/laboratorio.css`.
* Lo que hace y lo que se ve van aparte. `js/ui/laboratorio.js` pone a los Pokémon y lanza los ataques, `laboratorio-transformaciones.js` las Mega, Dinamax, Tera y demás, y `choque-random.js` los choques al azar. `laboratorio-pantalla.js` dibuja y avisa de lo que se toca.
* Para probar desde la consola del navegador: `labPrueba('fly')`, `labPon(0,'p25')` (0 azul, 1 rojo), `LabTransf.haz('tera')`, `ChoqueAzar.nuevo()`.
* «Últimos» sale de `js/ataques/_ultimos.js`; «Todos», de los ataques con animación propia más los pocos que aún no la tienen.
* Lo último que se ha probado se recuerda en el navegador (`lab-v1`).
* `medirChoques()`, con el laboratorio abierto, mide los ataques nuevos para que salgan en los choques al azar (`js/datos/choques-tiempos.js`).
* Los iconos están en `img/lab/iconos.png` (casillas de 18 × 18). Los pinta `docs/dibujos/laboratorio.py`, y su orden está en `HOJA`, en `laboratorio-pantalla.js`.

## Pantalla de inicio
Tu entrenador en el centro de un campo (cambia cada vez) y el botón «Modos», del que salen los botones. Cada botón se define en su entrada de `MODOS` (`js/modos/menu-modos.js`): `dib` es su dibujo (`img/inicio/`, 45 píxeles de alto) y `col` sus cuatro colores. Estilos en `css/inicio.css`.
Los sprites de entrenador se cargan de Pokémon Showdown, que pide citar al autor y no modificarlos: el perfil dice de quién es cada uno.

## Modo Gacha
Un salón de máquinas de cápsulas: cada banner es una máquina. `js/modos/gacha.js` es el armazón (cabecera, menú y paso de pantallas) y las pantallas de inicio, banners, resultado, celebraciones, misiones, objetos y partida. En `js/gacha/`:
* `maquina.js`: la máquina y su salón (lienzo de píxeles, con cápsulas que se mueven de verdad) y las escenas de tirar y de evolucionar. No sabe nada de la partida.
* `piezas.js`: iconos, cartas, carteles, premios y ventanas. `cartas.js`: lo que se calcula de una carta (rareza, ataques, estadísticas, evolución).
* `caja-pantallas.js`: la caja y la ficha de cada carta. `eventos-pantallas.js`: eventos y elección de cartas. `guardado.js`: perfiles y partidas.
* **Una pantalla** se pinta con `pon({t:'Título', h:'<html>', k:{acción:f}, atras:f})`; lo que se toca lleva `data-k="acción:dato"`.
* **Un banner nuevo** va en `celebraciones-datos.js`, dentro de su celebración. `color` pinta la máquina y `cartel` es lo que pone arriba (corto). `portada`, en la celebración, son los Pokémon de su cartel.
* Lo que gasta o da algo guarda la partida antes de enseñar la escena: si se cierra la página a media tirada, no se pierde nada.
* **Cartas Mega, Giga y Tera** (`cartas-tr.js`): las únicas que se transforman en combate; las demás, nunca. Lo dice su campo `tr`: `{mega:'charizardite-x'}`, `{giga:1}` o `{tera:'elec'}`. Lo conservan al evolucionar, y al fusionar no se pueden gastar en una normal.
  * Salen de los banners: se pone `tr` en la entrada de `destacados` (o de `pool`). Como casi todas empiezan siendo de rareza baja, el banner lleva `aparte:4`: un 4 % de que salga un destacado, sea cual sea su rareza.
  * **Un rival que se transforma**: el mismo `tr` en `eventos-datos.js`, con `prob` (en cuántos combates lo hace). La pantalla del evento lo avisa.
  * En pantalla no se llaman «especiales», porque Especial ya es un arquetipo.
* Las herramientas de prueba (ver una tirada, objetos, cartas y fecha) están en Ajustes → Gacha.

## Mundo Misterioso
Un campamento en un claro del bosque: cada sitio se toca y lleva a su pantalla. `js/modos/mazmorra.js` es el armazón (cabecera, menú y paso de pantallas, igual que el del Gacha: `pon({t,h,k,atras})` y `data-k="acción:dato"`) y las pantallas de la base, elegir mazmorra, empezar partida y resultado. En `js/mazmorra/`:
* `campamento.js`: el dibujo de la base (lienzo de píxeles). Usa la hora del jugador: de noche se oscurece y el equipo duerme. Devuelve dónde ha caído cada cosa para poner los botones encima.
* `pantallas-md.js`: equipo y box, ficha, ataques, tienda, mochila y almacén, y gremio. `gremio.js`: rangos y misiones (solo cuentas).
* `expedicion.js`: dentro de la mazmorra (marcador, mandos, reproducción de lo que pasa y dibujo). Las reglas están en `motor-md.js`, que no dibuja nada: deja una lista de eventos y `empezar(e)` los enseña uno a uno.
* `niebla.js`: la **niebla**. Deja adivinar el suelo y las paredes de lo que no has visto (`CERRADA` dice cuánto tapa), pero no la escalera, los objetos ni los rivales; deja en penumbra lo que ya has visto y descubre entera la sala al entrar.
  * Qué se ve lo decide el motor con `seVe`: la sala con su borde o, en un pasillo, dos casillas alrededor. Lo usan también el minimapa y los ataques: con niebla (`E.niebla`), un rival no dispara a quien no puede verle.
  * El color de cada mazmorra es `niebla` en `TILESETS` (`tiles.js`): cuatro tonos, del más oscuro al más claro.
  * Se quita en Ajustes → Mundo Misterioso → Niebla. En el Mundo de Pruebas está apagada; se enciende en Pruebas → Opciones.
* `test-md.js`, `pantalla-test.js` y `aura-md.js`: el **test de personalidad** con el que empieza una partida nueva. `test-md.js` tiene los 8 caracteres, las 28 preguntas y los 56 Pokémon que pueden salir, con las cuentas (no dibuja nada); `pantalla-test.js`, lo que se lee y se toca; `aura-md.js`, el fondo, la esfera y el Pokémon que sale (lienzo de píxeles).
  * **Cambiar un Pokémon**: su número y su frase en `QUIEN`. Hay uno por cada pareja de carácter y toque; son también los que se pueden elegir a mano y los que pueden ser tu compañero.
  * **Una pregunta nueva**: una entrada en `PREGUNTAS` con sus cuatro respuestas, copiando los cuatro caracteres de otra.
  * Para hacerlo sin tocar tu partida: Ajustes → Mundo Misterioso → Test de personalidad.
* `piezas-md.js`: iconos, retratos, objetos y ventanas. Los objetos, estados y trampas están en `img/mazmorras/objetos.png` (casillas de 20 × 20; `HOJA` dice el orden; lo pinta `docs/dibujos/objetos-mazmorra.py`). Un emoji sin dibujo se pasa solo a píxeles.
* **Una mazmorra nueva** es una entrada en `MAZMORRAS` (`datos-mazmorras.js`): sale sola en el campamento, en la lista y en las misiones. **Un objeto nuevo** va en `objetos-md.js`; su dibujo, en una casilla libre de `objetos.png` y su nombre en `HOJA`.
* **Un tileset nuevo** va en `img/mazmorras/tilesets/` con su línea en `TILESETS` (`tiles.js`). Los hay de dos clases:
  * Hojas de 47 casillas por material, como las de Valle Yermo y la Pradera.
  * **Por capas**, los dibujados por nosotros: `tiles-capas.js` los pinta y mueve el agua, los rayos, las luces y los ventiladores. El primero es la Central Abandonada: lo dibuja `docs/dibujos/central.py`, que escribe la hoja y `tiles-central.js` (dónde está cada pieza y qué se mueve). Ese archivo no se cambia a mano.
  * Todos salen solos en el Mundo de Pruebas: botón Pruebas → Decorado.
* El mapa se dibuja siempre a un número entero de píxeles (`escala`), para que todos salgan iguales. Las formas (anillos, sombras, rayos) se pintan a píxeles con `anillo`, `aro`, `disco` y `sombra`: nada de `arc()`.
* Los ataques se aprenden por nivel (arriba, su apartado): los enemigos salen con los de su nivel y los tuyos se cambian en la ficha. Aquí no hay megaevolución, teracristalización ni Dinamax.
* Subir de rango sin jugar está en Ajustes → Mundo Misterioso.

## Aventura
Kanto visto desde arriba, con el primero de tu equipo andando de un lugar a otro. `js/modos/aventura.js` es el armazón (el mismo que en los otros modos: `pon({t,h,k,atras})` y `data-k="acción:dato"`), el mapa con lo que hay en cada lugar y la elección del primer Pokémon. En `js/aventura/`:
* `regiones.js`: los lugares, encuentros, entrenadores, gimnasios y tiendas. Solo datos. `aventura.js`: las reglas (no dibuja nada). `guardado-aventura.js`: la partida.
* `mapa.js`: el mapa (lienzo de píxeles que se arrastra, con los nombres como botones de verdad). Las nubes tapan solas lo que todavía no existe en `regiones.js`. De noche se oscurece y se encienden las ventanas.
* `paisajes.js`: los fondos de encuentros, combates, capturas y fichas, uno por zona, pintados a la medida del hueco. `Paisajes.vista(lienzo,{zona,sem,pie})`. `figuras.js`: los Pokémon de los juegos puestos encima, con los pies en el suelo. El Idle usa los dos.
* `combates-av.js`: presentación, puente con el motor de combate, captura, experiencia, resultado y evoluciones. `pantallas-av.js`: equipo y caja, ficha, mochila, tienda y tarjeta de entrenador. `piezas-av.js`: iconos, medallas, caras, sprites de entrenador y ventanas.
* **Un lugar nuevo** es una entrada en `nodos`: `zona` le da su paisaje, su icono y su campo de batalla. Toda Kanto está ya dibujada: si su nombre está en `N` de `docs/dibujos/kanto.py`, cae en su sitio y las nubes se apartan. Si no, sale al lado de su vecino, o donde diga `pos`.
* **Un entrenador nuevo**: su sprite sale de la primera palabra del nombre (`CLASES`, en `piezas-av.js`) o de `sprite`. Si al luchar parece que flota, apunta en `PIES` (mismo archivo) cuántos píxeles vacíos tiene su sprite por debajo de los pies.
* **Ataques**: cada Pokémon lleva los suyos, de uno a cuatro (`movs`), y aprende por nivel (arriba, su apartado). Si ya tiene cuatro, el juego pregunta cuál olvida; en su ficha se cambian cuando se quiera.
* **Objetos clave**: nadie se transforma sin el suyo, y cada uno se dará en la región donde nació: la Megapulsera en Kalos, la Maximuñequera en Galar y el Orbe Teracristal en Paldea (`de`, en `CLAVE`). **En Kanto no hay ninguno, ni rivales que se transformen.** El sistema está hecho para cuando existan esas regiones: un objeto clave es el `premio` de un entrenador, y las megapiedras se venden con `si:'megapulsera'`. Contra los salvajes, los tuyos solo se transforman si los manejas tú.
* **Un rival que se transforma**: en `regiones.js`, a uno de su equipo se le pone `mega:'beedrillite'`, `tera:'water'` o `dmx:1`. El mapa lo avisa encima de su cara. Los salvajes no se transforman; con el Orbe, alguno raro sale ya teracristalizado (`CFG.tera`).
* **La dificultad** está en `CFG`, al principio de `aventura.js`: `escala` (características y PS según el nivel), `salvaje` (cuánto más flojos son los salvajes) y `ritmo` (cada cuánto atacan a niveles bajos).
* Para probar las transformaciones, que aún no se consiguen: Ajustes → Aventura → Objetos clave.
* `mapa-kanto.js` y `cosas-datos.js` los generan `docs/dibujos/kanto.py` y `docs/dibujos/aventura.py`: no se cambian a mano.
* Para que las escenas vayan más rápido: Ajustes → Aventura.

## Idle
Un cuaderno de viaje: arriba (o en la página de la izquierda), el combate y el equipo andando; debajo (o a la derecha), las páginas. `js/modos/idle.js` es el armazón: pasa las páginas, responde a los botones (`data-a` = acción, `data-x` = dato) y refresca los números. En `js/idle/`:
* `kanto.js`: zonas, líderes, jefes, tienda y mejoras. Solo datos: casi todo lo que se quiera cambiar del juego está aquí. `reglas.js`: las cuentas (no dibuja nada). `kanto-datos.js`: los 151 y sus ataques. `guardado-idle.js`: la partida.
* `arena.js`: los combates en el motor de siempre. En las rutas, seguidos; los gimnasios y los jefes usan la pantalla de combate de los demás modos.
* `pantallas.js`: el dibujo de cada página. `piezas-idle.js`: iconos, sellos, fotos y botones. `marcha.js`: el equipo andando por la zona; el paisaje sale de la `b` de cada zona (`AMB`).
* **Transformaciones**: el Dinamax y la Tera se compran en la tienda (`claves`, en `kanto.js`: desde qué medalla y a qué precio), igual que las megapiedras. De los rivales, solo se transforman los que llevan `tr`, que se escribe como en las cartas del Gacha (`js/gacha/cartas-tr.js`).
* **Una zona nueva** es una entrada en `zonas` (`kanto.js`). Su sello se pinta en `docs/dibujos/sellos.py`, que genera `img/idle/sellos.png` y `sellos-datos.js`.
* **Una página nueva** es una entrada en `PAG` (`js/modos/idle.js`) y se abre con `ve('nombre',{x:…})`.
* Por la noche el papel se oscurece (Ajustes → Idle → Papel del cuaderno). En el móvil, con otra pestaña delante, el combate sigue pero no se dibuja: gasta mucho menos.

## Campos de batalla
20 campos en `js/nucleo/campos.js` (imágenes en `img/campos/`, la Pradera en `img/campo.jpg`). Son solo visuales. Cómo añadir otro: arriba en ese archivo.
Se elige en `js/ui/campos-selector.js`; `js/datos/campos-decorado.js` dice qué objetos se rompen y `<id>-roto.webp` es la imagen sin ellos.

## Añadir un modo de juego (torneo, campaña, retos…)
Un modo es un archivo nuevo en `js/modos/`. Piezas que ya existen para apoyarse en ellas:
* `TM` = los dos equipos que se van a enfrentar: `[[{t:'p25',s:[0,1,2,3]},…],[…]]` (`t` = clave del Pokémon
  cargado con `loadSp(id)`, `s` = índices de sus 4 ataques, o `null` si el hueco está vacío). Un modo solo tiene que rellenarlo.
* `start()` arranca un combate con `TM`; `toSetup()` vuelve a la selección.
* `alTerminarCombate = (ganador)=>{…}` → gancho que se llama al terminar cada combate (0 = 🔵, 1 = 🔴).
  Ahí un torneo avanza de ronda, una campaña guarda el progreso, etc.
* `semilla(n)` fija la aleatoriedad de la simulación (ver abajo).
Datos de rivales, equipos de gimnasio o rutas deberían ir en archivos aparte (JSON o .js de datos).

## Duelo de Torres
Modo con mazo, energía y torres, con su propio motor (no usa el del simulador). Por fuera es un castillo: el tuyo, con tu mazo delante, cambia con cada arena. `js/modos/torres.js` es el armazón: pasa las tres pestañas (Cartas, Luchar y Arenas), responde a los botones (`data-a`, lista `HACE`) y lleva la partida en marcha. En `js/torres/`:
* `cartas.js`: cartas, arenas, rivales y números. Casi todo lo que se quiera cambiar del juego está aquí. `coleccion-torres.js`: copas, Poké Balls, niveles y torneos. `motor-torres.js`: las reglas. `ia-torres.js`: el rival. Estos tres no dibujan nada.
* `pantallas-torres.js`: el HTML de cada página, ventana y final. `piezas-torres.js`: iconos, cartas, cintas y botones. `escenas-torres.js`: lo que se mueve fuera de la partida (tu castillo, las fichas y abrir una Poké Ball). Los estilos, en `css/torres.css`.
* `dibujo-torres.js`: la partida. Van dos lienzos: el paisaje, que llena la pantalla y se dibuja una vez, y encima lo que se mueve. Si el aparato va justo, dibuja más gordo (Ajustes → General → Calidad gráfica). `sprites-torres.js`: los Pokémon.
* **Un Pokémon nuevo** es una línea en `CARTAS`. Si su nombre es muy largo, `corto:'…'` es el que sale en las cartas pequeñas.
* **Una arena nueva** es una entrada en `ARENAS` con su `tema`. Ese tema necesita sus piedras en `docs/dibujos/castillo.py` (`PIEDRA`, genera `img/torres/piezas.png` y `piezas-datos.js`), su campo en `docs/dibujos/arenas.py` (genera `img/torres/campo-<tema>.webp`), el color de su río en `AGUA` (`dibujo-torres.js`), su fondo en `PAISAJE` y su camino en `SENDA` (`escenas-torres.js`), y sus rivales en `RIVALES_TO`.

## Reglas del motor
* **Tipos**: `normal fire water elec leaf ice fighting poison ground flying psychic bug rock ghost dark steel fairy dragon`.
  Ojo: `elec` y `leaf` (no `electric`/`grass`).
* **Aleatoriedad**: `R(a,b)` solo para lo visual. Todo lo que afecte al resultado (daño, críticos, precisión, IA,
  dónde cae un meteoro) usa `rnd()` / `RS(a,b)`. Con `semilla(42)` dos combates iguales dan exactamente el mismo
  resultado (comprobado), base para el modo online.
* **Tiempo**: la simulación avanza en pasos fijos de 1/60 s, vaya la pantalla a 60 o a 144 Hz.
* **Campo**: 800 × 450. Zona de juego x = 100…700, y = 100…350. Centro del sprite: `y - 34`.

## Qué cambió respecto al archivo único
* Dividido en archivos; imágenes sacadas a `img/` (el HTML pasó de 407 KB a ~4 KB).
* Trueno y Rayo: tipo `'elec'` en lugar de `'electric'` (ahora sí hacen súper eficaz al agua, respetan la
  inmunidad de Tierra y tienen bonus por tipo).
* `m.tilt` ya no estira el sprite con valores pequeños (solo en picados, |tilt| > 0.3).
* Cometa Draco incluido en `js/ataques/cometa-draco.js` (versión corregida).
* Quitado código sin uso (tabla `EFF`, `TK`, `DS`, `LEG`, dibujo vectorial antiguo, CSS antiguo).
* Aleatoriedad con semilla y paso de tiempo fijo.
* Gancho `alTerminarCombate` para modos de juego.
