// CHISPAZO (discharge) en pixel art: el Pokémon se encierra en una cúpula eléctrica que revienta. La descarga corre por el suelo en rayos
// ramificados que viajan con la onda (solo se ve el tramo de delante, así el centro queda limpio) y a cada rival le cae un rayo corto encima
// cuando la onda lo alcanza. El número de rayos no depende de los rivales, para que se entienda con la sala llena.
// Con el nivel del ataque salen más ondas (dos en Nv 3, tres en Nv 5) y más rayos.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],HILO=[[C.r,3],[C.c,1]],GORDO=[[C.r,7],[C.a,5],[C.c,3],[C.b,1]],CARGA=.24,BARRE=.34,PLANO=.8;
  // disco translúcido que suma luz (de r0 a r1), achatado como el suelo
  const luz=(g,x,y,r0,r1,al,pl=PLANO)=>{g.save();g.globalCompositeOperation='screen';g.globalAlpha=al;g.fillStyle='#ffc830';
    if(r1>=1)for(let j=-Math.floor(r1*pl);j<=r1*pl;j++){const q=j/pl,w=Math.round(Math.sqrt(Math.max(0,r1*r1-q*q))),h=Math.abs(q)<r0?Math.round(Math.sqrt(r0*r0-q*q)):0;
      if(h){g.fillRect(Math.round(x)-w,Math.round(y)+j,w-h,1);g.fillRect(Math.round(x)+h,Math.round(y)+j,w-h,1)}else g.fillRect(Math.round(x)-w,Math.round(y)+j,w*2+1,1)}g.restore()};
  ANIM_MD.discharge={
    golpe:.48,llega:.32,dur:1.15,
    dibuja(g,f,t){
      const F=Math.floor(t*16),x=f.x0,y=f.y0-3,O=f.objs||[],dist=([a,b])=>Math.hypot(a-x,(b-3-y)/PLANO);
      const RM=Math.min(260,Math.max(78,...O.map(dist))+18),ondas=f.nv>=5?3:f.nv>=3?2:1,N=f.nv>=5?10:f.nv>=3?9:8,radio=e=>12+(RM-12)*(1-(1-e)**1.7),FIN=CARGA+BARRE+(ondas-1)*.13;
      const pol=(a,r)=>[x+Math.cos(a)*r,y+Math.sin(a)*r*PLANO];
      g.save();
      const os=t<CARGA?t/CARGA:t>FIN?Math.max(0,1-(t-FIN)/.2):1;g.globalAlpha=.34*os;g.fillStyle='#0a0c20';g.fillRect(x-700,y-700,1400,1400);g.globalAlpha=1;   // todo se oscurece: la luz la pone el ataque
      // cúpula: crece temblando alrededor del cuerpo y revienta
      if(t<CARGA+.07){const k=Math.min(1,t/CARGA),R=9+11*k+(F%2),rv=t>CARGA;luz(g,x,y,0,rv?R+9:R,rv?.8:.25+.3*k,.92);
        const n=rv?7:5;for(let i=0;i<n;i++){const a=(i+F*.43)/n*Math.PI*2,b=a+Math.PI*2/n*.9,r=rv?R+8:R;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*r,y+Math.sin(a)*r*.92,x+Math.cos(b)*r,y+Math.sin(b)*r*.92,F*5+i,4,5),FINO)}
        for(let i=0;i<3;i++){const a=(i/3+AnimMD.azar(F*7+i)*.3)*Math.PI*2;AnimMD.linea(g,AnimMD.zigzag(x+Math.cos(a)*5,y+Math.sin(a)*5,x+Math.cos(a)*R,y+Math.sin(a)*R*.92,F+i,3,5),HILO)}}
      // ondas: estela de luz, borde dentado y rayos ramificados que avanzan con él
      for(let w=0;w<ondas;w++){const e=(t-CARGA-w*.13)/BARRE;if(e<=0||e>=1)continue;
        const R=radio(e),cola=Math.max(9,R-(w?26:40)),ap=e>.7?1-(e-.7)/.3:1,m=2*Math.max(9,Math.round(R/4)),P=[];
        for(let i=0;i<4;i++)luz(g,x,y,Math.max(0,R-7*(i+1)),R-7*i,(w?.5:1)*[.55,.34,.18,.08][i]*ap);   // más viva en el borde y se apaga hacia dentro
        g.globalAlpha=Math.max(.15,ap);
        for(let j=0;j<=m;j++){const a=j/m*Math.PI*2,r=R+(j%2?1:-1)*(1+AnimMD.azar(F*31+(j%m))*4);P.push(pol(a,r))}
        AnimMD.linea(g,P,w?HILO:FINO);
        for(let i=0;i<N;i++){const a=(i+.5*(w%2)+(AnimMD.azar(i*3+w)-.5)*.35)/N*Math.PI*2,p=pol(a,cola),q=pol(a,R+5);
          AnimMD.linea(g,AnimMD.zigzag(p[0],p[1],q[0],q[1],F+i*3+w,5,7),w?FINO:GORDO);
          if(R>24)for(const s of[-1,1]){const c=pol(a,cola+(R-cola)*.5),d=pol(a+s*Math.min(.32,14/R),R+2);AnimMD.linea(g,AnimMD.zigzag(c[0],c[1],d[0],d[1],F+i+s,3,5),HILO)}}   // cada rayo se abre en dos ramas
        g.globalAlpha=1}
      // cada rival: rayo corto desde arriba, chasquido en el cuerpo y chispas en el suelo
      for(let i=0;i<O.length;i++){const[ox,oy]=O[i],q=Math.min(1,Math.max(0,(dist(O[i])-12)/(RM-12))),e=t-CARGA-BARRE*(1-(1-q)**(1/1.7)),Y=oy-3;
        if(e<0||e>.42)continue;
        if(e<.13)AnimMD.linea(g,AnimMD.zigzag(ox+(i%2?6:-6),Y-32,ox,Y,F+i*3,6,7),e<.09?[[C.r,6],[C.a,4],[C.b,2]]:FINO);
        if(e<.1){const r=e<.05?8:5;AnimMD.bola(g,ox,Y,r+1,C.r);AnimMD.bola(g,ox,Y,r,C.a);AnimMD.bola(g,ox,Y,r-2.5,C.b)}
        if(e>.03&&e<.22){const k=(e-.03)/.19;for(let j=0;j<5;j++){const a=j/5*Math.PI*2+i,r0=7+9*k,r1=r0+7;AnimMD.linea(g,AnimMD.zigzag(ox+Math.cos(a)*r0,oy+4+Math.sin(a)*r0*.55,ox+Math.cos(a)*r1,oy+4+Math.sin(a)*r1*.55,F+j,2,4),HILO)}}
        if(e>.1)for(let j=0;j<2;j++){const a=(j/2+AnimMD.azar(F*3+j+i*7)*.35)*Math.PI*2;AnimMD.chispa(g,ox+Math.cos(a)*10,Y+Math.sin(a)*9,F*5+j+i*3,FINO,4)}}
      g.restore();
    }
  };
})();
