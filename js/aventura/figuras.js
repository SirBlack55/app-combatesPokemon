// FIGURAS: los Pokémon de los juegos (96 × 96) dibujados en un lienzo con los pies en el suelo. Lo usan la Aventura y el Idle, casi siempre encima de un Paisajes.vista.
//  · const F=await Figuras.frente(25) su dibujo recortado (true = de espaldas; 'shiny/25' también vale) · Figuras.posa(g,F,x,y,s,tinte,k) lo pinta con los pies en x,y
//  · Figuras.sombra(g,e,x,y,r) su sombra (e = lo que da alPintar) · Figuras.estrella(g,x,y,color,r) una chispa
const Figuras=(()=>{
const FR={};
function frente(id,detras=false){const K=(detras?'back/':'')+id;return FR[K]=FR[K]||new Promise(ok=>{const i=new Image();i.crossOrigin='anonymous';i.onerror=()=>{delete FR[K];ok(null)};
 i.onload=()=>{let a=0,b=0,c=95,d=95;try{const v=Object.assign(document.createElement('canvas'),{width:96,height:96}),g=v.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,96,96);const D=g.getImageData(0,0,96,96).data;a=b=95;c=d=0;for(let y=0;y<96;y++)for(let x=0;x<96;x++)if(D[(y*96+x)*4+3]>60){a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}if(c<a){a=b=0;c=d=95}}catch(e){}ok({im:i,x:a,y:b,w:c-a+1,h:d-b+1})};
 i.src=SPR+K+'.png'})}
const tmp=Object.assign(document.createElement('canvas'),{width:96,height:96});
// Con los pies en x,y · s = tamaño · tinte = color que lo cubre, con fuerza k
function posa(g,F,x,y,s=1,tinte,k=1){const w=Math.round(F.w*s),h=Math.round(F.h*s);if(w<1||h<1)return;let im=F.im;if(tinte&&k>0){const t=tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,96,96);t.drawImage(F.im,0,0);t.globalCompositeOperation='source-atop';t.globalAlpha=k;t.fillStyle=tinte;t.fillRect(0,0,96,96);t.globalAlpha=1;im=tmp}
 g.drawImage(im,F.x,F.y,F.w,F.h,Math.round(x-w/2),Math.round(y-h),w,h)}
const estrella=(g,x,y,c,r=1)=>{x=Math.round(x);y=Math.round(y);g.fillStyle=c;g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1)};
const sombra=(g,e,x,y,r)=>e.elipse(x,y,r,Math.max(2,r*.28),'rgba(26,18,48,.30)');
return{frente,posa,estrella,sombra};
})();
