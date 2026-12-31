// MÓVIL: lo que el CSS no puede hacer solo (lo demás está en css/movil.css).
if('ontouchstart' in window){
 // Zoom con dos dedos: en Android lo quitan el viewport y touch-action, pero Safari no hace caso del viewport y hay que pararle el gesto.
 // Los toques siguen llegando a los botones: se puede mover la palanca con un dedo y atacar con otro.
 for(const g of ['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
 // Safari solo hunde los botones al tocarlos (:active) si la página escucha los toques.
 document.addEventListener('touchstart',()=>{},{passive:true});
}
// ¿Está puesta la pantalla de combate del móvil (js/ui/consola.js)? Con ella, los cuadros y botones de siempre no se dibujan.
const enConsola=()=>typeof Consola!=='undefined'&&Consola.on;
