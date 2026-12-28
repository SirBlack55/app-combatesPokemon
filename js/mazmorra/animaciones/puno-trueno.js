// PUÑO TRUENO (thunder-punch) en pixel art: un puño cargado de rayos sale del Pokémon, golpea de lleno y la descarga estalla en ocho rayos.
// Con el nivel del ataque el estallido llega más lejos; en Nv 5 le cae además un rayo encima.
(()=>{
  const C=AnimMD.ELEC,FINO=[[C.r,4],[C.a,2]],GOLPE=.38,SALTO=.45;let S=null;
  const crea=()=>({puno:AnimMD.sprite(['.rrrrrrrrrr..','rbbrbbrbbrbr.','rccrccrccrcrr','raaraaraaracr','raaraaraaraar','roorooroorarr','.rrrrrrrraaor','.raccaaaaaaor','.raaaaaaaaor.','..rooooooor..','...rrrrrrr...'],{r:'#7a3800',o:'#e89000',a:C.a,c:C.c,b:C.b}),
    golpe:[10,15,17].map((R,i)=>AnimMD.estrella(R,8,i*.4,[C.r,C.a,C.b]))});
  ANIM_MD['thunder-punch']={
    golpe:GOLPE,llega:.2,salto:SALTO,dur:.85,
    dibuja(g,f,t){
      S=S||crea();
      const F=Math.floor(t*16),[X,Y]=AnimMD.cuerpo(f,t,GOLPE,SALTO),m=Math.hypot(f.dx,f.dy),ux=f.dx/m,uy=f.dy/m,cx=Math.round(f.x1-ux*3),cy=Math.round(f.y1-uy*3-4),toca=f.hay||f.pared,mas=f.nv>=5?2:f.nv>=3?1:0;
      const puno=(x,y)=>g.drawImage(S.puno,Math.round(x-6),Math.round(y-5));
      g.save();g.imageSmoothingEnabled=false;
      if(t<.24){   // el puño: se echa atrás cargando y sale disparado
        const k=t<.12?0:Math.min(1,(t-.12)/.08),hx=X+ux*(-9+0)+(cx-(X-ux*9))*k,hy=Y-5-uy*9+(cy-(Y-5-uy*9))*k;
        if(k>0&&k<1)for(const d of[14,8]){g.globalAlpha=d>10?.3:.55;puno(hx-ux*d,hy-uy*d)}g.globalAlpha=1;
        const n=3+mas;for(let i=0;i<n;i++){const a=(i/n+AnimMD.azar(F*7+i)*.3)*Math.PI*2,R=10+(t<.12?6*(1-t/.12):0);AnimMD.chispa(g,hx+Math.cos(a)*R,hy+Math.sin(a)*R*.9,F*9+i,FINO,4)}
        puno(hx,hy)}
      const e=Math.floor(t*30)/30-.2;
      if(toca&&e>=0){const i=e<.04?0:e<.1?1:e<.16?2:-1;
        if(i>=0){const s=S.golpe[i];g.drawImage(s,cx-(s.width>>1),cy-(s.height>>1));puno(cx,cy)}
        if(e>.03&&e<.3){const k=(e-.03)/.27,L=15+mas*5;for(let j=0;j<8;j++){const a=j*Math.PI/4,r0=9+L*k,r1=9+L*Math.min(1,k*2.2)+4;if(r1-r0<3)continue;AnimMD.linea(g,AnimMD.zigzag(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,F+j,4,5),j%2?FINO:[[C.r,5],[C.a,3],[C.b,1]])}}
        if(f.nv>=5&&e<.16)AnimMD.linea(g,AnimMD.zigzag(cx+3,cy-62,cx,cy-6,F,8,8),[[C.r,7],[C.a,5],[C.b,2]]);
        if(f.hay&&e>.24&&e<.6){const n=e<.42?3:2;for(let j=0;j<n;j++){const a=(j/n+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,f.x1+Math.cos(a)*10,f.y1-3+Math.sin(a)*9,F*5+j+30,FINO,4)}}}
      g.restore();
    }
  };
})();
