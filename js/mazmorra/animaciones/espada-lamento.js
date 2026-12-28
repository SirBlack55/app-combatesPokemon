// ESPADA LAMENTO (bitter-blade) en pixel art: el brazo se enciende en una espada de fuego azul y morado, da dos tajos cruzados,
// el objetivo arde en fuego fatuo y las almas vuelven al atacante (el motor le cura la mitad del daño).
// Desde el Nv 3 los tajos son más grandes y vuelven más almas; en Nv 5 da un tercer tajo.
(()=>{
  const C={r:'#1c1450',p:'#6832d0',c:'#38a8f8',b:'#e8fcff'},V='#88f0a8',PASO=1/14,GOLPE=.46,SALTO=.5;   // contorno, morado, azul, blanco; verde de curación
  let S=null;
  const pal={r:C.r,o:C.p,a:C.c,b:C.b},crea=()=>({
    fuego:[AnimMD.sprite(['...r...','..rr.r.','..rorr.','.rooor.','roaoaor','roabaor','roabbor','.roaor.','..rrr..'],pal),
      AnimMD.sprite(['....r..','.r.rr..','.rror..','.rooor.','roaoaor','roabaor','robbaor','.roaor.','..rrr..'],pal)],
    alma:[AnimMD.sprite(['..r..','.ror.','roaor','rabar','.rrr.'],pal),AnimMD.sprite(['.r...','.rr..','roaor','rabar','.rrr.'],pal)],
    corte:AnimMD.estrella(10,4,.78,[C.r,C.c,C.b])});
  // media luna de fuego: centro x,y, hacia el ángulo an, radio R; se ve de a0 a a1 (de -1 a 1)
  const tajo=(g,x,y,an,R,gr,a0,a1,F)=>{
    x=Math.round(x);y=Math.round(y);const n=R+3,m=new Map(),AB=1.45;
    for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
      let a=Math.atan2(j,i)-an;a=Math.atan2(Math.sin(a),Math.cos(a))/AB;if(a<a0||a>a1||Math.abs(a)>1)continue;
      const r=Math.hypot(i,j),th=gr*(1-a*a)+(Math.floor(a*7+F)%2?1.5:0);if(r>R||r<R-th)continue;   // borde interior con llamas
      const d=(R-r)/Math.max(1,gr*(1-a*a));m.set(i+','+j,[i,j,d<.3?C.b:d<.62?C.c:C.p])}
    g.fillStyle=C.r;for(const[i,j]of m.values())g.fillRect(x+i-1,y+j-1,3,3);
    for(const[i,j,c]of m.values()){g.fillStyle=c;g.fillRect(x+i,y+j,1,1)}
  };
  // espada de fuego: sale de x,y en el ángulo a, con largo L
  const espada=(g,x,y,a,L,F)=>{
    const P=[];for(let k=0;k<=L;k++){const j=k/L;P.push([Math.round(x+Math.cos(a)*k),Math.round(y+Math.sin(a)*k),Math.max(1,Math.round(5*(1-j)+((k+F*2)%5<2?1:0)))])}
    for(const[col,q]of[[C.r,2],[C.p,0],[C.c,-2],[C.b,-4]]){g.fillStyle=col;for(const[X,Y,w]of P){const n=w+q;if(n>0)g.fillRect(X-(n>>1),Y-(n>>1),n,n)}}
  };
  ANIM_MD['bitter-blade']={
    golpe:GOLPE,llega:.22,salto:SALTO,dur:1.15,
    dibuja(g,f,t){
      S=S||crea();
      const{x0,y0,x1,y1,dx,dy}=f,F=Math.floor(t/PASO),q=Math.floor(t*30)/30,an=Math.atan2(dy,dx),m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m,sg=dx<0?-1:1;
      const toca=f.hay||f.pared,gr=f.nv>=3,N=f.nv>=5?3:2,INI=[.17,.29,.41];
      const av=t<GOLPE?Math.sin(t/GOLPE*Math.PI)*(f.pared?.38:SALTO)*24:0,X=x0+dx*av,Y=y0+dy*av;   // el cuerpo se mueve con el salto
      g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
      // espada: se enciende atrás y arriba, y acompaña a cada tajo
      if(t<GOLPE+.06){const k=Math.min(1,t/.13),i=INI.reduce((a,v,j)=>j<N&&t>=v?j:a,-1),u=i<0?0:Math.min(1,(t-INI[i])/.08);
        const giro=i<0?2.1:(i%2?-1.5+3.4*u:1.9-3.4*u),a=an-sg*giro;
        espada(g,X+ux*5-uy*sg*2,Y+uy*4-4,a,Math.max(3,Math.round((gr?22:18)*k)),F);
        if(t<.17)for(let c=0;c<4;c++){const e=(t*5+c*.25)%1;AnimMD.punto(g,X-ux*4+(AnimMD.azar(c+F*3)-.5)*18,Y+4-e*20,c%2?C.c:C.p,c%2?1:2)}}
      // tajos en aspa
      const cx=x1-ux*9,cy=y1-uy*9-4;
      for(let i=0;i<N;i++){const e=q-INI[i];if(e<0||e>.2)continue;
        const s=(i%2?-1:1)*sg,ab=Math.min(1,e/.07),ci=Math.max(0,(e-.09)/.11),inc=i<2?-s*.45:0;
        const a0=s>0?-1+2*ci:1-2*ab,a1=s>0?-1+2*ab:1-2*ci;
        tajo(g,cx,cy,an+inc,(gr?20:17)+(i===2?3:0),gr?9:7,a0,a1,F)}
      if(toca){
        const e=q-INI[N-1]-.05;
        if(e>=0&&e<.09)AnimMD.pon(g,S.corte,x1,y1-3+(S.corte.height>>1));   // destello del corte
        for(let c=0;c<8+N*2;c++){const s=q-INI[c%N]-.05;if(s<=0||s>.32)continue;const k=s/.32,a=AnimMD.azar(c*11)*Math.PI*2,v=12+AnimMD.azar(c*23)*12;   // chispas
          AnimMD.punto(g,x1+Math.cos(a)*(6+v*k),y1-4+Math.sin(a)*(5+v*.7*k)-8*k+14*k*k,k<.4?C.b:k<.7?C.c:C.p,k<.6?2:1)}
        // fuego fatuo que se queda ardiendo
        const arde=f.hay?[[-7,5,0],[7,6,.05],[0,9,.1]]:[[-5,4,0],[5,6,.06]];
        arde.forEach(([ox,oy,r],j)=>{const b=t-.3-r,fin=.5-r;if(b<0||b>fin)return;const chico=b<PASO||b>fin-PASO,L=chico?S.alma:S.fuego;AnimMD.pon(g,L[(F+j)%2],x1+ox,y1+oy,((F+j)>>1)%2)});
      }
      // almas que vuelven y curan
      if(f.hay){const n=gr?6:4;for(let i=0;i<n;i++){const e=(t-.48-i*.04)/.34;if(e<=0)continue;
        const s=i%2?1:-1,o=(5+AnimMD.azar(i*5)*8)*s,pos=k=>{const z=k*k*(3-2*k);return[x1+(x0-x1)*z-uy*o*Math.sin(k*Math.PI),y1-3+(y0-y1)*z+ux*o*Math.sin(k*Math.PI)-Math.sin(k*Math.PI)*9]};
        if(e<1){for(const[d,c]of[[.3,C.p],[.16,C.c]])if(e>d)AnimMD.punto(g,...pos(e-d),c,2);const p=pos(e);AnimMD.pon(g,S.alma[(F+i)%2],p[0],p[1]+3)}
        else{const k=(e-1)/.55;if(k<1){const x=Math.round(x0+((i*2+(i>=n/2?1:0))%n/(n-1)-.5)*20),y=Math.round(y0-2-(i%2)*4-k*12);   // crucecita verde de curación
          g.fillStyle='#186038';g.fillRect(x-2,y-1,5,3);g.fillRect(x-1,y-2,3,5);g.fillStyle=k<.6?'#d8ffe0':V;g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}}}
      g.restore();
    }
  };
})();
