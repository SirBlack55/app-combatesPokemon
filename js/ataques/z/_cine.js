// ESCENAS Z · motor y herramientas de dibujo de los movimientos Z. Va DESPUÉS de js/ataques/z/_base.js y ANTES de los z-*.js y zx-*.js.
// Mientras dura la escena el combate se para: la cámara, la luz y los dos Pokémon los lleva ella. En el segundo «golpe» el combate sigue,
// llega el daño y el campo se queda roto; la explosión se termina de ver con el combate ya en marcha. Se puede saltar como las demás escenas.
//
//   zEscena('z-fire',{t:'fire', golpe:1.9, dur:3.1, noche:['#3a0d06','#050102'],
//     prepara(e){…}, paso(e,t,dt,h){…}, suelo(e,t){…}, aire(e,t){…}, pant(e,t){…; return true}, impacto(e){…}});
//   · e.o atacante · e.tg rival · e.s = 1 si el rival está a la derecha, -1 si está a la izquierda · e.A / e.B = sitio de cada uno (pies)
//   · paso: mueve cosas. h(1.2) vale true solo en el paso en que se llega a 1.2 s. zCam(e,x,y,zoom,suavidad) mueve la cámara y zCorte() la pone de golpe
//   · suelo: dibujo bajo los Pokémon · aire: encima · pant: plano a pantalla completa (0,0 = centro); si devuelve true tapa el campo
//   · noche: colores del campo oscurecido [centro, borde] · osc: cuánto (0-1) · sep: distancia entre los dos · tras: s que tarda el atacante en poder moverse
//   · final(e): dónde acaba el atacante (si no, en e.A)
let ZC=null;
const zViva=()=>ZC&&ents.includes(ZC)?ZC:(ZC=null);
const zEnt=u=>Math.pow(clamp01(u),3),zSal=u=>1-Math.pow(1-clamp01(u),3),zTr=(t,a,b)=>clamp01((t-a)/(b-a)),zPico=(t,a,s,b)=>t<=a||t>=b?0:t<s?suave((t-a)/(s-a)):1-suave((t-s)/(b-s)),zBot=u=>{u=clamp01(u)-1;return Math.max(0,1+2.7*u*u*u+1.7*u*u)};
const zCen=(m,k)=>m.y-34*(m.dmxK||1)*(k||1)-(m.z||0);   // altura del centro del cuerpo
function zEscena(id,D){D.id=id;CUSTOM[id]={mv:{cu:id,r:999,tk:0},
 fallback:()=>{const G=!/^zx-/.test(id)&&typeof ZT!=='undefined'&&ZT[D.t],X=!G&&typeof ZX!=='undefined'&&Object.values(ZX).find(x=>'zx-'+x.key===id),b={n:G?G[3]:D.n||id,key:G?G[2]:id.slice(3),p:G?175:180,cd:8,c:1,r:999,u:0,t:D.t,cat:D.cat||'spe',acc:0,cu:id,z:1};return X?movZX(b,X):b},
 start(m,tg,p){const e=nuevaFx(id,m,tg,{deco:true,D,p,s:1,pt:[],tz:[],life:99,cam:{x:CAM.x,y:CAM.y,z:CAM.z},co:null,ck:6,fl:0,flc:'#fff',inv:[m.invA,tg.invA]});m.sc={id,t:0,p,tg,z:e};zMarcas(e);if(D.prepara)try{D.prepara(e)}catch(x){console.error(id,x)}
  m.say=0;ZC=e;MEGA_ANIM={m,propia:zPaso,salta:()=>{e.salto=1;e.t=Math.max(e.t,D.golpe)},t:0,dur:D.golpe,tipo:'z'}},
 run(m,dt,s){const e=s.z;return!e||m.dead||(e.libre&&e.t>=D.golpe+(D.tras||.5))},
 eup(e,dt){if(!e.libre)return;zAvanza(e,dt);if(e.t>=D.dur){e.life=0;if(ZC===e)ZC=null}},
 esuelo(e){zProt(e,()=>{const t=e.t,a=(D.osc==null?.9:D.osc)*zTr(t,.02,.36)*(1-zTr(t,D.golpe+(D.luz||.35),D.golpe+(D.luz||.35)+.55));e.osc=a;if(a>0){const N=D.noche||['#111827','#020308'],x=CAM.x,y=CAM.y,r=470/CAM.z,g=cx.createRadialGradient(x,y,20,x,y,r);g.addColorStop(0,N[0]);g.addColorStop(1,N[1]);cx.globalAlpha=a;cx.fillStyle=g;cx.fillRect(-80,-80,AW+160,AH+160);cx.globalAlpha=1}if(D.suelo)D.suelo(e,t)})},
 edraw(e){zProt(e,()=>{const t=e.t;if(D.aire)D.aire(e,t);TRF.dibujaTrozos(e.tz,e.ot);TRF.dibujaPart(e);if(D.encima)D.encima(e,t)})}}}
// Si algo falla dibujando, la escena se acaba sin parar el combate
function zProt(e,f){if(e.roto)return;cx.save();try{f()}catch(x){e.roto=1;console.error(e.D.id,x)}for(let i=0;i<12;i++)cx.restore();cx.save();zVista()}
let _zM=null;
function zVista(){if(_zM)cx.setTransform(_zM)}
// Sitios: a buena distancia y casi en horizontal, para que la escena quepa siempre
function zMarcas(e){const m=e.o,g=e.tg,sep=e.D.sep||270,cabe=q=>{const x=g.x-q*sep;return x>=LIM.x0-15&&x<=LIM.x1+15};let s=g.x>=m.x?1:-1;const d=Math.abs(g.x-m.x);if(!cabe(s)&&d<sep*.9&&cabe(-s))s=-s;
 e.s=s;e.B={x:g.x,y:g.y};e.A0={x:m.x,y:m.y};let x=(g.x>=m.x?1:-1)===s&&d>sep*.9&&d<sep*1.3?m.x:g.x-s*sep;x=Math.max(LIM.x0-15,Math.min(LIM.x1+15,x));e.A={x,y:g.y+Math.max(-40,Math.min(40,m.y-g.y))};
 e.K=g.dmxK||1;e.dA=Math.hypot(x-m.x,e.A.y-m.y);e.M={x:(x+g.x)/2,y:(e.A.y+g.y)/2-30};e.L=Math.abs(g.x-x)}
const zCam=(e,x,y,z,k)=>{e.co={x,y,z:Math.max(1,z/(e.K>1?1+(e.K-1)*.28:1))};if(k)e.ck=k},zCorte=(e,x,y,z)=>{zCam(e,x,y,z);e.cam={...e.co}},zFlash=(e,k,c)=>{e.fl=Math.max(e.fl,TRF.calma?k*.35:k);e.flc=c||'#ffffff'},zTiembla=k=>{shk=Math.max(shk,TRF.calma?k*.25:k)};
// ---- Un paso ----
function zPaso(dt){const A=MEGA_ANIM,e=zViva();if(!e){MEGA_ANIM=null;return}zAvanza(e,dt*TRF_CFG.velocidad);A.t=e.t;zVisual(dt);if(e.t>=e.D.golpe||e.roto)zSuelta(e)}
function zAvanza(e,dt){const t0=e.t,D=e.D,m=e.o,g=e.tg,h=q=>t0<q&&e.t>=q;if(!e.salto||e.libre)e.t+=dt;const t=e.t;
 if(!e.libre){const u=suave(zTr(t,.04,.36));if(t<.4||!e.puesto){m.x=lerp(e.A0.x,e.A.x,u);m.y=lerp(e.A0.y,e.A.y,u);m.z=Math.sin(u*PI)*Math.min(70,e.dA*.32);if(u>=1){e.puesto=1;m.z=0}}g.x=e.B.x;g.y=e.B.y;m.ph=(m.ph||0)+dt*3;g.ph=(g.ph||0)+dt*3;m.a=e.s>0?0:PI;g.a=e.s>0?PI:0;m.flash=g.flash=0;if(t0===0&&!e.co)zCam(e,e.A.x,e.A.y-40,1.9)}
 try{if(D.paso)D.paso(e,t,dt,h)}catch(x){e.roto=1;console.error(D.id,x)}
 TRF.pasoPart(e,dt);if(e.tz.length){TRF.pasoTrozos(e.tz,dt,e.gtz==null?500:e.gtz);e.tz=e.tz.filter(q=>q.l>0)}
 if(e.co){const k=1-Math.exp(-dt*e.ck),C=e.cam;C.x+=(e.co.x-C.x)*k;C.y+=(e.co.y-C.y)*k;C.z+=(e.co.z-C.z)*k;if(!isFinite(C.x+C.y+C.z)){e.cam={x:AW/2,y:AH/2,z:1};e.co=null}}e.fl=Math.max(0,e.fl-dt*(e.libre?5.5:4))}
