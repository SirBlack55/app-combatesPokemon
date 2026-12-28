// PLACAJE ELÉCTRICO (volt-tackle) en pixel art: el Pokémon se convierte en una esfera de luz dorada y blanca, cruza dejando el suelo electrizado
// y al chocar se levanta una columna de energía. El más bestia de los de contacto. Con el nivel, la columna es más ancha.
(()=>{
  const C=AnimMD.ELEC,Z={r:'#1c5a90',a:'#58d0ff',b:'#f0fcff'},FINO=[[C.r,4],[C.a,2]],AZUL=[[Z.r,4],[Z.a,2]],GOLPE=.52,SALTO=.85,CHOCA=.24;
  ANIM_MD['volt-tackle']={
    golpe:GOLPE,llega:.25,salto:SALTO,dur:1.2,
    dibuja(g,f,t){
      const F=Math.floor(t*18),[X,Y0]=AnimMD.cuerpo(f,t,GOLPE,SALTO),Y=Y0-3,m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,W=f.nv>=5?13:f.nv>=3?11:9,toca=f.hay||f.pared,cx=f.x1-ux*(f.hay?2:0),cy=f.y1-uy*(f.hay?2:0);
      g.save();
      const os=t<.1?t/.1:t>.75?Math.max(0,1-(t-.75)/.25):1;g.globalAlpha=.3*os;g.fillStyle='#0a0c20';g.fillRect(X-700,Y-700,1400,1400);g.globalAlpha=1;
      // suelo electrizado por donde pasa
      if(t>.08&&t<.85)for(let i=0;i<5;i++){const k=i/4,p=[f.x0+(cx-f.x0)*k*.8,f.y0+(cy-f.y0)*k*.8+7],e=t-.08-k*.1;if(e<0||e>.5)continue;const h=(9+AnimMD.azar(F*3+i)*8)*(1-e/.5)+3;AnimMD.linea(g,AnimMD.zigzag(p[0],p[1],p[0]+(AnimMD.azar(F+i*7)-.5)*8,p[1]-h,F+i,4,4),i%2?AZUL:FINO)}
      // esfera de luz con arcos dorados y azules
      if(t<CHOCA+.03){const k=Math.min(1,t/.1),R=6+9*k;AnimMD.luz(g,X,Y,R+7,C.a,.45*k);AnimMD.luz(g,X,Y,R+2,'#ffe070',.7*k);AnimMD.luz(g,X,Y,R-5,'#ffffff',.6*k);
        for(let i=0;i<4;i++){const a=i*Math.PI/2+F*.6,b=a+1.35;AnimMD.linea(g,AnimMD.zigzag(X+Math.cos(a)*(R+2),Y+Math.sin(a)*(R+2),X+Math.cos(b)*(R+2),Y+Math.sin(b)*(R+2),F*5+i,4,5),i%2?AZUL:FINO)}
        if(t>.06)for(const d of[10,19,27]){const r=R-d*.38;AnimMD.luz(g,X-ux*d,Y-uy*d,r,C.a,.5);}}
      const e=t-CHOCA;
      if(toca&&e>=0&&e<.46){const k=e/.46,v=e<.05?e/.05:1-Math.max(0,(e-.16)/.3),w=Math.max(0,Math.round(W*v));
        if(e<.07){AnimMD.luz(g,cx,cy-4,30,'#ffffff',.55)}
        // columna: contorno, amarillo, claro y blanco, con el pie ensanchado
        if(w>0){const H=96;for(const[col,q]of[[C.r,2],[C.a,0],[C.c,-3],[C.b,-6]]){const a=w+q;if(a<=0)continue;g.fillStyle=col;for(let y=0;y<H;y+=4){const o=Math.round(Math.sin(y*.35+F*1.9)*1.4),pie=y<12?Math.round((12-y)*.5):0;g.globalAlpha=y>H-28?(H-y)/28:1;g.fillRect(Math.round(cx)-a-pie+o,Math.round(cy)+7-y-4,(a+pie)*2+1,4)}}g.globalAlpha=1;
          for(const s of[-1,1])AnimMD.linea(g,AnimMD.zigzag(cx+s*(w+5),cy+6,cx+s*(w+3),cy-66,F*3+s,7,9),s>0?AZUL:FINO)}
        for(const d of[0,.1]){const q=(e-d)/.34;if(q>0&&q<1)AnimMD.anillo(g,cx,cy+6,10+30*Math.sqrt(q),.5,q<.5?[[C.r,4],[C.b,2]]:[[C.r,3],[C.a,1]],F,3)}
        for(let j=0;j<8;j++){const a=-Math.PI*(.05+.9*AnimMD.azar(j*7)),r=20+AnimMD.azar(j*11)*18,px=cx+Math.cos(a)*r*k*1.3,py=cy+Math.sin(a)*r*k*1.3+18*k*k;if(k<.85){AnimMD.punto(g,px-1,py-1,j%2?Z.r:C.r,4);AnimMD.punto(g,px,py,j%2?Z.a:C.c,2)}}}
      if(f.hay&&e>.36&&e<.85)AnimMD.restos(g,f.x1,f.y1-3,F,e<.6?4:2,F%2?FINO:AZUL);
      if(e>.5&&e<.85)AnimMD.restos(g,f.x0,f.y0-3,F+7,2,FINO);
      g.restore();
    }
  };
})();
