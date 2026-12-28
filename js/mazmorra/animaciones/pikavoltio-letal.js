// PIKAVOLTIO LETAL (catastropika) en pixel art: el Pokémon cae del cielo hecho un cometa de rayos sobre el rival y levanta una torre de electricidad.
// Es un movimiento Z: de momento solo se ve en el Mundo de Pruebas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const GOLPE=.8,CAE=.52;
  ANIM_MD.catastropika={
    golpe:GOLPE,llega:CAE,salto:.7,dur:1.7,
    dibuja(g,f,t){
      const F=Math.floor(t*17),[ux,uy]=M.hacia(f),x=f.x1-(f.hay?0:ux*5),y=f.y1+6-(f.hay?0:uy*5);g.save();M.noche(g,f,t,1.5,.5);
      if(t<.3){const k=t/.3;M.luz(g,f.x0,f.y0-3,10+16*k,C.a,.8);for(let i=0;i<5;i++)M.linea(g,M.zigzag(f.x0+(i-2)*6,f.y0+8,f.x0+(i-2)*9,f.y0+4-46*k*M.azar(F+i),F+i,4,6),i%2?G:L)}
      if(t>.22&&t<CAE){const q=Math.pow((t-.22)/(CAE-.22),2),X=x+46*(1-q)*(ux<0?1:-1),Y=y-122+118*q,vx=(ux<0?-1:1)*.36,vy=.93;for(let i=9;i>=0;i--){const r=(12-i)*1.1;M.luz(g,X-vx*i*9,Y-vy*i*9,r+4,C.a,.65)}M.pum(g,X,Y,12,C);for(const s of[-1,1])M.linea(g,M.zigzag(X+s*10,Y,X-vx*70+s*12,Y-vy*70,F+s,7,9),G)}   // cometa
      const e=t-CAE;if((f.hay||f.pared)&&e>=0&&e<1){const v=e<.06?e/.06:Math.max(0,1-Math.max(0,e-.35)/.35),w=Math.round(22*v);if(e<.08)M.luz(g,x,y-8,60,'#fff',.7);
        if(w>1){const HH=150;for(const[c,q]of[[C.r,3],[C.a,0],[C.c,-5],[C.b,-11]]){const a=w+q;if(a<=0)continue;g.fillStyle=c;for(let j=0;j<HH;j+=5){const o=Math.round(Math.sin(j*.22+F*2)*3),pie=j<20?Math.round((20-j)*.7):0;g.fillRect(Math.round(x)-a-pie+o,Math.round(y)-j-5,(a+pie)*2,5)}}
          for(const[c,q]of[[C.r,17],[C.a,14],[C.c,9],[C.b,3]]){const a=w+q;g.fillStyle=c;for(let j=0;j<a*.32;j++){const z=Math.round(a*Math.sqrt(1-(j/(a*.32))**2));g.fillRect(Math.round(x)-z,Math.round(y)+j,z*2,1)}}   // pie redondo
          for(const s of[-1,1])M.linea(g,M.zigzag(x+s*(w+10),y,x+s*(w+4),y-120,F+s,11,12),M.capas(C,5))}
        for(let i=0;i<3;i++){const q=(e-i*.12)/.55;if(q>0&&q<1)M.anillo(g,x,y,18+62*Math.sqrt(q),.5,q<.5?M.capas(C,4):H,F+i,5)}
        if(e<.55)for(let i=0;i<9;i++){const a=i*Math.PI*2/9,r=24+46*e;M.linea(g,M.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r*.5,x+Math.cos(a)*(r+20),y+Math.sin(a)*(r+20)*.5,F+i,6,6),i%2?L:G)}M.trozos(g,x,y-5,e/.9,16,66,C,3,34)}
      if(f.hay&&e>.62&&e<1.1)M.restos(g,f.x1,f.y1-3,F,4,L);
      g.restore();
    }
  };
})();