// Con el combate parado, las partículas, el humo y los escombros se siguen moviendo
function zVisual(dt){for(const p of ps){p.l-=dt;if(p.gy)p.vy+=p.gy*dt;if(p.vr)p.r+=p.vr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy*=.96}ps=ps.filter(p=>p.l>0);for(const r of rg)r.l-=dt;rg=rg.filter(r=>r.l>0);fxPaso(dt);if(typeof Terreno!=='undefined')Terreno.paso(dt);shk=Math.max(0,shk-dt*25);sfl=Math.max(0,sfl-dt*1.5);cz=Math.max(0,cz-dt*.4);dim=Math.max(0,dim-dt)}
// El golpe: vuelve el combate
function zSuelta(e){const m=e.o,g=e.tg,D=e.D,p=e.p;MEGA_ANIM=null;e.libre=1;e.t=Math.max(e.t,D.golpe);const F=D.final&&!e.roto?D.final(e):e.A;m.x=Math.max(LIM.x0-20,Math.min(LIM.x1+20,F.x));m.y=Math.max(LIM.y0,Math.min(LIM.y1,F.y));
 for(const q of[m,g]){q.z=0;q.tilt=0;q.sqz=0;q.embiste=false;q._zoc=0;q._zf=null}[m.invA,g.invA]=e.inv;g.x=e.B.x;g.y=e.B.y;m.a=Math.atan2(g.y-m.y,g.x-m.x);
 if(e.salto){e.tz=[];e.pt=[];zCam(e,e.B.x,e.B.y-30,1.15,9)}
 try{if(D.impacto)D.impacto(e,e.B.x,e.B.y)}catch(x){console.error(D.id,x)}
 if(!p.zSt&&g&&!g.dead){hit(g,p.p,p.t,m,{cat:p.cat,f:true,fx:p.fx});zTiembla(18)}
 if(p.zEf&&!m.dead)p.zEf(m,g);if(typeof ui==='function')ui()}
// ---- Enganches (los llama js/transformaciones/_escena.js, cuando ya existe todo lo demás) ----
function zMotor(){
 {const c0=camActualiza;camActualiza=function(){const e=zViva();if(e&&e.co&&(!e.libre||e.t<e.D.golpe+(e.D.camFin==null?.7:e.D.camFin))){CAM.ult=performance.now();CAM.x=e.cam.x;CAM.y=e.cam.y;CAM.z=e.cam.z;camLimita();return}c0()}}
 {const c0=camAplica;camAplica=function(){c0();_zM=cx.getTransform()}}
 // sin barras de vida ni los demás Pokémon mientras está parado
 {const f0=fxCapa;fxCapa=function(k){f0(k);const e=zViva();if(k==='aire'&&e&&!e.libre&&!e._mons){e._mons=mons;mons=[]}}}
 {const d0=drawM;drawM=function(m){const e=zViva();if(!e||e.libre&&!(m!==e.o&&m!==e.tg&&e.osc>.25))return d0(m);if(m!==e.o&&m!==e.tg)return;if(m._zoc||m.hide)return;
  cx.save();cx.translate(m.x,m.y);if(m.invA!=null)cx.globalAlpha=m.invA;const z=Math.max(.25,1-(m.z||0)/300);cx.fillStyle=`rgba(0,0,0,${.4*z})`;cx.beginPath();cx.ellipse(2,9,24*z*(m.dmxK||1),11*z*(m.dmxK||1),0,0,7);cx.fill();if(m._zf)m._zf(m);drawApi(m);cx.restore()}}
 {const d0=draw;draw=function(){const e=zViva();if(!e)return d0();const n=performance.now(),q=n-(e._p||n);e._p=n;if(q<200){e._m=(e._m||16)*.9+q*.1;e.lento=e._m>30}
  let tapa=0;const bk=ESP_CFG.bloomK;ESP_CFG.bloomK=bk*lerp(1,e.D.brillo==null?.42:e.D.brillo,clamp01((e.osc||0)*1.2));try{d0()}finally{ESP_CFG.bloomK=bk;if(e._mons){mons=e._mons;e._mons=null}}
  cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.filter='none';
  if(e.D.pant&&!e.roto){cx.save();const s=shk;cx.translate(W/2+(s?R(-s,s):0),H/2+(s?R(-s,s):0));_zM=cx.getTransform();zProt(e,()=>{tapa=e.D.pant(e,e.t)});cx.restore();if(tapa&&!e.lento)TRF.brilloGeneral(typeof tapa==='number'?tapa:.3);if(tapa)pxPlano(e.D.max?'max':'z');cx.setTransform(sc,0,0,sc,0,0);if(e.D.letras&&!e.roto){cx.save();e.D.letras(e,e.t);cx.restore()}}
  if(e.fl>0){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,e.fl)*.85;cx.fillStyle=e.flc;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';cx.globalAlpha=Math.max(0,e.fl-.35);cx.fillRect(0,0,W,H);cx.globalAlpha=1}
  const b=30*zSal(zTr(e.t,.02,.3))*(1-zEnt(zTr(e.t,e.D.golpe+.12,e.D.golpe+.45)));if(b>.3){cx.fillStyle='#000';cx.fillRect(0,0,W,b);cx.fillRect(0,H-b,W,b)}cx.restore()}}
}

// =====================================================  HERRAMIENTAS DE DIBUJO  =====================================================
const zAz=s=>{let a=(s*2654435761>>>0)||7;return(p,q)=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;const u=a/4294967296;return p==null?u:p+u*(q-p)}};   // azar repetible
const zRgba=(c,a)=>TRF.rgba(c,a),zHex=(a,b,u)=>{const p=TRF.rgb(a),q=TRF.rgb(b);return'#'+[0,1,2].map(i=>Math.round(lerp(p[i],q[i],u)).toString(16).padStart(2,'0')).join('')};   // mezcla de dos colores
// ---- Texturas que se repiten sin costuras: 'nube' (algodón), 'vena' (filamentos: fuego, plasma), 'celda' (burbujas), 'borde' (grietas de lava, escamas) ----
const ZN=128,_zn={},_zt=new Map();
function zRuido(k){if(_zn[k])return _zn[k];const n=ZN,F=new Float32Array(n*n),az=zAz(k.charCodeAt(0)*31+k.length);
 if(k==='nube'||k==='vena'){let am=.55;for(let o=0,f=4;o<4;o++,f*=2,am*=.52){const G=Array.from({length:f*f},()=>az()),e=n/f;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/e,Y=y/e,i=X|0,j=Y|0,u=suave(X-i),v=suave(Y-j),q=(a,b)=>G[(a%f)+(b%f)*f],z=lerp(lerp(q(i,j),q(i+1,j),u),lerp(q(i,j+1),q(i+1,j+1),u),v);F[x+y*n]+=am*(k==='vena'?1-Math.abs(z*2-1)*1.7:z)}}}
 else{const f=6,e=n/f,P=Array.from({length:f*f},()=>[az(.1,.9),az(.1,.9)]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/e,Y=y/e,i=X|0,j=Y|0;let a=9,b=9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const c=P[(i+p+f)%f+((j+q+f)%f)*f],d=Math.hypot(i+p+c[0]-X,j+q+c[1]-Y);if(d<a){b=a;a=d}else if(d<b)b=d}F[x+y*n]=k==='celda'?a:b-a}}
 let m=1e9,M=-1e9;for(const v of F){if(v<m)m=v;if(v>M)M=v}for(let i=0;i<F.length;i++)F[i]=(F[i]-m)/(M-m);return _zn[k]=F}
