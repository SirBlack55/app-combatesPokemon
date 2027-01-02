// PERMISOS PARA TRANSFORMARSE en los combates que monta otro modo. En el Simulador cualquiera puede hacer de todo; un modo puede poner límites, Pokémon a Pokémon:
// en su casilla del equipo, mec = {mega, tera, dmx, z}. 1 = puede · 'mano' = solo si lo manejas tú (la IA no la gasta) · 'ya' (solo tera) = la IA la usa en cuanto puede · lo que falte, no.
// mec:{} = no se transforma. Sin mec, todo vale.
//  · La Aventura lo usa para que hagan falta la Megapulsera, el Orbe Teracristal y la Maximuñequera (js/aventura/combates-av.js); el Gacha, para que solo se transformen las Cartas Mega, Giga
//    y Tera (js/gacha/cartas-tr.js); el Idle, para que haga falta tener el Orbe o la Maximuñequera (js/idle/arena.js).
//  · dmx vale también para el Gigamax y el Eternamax; mega, para la Regresión Primigenia; z, para la Ultraexplosión.
// Va DESPUÉS de modo-ligero.js, que envuelve las mismas funciones.
const permiso=(m,k)=>{const M=m&&m.u&&m.u.mec;return!M||(M[k]==='mano'?m.ctrl==='jugador':!!M[k])};
for(const[f,k]of Object.entries({puedeMega:'mega',puedeUltra:'z',puedeTera:'tera',puedeDinamax:'dmx',puedeEternamax:'dmx',puedeZ:'z'})){const f0=window[f];if(typeof f0==='function')window[f]=function(m){return permiso(m,k)&&f0.apply(this,arguments)}}
{const r0=regresion;regresion=function(m){return permiso(m,'mega')&&r0(m)}}
