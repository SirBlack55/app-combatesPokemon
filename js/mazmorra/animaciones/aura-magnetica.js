// AURA MAGNÉTICA (magnetic-flux) en pixel art: las líneas de un campo magnético, rojas por un lado y azules por el otro, fluyen alrededor del Pokémon
// y de sus compañeros, y se cierran en un escudo. Con el nivel hay más líneas.
(()=>{
  const M=AnimMD,C=M.ELEC,H=M.capas(C,1),L=M.capas(C,2),G=M.capas(C,3);const J=M.capas({r:'#701c28',a:'#ff6050',c:'#ffc0a8',b:'#fff'},2),Z=M.capas(M.AZUL,2);
  ANIM_MD['magnetic-flux']={
    golpe:.6,dur:1.25,
    dibuja(g,f,t){
      const F=Math.floor(t*14),n=f.nv>=5?4:3;g.save();const va=t>.95?Math.max(0,1-(t-.95)/.25):1;
      const campo=(x,y,t,k)=>{if(t<=0)return;const a0=Math.min(1,t/.3);M.luz(g,x,y,(15+7*a0)*k,'#8890ff',.3*va);
        for(let i=0;i<n;i++)for(const s of[-1,1]){const w=(9+i*8)*k,h=(12+i*5)*k,P=[];for(let j=0;j<=12*a0;j++){const u=j/12*Math.PI;P.push([x+s*Math.sin(u)*w,y-Math.cos(u)*h])}g.globalAlpha=va*(1-i*.18);if(P.length>1)M.linea(g,P,s<0?J:Z);
          for(let j=0;j<2;j++){const u=((t*1.6+j*.5+i*.2)%1)*Math.PI;if(u/Math.PI<a0){const X=x+s*Math.sin(u)*w,Y=y-Math.cos(u)*h;M.bola(g,X,Y,2,'#fff')}}}
        g.globalAlpha=va;const e=t-.55;if(e>0&&e<.4){const q=Math.min(1,e/.1),R=17*k*(1.6-.6*q),P=[];for(let i=0;i<=6;i++)P.push([x+Math.cos(i*Math.PI/3+Math.PI/6)*R,y+Math.sin(i*Math.PI/3+Math.PI/6)*R]);M.linea(g,P,e<.2?G:L)}g.globalAlpha=1};   // escudo hexagonal
      campo(f.x0,f.y0-3,t,1);for(const[a,b]of(f.objs||[]).slice(0,4)){const q=Math.min(1,t/.25);if(q<1)M.linea(g,M.zigzag(f.x0,f.y0-3,f.x0+(a-f.x0)*q,f.y0-3+(b-f.y0)*q,F,3,7),H);campo(a,b-3,t-.12,.8)}
      g.restore();
    }
  };
})();
