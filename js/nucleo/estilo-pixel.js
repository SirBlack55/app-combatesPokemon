// ESTILO PÍXEL: todos los ataques y efectos de la arena se ven en pixel art, como el campo y los Pokémon. Va DESPUÉS de terreno.js.
// No hay que tocar los ataques: se dibujan como siempre y este archivo los pasa a píxeles justo antes de ponerlos en pantalla.
//  · Cómo funciona: pxIni() aparta lo ya dibujado y deja el lienzo vacío; se dibujan los efectos; pxFin() los reduce, les deja pocos colores y los
//    amplía sin suavizar, con la rejilla pegada al campo (no baila al moverse la cámara). Hay dos capas: la del suelo y la de encima de los Pokémon.
//  · Quedan nítidos: los Pokémon, los textos, los números y las barras. 
//  · Cada tipo de animación tiene su interruptor en ⚙️ Ajustes → General: ataques normales (pixel), Maxiataques y Gigamax (max), movimientos Z (z) y
//    transformaciones (transf). El botón del laboratorio los cambia todos a la vez.
//  · En las escenas de cine, lo que pasa en el campo va por capas como los ataques, y los planos a pantalla completa se pasan enteros con pxPlano().
const ESTILO={pixel:true,max:true,z:true,transf:true,tam:2,tamPlano:2.2,brillo:'medio',temblor:'normal'};   // tam = tamaño del píxel (2 = el de las grietas del suelo) · tamPlano = el de los planos a pantalla completa
const BRILLOS={bajo:.12,medio:.36,alto:.75},TEMBLORES={nada:0,suave:.4,normal:1};
(()=>{
if(typeof document==='undefined')return;
// Pocos colores: 8 tonos por canal y 12 transparencias
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pxf" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feComponentTransfer>'+
 ['R','G','B'].map(c=>`<feFunc${c} type="discrete" tableValues="0 .14 .29 .43 .57 .71 .86 1"/>`).join('')+'<feFuncA type="discrete" tableValues="0 .13 .21 .29 .38 .46 .54 .63 .71 .79 .9 1"/></feComponentTransfer></filter></svg>');
// Para los planos enteros, 16 tonos por canal: con 8, los cielos oscuros y los colores del Pokémon cambiarían demasiado
{const v=Array.from({length:16},(_,i)=>(i/15).toFixed(3)).join(' ');document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pxf2" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feComponentTransfer>'+['R','G','B'].map(c=>`<feFunc${c} type="discrete" tableValues="${v}"/>`).join('')+'</feComponentTransfer></filter></svg>')}
const lienzo=()=>document.createElement('canvas'),fondo=lienzo(),mini=lienzo(),pocos=lienzo();
let M=null,tintes=[],letras=[];
// ¿Va con filtro lo que se dibuja ahora en el campo? Manda el ataque de cine que esté en marcha, si lo hay
const escenaAhora=()=>typeof zViva==='function'&&zViva()||null,conFiltro=()=>{const e=escenaAhora();return e?ESTILO[e.D&&e.D.max?'max':'z']:!(typeof MEGA_ANIM!=='undefined'&&MEGA_ANIM)&&ESTILO.pixel};
let suelo=true;   // qué capa toca (los velos solo van aparte en la del suelo)
const limpio=f=>{cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.filter='none';f();cx.restore()};
// Mientras se dibuja una capa: las líneas finas tienen al menos casi un píxel de grosor (si no, al apagarse se quedarían en puntos) y los
// velos que oscurecen todo el campo van directos al fondo, con su color exacto
const P=CanvasRenderingContext2D.prototype;
function trazo(){const m=this.getTransform(),e=Math.hypot(m.a,m.b)/M.z,w=this.lineWidth,min=.8/Math.max(e,.001);if(w<min){this.lineWidth=min;P.stroke.apply(this,arguments);this.lineWidth=w}else P.stroke.apply(this,arguments)}
function rect(x,y,w,h){if(w<AW||M.esc&&(!M.suelo||typeof this.fillStyle!=='string'&&!(this.fillStyle instanceof CanvasGradient)))return P.fillRect.call(this,x,y,w,h);const f=fondo.getContext('2d');f.save();f.setTransform(this.getTransform());f.globalAlpha=this.globalAlpha;f.globalCompositeOperation=this.globalCompositeOperation;f.fillStyle=this.fillStyle;f.fillRect(x,y,w,h);f.restore()}
// Los textos dentro de un ataque (#@!*, Z, ¡!) se apuntan y se escriben al final, nítidos como el resto de textos
const letra=k=>function(...a){letras.push([k,a,this.getTransform(),['font','textAlign','textBaseline','lineJoin','lineWidth','strokeStyle','fillStyle','globalAlpha'].map(c=>[c,this[c]])])};
// Halo sin borde oscuro (el normal acaba en negro transparente: sumando luz no se nota, pero aquí dejaría un cerco)
const halos=new Map(),glow0=glowSpr;function halo(c){let g=halos.get(c);if(g)return g;g=lienzo();g.width=g.height=64;const x=g.getContext('2d');x.drawImage(glow0(c),0,0);x.globalCompositeOperation='source-in';let q=x.createRadialGradient(32,32,0,32,32,32);
 q.addColorStop(0,'#fff');q.addColorStop(.28,c);x.fillStyle=c;x.fillRect(0,0,64,64);x.fillStyle=q;x.fillRect(0,0,64,64);halos.set(c,g);return g}
glowSpr=function(c){return M||espera?halo(c):glow0(c)};
// Luces del suelo: a escalones y sin suavizar
const luces=new Map();luzSpr=function(c){if(!ESTILO.pixel)return glow0(c);let g=luces.get(c);if(g)return g;g=lienzo();g.width=80;g.height=36;const x=g.getContext('2d');
 try{x.fillStyle=c;for(let j=0;j<36;j++)for(let i=0;i<80;i++){const d=Math.hypot((i-39.5)/40,(j-17.5)/18);if(d<1){x.globalAlpha=Math.ceil((1-d)*6)/6*.85;x.fillRect(i,j,1,1)}}}catch(e){}luces.set(c,g);return g};
// La capa no se aparta hasta que alguien dibuja de verdad en ella: si no hay ningún efecto, no cuesta nada
let espera=null;const PRIMEROS=['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText','clip'];
pxIni=function(){if(M||espera)pxFin();if(!conFiltro()||cv.width<40){suelo=!suelo;return}espera=cx.getTransform();for(const k of PRIMEROS)cx[k]=function(...a){empieza();return cx[k](...a)}};
function empieza(){const t=espera;espera=null;for(const k of PRIMEROS)delete cx[k];M={t,z:ESTILO.tam*Math.hypot(t.a,t.b),esc:!!escenaAhora(),suelo};tintes=[];letras=[];
 if(fondo.width!==cv.width||fondo.height!==cv.height){fondo.width=cv.width;fondo.height=cv.height}
 const f=fondo.getContext('2d');f.globalCompositeOperation='copy';f.drawImage(cv,0,0);f.globalCompositeOperation='source-over';
 limpio(()=>cx.clearRect(0,0,cv.width,cv.height));cx.stroke=trazo;cx.fillRect=rect;cx.fillText=letra('fillText');cx.strokeText=letra('strokeText')}
pxFin=function(){if(espera||M)suelo=!suelo;if(espera){espera=null;for(const k of PRIMEROS)delete cx[k]}if(!M)return;const m=M,z=m.z;M=null;for(const k of ['stroke','fillRect','fillText','strokeText'])delete cx[k];
 const ox=((m.t.e%z)+z)%z-z,oy=((m.t.f%z)+z)%z-z,w=Math.ceil(cv.width/z)+2,h=Math.ceil(cv.height/z)+2;
 if(mini.width!==w||mini.height!==h){mini.width=pocos.width=w;mini.height=pocos.height=h}
 const a=mini.getContext('2d'),b=pocos.getContext('2d');a.globalCompositeOperation='copy';a.imageSmoothingEnabled=true;a.imageSmoothingQuality='medium';a.drawImage(cv,-ox/z,-oy/z,cv.width/z,cv.height/z);
 b.globalCompositeOperation='copy';b.filter='url(#pxf)';b.drawImage(mini,0,0);b.filter='none';
 limpio(()=>{cx.globalCompositeOperation='copy';cx.drawImage(fondo,0,0)});
 if(tintes.length){cx.save();cx.setTransform(m.t);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';for(const q of tintes)copia0(...q);cx.restore()}
 limpio(()=>{cx.imageSmoothingEnabled=false;cx.drawImage(pocos,ox,oy,w*z,h*z)});
 for(const [k,a,t,e] of letras){cx.save();cx.setTransform(t);cx.globalCompositeOperation='source-over';for(const [c,v] of e)cx[c]=v;cx[k](...a);cx.restore()}letras=[]};
// Un plano entero (escenas a pantalla completa): se reduce todo lo que hay en el lienzo y se vuelve a ampliar en píxeles. clase = 'max' | 'z' | 'transf'
const hoja=lienzo(),hoja2=lienzo();
pxPlano=function(clase){if(!ESTILO[clase]||cv.width<40)return;const z=ESTILO.tamPlano*sc,w=Math.max(8,Math.round(cv.width/z)),h=Math.max(8,Math.round(cv.height/z));if(hoja.width!==w||hoja.height!==h){hoja.width=hoja2.width=w;hoja.height=hoja2.height=h}
 const a=hoja.getContext('2d'),b=hoja2.getContext('2d');a.globalCompositeOperation='copy';a.imageSmoothingEnabled=true;a.imageSmoothingQuality='medium';a.drawImage(cv,0,0,w,h);b.globalCompositeOperation='copy';b.filter='url(#pxf2)';b.drawImage(hoja,0,0);b.filter='none';
 limpio(()=>{cx.imageSmoothingEnabled=false;cx.drawImage(hoja2,0,0,cv.width,cv.height)})};
// Los tintes que un ataque pone encima del propio Pokémon (se vuelve verde, se ilumina…) se pintan con su sprite nítido, debajo de los efectos
const copia0=copiaSprite;
copiaSprite=function(m,x,y,a,f){if(espera)empieza();if(M&&Math.abs(x-m.x)<1&&Math.abs(y-m.y)<1){const t=cx.getTransform();if(Math.abs(t.a-M.t.a)<.001&&Math.abs(t.b)<.001&&Math.abs(t.e-M.t.e)<.5&&Math.abs(t.f-M.t.f)<.5){tintes.push([m,x,y,a,f]);return}}return copia0(m,x,y,a,f)};
// Si un ataque falla al dibujarse, que no se quede el lienzo a medias. Y aquí se aplica cuánto tiembla la pantalla
{const d0=draw;draw=function(){suelo=true;const s=shk;shk=s*TEMBLORES[ESTILO.temblor];try{return d0()}finally{shk=s;if(M||espera)pxFin()}}}
})();
function ponBrillo(k){ESTILO.brillo=k;ESP_CFG.bloomK=BRILLOS[k]}