// P = [[nivel 0-1, color, alfa], …]
function zTex(k,P){const id=k+P.join();let L=_zt.get(id);if(L)return L;const F=zRuido(k),n=ZN;L=TRF.lienzo(n,n);const g=L.getContext('2d'),I=g.createImageData(n,n),d=I.data,Q=P.map(p=>[p[0],TRF.rgb(p[1]),p[2]==null?1:p[2]]);
 for(let i=0;i<n*n;i++){const v=F[i];let j=0;while(j<Q.length-2&&v>Q[j+1][0])j++;const a=Q[j],b=Q[j+1],u=clamp01((v-a[0])/(b[0]-a[0]||1));d[i*4]=lerp(a[1][0],b[1][0],u);d[i*4+1]=lerp(a[1][1],b[1][1],u);d[i*4+2]=lerp(a[1][2],b[1][2],u);d[i*4+3]=255*lerp(a[2],b[2],u)}g.putImageData(I,0,0);L._k='ztex'+id;_zt.set(id,L);return L}
const zPat=T=>T._p||(T._p=cx.createPattern(T,'repeat'));
// Rellena la zona ya recortada con una textura que se desliza. k = tamaño · vx,vy = velocidad
function zTeje(T,x0,y0,w,h,k,ox,oy,a,md){if(a<=0)return;cx.save();cx.globalCompositeOperation=md||'lighter';cx.globalAlpha*=a;cx.translate(ox,oy);cx.scale(k,k);cx.fillStyle=zPat(T);cx.fillRect((x0-ox)/k,(y0-oy)/k,w/k,h/k);cx.restore()}
// ---- Bola de energía con volumen. o: {base:[centro…borde], tex:[[textura,tamaño,vx,vy,alfa,modo]…], limbo:'color del borde', filo:color, halo:color, ha, hr, luz:color del centro, la, a} ----
function zBola(x,y,r,o,t){if(r<1)return;cx.save();cx.translate(x,y);const A=o.a==null?1:o.a;cx.globalAlpha=A;if(o.halo){glow(0,0,r*(o.hr||2.2),o.halo,(o.ha==null?.7:o.ha)*A)}
 cx.save();cx.beginPath();cx.arc(0,0,r,0,7);cx.clip();let g=cx.createRadialGradient(-r*.18,-r*.22,r*.04,0,0,r*1.02);o.base.forEach((c,i)=>g.addColorStop(i/(o.base.length-1),c));cx.fillStyle=g;cx.fillRect(-r,-r,r*2,r*2);
 for(const[T,k,vx,vy,a,md]of o.tex||[])zTeje(T,-r,-r,r*2,r*2,k*r/64,t*vx,t*vy,a,md);
 if(o.limbo){g=cx.createRadialGradient(0,0,r*.5,0,0,r);g.addColorStop(0,zRgba(o.limbo,0));g.addColorStop(.75,zRgba(o.limbo,.45));g.addColorStop(1,zRgba(o.limbo,.95));cx.fillStyle=g;cx.fillRect(-r,-r,r*2,r*2)}
 if(o.luz){g=cx.createRadialGradient(-r*.1,-r*.12,0,-r*.1,-r*.12,r*(o.lr||.7));g.addColorStop(0,zRgba(o.luz,o.la==null?.9:o.la));g.addColorStop(1,zRgba(o.luz,0));cx.globalCompositeOperation='lighter';cx.fillStyle=g;cx.fillRect(-r,-r,r*2,r*2)}cx.restore();
 if(o.filo){cx.globalCompositeOperation='lighter';cx.strokeStyle=o.filo;for(const[w,a]of[[r*.12,.35],[Math.max(1.4,r*.035),.95]]){cx.globalAlpha=a*A;cx.lineWidth=w;cx.beginPath();cx.arc(0,0,r-w*.3,0,7);cx.stroke()}}cx.restore()}
// Lenguas de fuego (o de energía) alrededor de un punto. C = colores de fuera a dentro · o: {amp, cola, ang (hacia dónde va la cola), a, al:[alfas], md, paso, w (cuántas lenguas)}
function zFlama(x,y,r,t,C,o){o=o||{};const w=o.w||15,co=o.cola||0,am=o.amp==null?.5:o.amp,ta=o.ang||0;cx.save();cx.translate(x,y);cx.globalCompositeOperation=o.md||'source-over';C.forEach((c,i)=>{const k=1-i*(o.paso||.15),b=r*k,ro=t*(i%2?-.9:.7)+i*.8;
  const g=cx.createRadialGradient(0,0,b*.5,0,0,b*(1+am+co));g.addColorStop(0,c);g.addColorStop(co?.4:.6,c);g.addColorStop(1,zRgba(c,0));cx.globalAlpha=(o.a==null?1:o.a)*(o.al?o.al[i]:.95);cx.fillStyle=g;cx.beginPath();
  const J=j=>ro+(j+.32*Math.sin(j*7.3+i*2))/w*PI*2;for(let j=0;j<w;j++){const a0=J(j),a1=j===w-1?J(0)+PI*2:J(j+1),m=(a0+a1)/2,q=co?Math.pow(Math.max(0,Math.cos(m-ta)),2.4):0,f=(t*(1.9+j%3*.5)+j*.618+i*.31)%1,l=am*(.35+.65*Math.sin(f*PI))*(1+.35*Math.sin(j*5.1))+co*q*(.75+.3*Math.sin(t*23+j*2.3+i)),L=b*(1+l),d=co?Math.sin(ta-m)*q*.55:.16*Math.sin(t*6+j),z=m+d,p=(a,v)=>[Math.cos(a)*v,Math.sin(a)*v];
   const A=p(a0,b),c1=p(lerp(a0,z,.3),b*(1+l*.62)),B=p(z,L),c2=p(lerp(a1,z,.3),b*(1+l*.42)),D=p(a1,b);if(!j)cx.moveTo(A[0],A[1]);cx.quadraticCurveTo(c1[0],c1[1],B[0],B[1]);cx.quadraticCurveTo(c2[0],c2[1],D[0],D[1])}
  cx.closePath();cx.fill()});cx.restore()}
// ---- Rayo grueso con cuerpo, filamentos que corren y boca. C = [borde, medio, centro] · o: {a, T, v, onda, tk} ----
function zHaz(x1,y1,x2,y2,w,C,t,o){o=o||{};const L=Math.hypot(x2-x1,y2-y1),A=o.a==null?1:o.a;if(L<3||w<=0||A<=0)return;cx.save();cx.translate(x1,y1);cx.rotate(Math.atan2(y2-y1,x2-x1));
 cx.globalCompositeOperation='lighter';const g=cx.createLinearGradient(0,-w*2.1,0,w*2.1);g.addColorStop(0,zRgba(C[0],0));g.addColorStop(.32,zRgba(C[0],.4));g.addColorStop(.5,zRgba(C[0],.75));g.addColorStop(.68,zRgba(C[0],.4));g.addColorStop(1,zRgba(C[0],0));cx.globalAlpha=A;cx.fillStyle=g;cx.fillRect(0,-w*2.1,L,w*4.2);
 cx.globalCompositeOperation='source-over';const on=o.onda==null?.1:o.onda,borde=(k,i,s)=>-k*w*(Math.min(1,.35+s/(w*1.6)))*(1+on*Math.sin(s*.055-t*38+i*2)+on*.7*Math.sin(s*.13-t*61+i)),pinta=(k,i)=>{cx.beginPath();for(let s=0;s<=L;s+=9)cx.lineTo(s,borde(k,i,s));cx.lineTo(L,borde(k,i,L));for(let s=L;s>=0;s-=9)cx.lineTo(s,-borde(k,i+3,s));cx.closePath()};
 [[1,.95],[.72,.95],[.38,1]].forEach(([k,a],i)=>{cx.globalAlpha=a*A;cx.fillStyle=C[i];pinta(k,i);cx.fill();if(o.T&&i<2){cx.save();cx.clip();zTeje(o.T,0,-w,L,w*2,(o.tk||1)*w/40,t*(o.v||900),i*31,.85,'lighter');cx.restore()}});
 cx.restore();glow(x1,y1,w*2.3,C[1],A);glow(x2,y2,w*2.6,C[1],A)}
