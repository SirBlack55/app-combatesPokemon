// TRUENO (thunder) en pixel art: el cielo se oscurece, sale una nube sobre el objetivo y le cae un rayo enorme que revienta contra el suelo.
// Desde el Nv 3 del ataque caen dos rayos, y en Nv 5 tres.
(()=>{
  const C={r:'#a85000',a:'#ffd018',c:'#fff490',b:'#ffffff'},N={r:'#23263a',s:'#4a5070',m:'#6c7496',l:'#98a2c4'},PASO=1/15,FINO=[[C.r,4],[C.a,2]];
  const ALTO=50,CAE=.36;   // altura de la nube y momento en que cae el primer rayo
  let nube=null;
  function creaNube(){   // nube con bultos redondos arriba y abajo
    const c=document.createElement('canvas');c.width=56;c.height=28;const g=c.getContext('2d'),B=[[10,15,7],[19,10,8],[30,9,9],[41,11,8],[47,16,6],[16,19,6],[27,20,7],[38,19,6]];
    for(const[x,y,r]of B)AnimMD.bola(g,x,y,r+1,N.r);for(const[x,y,r]of B)AnimMD.bola(g,x,y,r,N.s);
    for(const[x,y,r]of B.slice(0,5))AnimMD.bola(g,x,y-1,r-2,N.m);for(const[x,y,r]of B.slice(1,4))AnimMD.bola(g,x-1,y-3,r-5,N.l);
    return c;
  }
  ANIM_MD.thunder={
    golpe:.5,llega:CAE+.04,dur:1.2,
    dibuja(g,f,t){
      nube=nube||creaNube();
      const F=Math.floor(t/PASO),{x0,y0,x1}=f,y1=f.y1+5,n=f.nv>=5?3:f.nv>=3?2:1,FIN=CAE+n*.13+.12,cy=f.y1-ALTO;   // y1 = suelo, a los pies
      g.save();g.imageSmoothingEnabled=false;
      // cielo oscuro (y un fogonazo suave al caer el primer rayo)
      const os=t<.2?t/.2:t>FIN?Math.max(0,1-(t-FIN)/.25):1;
      g.globalAlpha=.42*os;g.fillStyle='#0a0c20';g.fillRect(x0-700,y0-700,1400,1400);
      const lz=t-CAE;if(lz>=0&&lz<.035){g.globalAlpha=.2;g.fillStyle='#cfdcff';g.fillRect(x0-700,y0-700,1400,1400)}
      g.globalAlpha=1;
      // el Pokémon lanza la llamada al cielo
      if(t<.3)for(let i=0;i<3;i++){const a=(i/3+AnimMD.azar(F*5+i)*.25)*Math.PI*2;AnimMD.chispa(g,x0+Math.cos(a)*11,y0-3+Math.sin(a)*9,F*9+i,FINO,4)}
      if(t>.06&&t<.2){const q=Math.min(1,(t-.06)/.07);AnimMD.linea(g,AnimMD.zigzag(x0,y0-12,x0+(x1-x0)*.25*q,y0-12-60*q,F,5,9),FINO)}
      // rayos que caen
      for(let i=0;i<n;i++){const e=t-CAE-i*.13;if(e<0)continue;
        const X=x1+(i===1?-7:i===2?7:0),Y=y1+(i?-2:0);
        if(e<.17){const q=Math.min(1,e/.035),W=e>.12?3:i?5:7,P=AnimMD.zigzag(x1+(X-x1)*.3,cy+4,X,cy+4+(Y-cy-4)*q,F+i*3,9,8);
          for(let r=1;r<P.length-1;r+=2){const s=r%4===1?1:-1,p=P[r];AnimMD.linea(g,[p,[p[0]+s*6,p[1]+5],[p[0]+s*8,p[1]+11]],[[C.r,3],[C.c,1]])}   // ramas
          AnimMD.linea(g,P,[[C.r,W+2],[C.a,W],[C.c,Math.max(1,W-2)],[C.b,Math.max(1,W-5)]])}
        const s=e-.035;if(s<0||s>.34)continue;const p=s/.34;
        // onda en el suelo y descargas que corren por él
        const R=8+22*Math.sqrt(p);for(let j=0;j<28;j++){const a=j/28*Math.PI*2;AnimMD.punto(g,X+Math.cos(a)*R,Y+Math.sin(a)*R*.5,j%2?C.a:C.b,p<.5?2:1)}
        if(p<.6)for(let j=0;j<6;j++){const a=j*Math.PI/3+i*.5,r0=6+14*p,r1=r0+9;AnimMD.linea(g,AnimMD.zigzag(X+Math.cos(a)*r0,Y+Math.sin(a)*r0*.5,X+Math.cos(a)*r1,Y+Math.sin(a)*r1*.5,F+j,3,4),[[C.r,3],[C.a,1]])}
        if(s<.1){const r=s<.04?9:6;AnimMD.bola(g,X,Y-5,r+1,C.r);AnimMD.bola(g,X,Y-5,r,C.a);AnimMD.bola(g,X,Y-5,r-3,C.b)}
        for(let j=0;j<7;j++){const a=-Math.PI*(.1+.8*AnimMD.azar(j*7+i)),v=16+AnimMD.azar(j*11+i)*14,px=X+Math.cos(a)*v*p,py=Y+Math.sin(a)*v*p+22*p*p;   // piedrecitas y chispas
          if(p<.85){AnimMD.punto(g,px-1,py-1,j%2?'#2b2724':C.r,4);AnimMD.punto(g,px,py,j%2?'#a8a29e':C.c,2)}}
      }
      // nube: entra creciendo, tiembla al descargar y se deshace
      const k=Math.min(1,Math.max(0,(t-.08)/.16)),va=t>FIN?Math.max(0,1-(t-FIN)/.25):1;
      if(k>0&&va>0){const w=Math.round(56*(.4+.6*k)),h=Math.round(28*(.4+.6*k)),tb=t>CAE&&t<FIN?(F%2?1:-1):0;g.globalAlpha=k*va;
        g.drawImage(nube,Math.round(x1-w/2)+tb,Math.round(cy-h/2),w,h);
        if(t>.2&&t<FIN)for(let i=0;i<2;i++)AnimMD.chispa(g,x1+(AnimMD.azar(F*3+i)-.5)*40,cy+4+AnimMD.azar(F*5+i)*8,F*7+i,FINO,3);g.globalAlpha=1}
      // el objetivo queda electrizado
      if(f.hay&&t>=FIN-.04){const m=t<FIN+.12?4:t<FIN+.25?2:1;if(t<FIN+.38)for(let i=0;i<m;i++){const a=(i/m+AnimMD.azar(F*3+i)*.25)*Math.PI*2;AnimMD.chispa(g,x1+Math.cos(a)*10,f.y1-3+Math.sin(a)*9,F*5+i+40,FINO,4)}}
      g.restore();
    }
  };
})();
