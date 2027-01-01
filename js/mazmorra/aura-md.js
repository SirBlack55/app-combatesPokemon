// EL AURA del test de personalidad: el mar de luz del fondo, la esfera hecha con tus colores, las chispas de cada respuesta y el Pokémon que sale de ella.
// Es un lienzo de píxeles que no sabe nada de preguntas: pantalla-test.js le dice qué hacer.
//  const V=AuraMD.vista(lienzo,{z:2,n:9}) la pone en marcha · z = píxeles de pantalla por cada uno del dibujo (se redondea para que todos midan lo mismo) · n = luces que dan vueltas
//   V.sitio({x,y,r},ya)   dónde va la esfera, en píxeles de pantalla (r = radio). Va flotando hasta allí, o de golpe con ya
//   V.colores([['#f2483c',.4],…])   de qué está hecha: color y parte · V.luces(['#f2483c',…]) las que dan vueltas
//   V.chispa(x,y,color,f)   una chispa desde ese punto hasta la esfera; f() al llegar
//   V.toca({nota:i=>…,llena:f})   empieza a esperar el dedo (null = ya no) · V.pulsa(true o false) · V.carga = cuánto lleva, de 0 a 1 · V.acaba() se llena solo
//   V.prepara(id)   descarga al Pokémon · V.sombra() sale su silueta · V.revela() y se ve · V.salta() hace su ataque · V.para()
const AuraMD=(()=>{
const BAYER=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5),SIN=Int16Array.from({length:256},(_,i)=>Math.round(128+127*Math.sin(i*Math.PI/128)));
const num=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]},mez=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],u32=c=>(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0;
const NOCHE=num('#0a0922'),AZUL=num('#343b9c'),BLANCO=[255,255,255],LUZ='#c3ceff';   // LUZ = el color de la esfera antes de contestar nada
// Siete tonos de un color, de la sombra al blanco
const tonos=c=>[mez(c,NOCHE,.74),mez(c,NOCHE,.5),mez(c,NOCHE,.22),c,mez(c,BLANCO,.38),mez(c,BLANCO,.72),BLANCO].map(u32);
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

function vista(cv,o){
 const g=cv.getContext('2d'),N=o.n||9;let z=2,W=0,H=0,im=null,B=null,X1,X2,X3,vivo=true,raf=0,ant=0,t=0,plano=quieto();
 const O={x:0,y:0,r:20},D={x:0,y:0,r:20,puesto:false};   // la esfera: dónde está y adónde va
 const C=new Map([[LUZ,{rgb:num(LUZ),T:tonos(num(LUZ)),w:1,v:1}]]);   // colores: w = lo que pesan ahora, v = lo que tienen que pesar
 let luces=[],vuelan=[],aros=[],polvo=[],pulso=0,flash=0,q=0,dedo=false,espera=null,dada=0,apaga=0;
 const P={id:0,s:null,hop:null,foto:null,fase:'',t:0,a:'Idle'};   // el Pokémon
 const V={get carga(){return q},get z(){return z}};

 function mide(){
  const d=devicePixelRatio||1,a=Math.max(1,Math.round(o.z*d))/d,c=cv.parentNode;if(!c||!c.clientWidth||!c.clientHeight)return false;
  const w=Math.ceil(c.clientWidth/a),h=Math.ceil(c.clientHeight/a);if(w===W&&h===H&&a===z&&B)return true;
  z=a;W=cv.width=w;H=cv.height=h;cv.style.width=w*a+'px';cv.style.height=h*a+'px';g.imageSmoothingEnabled=false;im=g.createImageData(w,h);B=new Uint32Array(im.data.buffer);X1=new Int32Array(w);X2=new Int32Array(w);X3=new Int32Array(w);return true}

 // ---------- El fondo: dos ondas que se deforman la una a la otra, en pocos tonos y con trama ----------
 const PAL=new Uint32Array(12);
 function fondo(){
  let m=[0,0,0],s=0;for(const c of C.values()){const w=c.w*c.w;if(w<1e-5)continue;m=mez(m,c.rgb,w/(s+w));s+=w}   // manda el color que va ganando
  for(let i=0;i<12;i++){const k=i/11;PAL[i]=u32(mez(mez(NOCHE,AZUL,k*.66),m,k*k*(.44+q*.28)))}
  const a=t*9,b=t*13,c=t*7;for(let x=0;x<W;x++){X1[x]=x*.86+a;X2[x]=x*.52-c;X3[x]=x*1.15+b}
  const sube=Math.round(q*40);
  for(let y=0,i=0;y<H;y++){const y1=y*.7-c|0,y2=y*1.05+b|0,y3=y*.46-a|0,f=y/H,os=Math.round(f>.45?(f-.45)*70:0)-sube,by=(y&3)<<2;   // abajo, más oscuro: ahí va el texto
   for(let x=0;x<W;x++,i++){const p=SIN[X1[x]+y1&255],r=SIN[X2[x]+y2&255],v=SIN[p+(r>>1)+y3&255]+SIN[r+X3[x]-(p>>1)&255]-os*2;
    let k=(v*11+BAYER[by|x&3]*32)>>9;if(k<0)k=0;else if(k>11)k=11;B[i]=PAL[k]}}}
 const pon=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)B[y*W+x]=c};
 const trama=(x,y,k)=>BAYER[(y&3)<<2|x&3]<k*16;

 // ---------- Estrellas que suben despacio ----------
 const EST=Array.from({length:60},(_,i)=>({x:(i*.6180339)%1,y:(i*.7548777)%1,v:.006+(i%5)*.004,f:i*1.7}));
 function estrellas(){for(const e of EST){const x=e.x*W,y=((e.y-t*e.v)%1+1)%1*H,k=Math.sin(t*1.6+e.f);if(k<-.35)continue;const c=k>.5?0xffffffff:0xffe8b0a0;pon(x,y,c);if(k>.86){pon(x-1,y,0xffe8b0a0);pon(x+1,y,0xffe8b0a0);pon(x,y-1,0xffe8b0a0);pon(x,y+1,0xffe8b0a0)}}}

 // ---------- La esfera ----------
 function esfera(){
  const L=[...C.values()].filter(c=>c.w>.004).sort((a,b)=>b.w-a.w),s=L.reduce((a,c)=>a+c.w,0)||1,ac=[];let n=0;for(const c of L){n+=c.w/s;ac.push(n)}if(!L.length)return;
  const bote=plano?0:Math.sin(t*1.2)*2.2,R=O.r*(1+pulso*.16+q*.3)+(q>0&&!plano?Math.sin(t*41)*q*1.6:0),cx=O.x,cy=O.y+bote*(1-q),M=R*(1.95+q*.5),x0=Math.max(0,Math.floor(cx-M)),x1=Math.min(W-1,Math.ceil(cx+M)),y0=Math.max(0,Math.floor(cy-M)),y1=Math.min(H-1,Math.ceil(cy+M));
  const giro=t*(.5+q*2.4),ca=Math.cos(giro*.6),sa=Math.sin(giro*.6),u=22/Math.max(12,R),T0=L[0].T,T1=(L[1]||L[0]).T;
  for(let y=y0;y<=y1;y++){const dy=y-cy;for(let x=x0;x<=x1;x++){const dx=x-cx,d=Math.sqrt(dx*dx+dy*dy)/R,b=BAYER[(y&3)<<2|x&3]/16;
   if(d<1){
    // qué color toca: una onda que reparte el sitio según lo que pesa cada uno
    const X=(dx*ca+dy*sa)*u,Y=(dy*ca-dx*sa)*u,f=X*.055+Math.sin(Y*.15+giro*1.7)*.42+Math.sin(X*.13-giro*1.3)*.3+d*.5;let w=Math.abs((f%2+2)%2-1)+(b-.5)*.2,k=0;while(k<ac.length-1&&w>ac[k])k++;
    if(d>.9&&(d-.9)*7>b)continue;   // el borde se deshace
    const nucleo=Math.max(0,1-d*(1.75-q*.8));let v=Math.floor(3.25-d*d*1.25-dy/R*.35+nucleo*(3.1+q*1.3)-apaga*1.9+b*.95);B[y*W+x]=L[k].T[v<0?0:v>6?6:v]}
   else{const e=1-(d-1)/(M/R-1);if(e<=0)continue;const an=q>0?Math.atan2(dy,dx):0,rayo=q>0?Math.max(0,Math.sin(an*9+t*3)+Math.sin(an*5-t*2)*.6)*q*.55:0,a=e*e*(.62+pulso*.3+q*.25-apaga*.2)+rayo*e;if(a>b+.02)B[y*W+x]=a>b+.42?T0[d<1.14?3:2]:d<1.45?T0[1]:T1[1]}}}
  V.cx=cx;V.cy=cy;V.R=R}

 // ---------- Las luces que dan vueltas: una por respuesta; las que faltan, apagadas ----------
 const punto=(x,y,T,k)=>{x=Math.round(x);y=Math.round(y);if(k<.5){pon(x,y,T[2]);return}
  const c=T[k>.8?4:3];for(const[i,j]of[[0,-2],[0,2],[-2,0],[2,0]])pon(x+i,y+j,T[2]);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)pon(x+i,y+j,i||j?c:T[6])};
 const APAGADA=tonos(num('#6f7ac4')),TONOS={};const T_=c=>TONOS[c]||(TONOS[c]=tonos(num(c)));
 const hueco=i=>i*4%N/N*Math.PI*2+t*(.55+q*3.2);   // el orden salteado las reparte aunque falten
 const sitioLuz=i=>{const a=hueco(i),k=1-q*.5,rx=O.r*1.78*k,ry=O.r*.56*k,X=Math.cos(a)*rx,Y=Math.sin(a)*ry;return{x:V.cx+X*.965+Y*.26,y:V.cy+Y*.965-X*.26,z:Math.sin(a)}};
 function vueltas(delante){if(P.fase||V.cx==null)return;for(let i=0;i<N;i++){const s=sitioLuz(i);if(s.z>0!==delante)continue;const c=luces[i];if(!c){if(!espera)for(let j=0;j<4;j++)pon(Math.round(s.x)+j%2,Math.round(s.y)+(j>>1),APAGADA[delante?4:2]);continue}if(i<dada)continue;
   if(!plano)for(let j=1;j<6;j++){const r=(()=>{const a=hueco(i)-j*.07,k=1-q*.5,X=Math.cos(a)*O.r*1.78*k,Y=Math.sin(a)*O.r*.56*k;return[V.cx+X*.965+Y*.26,V.cy+Y*.965-X*.26]})();if(trama(r[0]|0,r[1]|0,1-j/6))pon(Math.round(r[0]),Math.round(r[1]),T_(c)[delante?3:2])}
   punto(s.x,s.y,T_(c),delante?1:.7)}}

 // ---------- Chispas, aros y polvo ----------
 function suelta(dt){
  for(const s of vuelan){s.t+=dt;const k=Math.min(1,s.t/s.d);if(k<=0)continue;const e=k*k*(3-2*k),X=V.cx??O.x,Y=V.cy??O.y,f=u=>[(1-u)*(1-u)*s.x+2*u*(1-u)*s.a+u*u*X,(1-u)*(1-u)*s.y+2*u*(1-u)*s.b+u*u*Y];
   for(let j=0;j<7;j++){const[x,y]=f(Math.max(0,e-j*.028)),x_=Math.round(x),y_=Math.round(y);if(j<2&&s.g)punto(x_,y_,T_(s.c),1);else if(trama(x_,y_,1-j/7)){pon(x_,y_,T_(s.c)[j<3?5:3]);if(s.g&&j<5)pon(x_+1,y_,T_(s.c)[3])}}
   if(k>=1){s.fin=true;if(s.f)s.f()}}
  vuelan=vuelan.filter(s=>!s.fin);
  for(const a of aros){a.t+=dt;const k=a.t/a.d;if(k>=1){a.fin=true;continue}const r=a.r0+(a.r1-a.r0)*(1-(1-k)*(1-k)),n=Math.round(r*6.4),T=T_(a.c);for(let i=0;i<n;i++){const w=i/n*Math.PI*2,x=Math.round(a.x+Math.cos(w)*r),y=Math.round(a.y+Math.sin(w)*r*a.p);if(trama(x,y,1.1-k*1.1)){pon(x,y,T[k<.3?5:3]);if(k<.5)pon(x+1,y,T[3])}}}
  aros=aros.filter(a=>!a.fin);
  for(const p of polvo){p.t+=dt;if(p.t<0)continue;const k=p.t/p.d;if(k>=1){p.fin=true;continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-p.r*dt;p.vy=p.vy*(1-p.r*dt)+p.g*dt;const T=T_(p.c),x=Math.round(p.x),y=Math.round(p.y);if(p.e&&k<.55){for(const[i,j]of[[0,-1],[0,1],[-1,0],[1,0]])pon(x+i,y+j,T[4]);pon(x,y,T[6])}else if(trama(x,y,1.5-k*1.5)){pon(x,y,T[4]);if(p.e)pon(x+1,y,T[3])}}
  polvo=polvo.filter(p=>!p.fin)}
 const aro=(c,r0,r1,d=.7,p=1,x=V.cx??O.x,y=V.cy??O.y)=>aros.push({c,r0,r1,d,p,x,y,t:0});
 const reparte=()=>[...C.entries()].filter(([c,x])=>x.v>.03&&c!==LUZ).sort((a,b)=>b[1].v-a[1].v).map(([c])=>c);   // sus colores, primero el que manda

 // ---------- El Pokémon ----------
 // El suelo de luz en el que se pone
 function suelo(){if(!P.fase)return;const k=P.fase==='sombra'?Math.min(1,P.t/.6):1,rx=V.R*1.12*k,ry=rx*.27,x0=V.cx,y0=V.cy+V.R*.62+2,T=T_(reparte()[0]||LUZ);if(rx<2)return;
  for(let y=Math.floor(y0-ry);y<=y0+ry;y++)for(let x=Math.floor(x0-rx);x<=x0+rx;x++){const a=(x-x0)/rx,c=(y-y0)/ry,d=Math.sqrt(a*a+c*c),b=BAYER[(y&3)<<2|x&3]/16;if(d<1&&(1-d)*2.6>b){const v=(1-d)*4.4+b*.9;pon(x,y,T[v>3.5?6:v>2.5?5:v>1.5?4:v>.8?3:2])}}}
 const hoja=document.createElement('canvas'),h=hoja.getContext('2d');
 function pokemon(dt){
  if(!P.fase)return;P.t+=dt;const E=o.esc||3,x=V.cx,pie=V.cy+V.R*.62,sale=Math.min(1,P.t/.7),alto=P.fase==='sombra'?Math.round((1-sale)*(1-sale)*14):0;
  g.fillStyle='rgba(20,16,60,.34)';for(let j=-4;j<=4;j++){const m=Math.round(9*E*.62*Math.sqrt(1-j*j/17));g.fillRect(Math.round(x-m),Math.round(pie+j),2*m,1)}
  let F=null,w,a,dx,dy;const tt=P.fase==='sombra'?0:P.t;
  if(P.foto){w=P.foto.width;a=P.foto.height;dx=w/2;dy=a*.86;F={im:P.foto,sx:0,sy:0,fw:w,fh:a};}
  else{const H_=P.a==='Hop'&&P.hop,sp=H_?P.hop:P.s;if(!sp)return;F=SpritesMD.fotograma(sp,H_?'Hop':P.a,0,P.ta,P.a==='Idle');if(!F)return;
   if(F.fin&&P.a!=='Idle'){if(P.a==='Hop'&&P.botes-->0)P.ta=0;else{P.a='Idle';P.ta=0}F=SpritesMD.fotograma(P.a==='Hop'?P.hop:P.s,P.a,0,0,true);if(!F)return}
   if(P.fase!=='sombra')P.ta+=plano?0:dt;w=F.fw;a=F.fh;dx=w/2;dy=a/2+6}   // los sprites tienen los pies unos 6 píxeles por debajo del centro
  hoja.width=w;hoja.height=a;h.drawImage(F.im,F.sx,F.sy,w,a,0,0,w,a);
  const tapa=P.fase==='sombra'?'#120e36':tt<.16&&!plano?'#ffffff':'';if(tapa){h.globalCompositeOperation='source-in';h.fillStyle=tapa;h.fillRect(0,0,w,a);h.globalCompositeOperation='source-over'}
  const e=P.foto?1:E;g.drawImage(hoja,0,0,w,a,Math.round(x-dx*e),Math.round(pie-dy*e+alto),w*e,a*e)}

 // ---------- Cada cuadro ----------
 function mueve(dt){
  const k=1-Math.exp(-dt*4.2);for(const a of['x','y','r'])O[a]+=(D[a]-O[a])*(plano?1:k);
  for(const c of C.values())c.w+=(c.v-c.w)*(1-Math.exp(-dt*3.4));pulso=Math.max(0,pulso-dt*2.6);flash=Math.max(0,flash-dt*1.7);apaga+=((P.fase==='color'?1:0)-apaga)*(1-Math.exp(-dt*3));
  if(espera){q=Math.max(0,Math.min(1,q+(dedo?dt/2.3:-dt/1.1)));const n=Math.floor(q*N+.001);if(n>dada){for(let i=dada;i<n;i++){pulso=Math.min(1,pulso+.4);if(luces[i])aro(luces[i],O.r*1.5,O.r*.7,.35);espera.nota&&espera.nota(i)}}dada=n;if(q>=1){const f=espera.llena;espera=null;flash=plano?0:1;if(f)f()}}
  else if(q>0)q=Math.max(0,q-dt*1.5);
  if(P.fase==='color'&&!plano&&Math.random()<dt*7){const c=reparte();polvo.push({x:V.cx+(Math.random()-.5)*V.R*2.3,y:V.cy+V.R*(.3+Math.random()*.5),vx:0,vy:-9-Math.random()*12,r:0,g:0,c:c[Math.random()*c.length|0]||LUZ,t:0,d:1.6+Math.random(),e:Math.random()<.4})}
  if(dedo&&q>.05&&!plano&&Math.random()<dt*46){const a=Math.random()*Math.PI*2,r=O.r*(2.6+Math.random()*1.6),c=luces[Math.random()*luces.length|0]||LUZ;polvo.push({x:V.cx+Math.cos(a)*r,y:V.cy+Math.sin(a)*r,vx:-Math.cos(a)*r*2.1,vy:-Math.sin(a)*r*2.1,r:.4,g:0,c,t:0,d:.42,e:0})}}
 function dibuja(dt){
  fondo();estrellas();if(V.cx==null){V.cx=O.x;V.cy=O.y;V.R=O.r}
  vueltas(false);esfera();vueltas(true);suelo();suelta(dt);
  if(flash>0)for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)if(trama(x,y,flash*1.25))B[i]=0xffffffff;
  g.putImageData(im,0,0);pokemon(dt)}
 function cuadro(ms){raf=0;if(!vivo)return;if(!cv.isConnected||document.hidden){setTimeout(pide,400);return}if(ms-ant<29){pide();return}const dt=Math.min(.1,(ms-ant)/1000);ant=ms;if(!mide()){setTimeout(pide,200);return}if(!plano)t+=dt*(1+q*1.4);mueve(dt);dibuja(dt);pide()}
 const pide=()=>{if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};

 mide();pide();
 return Object.assign(V,{
  ajusta(n){Object.assign(o,n);mide()},
  sitio(s,ya){D.x=s.x/z;D.y=s.y/z;D.r=s.r/z;if(ya||!D.puesto){D.puesto=true;O.x=D.x;O.y=D.y;O.r=D.r}},
  colores(l){for(const c of C.values())c.v=0;if(!l.length)C.get(LUZ).v=1;for(const[c,p]of l){if(!C.has(c))C.set(c,{rgb:num(c),T:tonos(num(c)),w:0,v:0});C.get(c).v=p}},
  luces(l){luces=[...l]},
  chispa(x,y,c,f){x/=z;y/=z;if(plano){if(f)f();return}
   const n=7;for(let i=0;i<n;i++){const l=(i%2?1:-1)*(10+i*9);vuelan.push({x:x+(Math.random()-.5)*(i?34:0),y:y+(Math.random()-.5)*(i?8:0),a:(x+O.x)/2+l,b:(y+O.y)/2+(Math.random()-.5)*30,t:-i*.022,d:.5+i*.012,c,g:!i,f:i===n-1?()=>{pulso=1;aro(c,O.r,O.r*2.5);if(f)f()}:null})}},
  toca(e){espera=e;if(e)q=0;dada=0;dedo=false},pulsa(b){dedo=b},acaba(){if(espera){q=Math.max(q,.97);dedo=true}},
  async prepara(id){if(P.id===id)return;Object.assign(P,{id,s:null,hop:null,foto:null,fase:'',t:0,ta:0,a:'Idle'});const[h,s]=await Promise.all([SpritesMD.cargar(id,'Hop'),SpritesMD.cargar(id)]);if(P.id!==id)return;P.hop=h&&h.anims.Hop&&h.img.Hop?h:null;P.s=s;
   if(!s)await new Promise(ok=>{const i=new Image();i.onload=()=>{if(P.id===id)P.foto=i;ok()};i.onerror=ok;i.src=SPR+id+'.png'})},   // sin sus sprites: el de la PokéAPI, quieto
  sombra(){P.fase='sombra';P.t=0;q=0;espera=null;luces=[]},
  revela(ya){P.fase='color';P.t=ya||plano?9:0;P.ta=0;P.botes=1;P.a=P.hop&&!ya&&!plano?'Hop':'Idle';luces=[];if(ya||plano)return;pulso=1;const c=reparte();
   for(let i=0;i<64;i++){const a=i/64*Math.PI*2+Math.random()*.1,v=46+Math.random()*120;polvo.push({x:V.cx,y:V.cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.85-14,r:1.7,g:34,c:c[i%c.length]||LUZ,t:-Math.random()*.05,d:.8+Math.random()*.9,e:i%2})}
   for(let i=0;i<3;i++)aro(c[i%c.length]||LUZ,O.r*.6,O.r*(3+i*1.5),.7+i*.25)},
  salta(){if(P.fase==='color'&&P.s){P.a='Attack';P.ta=0}},
  quita(){P.fase='';P.id=0},
  para(){vivo=false;cancelAnimationFrame(raf)}})}
return{vista};
})();