// ---- Cúpula de energía apoyada en el suelo. C = [centro, medio, borde] · o: {T, tk, v, filo, k altura} ----
function zDomo(x,y,r,C,a,t,o){if(a<=0||r<2)return;o=o||{};const k=o.k||1;cx.save();cx.translate(x,y);const forma=()=>{cx.beginPath();cx.ellipse(0,0,r,r*k,0,PI,PI*2);cx.ellipse(0,0,r,r*.42,0,0,PI);cx.closePath()};
 cx.globalAlpha=a;forma();const g=cx.createRadialGradient(0,-r*.3*k,r*.05,0,-r*.18*k,r*1.08);g.addColorStop(0,C[0]);g.addColorStop(.5,C[1]);g.addColorStop(1,C[2]);cx.fillStyle=g;cx.fill();
 if(o.T){cx.save();cx.clip();zTeje(o.T,-r,-r*k,r*2,r*(k+.45),(o.tk||1)*r/64,t*20,-t*(o.v||120),.8*a,o.md||'lighter');cx.restore()}
 cx.globalCompositeOperation='lighter';cx.strokeStyle=o.filo||'#ffffff';for(const[w,q]of[[r*.09,.28],[Math.max(1.5,r*.02),.9]]){cx.globalAlpha=q*a;cx.lineWidth=w;cx.beginPath();cx.ellipse(0,0,r,r*k,0,PI,PI*2);cx.stroke()}cx.restore();
 cx.save();cx.translate(x,y);cx.scale(1,.42);glow(0,0,r*1.5,C[2],.7*a);cx.restore()}
// ---- Columna de luz que sube del suelo. C = [borde, medio] · o: {n rayitas, centro} ----
function zPilar(x,y,w,h,C,a,t,o){if(a<=0||w<=0)return;o=o||{};cx.save();cx.translate(x,y);cx.globalCompositeOperation='lighter';for(const[k,c,q]of[[1.9,C[0],.4],[1,C[0],.75],[.62,C[1],.85],[.26,o.centro||'#ffffff',1]]){const W2=w*k,g=cx.createLinearGradient(-W2/2,0,W2/2,0);g.addColorStop(0,zRgba(c,0));g.addColorStop(.3,zRgba(c,.65));g.addColorStop(.5,zRgba(c,1));g.addColorStop(.7,zRgba(c,.65));g.addColorStop(1,zRgba(c,0));cx.fillStyle=g;if(h>430){cx.globalAlpha=q*a;cx.fillRect(-W2/2,-h,W2,h)}else for(let i=0;i<9;i++){cx.globalAlpha=q*a*(1-Math.pow(i/9,1.6));cx.fillRect(-W2/2,-h*(i+1)/9,W2,h/9)}cx.globalAlpha=q*a;cx.beginPath();cx.ellipse(0,0,W2/2,W2*.17,0,0,PI);cx.fill()}
 cx.fillStyle='#fff';for(let i=0;i<(o.n==null?16:o.n);i++){const s=(i*.618+t*(1.6+i%5*.35))%1,X=Math.sin(i*2.4)*w*.55,l=h*(.05+.09*(i%3));cx.globalAlpha=a*.7*Math.sin(s*PI);cx.fillRect(X-.9,-h*s-l,1.8,l)}cx.restore();
 cx.save();cx.translate(x,y);cx.scale(1,.4);glow(0,0,w*1.7,C[0],.8*a);cx.restore()}
// ---- Grietas de luz en el suelo ----
function zGrietas(n,l,rnd){const q=rnd||R;return Array.from({length:n},(_,i)=>{let a=i/n*PI*2+q(-.3,.3),x=0,y=0,d=0;const P=[[0,0]],L=l*q(.65,1.3);while(d<L){const s=q(9,20);d+=s;a+=q(-.55,.55);x+=Math.cos(a)*s;y+=Math.sin(a)*s;P.push([x,y*.5])}return P})}
function zPonGrietas(G,x,y,u,C,a,w){if(!G||u<=0||a<=0)return;cx.save();cx.translate(x,y);cx.lineCap='round';for(const[k,c,q,m]of[[3.4,C[0],.28,'lighter'],[1.5,C[2]||'#0a0205',1,'source-over'],[.62,C[1],1,'lighter']]){cx.globalCompositeOperation=m;cx.globalAlpha=q*a;cx.strokeStyle=c;for(const P of G){const n=(P.length-1)*zSal(u);for(let i=0;i<n;i++){const v=Math.min(1,n-i);cx.lineWidth=(w||5)*k*(1-i/P.length*.8);cx.beginPath();cx.moveTo(P[i][0],P[i][1]);cx.lineTo(lerp(P[i][0],P[i+1][0],v),lerp(P[i][1],P[i+1][1],v));cx.stroke()}}}cx.restore()}
// ---- Humo con volumen: C = [sombra, medio, luz] ----
const zNube=(x,y,w,i,C,a)=>{if(a<=0||w<=1)return;cx.globalAlpha=clamp01(a);cx.drawImage(TRF.dmx.nube(C,i),x-w/2,y-w*.31,w,w*.6)};
// Muro de polvo que corre por el suelo en círculo · u 0-1 · s = tamaño de cada nube · r0 = radio con el que nace
function zPolvo(x,y,R0,u,C,a,n,s,r0){if(u<=0||u>=1)return;n=n||26;s=s||110;const A=(a==null?.85:a)*Math.min(1,u*8)*(1-u*u*u),L=[];cx.save();for(let i=0;i<n;i++){const b=i/n*PI*2+i*.13,q=lerp(r0||0,R0,zSal(u))*(.93+.1*Math.sin(i*2.7));L.push([x+Math.cos(b)*q,y+Math.sin(b)*q*.45,i])}L.sort((p,q)=>p[1]-q[1]);
 const T=humoSpr(C[0]);for(const[X,Y,i]of L){const w=s*(.6+.65*u);cx.globalAlpha=A*.55;cx.drawImage(T,X-w*.75,Y-w*.4,w*1.5,w*.8)}
 for(const[X,Y,i]of L)zNube(X,Y-s*.14*(1+u),s*(.7+.6*u)*(.85+.3*Math.sin(i*1.9)),i,C,A*.92);cx.restore()}
// Hongo de una explosión: tallo que sube y cabeza que se enrolla. C = humo · L = color de la luz de dentro · u en segundos desde el golpe
function zHongo(x,y,u,k,C,L,a){if(u<=0||a<=0)return;const s=zSal(u/1.1),H=150*k*s,ab=clamp01(u/.12)*a;cx.save();for(let i=0;i<7;i++){const v=i/7;zNube(x+Math.sin(i*2+u*2)*7*k,y-H*v*.85,(64-22*Math.sin(v*PI))*k*(.6+.5*s),i,C,.9*ab)}
 for(let i=0;i<15;i++){const b=i/15*PI*2+u*.7,z=Math.sin(b),q=(34+34*s)*k;if(z<0)zNube(x+Math.cos(b)*q,y-H+z*q*.3-6*k,(72+30*s)*k*.9,i,C,.95*ab)}
 glow(x,y-H*.96,(80+30*s)*k,L,.75*ab*(1-zTr(u,.35,1.2)));
 for(let i=0;i<15;i++){const b=i/15*PI*2+u*.7,z=Math.sin(b),q=(34+34*s)*k;if(z>=0)zNube(x+Math.cos(b)*q,y-H+z*q*.3-10*k,(72+30*s)*k,i,C,.95*ab)}cx.restore()}
