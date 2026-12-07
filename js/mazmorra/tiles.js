// MUNDO MISTERIOSO · Tiles: pinta un piso con un tileset de Mundo Misterioso (autotile de 47 piezas).
// Formato de las hojas de The Spriters Resource (las de SilverDeoxys563): celdas de 24 px separadas por una línea de 1 px.
// Columnas: Leyenda · Muros · Muros alt 1 · Muros alt 2 · Suelo · Suelo alt 1 · Suelo alt 2 · (sin usar) · Agua (3 columnas cada una).
// Para añadir un tileset con el mismo formato: guárdalo en img/mazmorras/tilesets/ y añádelo a TILESETS.
const TilesMD=(()=>{
  const TILESETS={'valle-yermo':'img/mazmorras/tilesets/valle-yermo.png'};
  const X0=9,Y0=163,P=25,T=24;   // origen de la rejilla, paso y tamaño de cada tile en la hoja
  // Vecinos iguales (bits N=1 NE=2 E=4 SE=8 S=16 SO=32 O=64 NO=128) → columna*100+fila dentro del bloque de 3 columnas.
  // Sacado de la leyenda de la hoja. Las esquinas solo cuentan si sus dos lados también son iguales (por eso son 47).
  const PIEZA={0:104,1:108,4:7,5:5,7:2,16:106,17:4,20:3,21:10,23:17,28:0,29:18,31:1,64:207,65:205,68:103,69:111,71:120,80:203,81:210,
    84:109,85:107,87:22,92:119,93:21,95:213,112:200,113:118,116:19,117:121,119:23,124:100,125:114,127:116,193:202,197:20,199:102,
    209:117,213:122,215:112,221:123,223:115,241:201,245:13,247:15,253:16,255:101};
  const COL={0:3,1:12,2:24};             // tipo de celda → primera columna de su bloque (0 muro · 1 suelo · 2 agua)
  const ALT_MURO=[1,100,102,201,101];    // piezas de muro que tienen variantes en "alt 1" y "alt 2"
  const V=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
  const imgs={};
  function imagen(id){
    if(!imgs[id]){const im=new Image();im.src=typeof asset==='function'?asset(TILESETS[id]):TILESETS[id];
      imgs[id]=new Promise(ok=>{im.onload=()=>ok(im);im.onerror=()=>ok(null)})}
    return imgs[id];
  }
  // ¿Cuenta el vecino como "igual"? El suelo trata el agua como suelo (lo pide la hoja); fuera del mapa todo es muro.
  const igual=(tipo,v)=>tipo===0?v===0:tipo===1?v!==0:v===2;
  function mascara(mapa,x,y){
    const {ancho:W,alto:H,c}=mapa,tipo=c[y*W+x],eq=[];
    for(const[dx,dy]of V){const nx=x+dx,ny=y+dy;eq.push(igual(tipo,nx<0||ny<0||nx>=W||ny>=H?0:c[ny*W+nx]))}
    let m=0;for(let b=0;b<8;b+=2)if(eq[b])m|=1<<b;                       // lados
    for(let b=1;b<8;b+=2)if(eq[b]&&eq[b-1]&&eq[(b+1)%8])m|=1<<b;           // esquinas
    return m;
  }
  const azar=(x,y)=>{let h=(x*374761393+y*668265263)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  // Dibuja el piso entero en un canvas aparte (1 px = 1 px de la hoja). Se hace una vez por piso.
  async function pintarPiso(mapa,tileset){
    const im=await imagen(tileset),{ancho:W,alto:H,c}=mapa;
    const lienzo=document.createElement('canvas');lienzo.width=W*T;lienzo.height=H*T;
    const g=lienzo.getContext('2d');g.imageSmoothingEnabled=false;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const tipo=c[y*W+x],m=mascara(mapa,x,y),p=PIEZA[m]??101;let col=COL[tipo]+Math.floor(p/100);const fila=p%100;
      if(im){
        const a=azar(x,y);
        if(tipo===0&&ALT_MURO.includes(p)&&a<.3)col+=a<.15?3:6;           // variantes de muro
        else if(tipo===1&&m===255&&a<.12)col+=a<.06?3:6;                    // variantes de suelo
        g.drawImage(im,X0+col*P,Y0+fila*P,T,T,x*T,y*T,T,T);
      }else{g.fillStyle=['#3f3a36','#8a8178','#2f5f86'][tipo];g.fillRect(x*T,y*T,T,T)}   // sin imagen: colores planos
    }
    return lienzo;
  }
  return{T,TILESETS,imagen,mascara,pintarPiso};
})();
if(typeof module!=='undefined')module.exports=TilesMD;
