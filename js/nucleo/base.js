// Utilidades base: selector, tamaño del campo y canvas.
const $=s=>document.querySelector(s),W=800,H=450,PI=Math.PI;
// Tamaño del CAMPO (mundo): W/H es la pantalla; el campo es CAMPO_ESC veces la pantalla (1 = mismo tamaño que la pantalla; 1.5 = campo grande que la cámara recorre: camara.js).
// LIM: zona por la que se pueden mover los Pokémon.
const CAMPO_ESC=1,AW=W*CAMPO_ESC,AH=H*CAMPO_ESC,LIM={x0:100*CAMPO_ESC,x1:AW-100*CAMPO_ESC,y0:100*CAMPO_ESC,y1:350*CAMPO_ESC};
// En la versión de un solo archivo (construir.py) las imágenes van incrustadas en window.ASSETS
const asset=p=>(window.ASSETS&&ASSETS[p])||p;
const cv=$('#cv'),cx=cv.getContext('2d');let sc=1;
// Gira de a hacia b como mucho r, por el lado corto. Si a trae varias vueltas dadas (Giro Rápido…), primero se le quitan.
const turn=(a,b,r)=>{if(Math.abs(a)>PI*2)a=Math.atan2(Math.sin(a),Math.cos(a));const d=((b-a+PI*3)%(PI*2))-PI;return a+Math.max(-r,Math.min(r,d))};