// ---- Estallido de púas (golpe de cómic) ----
function zPua(x,y,r,n,c,a,sem,k,r0){if(a<=0||r<=0)return;const z=zAz(sem||3);cx.save();cx.translate(x,y);cx.scale(1,k||1);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();for(let i=0;i<n*2;i++){const b=i/n*PI+z(-.05,.05),q=i%2?r*(r0||.42)*z(.85,1.15):r*z(.62,1.12);cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill();cx.restore()}
// Fotograma de impacto a todo color: fondo liso, púas y las dos siluetas. C = [fondo, púas, atacante, rival]
function zFrame(e,x,y,C,sem){const v=460/CAM.z;cx.save();cx.fillStyle=C[0];cx.globalAlpha=1;cx.fillRect(CAM.x-v,CAM.y-v,v*2,v*2);zPua(x,y,v*1.25,26,C[1],1,sem||5,.8,.3);for(const[m,c]of[[e.tg,C[3]],[e.o,C[2]]])if(c&&!m._zoc)zSil(m,m.x,zCen(m),86*(m.dmxK||1),c);cx.restore()}
// ---- Sprites ----
const zImg=m=>m.naturalWidth!=null?m:TRF.imgDe(m);   // vale un Pokémon o una imagen suelta
const zIm=m=>{if(m.naturalWidth!=null)return m;const im=TRF.imgDe(m);return im&&m.teraOn&&typeof spriteTera==='function'?spriteTera(im,m.teraOn)||im:im};
// (x,y) = centro del cuerpo · h = tamaño del cuadro (86 = como en el campo) · o: {mira 1 derecha/-1 izquierda, rot, a, luz:[color,alfa], borde:[color,grosor,alfa], ex, ey, solo:color (solo silueta), md}
function zSpr(m,x,y,h,o){const im=zIm(m);if(!TRF.listo(im))return;o=o||{};const M=TRF.medidas(zImg(m)),X=(M.x0+M.x1)/2,Y=(M.y0+M.y1)/2;cx.save();cx.translate(x,y);if(o.rot)cx.rotate(o.rot);cx.scale(((o.mira==null?1:o.mira)>0?-1:1)*(o.ex||1),o.ey||1);if(o.md)cx.globalCompositeOperation=o.md;const a=o.a==null?1:o.a,px=-h*X,py=-h*Y;cx.imageSmoothingEnabled=(im.naturalWidth||im.width)>200;
 if(o.borde){const[c,w,q]=o.borde,s=TRF.silueta(im,c);cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=a*q*.42;for(let i=0;i<8;i++)cx.drawImage(s,px+Math.cos(i*PI/4)*w,py+Math.sin(i*PI/4)*w,h,h);cx.restore()}
 cx.globalAlpha=a;cx.drawImage(o.solo?TRF.silueta(im,o.solo):im,px,py,h,h);if(o.luz&&o.luz[1]>0){cx.globalAlpha=a*clamp01(o.luz[1]);cx.drawImage(TRF.silueta(im,o.luz[0]),px,py,h,h)}cx.restore()}
const zSil=(m,x,y,h,c,a,mira,rot)=>zSpr(m,x,y,h,{solo:c,a,mira:mira==null?(Math.cos(m.a)>=0?1:-1):mira,rot});
// ---- Planos a pantalla completa (0,0 = centro) ----
function zFondoP(C,y0,y1){const g=cx.createLinearGradient(0,y0==null?-230:y0,0,y1==null?230:y1);C.forEach((c,i)=>g.addColorStop(i/(C.length-1),c));cx.fillStyle=g;cx.fillRect(-460,-260,920,520)}
// Rayas de velocidad en una dirección, distintas en cada fotograma
function zVeloc(an,c,n,a,o){if(a<=0)return;o=o||{};cx.save();cx.rotate(an);cx.fillStyle=c;for(let i=0;i<n;i++){const y=R(-1,1)*(o.h||270),l=R(90,430)*(o.l||1),x=R(-520,420),w=R(.6,3.2)*(o.w||1);if(o.hueco&&Math.abs(y)<o.hueco)continue;cx.globalAlpha=a*R(.25,.95);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+l*.7,y-w);cx.lineTo(x+l,y);cx.lineTo(x+l*.7,y+w);cx.fill()}cx.restore()}
// El campo de verdad visto desde el aire: (X,Y) del campo queda en el centro de la pantalla, a escala z
function zCampo(X,Y,z,rot,a){cx.save();cx.globalAlpha=a==null?1:a;if(rot)cx.rotate(rot);cx.scale(z,z);cx.translate(-X,-Y);cx.fillStyle=Campos.act.f;cx.fillRect(-3000,-3000,6800,6500);if(BG.complete&&BG.naturalWidth)cx.drawImage(BG,0,0,AW,AH);if(typeof Terreno!=='undefined')Terreno.dibuja();cx.restore()}
// Copia de lo que se ve ahora mismo (para romper la pantalla como un cristal)
let _zfoto=null;function zFoto(){if(!_zfoto)_zfoto=TRF.lienzo(cv.width,cv.height);if(_zfoto.width!==cv.width||_zfoto.height!==cv.height){_zfoto.width=cv.width;_zfoto.height=cv.height}const g=_zfoto.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(cv,0,0);return _zfoto}
// ---- El campo queda roto ----
function zRompe(x,y,t,k,n,L){if(typeof Terreno==='undefined')return;Terreno.impacto(x,y,t,k||2.4);for(let i=0;i<(n||0);i++)Terreno.grieta(x,y,i/n*PI*2+R(-.3,.3),(L||120)*R(.7,1.3))}
const zAnillo=(x,y,r,u,c,w,k)=>TRF.ondaC(x,y,r,u,c,w||14,k==null?.45:k);
// Trozos que saltan en 3D (en el campo): zTrozos(e,x,y,n,colores,{v,s:[mín,máx],up,borde})
function zTrozos(e,x,y,n,C,o){o=o||{};const v=o.v||320,S=o.s||[4,14];e.ot=e.ot||{opaco:o.opaco||.95,borde:o.borde===0?0:1};e.tz.push(...TRF.trozos(e.lento?n>>1:n,i=>{const a=R(0,7),q=R(.3,1)*v;return{x:x+Math.cos(a)*(o.r||8),y:y+Math.sin(a)*(o.r||8)*.5,z:0,vx:Math.cos(a)*q,vy:Math.sin(a)*q*.5-R(.2,1)*(o.up==null?300:o.up),vz:R(-60,o.vz==null?160:o.vz),s:R(S[0],S[1]),c:C[i%C.length],cb:o.cb,l:R(.7,1.5)*(o.l||1)}},o.lados))}
// Partículas en estallido: zChispa(e,x,y,n,colores,{v,k,s,l,g,up})
function zChispa(e,x,y,n,C,o){o=o||{};for(let i=0;i<n;i++){const a=o.an==null?R(0,7):o.an+R(-1,1)*(o.ab==null?.4:o.ab),v=R(.25,1)*(o.v||300);TRF.part(e,{k:o.k||(i%3?'r':'p'),x:x+R(-1,1)*(o.r||4),y:y+R(-1,1)*(o.r||4),vx:Math.cos(a)*v,vy:Math.sin(a)*v*(o.ky||1)-(o.up||0),g:o.g,fr:o.fr==null?.2:o.fr,l:R(.5,1)*(o.l||.8),c:C[i%C.length],s:R(.6,1.3)*(o.s||3.5)})}}
// Lo que entra hacia un punto (carga)
function zChupa(e,x,y,n,C,o){o=o||{};for(let i=0;i<n;i++){const a=R(0,7),r=R(o.r0||60,o.r||170);TRF.part(e,{k:o.k||'r',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*(o.ky||.8),vx:-Math.cos(a)*r*(o.v||2.8),vy:-Math.sin(a)*r*(o.ky||.8)*(o.v||2.8),l:R(.22,.36),c:C[Math.floor(R(0,C.length))],s:R(1.6,3.4)*(o.s||1)})}}
// Llamas de aura que suben desde los pies
const zAura=(x,y,w,h,t,C,a,n)=>TRF.dmx.llamas(x,y,w,h,t,{c:C},a,n||12);
// Fondo a pantalla completa con rayas y viñeta para los planos de carrera: el campo corre por debajo, movido
function zCarrera(e,X,Y,z,tinte,a){for(let i=0;i<5;i++)zCampo(X-e.s*i*7,Y,z,0,i?.42:1);cx.globalAlpha=a;cx.fillStyle=tinte;cx.fillRect(-460,-260,920,520);cx.globalAlpha=1}
// Peñasco tallado en facetas (se pinta una vez). C = [sombra, medio, luz]
const _zp=new Map();
function zPenon(sem,C){const k=sem+C.join();let L=_zp.get(k);if(L)return L;const n=320,z=zAz(sem*13+5),R0=n*.47;L=TRF.lienzo(n,n);const g=L.getContext('2d'),A=[],B=[],D=[];g.translate(n/2,n/2);g.lineJoin='round';
 for(let i=0;i<14;i++){const a=i/14*PI*2+z(-.13,.13),r=R0*z(.82,1);A.push([Math.cos(a)*r,Math.sin(a)*r*.96,0])}for(let i=0;i<9;i++){const a=i/9*PI*2+z(-.2,.2),r=R0*z(.52,.7);B.push([Math.cos(a)*r,Math.sin(a)*r,R0*z(.5,.72)])}for(let i=0;i<4;i++){const a=i/4*PI*2+z(-.4,.4),r=R0*z(.14,.32);D.push([Math.cos(a)*r,Math.sin(a)*r,R0*z(.78,1)])}
 const cara=(p,q,s)=>{const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[s[0]-p[0],s[1]-p[1],s[2]-p[2]];let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...N)||1;N=N.map(x=>x/l*(N[2]<0?-1:1));const w=clamp01(.42+N[0]*-.42+N[1]*-.55+N[2]*.12+z(-.07,.07));g.fillStyle=w<.5?TRF.mez(C[0],C[1],w*2):TRF.mez(C[1],C[2],(w-.5)*2);g.strokeStyle=g.fillStyle;g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.lineTo(s[0],s[1]);g.closePath();g.fill();g.stroke()};
 const une=(P,Q)=>{let i=0,j=0;const an=p=>Math.atan2(p[1],p[0]),T=[];while(i<P.length||j<Q.length){const p=P[i%P.length],q=Q[j%Q.length],u=i/P.length,v=j/Q.length;if((u<=v&&i<P.length)||j>=Q.length){cara(p,P[(i+1)%P.length],q);i++}else{cara(q,Q[(j+1)%Q.length],p);j++}}};une(A,B);une(B,D);cara(D[0],D[1],D[2]);cara(D[0],D[2],D[3]);
 g.save();g.beginPath();A.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.clip();g.globalAlpha=.4;g.globalCompositeOperation='overlay';g.drawImage(zTex('nube',[[0,'#000000',.9],[.5,'#808080',.1],[1,'#ffffff',.9]]),-n/2,-n/2,n,n);g.restore();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;for(let i=0;i<5;i++){let x=z(-R0*.6,R0*.6),y=z(-R0*.6,R0*.6),a=z(0,7);g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){a+=z(-.7,.7);x+=Math.cos(a)*18;y+=Math.sin(a)*18;g.lineTo(x,y)}g.stroke()}
 g.strokeStyle=C[0];g.lineWidth=7;g.beginPath();A.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.stroke();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=2.5;g.beginPath();A.filter((p,i)=>p[0]+p[1]<R0*.1).forEach((p,i)=>i?g.lineTo(p[0]*.97,p[1]*.97):g.moveTo(p[0]*.97,p[1]*.97));g.stroke();L._k='penon'+k;_zp.set(k,L);return L}
