// CÁMARA: el campo es más grande que la pantalla (CAMPO_ESC en base.js) y la cámara sigue la acción.
//  · Encuadra a todos los Pokémon vivos con un margen: si están cerca se acerca (zoom), si se separan se aleja,
//    como mucho hasta ver el campo entero. Se mueve con suavidad y nunca enseña nada fuera del campo.
//  · El zoom de los ataques fuertes (cz) se suma encima.
//  · VISOR es la parte del lienzo que se ve de verdad: con el móvil girado la pantalla lo recorta por arriba y por abajo (js/ui/consola.js).
//    dx, dy = cuánto se aparta la acción hacia la izquierda y hacia arriba, para que no la tapen los mandos · y = altura a la que sale el nombre de un ataque fuerte.
//  · pantallaAMundo(x,y): pasa un punto de la pantalla (0..W, 0..H) a coordenadas del campo (para clics).
const CAM_CFG={zoomMax:1.35,margenX:170,margenY:110,suaveZoom:2.2,suavePos:4};
const CAM={x:AW/2,y:AH/2,z:1/CAMPO_ESC,ok:false,ult:0};
const VISOR={w:W,h:H,dx:0,dy:0,y:58};
const camZMin=()=>Math.max(VISOR.w/AW,VISOR.h/AH);
function camObjetivo(){const L=mons.filter(m=>!m.dead||m.fade>0);if(!L.length)return{x:AW/2,y:AH/2,z:camZMin()};
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,gr=0;
 for(const m of L){const e=m.dmx?3:1;x0=Math.min(x0,m.x-30*e);x1=Math.max(x1,m.x+30*e);y0=Math.min(y0,m.y-70*e-(m.z||0));y1=Math.max(y1,m.y+10);if(m.dmx)gr=1}
 const w=x1-x0+CAM_CFG.margenX*2*VISOR.w/W,h=y1-y0+CAM_CFG.margenY*2*VISOR.h/H+(gr?60:0);
 const z=Math.max(camZMin(),Math.min(CAM_CFG.zoomMax,VISOR.w/w,VISOR.h/h));
 return{x:(x0+x1)/2+VISOR.dx/z,y:(y0+y1)/2+VISOR.dy/z,z}}
function camLimita(){const hw=VISOR.w/(2*CAM.z),hh=VISOR.h/(2*CAM.z);CAM.x=Math.max(hw,Math.min(AW-hw,CAM.x));CAM.y=Math.max(hh,Math.min(AH-hh,CAM.y))}
function camActualiza(){const n=performance.now(),dt=Math.min(.1,CAM.ult?(n-CAM.ult)/1000:0);CAM.ult=n;const O=camObjetivo();
 if(!CAM.ok||mons[0]!==CAM.m0){CAM.m0=mons[0];CAM.x=O.x;CAM.y=O.y;CAM.z=O.z;CAM.ok=true}
 else{const kz=1-Math.exp(-dt*CAM_CFG.suaveZoom),kp=1-Math.exp(-dt*CAM_CFG.suavePos);CAM.z+=(O.z-CAM.z)*kz;CAM.x+=(O.x-CAM.x)*kp;CAM.y+=(O.y-CAM.y)*kp}
 camLimita()}
// Pone la transformación del campo (después de setTransform con la escala de pantalla y el temblor)
function camAplica(){const z=CAM.z*(1+(cz>0?cz:0));cx.translate(W/2,H/2);cx.scale(z,z);cx.translate(-CAM.x,-CAM.y)}
function pantallaAMundo(x,y){const z=CAM.z*(1+(cz>0?cz:0));return{x:CAM.x+(x-W/2)/z,y:CAM.y+(y-H/2)/z}}
