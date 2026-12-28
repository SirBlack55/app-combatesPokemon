// PISTOLA AGUA (water-gun) en pixel art: chorro continuo que sale de la boca, empuja al objetivo y salpica gotas.
// Con el nivel del ataque el chorro es más grueso (Nv 3 y Nv 5) y salpica más.
(()=>{
  const C={r:'#184890',a:'#3088e8',c:'#80d0f8',b:'#ffffff'},PASO=1/14;   // contorno, azul, celeste, blanco
  const gota=(g,x,y,n)=>{   // gota: 1 = un píxel celeste; 2 = con contorno y brillo
    x=Math.round(x);y=Math.round(y);if(n<2){AnimMD.punto(g,x,y,C.c);return}
    g.fillStyle=C.r;g.fillRect(x-1,y,4,2);g.fillRect(x,y-1,2,4);AnimMD.punto(g,x,y,C.c,2);AnimMD.punto(g,x,y,C.b)};
  const bola=(g,x,y,r,col)=>{g.fillStyle=col;x=Math.round(x);y=Math.round(y);for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.45);g.fillRect(x-w,y+j,w*2+1,1)}};
  ANIM_MD['water-gun']={
    golpe:.36,llega:.22,dur:.8,
    dibuja(g,f,t){
      const{x0,y0,x1,dx,dy}=f,y1=f.y1-3,SAL=.06,LLEGA=.22,CORTA=.44,FIN=.56,F=Math.floor(t/PASO);
      const bx=x0+dx*9,by=y0+dy*6-3,L=Math.hypot(x1-bx,y1-by)||1,ux=(x1-bx)/L,uy=(y1-by)/L,w=f.nv>=5?7:f.nv>=3?5:3;   // w = grosor del agua
      g.save();g.globalAlpha=1;
      if(t<SAL)for(let i=0;i<3;i++)gota(g,bx+(i-1)*3,by-(i%2)*3,i%2?2:1);   // burbujeo en la boca
      // chorro: la cabeza avanza, y al cortarse la cola la sigue
      const cab=Math.min(1,(t-SAL)/(LLEGA-SAL)),cola=Math.max(0,(t-CORTA)/(FIN-CORTA));
      if(cab>0&&cola<1){
        const pos=k=>{const o=Math.sin(k*L*.22-F*1.9)*1.6*Math.min(1,k*4);return[bx+ux*L*k-uy*o,by+uy*L*k+ux*o-Math.sin(k*Math.PI)*Math.min(5,L*.06)]};
        const n=Math.max(2,Math.ceil(L/3)),pts=[];for(let i=0;i<=n;i++)pts.push(pos(cola+(cab-cola)*i/n));
        AnimMD.linea(g,pts,[[C.r,w+2],[C.a,w],[C.c,w-2]]);
        for(let d=(F*7)%11;d<L;d+=11){const k=d/L;if(k<cola||k+3/L>cab)continue;AnimMD.linea(g,[pos(k),pos(k+3/L)],[[C.b,w>5?3:1]])}   // brillos que corren
        if(cab<1){const p=pos(cab),R=(w>>1)+2;bola(g,p[0],p[1],R+1,C.r);bola(g,p[0],p[1],R,C.c);bola(g,p[0]+ux,p[1]+uy,R-2,C.b)}   // cabeza redonda
        for(let i=0;i<4;i++){const k=AnimMD.azar(F*9+i),p=pos(k),s=i%2?1:-1;if(k>cola&&k<cab)gota(g,p[0]-uy*s*(w/2+3),p[1]+ux*s*(w/2+3),1)}   // gotitas sueltas
      }
      // salpicadura: espuma en el punto de choque y gotas que saltan en arco
      const N=8+w*2;for(let i=0;i<N;i++){const e=t-LLEGA-AnimMD.azar(i+3)*.22;if(e<=0||e>.34)continue;
        const k=Math.floor(e/PASO*2)*PASO/2/.34,a=AnimMD.azar(i*13)*Math.PI*2,v=11+AnimMD.azar(i*29)*(9+w);
        gota(g,x1+Math.cos(a)*(8+v*k)-ux*4*k,y1-2+Math.sin(a)*(6+v*.6*k)-22*k+34*k*k,k<.65&&i%3?2:1)}
      if(t>LLEGA&&t<FIN){const n=5+(w>>1),R=(w>3?5:4)+F%2,B=[];
        for(let i=0;i<n;i++){const a=i*Math.PI*2/n+(F%2)*.5;B.push([x1+Math.cos(a)*R,y1+Math.sin(a)*R*.85])}
        for(const[r,col]of[[4,C.r],[3,C.c]])for(const[x,y]of B)bola(g,x,y,r,col);
        for(const[x,y]of B)bola(g,x-ux,y-1,1,C.b);bola(g,x1,y1,2+F%2,C.b)}
      g.restore();
    }
  };
})();