function zPonPenon(x,y,r,rot,sem,C,a){if(r<=0)return;const S=zPenon(sem,C);cx.save();cx.globalAlpha=a==null?1:clamp01(a);cx.translate(x,y);cx.rotate(rot);cx.imageSmoothingEnabled=true;const k=r/150*160;cx.drawImage(S,-k,-k,k*2,k*2);cx.restore()}
// Mano espectral que sale del suelo · (x,y) = base · h = alto · cie = 0 abierta, 1 cerrada · C = [relleno, borde]
function zMano(x,y,h,rot,cie,C,a,t){if(h<4||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=a;cx.lineCap='round';cx.lineJoin='round';const u=h/100,on=Math.sin(t*3+x)*4*u,palma=[on,-62*u],D=[[-1.05,.82],[-.42,1],[.12,1.04],[.62,.92],[1.35,.62]];
 for(const[ex,c]of[[5.5*u,C[1]],[0,C[0]]]){cx.strokeStyle=cx.fillStyle=c;cx.beginPath();cx.moveTo(-17*u-ex*.5,2*u);cx.quadraticCurveTo(-12*u+on*.5-ex*.4,-32*u,palma[0]-11*u-ex*.4,palma[1]);cx.lineTo(palma[0]+11*u+ex*.4,palma[1]);cx.quadraticCurveTo(12*u+on*.5+ex*.4,-32*u,17*u+ex*.5,2*u);cx.fill();cx.beginPath();cx.ellipse(palma[0],palma[1]-4*u,15.5*u+ex*.5,14*u+ex*.5,0,0,7);cx.fill();
  for(const[b,l]of D){const L=34*u*l,b1=b*(1-cie*.45),x1=palma[0]+Math.sin(b*.62)*15*u,y1=palma[1]-8*u-Math.cos(b*.62)*8*u,x2=x1+Math.sin(b1)*L*.56,y2=y1-Math.cos(b1)*L*.56,b2=b1-cie*(b>0?2:-2)*1.05+(b>0?-.12:.12),x3=x2+Math.sin(b2)*L*.62,y3=y2-Math.cos(b2)*L*.62;cx.lineWidth=8.2*u+ex;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.lineWidth=5.6*u+ex;cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x3,y3);cx.stroke()}}cx.restore()}
