// PLANCHA VOLTAICA (supercell-slam) en pixel art: una supercélula gira encima del rival, su sombra crece y todo se le cae encima en una plancha cargada.
// Con el nivel la tormenta es mayor.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const N={r:'#23263a',s:'#4a5070',m:'#7680a4'},GOLPE=.6,CAE=.4;
  ANIM_MD['supercell-slam']={
    golpe:GOLPE,llega:CAE,salto:.75,dur:1.3,
    dibuja(g,f,t){
      const F=Math.floor(t*17),[ux,uy]=M.hacia(f),x=f.x1-(f.hay?0:ux*6),y=f.y1+6-(f.hay?0:uy*6),R=f.nv>=5?42:f.nv>=3?38:34;g.save();M.noche(g,f,t,1.05,.36);
      const k0=Math.min(1,t/CAE),va=t<CAE?1:Math.max(0,1-(t-CAE)/.12);
      g.globalAlpha=.45*(t<CAE+.1?1:0);g.fillStyle='#000';g.beginPath();g.ellipse(x,y,6+16*k0,3+7*k0,0,0,7);g.fill();g.globalAlpha=1;
      if(va>0){const Y=t<CAE-.1?y-62:y-62+58*Math.pow((t-CAE+.1)/.1,2)*(t<CAE?1:0)+(t>=CAE?58:0);g.globalAlpha=va*Math.min(1,t/.12);   // disco de nubes en espiral que se desploma
        const B=[];for(let j=0;j<4;j++)for(let i=0;i<8;i++){const u=i/8,a=t*8+j*Math.PI/2+u*2.4,r=R*(1-u*.8);B.push([x+Math.cos(a)*r,Y+Math.sin(a)*r*.36,8-3.5*u,u])}B.sort((p,q)=>p[1]-q[1]);for(const[X,Z,q]of B)M.bola(g,X,Z,q+1,N.r);for(const[X,Z,q,u]of B){M.bola(g,X,Z-1,q-1,u<.45?N.s:'#5f6890');M.bola(g,X-1,Z-3,q*.45,N.m)}
        M.pum(g,x,Y+1,3+5*k0,C);for(let i=0;i<3;i++){const a=M.azar(F*3+i)*7;M.chispa(g,x+Math.cos(a)*R*.7,Y+Math.sin(a)*R*.25,F+i,L,5)}if(F%2)for(let i=0;i<2;i++)M.linea(g,M.zigzag(x+(i?14:-14),Y+4,x+(M.azar(F+i)-.5)*30,Y+24,F+i,4,6),H);g.globalAlpha=1}
      const e=t-CAE;if((f.hay||f.pared)&&e>=0&&e<.65){const k=e/.65;if(e<.1){M.luz(g,x,y-6,38,'#fff',.55);M.pum(g,x,y-6,12,C)}
        if(k<.55){const w=30*(1-k*.7),h=13*(1-k*.7);for(const[c,q]of[[C.r,2],[C.a,0],[C.c,-3]])M.poli(g,[[x-w-q,y],[x-6-q*.5,y-3-q],[x,y-h*2.6-q],[x+6+q*.5,y-3-q],[x+w+q,y],[x+6+q*.5,y+3+q],[x,y+h+q],[x-6-q*.5,y+3+q]],c)}   // destello en cruz de la plancha
        for(let i=0;i<2;i++){const q=(e-i*.09)/.46;if(q>0&&q<1)M.anillo(g,x,y,12+42*Math.sqrt(q),.5,q<.4?G:H,F+i,3)}
        for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,r=14+36*Math.sqrt(k),z=6*(1-k);if(z>1.5){g.globalAlpha=.7*(1-k);M.bola(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.5-3,z,'#a8a4b0')}}g.globalAlpha=1;M.trozos(g,x,y-4,k,10,42,C,5)}   // polvo
      if(f.hay&&e>.45&&e<.8)M.restos(g,f.x1,f.y1-3,F,3,L);
      g.restore();
    }
  };
})();
