// ELECTROPUNZADA (zing-zap) en pixel art: el Pokémon se convierte en un erizo de púas eléctricas, embiste y deja al rival clavado de agujas.
// Con el nivel lleva más púas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.46,SALTO=.7,CHOCA=.22;
  ANIM_MD['zing-zap']={
    golpe:GOLPE,llega:.23,salto:SALTO,dur:1,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[X,Y0]=M.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,[ux,uy]=M.hacia(f),n=f.nv>=5?14:f.nv>=3?12:10,x=f.x1-(f.hay?0:ux*4),y=f.y1-3-(f.hay?0:uy*4);g.save();
      const pua=(a,b,c,r0,r1,w)=>{const cx=Math.cos(c),sx=Math.sin(c),P=q=>[[a+cx*(r1+q),b+sx*(r1+q)],[a+cx*r0-sx*(w+q),b+sx*r0+cx*(w+q)],[a+cx*r0+sx*(w+q),b+sx*r0-cx*(w+q)]];M.poli(g,P(1.6),C.r);M.poli(g,P(.2),C.a);M.linea(g,[[a+cx*r0,b+sx*r0],[a+cx*(r1-3),b+sx*(r1-3)]],[[C.b,1]])};
      if(t<.34){const k=t<.08?t/.08:t>.26?1-(t-.26)/.08:1;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+t*7;pua(X,Y,a,9,9+(i%2?9:14)*k,2.6)}}
      const e=t-CHOCA;if((f.hay||f.pared)&&e>=0&&e<.5){const k=e/.5;
        if(e<.08)M.pum(g,x,y,8,C);
        for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.2,q=e<.05?e/.05:1,z=e>.18?(e-.18)*70:0,l=(i%2?17:25)*q*(1-Math.max(0,(e-.2)/.3));if(l>3)pua(x,y,a,5+z,7+z+l,3)}
        if(e>.06&&e<.3)M.anillo(g,x,y,14+18*(e-.06)/.24,1,H,F,5);M.trozos(g,x,y,k,8,34,C,7)}
      if(f.hay&&e>.24&&e<.65)M.restos(g,x,y,F,3,L);
      g.restore();
    }
  };
})();
