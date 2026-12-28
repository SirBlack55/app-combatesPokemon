// VOLTIOCAMBIO (volt-switch) en pixel art: un rayo que gira como un bumerán, golpea y vuelve a su dueño, que da un destello al recogerlo.
// Con el nivel el bumerán es más grande y deja más estela.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],LLEGA=.28,VUELVE=.62,ICONO=[[-3,-9],[3,-9],[0,-2],[5,-2],[-4,9],[-1,1],[-6,1]];
  // símbolo de rayo macizo, girado; contorno, amarillo y brillo
  const icono=(g,x,y,a,k)=>{const c=Math.cos(a),s=Math.sin(a),P=ICONO.map(([u,v])=>[(u*c-v*s)*k,(u*s+v*c)*k]),R=Math.ceil(11*k);
    const den=(u,v)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if(yi>v!==yj>v&&u<(xj-xi)*(v-yi)/(yj-yi)+xi)d=!d}return d};
    x=Math.round(x);y=Math.round(y);const L=[];for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++)if(den(u,v))L.push([u,v]);
    g.fillStyle=C.r;for(const[u,v]of L)g.fillRect(x+u-1,y+v-1,3,3);g.fillStyle=C.a;for(const[u,v]of L)g.fillRect(x+u,y+v,1,1);g.fillStyle=C.b;for(const[u,v]of L)if(den(u+2,v+2)&&!den(u-2,v-2))g.fillRect(x+u,y+v,1,1)};
  ANIM_MD['volt-switch']={
    golpe:.38,llega:LLEGA,dur:1.05,
    dibuja(g,f,t){
      const F=Math.floor(t*18),{x0,x1}=f,y0=f.y0-4,y1=f.y1-3,L=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/L,uy=(y1-y0)/L,k=f.nv>=5?1.45:f.nv>=3?1.2:1,A=Math.min(22,8+L*.2),est=f.nv>=3?5:3,toca=f.hay||f.pared;
      const pos=s=>{const ida=s<LLEGA,q=ida?Math.max(0,s-.06)/(LLEGA-.06):Math.min(1,(s-LLEGA)/(VUELVE-LLEGA)),z=ida?q:1-q*q*(3-2*q),o=Math.sin(z*Math.PI)*A*(ida?1:-1);return[x0+(x1-x0)*z+uy*o,y0+(y1-y0)*z-ux*o]};
      g.save();
      if(t<.08)AnimMD.restos(g,x0,y0,F,3,FINO,12);
      if(t>.05&&t<VUELVE){for(let i=est;i>0;i--){const s=t-i*.028;if(s>.06){const p=pos(s);g.globalAlpha=.55-.09*i;AnimMD.bola(g,p[0],p[1],6*k-i*.7,C.a)}}g.globalAlpha=1;
        const p=pos(t);AnimMD.luz(g,p[0],p[1],14*k,C.a,.4);icono(g,p[0],p[1],t*26,k);AnimMD.chispa(g,p[0]+(AnimMD.azar(F)-.5)*22,p[1]+(AnimMD.azar(F+5)-.5)*22,F,[[C.r,3],[C.c,1]],4)}
      const e=t-LLEGA;
      if(toca&&e>=0&&e<.24){const q=e/.24;if(e<.07){AnimMD.bola(g,x1,y1,9,C.r);AnimMD.bola(g,x1,y1,8,C.a);AnimMD.bola(g,x1,y1,5,C.b)}
        for(let j=0;j<6;j++){const a=j*Math.PI/3+.3,r0=7+14*q,r1=r0+9;AnimMD.linea(g,AnimMD.zigzag(x1+Math.cos(a)*r0,y1+Math.sin(a)*r0,x1+Math.cos(a)*r1,y1+Math.sin(a)*r1,F+j,3,4),FINO)}}
      if(f.hay&&e>.2&&e<.44)AnimMD.restos(g,x1,y1,F,2,FINO);
      // al recogerlo: destello y líneas verticales, como si fuera a saltar a otro sitio
      const h=t-VUELVE;if(h>=0&&h<.34){const v=1-h/.34;AnimMD.luz(g,x0,y0+1,16,C.a,.6*v);AnimMD.anillo(g,x0,y0+10,8+13*(1-v),.45,[[C.r,3],[C.c,1]]);
        for(let i=0;i<5;i++){const X=Math.round(x0+(i-2)*6),H=(12+AnimMD.azar(i*7)*14)*v,Y=y0+10-26*(1-v)*(.6+AnimMD.azar(i*3)*.6);AnimMD.linea(g,[[X,Y],[X,Y-H]],[[C.r,3],[i%2?C.a:C.b,1]])}}
      g.restore();
    }
  };
})();
