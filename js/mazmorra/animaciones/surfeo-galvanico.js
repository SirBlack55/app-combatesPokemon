// SURFEO GALVÁNICO (stoked-sparksurfer) en pixel art: una tabla de surf hecha de rayo cabalga una ola eléctrica que rompe encima del rival.
// Es un movimiento Z: de momento solo se ve en el Mundo de Pruebas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z=M.AZUL;let S=null;
  ANIM_MD['stoked-sparksurfer']={
    golpe:.72,llega:.56,dur:1.5,
    dibuja(g,f,t){
      S=S||M.sprite(['.......rrrr.......','...rrrraaaarrrr...','.rraaaaabbaaaaarr.','raaabbbbbbbbaaaaar','.rraaaaaccaaaaarr.','...rrrraaaarrrr...','.......rrrr.......'],{r:C.r,a:C.a,b:C.b,c:'#ff9a18'});
      const F=Math.floor(t*17),[ux,uy,D]=M.hacia(f),px=-uy,py=ux,x=f.x1,y=f.y1-3;g.save();g.imageSmoothingEnabled=false;M.noche(g,f,t,1.35,.34);
      if(t<.62){const q=Math.max(0,(t-.12)/.44),u=q*q*(3-2*q),k=Math.min(1,t/.2),X=f.x0+ux*D*Math.min(1,u),Y=f.y0-3+uy*D*Math.min(1,u);
        for(let i=8;i>=0;i--){const b=i*5.5,h=(20-i*1.6)*k,xx=X-ux*b,yy=Y-uy*b,o=Math.sin(t*22-i)*2;for(const[P,z,w]of[[Z.r,2,8],[i%2?Z.a:'#2c80e8',0,7],[Z.c,-6,4]]){const a=h+z;if(a>0)M.linea(g,[[xx-px*a,yy-py*a+o],[xx+px*a,yy+py*a+o]],[[P,w]])}}   // ola que avanza
        for(let i=0;i<6;i++){const s=(i/5-.5)*2*20*k;M.bola(g,X+px*s+ux*4,Y+py*s+uy*4+(M.azar(F+i)-.5)*4,3,'#fff')}   // espuma
        const by=Math.sin(t*16)*2-5;for(const s of[-1,1])M.linea(g,M.zigzag(X+px*s*9-ux*8,Y+by+py*s*9-uy*8,X-ux*40+px*s*15,Y-uy*40+py*s*15,F+s,4,7),L);g.save();g.translate(Math.round(X),Math.round(Y+by));g.rotate(Math.round(Math.atan2(uy,ux)/(Math.PI/4))*Math.PI/4);g.drawImage(S,-20,-8,40,16);g.restore()}
      const e=t-.56;if((f.hay||f.pared)&&e>=0&&e<.75){const k=e/.75;if(e<.1)M.pum(g,x,y,14,Z);
        for(let i=0;i<13;i++){const a=-Math.PI*(i/12),r=14+36*Math.sqrt(k),X=x+Math.cos(a)*r,Y=y+8+Math.sin(a)*r+34*k*k,z=6*(1-k);if(z>1.2){M.bola(g,X,Y,z+1,Z.r);M.bola(g,X,Y,z,i%2?Z.a:Z.c)}}   // la ola rompe
        for(let i=0;i<2;i++){const q=(e-i*.1)/.5;if(q>0&&q<1)M.anillo(g,x,y+8,14+46*Math.sqrt(q),.5,q<.5?M.capas(i?C:Z,4):H,F+i,4)}if(k<.6)for(let i=0;i<7;i++){const a=i*.9,r=10+28*k;M.linea(g,M.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,x+Math.cos(a)*(r+16),y+Math.sin(a)*(r+16)*.7,F+i,5,6),i%2?L:G)}}
      if(f.hay&&e>.5&&e<.9)M.restos(g,x,y,F,4,L);
      g.restore();
    }
  };
})();
