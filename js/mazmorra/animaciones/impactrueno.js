// IMPACTRUENO (thunder-shock) en pixel art: el cuerpo chisporrotea, sale un rayo en zigzag que parpadea y el objetivo queda electrizado.
// Al subir de nivel el rayo echa ramas (ninguna en Nv 1, hasta 4 en Nv 5).
(()=>{
  const C={r:'#a85000',a:'#ffd018',c:'#fff490',b:'#ffffff'},PASO=1/14;   // contorno, amarillo, amarillo claro, blanco
  const FINO=[[C.r,4],[C.a,2]],GORDO=[[C.r,5],[C.a,3],[C.b,1]];
  const az=(...n)=>AnimMD.azar(n.reduce((s,x)=>s*37+x,7));
  // chispa suelta en zigzag, centrada en x,y
  const chispa=(g,x,y,sem)=>{const m=az(sem,1)<.5?-1:1,al=az(sem,2)<.5;
    const p=al?[[-1,-4],[2,-1],[-2,1],[1,4]]:[[-4,1],[-1,-2],[1,2],[4,-1]];
    AnimMD.linea(g,p.map(([a,b])=>[x+a*m,y+b]),FINO)};
  ANIM_MD['thunder-shock']={
    golpe:.36,llega:.24,dur:.85,
    dibuja(g,f,t){
      const F=Math.floor(t/PASO),{x0,y0,x1,dx,dy}=f,y1=f.y1-3,CARGA=.15,FIN=.46;
      g.save();g.globalAlpha=1;
      // carga: chispas alrededor del cuerpo
      if(t<CARGA+.05)for(let i=0;i<3;i++){const a=(i/3+az(F,i)*.25)*Math.PI*2;chispa(g,x0+Math.cos(a)*11,y0-3+Math.sin(a)*9,F*5+i)}
      // rayo: sale rápido y cambia de forma en cada fotograma
      if(t>=CARGA&&t<FIN){
        const bx=x0+dx*8,by=y0+dy*6-3,L=Math.hypot(x1-bx,y1-by)||1,ux=(x1-bx)/L,uy=(y1-by)/L,n=Math.max(2,Math.round(L/9)),q=Math.min(1,(t-CARGA)/.09);
        const pts=[];for(let i=0;i<=n;i++){const k=i/n;if(k>q&&i>1)break;const o=i===0||i===n?0:(i%2?1:-1)*(F%2?1:-1)*(3+az(F,i)*4);pts.push([bx+ux*L*k-uy*o,by+uy*L*k+ux*o])}
        for(let r=0;r<Math.min(4,f.nv-1);r++){   // ramas
          const p=pts[1+Math.floor(az(F,r,3)*(pts.length-1))];if(!p)continue;const s=r%2?1:-1,o=(a,b)=>[p[0]+ux*a-uy*b*s,p[1]+uy*a+ux*b*s];
          AnimMD.linea(g,[p,o(5,5),o(6,9),o(11,13)],FINO)}
        AnimMD.linea(g,pts,t>FIN-PASO?FINO:GORDO);
      }
      // destello en el objetivo: estrella de puntas que alterna
      const e=t-CARGA-.09;
      if((f.hay||f.pared)&&e>0&&e<.24){const G=Math.floor(e/PASO)%2,cap=[[C.r,3],[C.c,1]];
        for(let i=0;i<8;i++){const a=(i+G*.5)*Math.PI/4,R=i%2?9:14;AnimMD.linea(g,[[x1+Math.cos(a)*5,y1+Math.sin(a)*5],[x1+Math.cos(a)*R,y1+Math.sin(a)*R]],cap)}
        for(const[col,R]of[[C.r,6],[C.a,5],[C.b,3.5]]){g.fillStyle=col;for(let j=-6;j<=6;j++){const w=Math.floor(Math.sqrt(Math.max(-1,R*R-j*j))+.4);if(w>=0)g.fillRect(Math.round(x1)-w,Math.round(y1)+j,w*2+1,1)}}}   // centro redondo
      // queda electrizado: chispas que recorren el cuerpo, cada vez menos
      if(f.hay&&e>.18){const n=t<.6?4:t<.74?3:1;for(let i=0;i<n;i++){const a=(i/n+az(F,i,9)*.2)*Math.PI*2;chispa(g,x1+Math.cos(a)*10,y1+Math.sin(a)*9,F*7+i+50)}}
      g.restore();
    }
  };
})();
