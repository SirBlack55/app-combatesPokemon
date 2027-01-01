// MÓVIL: lo que el CSS no puede hacer solo (lo demás está en css/movil.css).
if('ontouchstart' in window){
 // Zoom con dos dedos: en Android lo quitan el viewport y touch-action, pero Safari no hace caso del viewport y hay que pararle el gesto.
 // Los toques siguen llegando a los botones: se puede mover la palanca con un dedo y atacar con otro.
 for(const g of ['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
 // Safari solo hunde los botones al tocarlos (:active) si la página escucha los toques.
 document.addEventListener('touchstart',()=>{},{passive:true});
}
// ¿Está puesta la pantalla de combate (js/ui/consola.js)? Con ella no se dibujan los cuadros y botones de hud.js y manual.js.
const enConsola=()=>typeof Consola!=='undefined'&&Consola.on;
// El color de la barra de arriba del navegador: el de la cabecera de cada pantalla (en el iPhone también cuenta el fondo de la página: está en el CSS de cada una)
const BARRA={menu:'#1d1530',gacha:'#2b2149',aventura:'#1a7cab',mazmorra:'#1f2658',idle:'#2f6a24',torres:'#8a2038'};
function pintaBarra(){const m=document.querySelector('meta[name=theme-color]'),mo=document.body.dataset.modo;if(m)m.content=enConsola()?'#2b2149':typeof LabPantalla!=='undefined'&&LabPantalla.visible()?'#34475f':mo==='torres'&&document.body.classList.contains('to-on')?'#1c1026':BARRA[mo]||'#2b2149'}
