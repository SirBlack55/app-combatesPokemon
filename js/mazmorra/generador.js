// MUNDO MISTERIOSO · Generador de pisos (código PURO: sin DOM ni red; se puede probar en Node).
// Rejilla de 3-4 × 2-3 huecos: en cada hueco una sala (o un cruce de pasillos) y pasillos en L entre huecos vecinos.
// Celdas: 0 muro · 1 suelo · 2 agua. sala[i] = índice de la sala de esa celda (-1 en pasillos y muros).
const GeneradorMD=(()=>{
  const azar=s=>{s=s>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
  function generar(o={}){
    const W=o.ancho||56,H=o.alto||32,r=azar(o.semilla??Math.random()*4294967296),ri=(a,b)=>a+Math.floor(r()*(b-a+1));
    for(let i=0;i<30;i++){const m=intento();if(m)return m}
    throw new Error('No se pudo generar el piso');

    function intento(){
      const c=new Uint8Array(W*H),sala=new Int16Array(W*H).fill(-1);
      const gx=ri(3,4),gy=ri(2,3),cw=Math.floor((W-2)/gx),ch=Math.floor((H-2)/gy),nodos=[],salas=[];
      for(let j=0;j<gy;j++)for(let i=0;i<gx;i++){
        const x0=1+i*cw,y0=1+j*ch;
        if(r()<.82){const w=ri(4,Math.min(12,cw-3)),h=ri(4,Math.min(8,ch-3));
          nodos.push({x:x0+ri(1,cw-w-2),y:y0+ri(1,ch-h-2),w,h,sala:salas.length});salas.push(nodos[nodos.length-1])}
        else nodos.push({x:x0+ri(2,cw-3),y:y0+ri(2,ch-3),w:1,h:1,sala:-1});   // cruce de pasillos
      }
      if(salas.length<3)return null;
      for(const n of nodos)for(let y=n.y;y<n.y+n.h;y++)for(let x=n.x;x<n.x+n.w;x++){c[y*W+x]=1;sala[y*W+x]=n.sala}
      // Árbol aleatorio entre huecos vecinos + algún pasillo extra (para que haya varios caminos)
      const id=(i,j)=>j*gx+i,unido=new Set([0]),pend=[0],hechas=new Set(),aristas=[];
      const vecinos=k=>{const i=k%gx,j=Math.floor(k/gx),v=[];if(i>0)v.push(id(i-1,j));if(i<gx-1)v.push(id(i+1,j));if(j>0)v.push(id(i,j-1));if(j<gy-1)v.push(id(i,j+1));return v};
      while(pend.length){const k=pend[pend.length-1],libres=vecinos(k).filter(v=>!unido.has(v));
        if(!libres.length){pend.pop();continue}
        const v=libres[ri(0,libres.length-1)];unido.add(v);pend.push(v);aristas.push([k,v])}
      for(let k=0;k<nodos.length;k++)for(const v of vecinos(k))if(v>k&&r()<.18)aristas.push([k,v]);
      for(const[a,b]of aristas){const k=Math.min(a,b)+'-'+Math.max(a,b);if(hechas.has(k))continue;hechas.add(k);pasillo(nodos[Math.min(a,b)],nodos[Math.max(a,b)],b-a===1||a-b===1)}
      function pasillo(A,B,horiz){
        const pa={x:ri(A.x,A.x+A.w-1),y:ri(A.y,A.y+A.h-1)},pb={x:ri(B.x,B.x+B.w-1),y:ri(B.y,B.y+B.h-1)};
        const cava=(x,y)=>{if(c[y*W+x]===0)c[y*W+x]=1};
        if(horiz){const mx=ri(A.x+A.w,B.x-1);
          for(let x=Math.min(pa.x,mx);x<=Math.max(pa.x,mx);x++)cava(x,pa.y);
          for(let y=Math.min(pa.y,pb.y);y<=Math.max(pa.y,pb.y);y++)cava(mx,y);
          for(let x=Math.min(mx,pb.x);x<=Math.max(mx,pb.x);x++)cava(x,pb.y)}
        else{const my=ri(A.y+A.h,B.y-1);
          for(let y=Math.min(pa.y,my);y<=Math.max(pa.y,my);y++)cava(pa.x,y);
          for(let x=Math.min(pa.x,pb.x);x<=Math.max(pa.x,pb.x);x++)cava(x,my);
          for(let y=Math.min(my,pb.y);y<=Math.max(my,pb.y);y++)cava(pb.x,y)}
      }
      // Agua: manchas dentro de la roca (no cambia los caminos: el agua tampoco se pisa salvo tipos Agua/Volador)
      const manchas=o.agua?ri(0,Math.round(4*o.agua)):0;
      for(let m=0;m<manchas;m++){let x=ri(2,W-3),y=ri(2,H-3);
        for(let p=0;p<ri(25,60);p++){if(c[y*W+x]===0)c[y*W+x]=2;x=Math.max(1,Math.min(W-2,x+ri(-1,1)));y=Math.max(1,Math.min(H-2,y+ri(-1,1)))}}
      // Salida (escalera) e inicio en salas distintas
      const si=ri(0,salas.length-1);let se=ri(0,salas.length-2);if(se>=si)se++;
      const dentro=s=>({x:ri(s.x,s.x+s.w-1),y:ri(s.y,s.y+s.h-1)});
      return{ancho:W,alto:H,c,sala,salas:salas.map(s=>({x:s.x,y:s.y,w:s.w,h:s.h})),inicio:{...dentro(salas[si]),sala:si},escalera:{...dentro(salas[se]),sala:se}};
    }
  }
  return{generar,azar};
})();
if(typeof module!=='undefined')module.exports=GeneradorMD;
