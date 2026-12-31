// CALIDAD GRÁFICA: que el combate vaya fluido también en el móvil. Va DESPUÉS de estilo-pixel.js.
//  · El lienzo tiene un ancho máximo: una pantalla de móvil pide 2500 píxeles y con 1200 se ve igual, porque la rejilla píxel es más gorda.
//    En el ordenador (pc) el combate llena la ventana y se mira más de cerca: el tope es más alto.
//  · En Automática se mide a cuántos fotogramas va el combate y, si va justo, baja un nivel (se queda así hasta recargar la página).
//  · Se elige en ⚙️ Ajustes → General.
const CALIDAD={modo:'auto',nivel:0,tactil:typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches,
 niveles:[{ancho:1200,pc:1920,brillo:true},{ancho:960,pc:1360,brillo:true},{ancho:720,pc:960,brillo:false}],   // 0 = el mejor
 minimoFps:42};                                                                           // por debajo de esto, Automática baja un nivel
{const FIJOS={alta:0,media:1,baja:2};let suma=0,n=0,ult=0;
 const actual=()=>CALIDAD.modo==='auto'?CALIDAD.nivel:FIJOS[CALIDAD.modo];
 rs=function(){const w=cv.clientWidth;if(!w)return;const k=actual(),tope=!CALIDAD.tactil?CALIDAD.niveles[k].pc:k===0&&CALIDAD.modo==='alta'?1800:CALIDAD.niveles[k].ancho,
  a=Math.round(Math.min(w*(window.devicePixelRatio||1),tope)),h=Math.round(a*H/W);ESP_CFG.bloom=CALIDAD.niveles[k].brillo;
  if(cv.width!==a||cv.height!==h){cv.width=a;cv.height=h}sc=a/W};
 const d0=draw;draw=function(){const t=performance.now(),d=t-ult;ult=t;
  if(CALIDAD.modo==='auto'&&CALIDAD.nivel<CALIDAD.niveles.length-1&&d<400&&!paused){suma+=d;if(++n>=50){const fps=1000*n/suma;suma=n=0;if(fps<CALIDAD.minimoFps){CALIDAD.nivel++;rs()}}}
  else suma=n=0;
  return d0()}}
function ponCalidad(v){CALIDAD.modo=v;CALIDAD.nivel=0;rs()}
