// PUÑOS PLASMA (plasma-fists) en pixel art: una ráfaga de puños de plasma verdeazulado y un golpe final contra el suelo que levanta columnas.
// Con el nivel da más puñetazos.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const Z={r:'#0c5060',a:'#30e0c8',c:'#c0fff0',b:'#ffffff'},ZL=M.capas(Z,2),GOLPE=.64,SALTO=.55;let S=null;
  ANIM_MD['plasma-fists']={
    golpe:GOLPE,llega:.16,salto:SALTO,dur:1.3,
    dibuja(g,f,t){
      S=S||M.sprite(['..rrrrrrrr..','.rccacacacr.','rcaacacacaar','rcaacacacaar','raaaaaaaaaar','raarrrrraaar','raaccccraaar','.raaaaaraaar','..rrrrraaar.','....raaaar..','.....rrrr...'],{r:Z.r,a:Z.a,c:Z.c});
      const F=Math.floor(t*18),[ux,uy]=M.hacia(f),x=f.x1-(f.hay?0:ux*5),y=f.y1-3-(f.hay?0:uy*5),n=f.nv>=5?7:f.nv>=3?6:5,toca=f.hay||f.pared;g.save();g.imageSmoothingEnabled=false;
      if(t<.5){const[X,Y]=M.cuerpo(f,t,GOLPE,SALTO);M.luz(g,X,Y-3,16,Z.a,.5)}
      for(let i=0;i<n;i++){const e=t-.08-i*.065;if(e<0||e>.15)continue;const o=(i%2?1:-1)*(5+M.azar(i)*6),q=Math.min(1,e/.06),X=x-ux*(24-20*q)-uy*o,Y=y-uy*(24-20*q)+ux*o;
        g.globalAlpha=e>.1?.5:1;for(let d=1;d<3;d++)M.luz(g,X-ux*d*10,Y-uy*d*10,9,Z.a,.5);
        g.save();g.translate(Math.round(X),Math.round(Y));if(ux<-.3)g.scale(-1,1);g.drawImage(S,-10,-9,20,18);g.restore();
        if(toca&&e>.05){for(let j=-1;j<2;j++){const a=Math.atan2(uy,ux)+j*.8,r=12+70*(e-.05);M.linea(g,[[X+Math.cos(a)*r,Y+Math.sin(a)*r],[X+Math.cos(a)*(r+6),Y+Math.sin(a)*(r+6)]],M.capas(i%2?C:Z,2))}}g.globalAlpha=1}
      const e=t-.52;if(toca&&e>=0&&e<.6){const k=e/.6;   // golpe final: columnas de plasma alrededor
        if(e<.1){M.luz(g,x,y,28,'#fff',.6);M.pum(g,x,y+4,10,Z)}
        for(let i=0;i<7;i++){const a=i/7*Math.PI*2,q=e-.04-i%3*.04;if(q<0||q>.34)continue;const X=x+Math.cos(a)*20,Y=y+8+Math.sin(a)*11,h=30*Math.sin(Math.min(1,q/.34)*Math.PI)+4;for(const[c,w]of[[Z.r,9],[Z.a,7],[Z.c,3]]){g.fillStyle=c;g.fillRect(Math.round(X-w/2),Math.round(Y-h),w,Math.round(h))}if(F%2)M.linea(g,M.zigzag(X-5,Y,X+5,Y-h-5,F+i,4,6),H)}
        M.anillo(g,x,y+8,10+34*Math.sqrt(k),.5,k<.4?M.capas(Z,3):H,F,2);M.trozos(g,x,y+5,k,9,40,k<.3?C:Z,9)}
      if(f.hay&&t>.9&&t<1.2)M.restos(g,x,y,F,3,F%2?ZL:L);
      g.restore();
    }
  };
})();