// Alma en pena con cola · an = hacia dónde va
function zAlma(x,y,s,an,C,a,t){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an+PI/2);cx.globalAlpha=a;glow(0,0,s*2.1,C[1],a*.7);cx.globalAlpha=a;const g=cx.createLinearGradient(0,-s,0,s*4.4);g.addColorStop(0,C[2]);g.addColorStop(.35,C[1]);g.addColorStop(1,zRgba(C[0],0));cx.fillStyle=g;cx.beginPath();cx.arc(0,0,s,PI,0);for(let i=0;i<=6;i++){const v=i/6;cx.lineTo(s*(1-v*.92)+Math.sin(t*9+v*6)*s*.5*v,v*s*4.4)}for(let i=6;i>=0;i--){const v=i/6;cx.lineTo(-s*(1-v*.92)+Math.sin(t*9+v*6)*s*.5*v,v*s*4.4)}cx.fill();cx.fillStyle='#0a0318';for(const q of[-1,1]){cx.beginPath();cx.ellipse(q*s*.38,-s*.12,s*.2,s*.3,q*.3,0,7);cx.fill()}cx.beginPath();cx.ellipse(0,s*.42,s*.17,s*.24,0,0,7);cx.fill();cx.restore()}
// Broca de metal que gira · punta en (x,y) mirando hacia ang · L largo, W2 radio de la base · calor 0-1
function zBroca(x,y,L,W2,ang,t,calor,a){if(a<=0||L<4)return;cx.save();cx.translate(x,y);cx.rotate(ang);if(Math.cos(ang)<0)cx.scale(1,-1);cx.globalAlpha=a;glow(-L*.5,0,L*.75,'#7fb0dd',.4*a);cx.globalAlpha=a;const n=7,f=(t*5.2)%1,rd=u=>W2*Math.pow(Math.max(0,u),.86),X=u=>-L*u,d=.13;
 const met=cx.createLinearGradient(0,-W2,0,W2);[[0,'#1c2731'],[.14,'#6e8598'],[.3,'#e9f3fb'],[.42,'#b4c8da'],[.62,'#5d7387'],[.85,'#2a3743'],[1,'#101820']].forEach(q=>met.addColorStop(q[0],q[1]));
 cx.lineJoin='round';for(let i=n;i>=-1;i--){const u0=Math.max(0,(i+f)/n),u1=Math.min(1.06,(i+1+f)/n);if(u1<=0||u0>=1.06)continue;const v0=Math.max(0,u0-d),v1=Math.max(0,u1-d),b=L*.07;cx.beginPath();cx.moveTo(X(u0),-rd(u0)*.9);cx.lineTo(X(u1),-rd(u1)*1.1);cx.quadraticCurveTo(X((u1+v1)/2)+b*1.7,0,X(v1),rd(v1)*1.1);cx.lineTo(X(v0),rd(v0)*.9);cx.quadraticCurveTo(X((u0+v0)/2)+b*1.7,0,X(u0),-rd(u0)*.9);cx.closePath();cx.fillStyle=met;cx.fill();cx.strokeStyle='#0c1218';cx.lineWidth=Math.max(1.4,W2*.055);cx.stroke();
  cx.save();cx.clip();const g=cx.createLinearGradient(X(u1),0,X(v0),0);g.addColorStop(0,'rgba(4,8,14,.75)');g.addColorStop(.45,'rgba(4,8,14,0)');g.addColorStop(.85,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.fillRect(X(1.1),-W2*1.2,L*1.2,W2*2.4);cx.restore()}
 if(calor>0){const h=cx.createLinearGradient(-L*.8,0,0,0);h.addColorStop(0,'rgba(255,80,10,0)');h.addColorStop(.55,`rgba(255,110,25,${.6*calor})`);h.addColorStop(1,`rgba(255,235,180,${.95*calor})`);cx.globalCompositeOperation='lighter';cx.fillStyle=h;cx.beginPath();cx.moveTo(2,0);cx.lineTo(-L*.8,-rd(.8)*1.05);cx.lineTo(-L*.8,rd(.8)*1.05);cx.fill()}cx.restore();estrella4(x,y,W2*(.62+.22*Math.sin(t*40)),calor>.3?'#ffd27a':'#ffffff',a,t*5)}
// Chorro que sale del suelo (lava, agua, energía) · C = [borde, medio, centro] · T = textura que sube
function zChorro(x,y,w,h,C,T,t,a,s,b){if(h<4||a<=0)return;s=s||0;cx.save();cx.globalAlpha=a;cx.beginPath();for(let i=0;i<=14;i++){const k=i/14;cx.lineTo(x-w*(.5+.32*k*k)*(1+.14*Math.sin(k*9-t*19+s)),y-h*k)}for(let i=0;i<=8;i++){const b=PI+i/8*PI;cx.lineTo(x+Math.cos(b)*w*.82,y-h+Math.sin(b)*w*.6*(1+.2*Math.sin(i*3+t*22+s)))}for(let i=14;i>=0;i--){const k=i/14;cx.lineTo(x+w*(.5+.32*k*k)*(1+.14*Math.sin(k*8-t*17+s*2)),y-h*k)}cx.ellipse(x,y,w*.5,w*.16,0,0,PI);cx.closePath();const g=cx.createLinearGradient(x-w*.8,0,x+w*.8,0);g.addColorStop(0,C[0]);g.addColorStop(.3,C[1]);g.addColorStop(.5,C[2]);g.addColorStop(.7,C[1]);g.addColorStop(1,C[0]);cx.fillStyle=g;cx.fill();cx.clip();if(T)zTeje(T,x-w*1.2,y-h*1.5,w*2.4,h*1.6+w,1.2,s*20,-t*420,b==null?.8:b);cx.restore();glow(x,y-h,w*1.4,C[1],.42*a)}
// Pétalo tumbado hacia +x · C = [base, punta]
function zPetalo(L,W2,C,a){cx.globalAlpha=a==null?1:a;const g=cx.createLinearGradient(0,0,L,0);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(L*.25,-W2*1.05,L*.82,-W2*1.1,L,-W2*.12);cx.quadraticCurveTo(L*.95,0,L,W2*.12);cx.bezierCurveTo(L*.82,W2*1.1,L*.25,W2*1.05,0,0);cx.fill()}
// Cristales rotos: la pantalla (o una copia suya) partida en trozos · centro (0,0)
function zVidrios(sem){const z=zAz(sem||9),n=15,Rs=[0,46,104,182,290,430,620],G=Rs.map((r,k)=>Array.from({length:n},(_,i)=>{const a=(i+(k%2)*.5)/n*PI*2+z(-.1,.1),q=k?r*z(.86,1.14):0;return[Math.cos(a)*q,Math.sin(a)*q*.78]})),L=[];for(let k=0;k<Rs.length-1;k++)for(let i=0;i<n;i++){const a=G[k][i],b=G[k][(i+1)%n],c=G[k+1][i],d=G[k+1][(i+1)%n],mete=P=>{const x=P.reduce((s,p)=>s+p[0],0)/P.length,y=P.reduce((s,p)=>s+p[1],0)/P.length;L.push({P,x,y,r:Math.hypot(x,y),dx:z(-3,3),dy:z(-3,3),w:z(-4,4),v:z(.7,1.4),l:z(-.5,.5),f:z(0,1)})};if(!k)mete([a,c,d]);else if(z()<.5){mete([a,b,c]);mete([b,d,c])}else{mete([a,b,d]);mete([a,d,c])}}return L}
// Cristal de hielo (o de lo que sea) clavado en el suelo · l largo, w ancho, an inclinación, i variante 0-4
function zCrist(x,y,l,w,an,c,i,a,lz){if(l<2||a<=0)return;const S=TRF.tera.cristal(c,((i%5)+5)%5);cx.save();cx.globalAlpha=a==null?1:a;cx.translate(x,y);cx.rotate(an);cx.imageSmoothingEnabled=true;cx.drawImage(S,-w/2,-l,w,l);if(lz>0){cx.globalAlpha=lz*(a==null?1:a);cx.drawImage(TRF.silueta(S,'#ffffff'),-w/2,-l,w,l)}cx.restore()}
// Curva suave que pasa por los puntos P (u 0-1)
function zRuta(P,u){const n=P.length-1,q=clamp01(u)*n,i=Math.min(n-1,q|0),v=q-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)],f=k=>.5*(2*b[k]+(c[k]-a[k])*v+(2*a[k]-5*b[k]+4*c[k]-d[k])*v*v+(3*b[k]-a[k]-3*c[k]+d[k])*v*v*v);return[f(0),f(1)]}
// Dragón de energía · P = puntos del cuerpo, la cabeza primero · w = grosor · C = [oscuro, medio, claro, filo] · bo = boca abierta 0-1
function zDragon(P,w,C,t,a,bo){const n=P.length;if(n<4||a<=0)return;cx.save();cx.lineJoin=cx.lineCap='round';const g=i=>w*(i<n*.16?.72+1.75*i/n:Math.pow(1-i/n,.62)*1.12),N=[],dir=i=>{const p=P[Math.max(0,i-1)],q=P[Math.min(n-1,i+1)];return Math.atan2(p[1]-q[1],p[0]-q[0])};for(let i=0;i<n;i++)N.push(dir(i));
 cx.globalAlpha=.28*a;cx.globalCompositeOperation='lighter';for(let i=0;i<n;i+=2){const r=g(i)*2.6;cx.drawImage(glowSpr(C[1]),P[i][0]-r,P[i][1]-r,r*2,r*2)}cx.globalCompositeOperation='source-over';cx.globalAlpha=a;
 // aletas del lomo
 for(let i=n-3;i>2;i-=2){const b=N[i]-PI/2*(Math.cos(N[i])>=0?1:-1),r=g(i),p=P[i];cx.fillStyle=C[2];cx.beginPath();cx.moveTo(p[0]+Math.cos(N[i])*r*.7,p[1]+Math.sin(N[i])*r*.7);cx.lineTo(p[0]+Math.cos(b)*r*1.95-Math.cos(N[i])*r*.9,p[1]+Math.sin(b)*r*1.95-Math.sin(N[i])*r*.9);cx.lineTo(p[0]-Math.cos(N[i])*r*.7,p[1]-Math.sin(N[i])*r*.7);cx.fill()}
 const banda=(k,c)=>{cx.fillStyle=c;cx.beginPath();for(let i=0;i<n;i++)cx.lineTo(P[i][0]+Math.cos(N[i]+PI/2)*g(i)*k,P[i][1]+Math.sin(N[i]+PI/2)*g(i)*k);for(let i=n-1;i>=0;i--)cx.lineTo(P[i][0]-Math.cos(N[i]+PI/2)*g(i)*k,P[i][1]-Math.sin(N[i]+PI/2)*g(i)*k);cx.closePath();cx.fill()};banda(1.16,C[3]);banda(1,C[0]);banda(.72,C[1]);
 // escamas que brillan corriendo por el cuerpo
 for(let i=2;i<n-2;i++){const r=g(i)*.66,p=P[i],f=.5+.5*Math.sin(i*.8-t*16);cx.globalAlpha=a*(.35+.65*f);cx.strokeStyle=f>.7?C[3]:C[2];cx.lineWidth=Math.max(1,r*.2);cx.beginPath();cx.arc(p[0],p[1],r,N[i]-1.05,N[i]+1.05);cx.stroke()}cx.globalAlpha=a;
 // cabeza
 const h=w*1.72;cx.translate(P[0][0],P[0][1]);cx.rotate(N[0]);if(Math.cos(N[0])<0)cx.scale(1,-1);const pol=(L,c,b)=>{cx.beginPath();L.forEach(p=>cx.lineTo(p[0]*h,p[1]*h));cx.closePath();cx.fillStyle=c;cx.fill();if(b){cx.strokeStyle=C[3];cx.lineWidth=b;cx.stroke()}},m=(bo==null?.4:bo)*.62;glow(h*.3,0,h*1.5,C[1],.6*a);cx.globalAlpha=a;
 for(const[y,l]of[[-.42,1],[-.2,1.25],[.18,1.05],[.4,.8]]){const q=Math.sin(t*11+y*9)*.12;pol([[-.12,y-.16],[-.5-l*.5,y-.24+q-.18],[-.95-l*.45,y+q*2-.32],[-.4,y+.1]],C[2])}   // melena
 pol([[-.1,-.4],[-.55,-.95],[-1.25,-1.18],[-.7,-.72],[.12,-.3]],C[3]);pol([[.05,-.42],[-.2,-.86],[-.7,-1.05],[-.3,-.62],[.25,-.34]],C[2]);   // cuernos
 cx.save();cx.rotate(m);pol([[-.2,.08],[.35,.16],[.95,.1],[1.05,.2],[.8,.36],[.25,.42],[-.25,.34]],C[0],h*.05);for(let i=0;i<4;i++)pol([[.4+i*.16,.14],[.47+i*.16,-.04],[.54+i*.16,.14]],'#ffffff');cx.restore();if(m>.1){cx.save();cx.globalCompositeOperation='lighter';cx.drawImage(glowSpr(C[2]),h*.1,-h*.35,h*.9,h*.9);cx.restore()}
 cx.save();cx.rotate(-m*.45);pol([[-.38,-.34],[.02,-.46],[.42,-.36],[.8,-.3],[1.16,-.12],[1.12,.06],[.7,.1],[.1,.14],[-.36,.22]],C[1],h*.055);pol([[-.2,-.3],[.05,-.38],[.4,-.29],[.78,-.22],[.5,-.14],[.05,-.12]],C[2]);for(let i=0;i<4;i++)pol([[.5+i*.15,.07],[.57+i*.15,.27],[.64+i*.15,.05]],'#ffffff');pol([[.14,-.2],[.44,-.24],[.36,-.09],[.2,-.08]],'#ffffff');cx.fillStyle='#ff3d6e';cx.beginPath();cx.arc(h*.31,-h*.155,h*.05,0,7);cx.fill();cx.restore();
 cx.strokeStyle=C[3];cx.lineWidth=h*.05;for(const q of[-1,1]){cx.beginPath();cx.moveTo(h*1.02,-h*.02);cx.bezierCurveTo(h*1.4,h*(.3*q-.1),h*.9,h*(.8*q+.15*Math.sin(t*9)),h*.1,h*(.95*q+.2*Math.sin(t*9+q)));cx.stroke()}cx.restore()}
