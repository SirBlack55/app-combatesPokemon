// RAYO CARGA (charge-beam) en pixel art: un haz recto y compacto, con aros que lo recorren; al acabar, la energía sobrante vuelve al Pokémon
// y lo deja cargado (en los juegos sube el Ataque Especial). Con el nivel, el haz es más grueso.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],HILO=[[C.r,3],[C.c,1]],SALE=.2,FIN=.6;
  ANIM_MD['charge-beam']={
    golpe:.46,llega:.28,dur:1.15,
    dibuja(g,f,t){
      const F=Math.floor(t*18),{x0,y0,dx,dy,x1}=f,y1=f.y1-3,w=f.nv>=5?11:f.nv>=3?9:7,m=Math.hypot(dx,dy),bx=x0+dx/m*11,by=y0-3+dy/m*9,L=Math.hypot(x1-bx,y1-by)||1,ux=(x1-bx)/L,uy=(y1-by)/L,toca=f.hay||f.pared;
      g.save();
      if(t<SALE){const k=t/SALE;for(let i=0;i<8;i++){const a=i*Math.PI/4+F*.15,q=(k*1.5+i*.13)%1,r=18*(1-q)+4;AnimMD.linea(g,[[bx+Math.cos(a)*r,by+Math.sin(a)*r],[bx+Math.cos(a)*(r+5),by+Math.sin(a)*(r+5)]],HILO)}   // líneas que se recogen en un punto
        const r=2+w*.5*k;AnimMD.bola(g,bx,by,r+1,C.r);AnimMD.bola(g,bx,by,r,C.a);AnimMD.bola(g,bx,by,r-2,C.b)}
      else if(t<FIN){const q=Math.min(1,(t-SALE)/.08),fin=t>FIN-.08,W=fin?3:w-(F%2)*2,p=k=>[bx+ux*L*k,by+uy*L*k];
        if(!fin)for(let k=0;k<q;k+=5/L)AnimMD.luz(g,...p(k),w*.5+5,C.a,.09);
        AnimMD.linea(g,[p(0),p(q)],[[C.r,W+2],[C.a,W],[C.c,Math.max(1,W-3)],[C.b,Math.max(1,W-6)]]);
        if(!fin){for(let i=0;i<Math.max(2,Math.round(L/34));i++){const k=((t-SALE)*2.6+i/Math.max(2,Math.round(L/34)))%1;if(k>q)continue;const c=p(k),A=w*.5+6,P=[];for(let j=0;j<=12;j++){const a=j/12*Math.PI*2,u=Math.cos(a)*A*.38,v=Math.sin(a)*A;P.push([c[0]+ux*u-uy*v,c[1]+uy*u+ux*v])}AnimMD.linea(g,P,HILO)}   // aros
          const r=w*.5+3+F%2;AnimMD.bola(g,bx,by,r+1,C.r);AnimMD.bola(g,bx,by,r,C.c);AnimMD.bola(g,bx,by,r-3,C.b)}
        if(q>=1&&toca&&!fin){const r=w*.5+4+F%2*2;AnimMD.luz(g,x1,y1,r+12,C.a,.5);AnimMD.bola(g,x1,y1,r+1,C.r);AnimMD.bola(g,x1,y1,r,C.a);AnimMD.bola(g,x1,y1,r-3,C.b);
          for(let i=0;i<6;i++){const a=(i+AnimMD.azar(F*3+i)*.8)/6*Math.PI*2,r1=r+7+AnimMD.azar(F*5+i)*8;AnimMD.linea(g,[[x1+Math.cos(a)*(r+2),y1+Math.sin(a)*(r+2)],[x1+Math.cos(a)*r1,y1+Math.sin(a)*r1]],FINO)}}}
      // la energía vuelve y el Pokémon se queda cargado
      const e=t-FIN;
      if(f.hay&&e>0&&e<.2)AnimMD.restos(g,x1,y1,F,3,FINO);
      if(f.hay)for(let i=0;i<5;i++){const k=(e-i*.035)/.24;if(k<=0||k>=1)continue;const z=k*k,o=Math.sin(k*Math.PI)*(i-2)*7,X=x1+(x0-x1)*z-uy*o,Y=y1+(y0-3-y1)*z+ux*o;AnimMD.bola(g,X,Y,3,C.r);AnimMD.bola(g,X,Y,2,C.c)}
      if(f.hay&&e>.2&&e<.52){const v=1-Math.max(0,(e-.36)/.16);AnimMD.luz(g,x0,y0-3,15,C.a,.5*v);g.globalAlpha=v;
        for(let i=0;i<4;i++){const q=((e-.2)*3.4+i*.27)%1,X=x0+(i-1.5)*8,Y=y0+9-22*q;AnimMD.linea(g,[[X-3,Y+3],[X,Y],[X+3,Y+3]],FINO)}}   // flechitas hacia arriba
      g.restore();
    }
  };
})();
