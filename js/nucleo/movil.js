// MÓVIL: lo que el CSS no puede hacer solo (lo demás está en css/movil.css).
if('ontouchstart' in window){
 // Zoom con dos dedos: en Android lo quitan el viewport y touch-action, pero Safari no hace caso del viewport y hay que pararle el gesto.
 // Los toques siguen llegando a los botones: se puede mover la palanca con un dedo y atacar con otro.
 for(const g of ['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
 // Safari solo hunde los botones al tocarlos (:active) si la página escucha los toques.
 document.addEventListener('touchstart',()=>{},{passive:true});
}
// ¿Está puesta la pantalla de combate (js/ui/consola.js)? Con ella no se dibujan los cuadros y botones de hud.js y manual.js, que siguen en el Laboratorio.
const enConsola=()=>typeof Consola!=='undefined'&&Consola.on;
// El color de la barra de arriba del navegador: en la pantalla de equipos, en el Gacha, en Mundo Misterioso, en el Idle, en Duelo de Torres y en la de combate, el de su cabecera (en el iPhone también cuenta el fondo de la página: está en el CSS de cada una)
function pintaBarra(){const m=document.querySelector('meta[name=theme-color]');const mo=document.body.dataset.modo;if(m)m.content=mo==='mazmorra'?'#1f2658':mo==='torres'?document.body.classList.contains('to-on')?'#1c1026':'#8a2038':mo==='idle'&&!enConsola()?'#2f6a24':enConsola()||mo==='gacha'||typeof Equipos!=='undefined'&&Equipos.visible()?'#2b2149':'#0b1220'}
