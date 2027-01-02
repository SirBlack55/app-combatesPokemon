// MUNDO MISTERIOSO · Tilesets por capas: los dibujados por nosotros (docs/dibujos/). Pinta el piso y mueve lo que se mueve.
// Capas: texturas que tardan en repetirse, los bordes de cada casilla encima y adornos sueltos al azar.
// K = lo que escribe el programa de dibujo (tiles-central.js). El azar sale del propio mapa: el mismo piso se ve siempre igual y dos pisos, distintos.
//
// pinta() devuelve un lienzo con todo lo quieto. Lo que se mueve lo dibuja encima, en cada fotograma, lienzo.anima(g,t,x0,y0,x1,y1):
//   t = segundos · x0…y1 = la parte del mapa que se ve (lo demás se salta). Con un último valor true, lo pinta parado en una postura bonita.
// Lo que se mueve va en K.vivo, por adorno: tira (se repite), rafaga (se ve una vez y espera), led (se apaga a ratos), luz (lámpara) y rayos (bobina).
const CapasMD=(()=>{
  const T=24,CAPA={tira:0,led:1,rafaga:2,rayos:3,luz:4};   // qué se dibuja antes y qué después
  // Azar fijo de 0 a 1 para la cosa s en el momento n: así no hay que guardar nada de un fotograma a otro
  const az=(s,n)=>{let h=Math.imul(s+n*40503|0,2654435761|0);h=Math.imul(h^h>>>15,2246822519|0);return((h^h>>>13)>>>0)/4294967296};

  function pinta(lienzo,im,K,mapa,mascara,ORDEN){
    const {ancho:W,alto:H,c}=mapa,g=lienzo.getContext('2d');let s0=0;for(const v of c)s0=(s0*31+v+1)>>>0;
    const M=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)M[y*W+x]=mascara(mapa,x,y);
    const r=(x,y,n)=>{let h=(x*374761393+y*668265263+n*1442695040+s0)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
    const q=(x,y)=>x<0||y<0||x>=W||y>=H?0:c[y*W+x],vivos=[],agua=[];
    // Un adorno: lo quieto, al lienzo; lo que se mueva, a la lista
    const pon=(k,a,X,Y)=>{if(a[2]&&!(k in K.liquido))g.drawImage(im,a[0],a[1],a[2],a[3],X,Y,a[2],a[3]);
      (K.vivo&&K.vivo[k]||[]).forEach((p,i)=>{const s=Math.floor(r(X,Y,30+i)*1e9),w=p.s?p.s[2]:p.w,h=p.s?p.s[3]:p.h;if(p.t!=='tira'||az(s,3)>=(p.q||0))vivos.push({p,s,X:X+p.x,Y:Y+p.y,w,h})})};
    const elige=(t,n,no=[])=>{const l=Object.entries(t).filter(([k])=>!no.includes(k));let v=l.reduce((a,[,b])=>a+b[4],0)*n;for(const e of l)if((v-=e[1][4])<0)return e;return l[l.length-1]};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const t=c[y*W+x],[tx,ty,l]=K.tex[t],[by,n]=K.bordes[t],v=t===0?Math.floor(r(x,y,0)*n):t===1?x%2+y%2*2:0,o=ORDEN.indexOf(M[y*W+x])*T;
      g.drawImage(im,tx+x*T%l,ty+y*T%l,T,T,x*T,y*T,T,T);g.drawImage(im,o,by+v*T,T,T,x*T,y*T,T,T);if(t===2)agua.push([x*T,y*T,o]);
    }
    // El emblema: donde diga el mapa o, si no, en el centro de la sala del jefe (la que no tiene escalera)
    const S=mapa.salas&&mapa.salas[0],E=K.emblema&&(mapa.emblema||(mapa.escalera&&mapa.escalera.x<0&&S?[S.x+S.w/2,S.y+S.h/2]:null));
    if(E)g.drawImage(im,...K.emblema,Math.round(E[0]*T-K.emblema[2]/2),Math.round(E[1]*T-K.emblema[3]/2),K.emblema[2],K.emblema[3]);
    // Máquinas: solo donde el muro es macizo, sin juntarlas ni repetir las dos últimas
    const uso=new Set(),antes=[];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      if(c[y*W+x]!==0||r(x,y,7)>.26)continue;
      const[k,a]=elige(K.maquinas,r(x,y,8),antes.slice(-2)),w=a[2]/T,h=a[3]/T;let cabe=x+w<=W&&y+h<=H;
      for(let j=0;cabe&&j<h;j++)for(let i=0;i<w;i++){const p=(y+j)*W+x+i;if(c[p]!==0||M[p]!==255||uso.has(p))cabe=false}
      if(!cabe)continue;
      for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)uso.add((y+j)*W+x+i);
      antes.push(k);pon(k,a,x*T,y*T);
    }
    // Paredes, suelo y líquido. frente = muro con la pared a la vista · ult, ulp = los últimos puestos, para no repetir
    const frente=(x,y)=>x>=0&&x<W&&y<H-1&&q(x,y)===0&&q(x,y+1)!==0,recto=(x,y)=>frente(x-1,y)&&frente(x,y)&&frente(x+1,y),puesto=new Set(),ult=[],ulp=[];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const t=c[y*W+x],m=M[y*W+x];
      if(t===1&&m===255&&r(x,y,1)<.13&&!(E&&Math.hypot(x+.5-E[0],y+.5-E[1])<3.7)){const[k,a]=elige(K.suelo,r(x,y,2),ult.slice(-5));ult.push(k);pon(k,a,x*T,y*T)}
      if(t===2&&r(x,y,3)<.24)pon(...elige(K.liquido,r(x,y,4)),x*T,y*T);
      if(t!==0||!frente(x,y))continue;
      if(!puesto.has(y*W+x-1)){
        const n=r(x,y,5);
        if(n<.13&&q(x,y+1)===1&&recto(x-1,y)&&recto(x+1,y)){pon('lampara',K.lampara,x*T,y*T);puesto.add(y*W+x)}
        else if((m&68)===68&&n<.42){const[k,a]=elige(K.pared,r(x,y,6),ulp.slice(-2));ulp.push(k);pon(k,a,x*T,y*T);puesto.add(y*W+x)}
      }
      if(q(x,y+1)===1&&r(x,y,9)<.16)pon(...elige(K.pie,r(x,y,10)),x*T,y*T);
    }
    vivos.sort((a,b)=>CAPA[a.p.t]-CAPA[b.p.t]);
    lienzo.anima=(g,t,x0,y0,x1,y1,quieto)=>mueve(g,im,K,agua,vivos,t,x0,y0,x1,y1,quieto);
    return lienzo;
  }

  function mueve(g,im,K,agua,vivos,t,x0,y0,x1,y1,quieto){
    const ve=(x,y,w,h)=>x<x1&&y<y1&&x+w>x0&&y+h>y0;
    const foto=(s,i,f,x,y)=>g.drawImage(im,s[0]+i*s[2],s[1]+f*s[3],s[2],s[3],x,y,s[2],s[3]);   // fotograma i de la fila f
    const[tx,ty,l,n,fila]=K.tex[2],k=quieto?0:Math.floor(t*6.5)%n,ax=tx+k%fila*l,ay=ty+Math.floor(k/fila)*l,by=K.bordes[2][0];
    for(const[x,y,o]of agua)if(ve(x,y,T,T)){g.drawImage(im,ax+x%l,ay+y%l,T,T,x,y,T,T);g.drawImage(im,o,by,T,T,x,y,T,T)}
    for(const{p,s,X,Y,w,h}of vivos){
      if(p.t!=='rayos'&&!ve(X,Y,w,h))continue;
      if(p.t==='tira')foto(p.s,quieto?3%p.s[4]:Math.floor(t*p.f*(.85+.3*az(s,1))+az(s,2)*p.s[4])%p.s[4],0,X,Y);
      else if(p.t==='led'){const P=p.p*(.8+.5*az(s,1));if(!quieto&&(t/P+az(s,2))%1>.62){g.fillStyle=p.c;g.fillRect(X,Y,w,h)}}
      else if(p.t==='rafaga'){   // en cada vuelta sale una vez, en un momento distinto
        const d=p.s[4]/p.f,P=d+p.c[0]+(p.c[1]-p.c[0])*az(s,1),v=t/P+az(s,2),m=Math.floor(v),u=(v-m)*P-az(s,100+m)*(P-d);
        if(quieto)foto(p.s,1,Math.floor(az(s,4)*p.s[5]),X,Y);else if(u>=0&&u<d)foto(p.s,Math.min(p.s[4]-1,Math.floor(u*p.f)),Math.floor(az(s,500+m)*p.s[5]),X,Y);
      }else if(p.t==='luz'){   // casi todas están fijas; las que fallan dan un parpadeo de vez en cuando
        let a=1;
        if(!quieto&&az(s,3)<p.q){const P=4.5+4*az(s,1),v=t/P+az(s,2),m=Math.floor(v),u=(v-m)*P;if(u<1.1)a=az(s,900+Math.floor(t*7))<.5?.12:1;else if(u<2.2&&az(s,50+m)<.35)a=0}
        if(a){g.globalAlpha=a;foto(p.s,0,0,X,Y);g.globalAlpha=1}
      }else if(ve(X-28,Y-29,p.h[2],p.h[3])){   // la bobina: chispea casi siempre, con alguna pausa para cargar
        const P=3.6+2.4*az(s,1),v=t/P+az(s,2),si=quieto||v%1<.76,b=Math.floor(t*14);
        g.globalAlpha=si?quieto?1:.72+.28*az(s,b):.3;g.drawImage(im,p.h[0],p.h[1],p.h[2],p.h[3],X-p.x+p.hx,Y-p.y+p.hy,p.h[2],p.h[3]);g.globalAlpha=1;
        if(si)foto(p.s,quieto?0:b%p.s[4],quieto?0:Math.floor(az(s,Math.floor(t*3.1+az(s,5)))*p.s[5]),X,Y);
      }
    }
  }
  return{pinta};
})();
if(typeof module!=='undefined')module.exports=CapasMD;