// Estela de una sola pieza que se afina hacia atrás · L = puntos [x,y] del más viejo al más nuevo · C = [fuera, medio, dentro]
function zEstela(L,w,C,a){const n=L.length;if(n<3||a<=0)return;const N=L.map((p,i)=>{const q=L[Math.max(0,i-1)],r=L[Math.min(n-1,i+1)];return Math.atan2(r[1]-q[1],r[0]-q[0])+PI/2});cx.save();cx.globalCompositeOperation='lighter';[[1,.45],[.62,.75],[.24,1]].forEach(([k,q],j)=>{const g=i=>w/2*k*Math.pow(i/(n-1),.8);cx.globalAlpha=q*a;cx.fillStyle=C[j];cx.beginPath();for(let i=0;i<n;i++)cx.lineTo(L[i][0]+Math.cos(N[i])*g(i),L[i][1]+Math.sin(N[i])*g(i));for(let i=n-1;i>=0;i--)cx.lineTo(L[i][0]-Math.cos(N[i])*g(i),L[i][1]-Math.sin(N[i])*g(i));cx.fill()});cx.restore()}
// Corona de agua de una salpicadura · c 0-1 · R0 radio final · H0 alto · C = [oscuro, claro]
function zCorona(X,Y,c,R0,H0,C){if(c<=0||c>=1)return;cx.save();const r=R0*(.26+.74*zSal(c)),n=26;cx.globalAlpha=.92*(1-c*c);for(const[k,col]of[[1,C[0]],[.86,C[1]]])for(const m of[1,0]){cx.fillStyle=col;cx.beginPath();for(let i=0;i<=n;i++){const b=m*PI+i/n*PI,z=H0*(m?1:.84)*Math.sin(c*PI)*(.6+.5*Math.abs(Math.sin(i*(m?2.3:1.9))))*k;cx.lineTo(X+Math.cos(b)*r*(1+(i%2)*.05),Y+Math.sin(b)*r*.46-(i%2?z:z*.45))}for(let i=n;i>=0;i--){const b=m*PI+i/n*PI;cx.lineTo(X+Math.cos(b)*r*.86,Y+Math.sin(b)*r*.4)}cx.fill()}cx.restore()}
// Rayo en zigzag fijo por los puntos L (no tiembla) hasta la parte u (0-1) · C = [fuera, medio, dentro]
function zZigzag(L,u,w,C,a){if(u<=0||a<=0)return null;const n=(L.length-1)*clamp01(u),P=[];for(let i=0;i<L.length;i++){if(i<=n)P.push(L[i]);else{const v=n-(i-1);P.push([lerp(L[i-1][0],L[i][0],v),lerp(L[i-1][1],L[i][1],v)]);break}}cx.save();cx.lineJoin='miter';cx.miterLimit=6;cx.lineCap='round';cx.globalCompositeOperation='lighter';[[2.6,.3],[1.25,.8],[.5,1]].forEach(([k,q],j)=>{cx.globalAlpha=q*a;cx.strokeStyle=C[j];cx.lineWidth=w*k;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()});cx.restore();return P[P.length-1]}
// Varios rayos trenzados de un punto a otro · C = colores · u = hasta dónde ha llegado (0-1)
function zTrenza(x0,y0,x1,y1,amp,C,t,u,w,a){if(u<=0||a<=0)return;const n=30,d=Math.atan2(y1-y0,x1-x0)+PI/2,m=C.length,az=zAz(1+(t*24|0)),J=C.map(()=>Array.from({length:n+1},()=>az(-1,1))),pu=(i,k)=>{const v=k/n,en=Math.min(1,v*5)*(1-.62*Math.pow(v,6)),f=v*9.5-t*17+i/m*PI*2,o=(Math.sin(f)*amp+J[i][k]*amp*.24)*en;return[lerp(x0,x1,v)+Math.cos(d)*o,lerp(y0,y1,v)+Math.sin(d)*o,Math.cos(f)]};cx.save();cx.lineCap='round';cx.lineJoin='round';const nn=Math.ceil(n*clamp01(u));
 for(const fr of[0,1])C.forEach((c,i)=>{const P=[];for(let k=0;k<=nn;k++)P.push(pu(i,k));for(const[g,q,col]of[[2.4,.35,c],[1,1,c],[.38,1,'#ffffff']]){cx.globalCompositeOperation=g>2?'lighter':'source-over';cx.globalAlpha=q*a*(fr?1:.62);cx.strokeStyle=col;cx.lineWidth=w*g*(fr?1:.75);cx.beginPath();let on=0;for(let k=0;k<nn;k++){if((P[k][2]>=0)!==!!fr){on=0;continue}if(!on)cx.moveTo(P[k][0],P[k][1]);on=1;cx.lineTo(P[k+1][0],P[k+1][1])}cx.stroke()}});cx.restore()}
// Flecha con plumas · punta en (x,y) mirando hacia ang · C = [oscuro, medio, claro]
function zFlecha(x,y,L,ang,C,a,br){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=a;if(br)glow(-L*.35,0,L*.6,C[1],br*a);cx.globalAlpha=a;cx.lineCap='round';cx.strokeStyle=C[0];cx.lineWidth=L*.075;cx.beginPath();cx.moveTo(-L*.12,0);cx.lineTo(-L,0);cx.stroke();cx.strokeStyle=C[2];cx.lineWidth=L*.028;cx.stroke();for(const q of[-1,1]){cx.fillStyle=q<0?C[1]:C[0];cx.beginPath();cx.moveTo(-L*.68,0);cx.lineTo(-L*.8,q*L*.13);cx.lineTo(-L*1.08,q*L*.15);cx.lineTo(-L*.98,0);cx.fill()}cx.fillStyle=C[2];cx.strokeStyle=C[0];cx.lineWidth=L*.02;cx.beginPath();cx.moveTo(0,0);cx.lineTo(-L*.24,-L*.095);cx.lineTo(-L*.17,0);cx.lineTo(-L*.24,L*.095);cx.closePath();cx.fill();cx.stroke();cx.restore()}
