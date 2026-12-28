// LÁTIGO CEPA (vine-whip) en pixel art: dos lianas salen de los costados, giran como látigos y azotan por turnos, soltando hojas.
// Desde el Nv 3 del ataque da un tercer latigazo, y en Nv 5 un cuarto.
(()=>{
  const C={r:'#184020',a:'#40a038',c:'#a0e058'},E=['#406020','#e8f088','#ffffff'];   // contorno, verde, verde claro; destello
  let S=null;
  const crea=()=>({hoja:[AnimMD.sprite(['..rr.','.rcar','rcar.','rrr..'],C),AnimMD.sprite(['.rrr.','rccar','.rrr.'],C)],
    golpe:[AnimMD.estrella(7,4,0,E),AnimMD.estrella(11,4,.78,E)]});
  ANIM_MD['vine-whip']={
    golpe:.34,llega:.17,salto:.1,dur:.8,
    dibuja(g,f,t){
      S=S||crea();
      const{x0,y0,x1,dx,dy}=f,y1=f.y1-3,n=f.nv>=5?4:f.nv>=3?3:2,ang=Math.atan2(y1-(y0-4),x1-x0),m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m;
      const lat=(i,q)=>{   // liana i en el momento q: 0-1 azota, 1-2 se recoge
        const s=i%2?1:-1,sx=x0-uy*s*5,sy=y0+ux*s*4-4,D=Math.hypot(x1-sx,y1-sy)+4,ida=Math.min(1,q),vu=Math.max(0,q-1);
        const giro=q<1?-s*(1-ida*ida)*2.1:s*vu*.7,l=D*(q<1?.55+.45*ida:1-vu),pts=[];
        for(let k=0;k<=8;k++){const j=k/8,a=ang+giro*(1-(1-j)*.35)-s*Math.sin(j*Math.PI)*(q<1?.75*(1-ida*.6):.5);pts.push([sx+Math.cos(a)*l*j,sy+Math.sin(a)*l*j*.95])}
        return pts};
      g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
      const T=Math.floor(t*30)/30;
      for(let i=0;i<n;i++){
        const ini=.03+i*.13,q=T<ini+.14?(T-ini)/.14:1+(T-ini-.14)/.16;
        if(q>0&&q<2){const p=lat(i,q),fin=p[8];
          AnimMD.linea(g,p,[[C.r,4],[C.a,2]]);
          for(let k=1;k<8;k+=2)AnimMD.punto(g,p[k][0]-1,p[k][1]-1,C.c);   // nudos claros
          AnimMD.pon(g,S.hoja[0],fin[0],fin[1]+2,dx<0);
          if(q<1&&q>.45)for(const[d,col]of[[.12,'#ffffff'],[.24,C.c]]){const a=lat(i,q-d)[8];AnimMD.punto(g,a[0],a[1],col,2)}}   // estela de la punta
        const e=T-ini-.14;
        if((f.hay||f.pared)&&e>=0){const s=i%2?1:-1,cx=x1+uy*s*3,cy=y1-ux*s*3;
          if(e<.1){const k=S.golpe[e<.04?0:1];AnimMD.pon(g,k,cx,cy+(k.height>>1)+1)}
          if(e<.4)for(let h=0;h<4;h++){const k=e/.4,a=AnimMD.azar(i*17+h)*Math.PI*2,v=9+AnimMD.azar(i*31+h)*9;   // hojitas
            const X=cx+Math.cos(a)*v*(.4+k)+Math.sin(k*9+h)*2,Y=cy+Math.sin(a)*v*.7*(.4+k)-8*k+20*k*k;
            if(k<.75)AnimMD.pon(g,S.hoja[(Math.floor(t*12)+h)%2],X,Y,h%2);else AnimMD.punto(g,X,Y,C.a,2)}}
      }
      g.restore();
    }
  };
})();
