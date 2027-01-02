// MUNDO MISTERIOSO · LA NIEBLA: lo que no has visto se adivina debajo, lo que ya has visto queda en penumbra y se ve bien la sala en la que estás o, en un pasillo, lo de alrededor.
// Qué se ve lo decide el motor (MotorMD.seVe y E.vistos); aquí solo se dibuja. Con píxeles del tamaño de los del mapa y tonos planos: el borde es irregular, no difuminado.
//   const N=NieblaMD.crea(mapa,tonos)        tonos = cuatro colores, del más oscuro al más claro (TILESETS[…].niebla)
//   N.avanza(dt,vistos,x,y,quieta)           x,y = casilla del líder, con decimales mientras anda · quieta = sin movimiento
//   N.pinta(g,x0,y0,x1,y1)                   la parte del mapa que se ve, en píxeles del mapa
//   N.ve(x,y)                                ¿se ve ahora esa casilla? (para enseñar o esconder a los rivales)
const NieblaMD=(()=>{
const T=24,M=256,TONOS=['#0a0920','#0e0d28','#141333','#201f48'];
const LUZ=[2.45,3.12];     // en los pasillos: hasta cuántas casillas se ve del todo y dónde acaba la luz. Es un círculo algo cuadrado: llega a las esquinas, donde también se ve a los rivales
const ONDA=26,SUBE=.2,BAJA=.45;   // casillas por segundo a las que se abre una sala · segundos en aclararse y en volver a oscurecerse
const RIZO=.5;             // cuánto de irregular es el borde
// Cuánto tapa según la luz que llega (de más a menos luz) y con qué tono. Las dos del medio son lo ya visto; por debajo de la última, niebla cerrada
const NIVELES=[[.86,0,0],[.68,.18,1],[.5,.34,1],[.41,.42,1],[.22,.54,2],[.1,.64,2]];
const CERRADA=.74;         // cuánto tapa lo que no has visto (1 = no se ve nada, como en la v1.0.115)

// Ruido que se repite cada 256 píxeles sin que se note la junta, de 0 a 63 y repartido por igual. capas = [ancho de la mancha, alto, peso]
const hechos={};
function ruido(k,capas){
 if(hechos[k])return hechos[k];const F=new Float32Array(M*M),s=k=>k*k*(3-2*k),az=(x,y,n)=>{let h=(x*374761393+y*668265263+n*1442695040)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
 for(const[a,b,peso]of capas){
  const n=M/a,m=M/b,G=Float32Array.from({length:n*m},(_,p)=>az(p%n,Math.floor(p/n),a)*peso);
  for(let y=0,p=0;y<M;y++){const j=Math.floor(y/b),v=s(y/b-j),A=j*n,B=(j+1)%m*n;
   for(let x=0;x<M;x++,p++){const i=Math.floor(x/a),d=(i+1)%n,u=s(x/a-i),c=G[A+i]+(G[A+d]-G[A+i])*u;F[p]+=c+(G[B+i]+(G[B+d]-G[B+i])*u-c)*v}}}
 const C=new Uint32Array(4096),R=new Uint8Array(M*M);for(let p=0;p<M*M;p++)C[F[p]*4096|0]++;for(let i=1;i<4096;i++)C[i]+=C[i-1];
 for(let p=0;p<M*M;p++)R[p]=Math.min(63,C[F[p]*4096|0]*64/(M*M));   // cada valor, las mismas veces
 return hechos[k]=R}
const bancos=()=>ruido('bancos',[[64,32,.45],[32,16,.33],[16,8,.22]]),rizos=()=>ruido('rizos',[[32,16,.25],[16,16,.45],[8,8,.3]]);
// El color ya hecho: BORDE para cada luz (64) y cada rizo (64), y FONDO para la niebla cerrada. En BORDE, 1 = «aquí va el fondo»
const color=(h,a)=>(Math.round(a*255)<<24|parseInt(h.slice(5),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0;
function tablas(C){
 const B=new Uint32Array(4096);
 for(let l=0;l<64;l++)for(let n=0;n<64;n++){
  const q=l/63,k=q+(n/63-.5)*RIZO*Math.min(1,4*q*(1-q))*(Math.abs(q-.5)<.03?.5:1),t=NIVELES.find(v=>k>=v[0]);   // los rizos mueven los bordes y hacen jirones en lo ya visto (menos, para que no se confunda con la luz)
  B[l<<6|n]=l===63?0:!l||!t?1:t[1]?color(C[t[2]],t[1]):0}
 return[B,Uint32Array.from({length:64},(_,n)=>color(C[n<30?0:n<40?1:n<48?2:1],CERRADA))]}
const S=Float32Array.from({length:T},(_,i)=>{const u=(i+.5)/T;return u*u*(3-2*u)});

function crea(mapa,tonos){
 const W=mapa.ancho,H=mapa.alto,v=new Float32Array(W*H),[BORDE,FONDO]=tablas(tonos||TONOS),lz=document.createElement('canvas'),lg=lz.getContext('2d');
 let im,px,Q,clave='',cambia=true,x=0,y=0,t=0,sala=-2,ox=0,oy=0,r=0,foco=0;
 const val=(i,j)=>i<0||j<0||i>=W||j>=H?0:v[j*W+i];
 // La luz del líder, ya hecha: un cuarto, que los otros tres son iguales
 const R1=Math.ceil(LUZ[1]*T)+1,LT=new Uint8Array(R1*R1);let hecha=0;
 const linterna=()=>{hecha=foco;const r0=LUZ[0]*T*foco,r1=LUZ[1]*T*foco+.01;for(let b=0,p=0;b<R1;b++)for(let a=0;a<R1;a++,p++)LT[p]=63*Math.max(0,Math.min(1,(r1-Math.cbrt(a*a*a+b*b*b))/(r1-r0)))};
 return{mapa,
  avanza(dt,vistos,lx,ly,quieta){
   x=lx;y=ly;if(!quieta)t+=dt;
   const s=mapa.sala[Math.round(ly)*W+Math.round(lx)],q=s>=0?mapa.salas[s]:null,f=Math.max(0,Math.min(1,foco+(q?-dt/.35:dt/.2)));   // foco: la luz redonda de los pasillos, que en las salas se apaga
   if(f!==foco){foco=f;cambia=true}
   if(s!==sala){sala=s;ox=lx;oy=ly;r=quieta?999:1.5}   // otra sala: se abre desde donde está el líder
   r+=dt*ONDA;
   for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k++){
    const o=q&&i>=q.x-1&&i<=q.x+q.w&&j>=q.y-1&&j<=q.y+q.h&&Math.hypot(i-ox,j-oy)<=r?1:vistos[k]?.5:0,d=o-v[k];
    if(d){v[k]=d>0?Math.min(o,v[k]+dt/SUBE):Math.max(o,v[k]-dt/BAJA);cambia=true}}},
  pinta(g,x0,y0,x1,y1){
   const X=Math.floor(x0),Y=Math.floor(y0),cx=Math.round((x+.5)*T),cy=Math.round((y+.5)*T),a1=Math.floor(t*7),b1=Math.floor(t*1.3),a2=Math.floor(-t*4)+97,b2=Math.floor(t*2.1)+151,a3=Math.floor(t*5),b3=Math.floor(-t*3);
   let w=Math.ceil(x1-x0)+1,h=Math.ceil(y1-y0)+1;
   if(!im||w>im.width||h>im.height||im.width-w>60||im.height-h>60){lz.width=w;lz.height=h;im=lg.createImageData(w,h);px=new Uint32Array(im.data.buffer);Q=new Uint8Array(w+T);cambia=true}
   w=im.width;h=im.height;const k=[X,Y,a1,b1,a2,b2,foco?cx+' '+cy:''].join();
   if(k!==clave||cambia){   // si no ha cambiado nada, vale lo de antes
    clave=k;cambia=false;if(foco&&foco!==hecha)linterna();
    const N=bancos(),Z=rizos(),i0=Math.floor((X-T/2)/T),f0=X-T/2-i0*T,n=Math.ceil((f0+w)/T);
    for(let b=0,p=0;b<h;b++){
     // 1) la luz de cada píxel de la fila: la de las casillas, mezclada entre una y otra, y encima la del líder
     const py=Y+b,j=Math.floor((py-T/2)/T),fy=S[py-T/2-j*T];let u=val(i0,j);u+=(val(i0,j+1)-u)*fy;
     for(let i=1,a=-f0;i<=n;i++,a+=T){const c=val(i0+i,j),d=c+(val(i0+i,j+1)-c)*fy-u;if(d)for(let f=a<0?-a:0;f<T;f++)Q[a+f]=(u+d*S[f])*63;else Q.fill(u*63,a<0?0:a,a+T);u+=d}
     const my=Math.abs(py-cy);
     if(foco&&my<R1)for(let a=Math.max(0,cx-R1+1-X),e=Math.min(w,cx+R1-X);a<e;a++){const c=LT[my*R1+Math.abs(X+a-cx)];if(c>Q[a])Q[a]=c}
     // 2) el color: dos bancos de niebla que se cruzan (así cambia de forma en vez de correr entera) y los rizos del borde
     const n1=(py+b1&255)<<8,n2=(py+b2&255)<<8,n3=(py+b3&255)<<8;
     for(let a=0,q=X;a<w;a++,q++,p++){
      const l=Q[a];let c=0;if(l<63){c=l?BORDE[l<<6|Z[n3|q+a3&255]]:1;if(c===1)c=FONDO[N[n1|q+a1&255]+N[n2|q+a2&255]>>1]}
      px[p]=c}}
    lg.putImageData(im,0,0)}
   g.drawImage(lz,X,Y)},
  ve:(i,j)=>sala<0&&Math.max(Math.abs(i-x),Math.abs(j-y))<=2.3||val(Math.round(i),Math.round(j))>.72}}
return{crea,TONOS};
})();
