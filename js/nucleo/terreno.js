// TERRENO DESTRUIBLE: el campo de batalla se va rompiendo durante el combate y los destrozos se quedan hasta que acaba.
// Va DESPUÉS de espectaculo.js (sustituye a sus marcas pasajeras del suelo: marcaSuelo ahora deja huella para siempre).
// Funciona solo con TODOS los ataques, sin tocar sus archivos:
//  · Impacto: cráter según la potencia, con restos del tipo del ataque (quemado, hielo, charco, veneno, raíces…).
//    Los golpes en el mismo sitio lo hacen cada vez más hondo: hierba pisada → tierra → tierra oscura → roca → agujero.
//  · Embestidas: surco por donde pasa el Pokémon (de hielo, de fuego, de agua…). Rayos: zanja. Proyectiles: rastro fino.
//  · Ataques en área: destrozan el suelo alrededor del que los lanza.
//  · Grietas que unen cráteres y, cuando el combate ya ha pegado mucho, fisuras que parten el campo entero.
//  · Los escombros que saltan se quedan en el suelo.
//  · Bordes: árboles, plantas, rocas, vallas, faroles, máquinas… se rompen o se queman si les cae cerca. Dónde está cada uno: BORDES (Pradera) y
//    campos-decorado.js (los demás). Muros, agua y cielo no se rompen, y los destrozos no los pisan.
//  · Cada campo se rompe con los colores de su suelo (SUELOS, en campos.js). Al cambiar de campo se empieza de nuevo.
// Desde un ataque custom se puede llamar a mano:  Terreno.impacto(x,y,tipo,k)  ·  Terreno.surco(x0,y0,x1,y1,tipo,ancho,hondo)
//   ·  Terreno.charco(x,y,radio,tipo)  ·  Terreno.grieta(x,y,angulo,largo)      (coordenadas de suelo, como m.x/m.y; k = 1 normal)
const TERR_CFG={activo:true,fuerza:1,fisuras:[1100,2500,4200],brasas:90,bordes:true};   // fuerza: 0.5 = se rompe la mitad · fisuras: potencia acumulada a la que se parte el campo
// Siluetas de los bordes en cuadrícula de 400x225 (letra = objeto, número = píxeles seguidos). Clases: a árbol, m arbusto, r roca.
const BORDES={clase:'aaaammmmmmmmmmmmmmmmmmrrrrrrr',mapa:'a43.313b44a43.313b44a44.311b45a43.312b45a44.311b45a43.312b45a44.8e2.13e1.20f3.18g3.176h3.18i3.18j2.14j1.8b45a45.1e2.3e4.4e4.3e3.3f3.6f3.3f5.1f3.6g2.4g5.1g3.166h3.1h5.4h2.6h1i1.2i5.3i3.6i2.3j3.4j3.5j3.3j2.2b45a46e3.1e6.1e7.1e5.1f5.4f5.1f10g1.4g5.1g11.164h11.2h5.3h2i9.1i5.4i6j4.2j6.2j5.1j4.1b45a46e25f6.2f17g3.1g20.161h20.1h3i16.2i7j25b45a46e25f25g24.160h25i25j25b45a46e25f25g23.162h24i25j25b45a46e25f25g22.164h23i25j25b45a46e25f25g21.166h22i25j25b45a46e25f25g22.165h22i25j25b45a46e25f25g23.163h23i25j25b45a46e25f25g24.161h24i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g25.158h26i25j25b45a46e25f25g24.161h24i25j25b45a46e14w5e6f25g23.163h23i25j12y5j8b45a46e13w7e5f6.2f17.2g13.1g5.166h22i16.2i7j11y7j7b45a46e12w9e4f5.4f16.3g11.3g3.168h21i15.4i6j10y9j6b45a46.7w16.268y15.3b45a45.9w16.267y15.3b45a45.9w17.254x4.8y15.3b45a44.9w18.252x7.6y17.3b44a43.10w18.252x8.5y17.4b43a43.10w18.251x9.5y17.4b43a42.12w16.252x9.6y16.5b42a42.12w15.256x4.8y15.6b42a41.18w6.277y5.1y1.10b41a40.320b40a39.322b39a38.324b38a37.325b38a36.327b37a35.329b36a36.329b35a37.327b36a38.325b37a40.322b38a39.319b42a39.319b42a39.320b41a40.318b42a41.317b42a41.317b42a41.317b42.806q2.384t2.11q4.3q2.370t3.4t4.4t1q2.2q6.1q4.368t6.1t6.2t2q18.364t18q18.363t19q18.364t18q17.366t17q16.368t16q17.366t17q18.364t18q19.362t19q19.362t19q18.363t19q18.364t18q18.364t18q17.366t17q18.364t18q19.362t19q20.360t20q20.360t20q19.361t20q18.363t19q17.365t18q18.363t19q19.362t19q18.364t18q17.366t17.1r15.368u16r17.366u17r18.364u18r18.363u19r17.365u18r17.366u17r17.366u17r18.364u18r19.362u19r19.362u19r19.362u19r18.364u18r18.364u18r17.366u17r16.367u17r17.366u17r18.364u18r19.362u19r19.362u19r18.364u18r17.366u17r17.366u17r18.364u18r19.362u19r18.364u18.1r16.366u16.3r14.367u15.4r13.369u14.2808s2.384v2.11s4.3s2.371v2.4v3.10s6.1s4.369v5.1v5.4v1s2.1s13.367v13.1v3s18.364v18s18.364v18s17.366v17s16.368v16s17.366v17s18.364v18s19.362v19s19.362v19s18.364v18s18.364v18s17.366v17s17.366v17s17.366v17s18.365v17s19.363v18s19.362v19s18.364v18s18.364v18s19.362v19s19.362v19s18.364v18s17.366v17s17.366v17s18.364v18s18.364v18s17.366v17.1s15.367v16.3s13.370v13.5s11.372v11.2803c38.324d38c38.324d38c38.323d39c38.324d38c38.324d38c37.326d37c35.342d23c25.351d24c26.349d25c27.347d26c28.345d27c29.343d28c30.341d29c31.339d30c32.337d31c33.334d33c34.333d33c35.331d34c36.329d35c37.327d36c37.17z6.283C6.14d37c38.15z7.282C8.13d37c38.14z9.280C10.12d37c39.12z11.278C12.10d38c40.10z13.10A3.249B4.11C13.8d39c40.9z15.8A5.247B6.9C15.7d39c40.8z17.6A7.245B8.7C17.6d39c40.8z17.5A9.244B9.6C17.6d39c40.7z19.4A9.244B9.5C18.5d40c40.7z19.5A7.245B7.7C19.4d40c40.7z19.6A5.248B4.8C18.5d40c40.8z17.273C16.5d41c41.7k19.42m1.180n2.18o2.26p17.4d41c42.5k21.20l2.18m3.178n4.16o4.18p1.6p16.5d41c42.4k22l1.4l2.6l3.3l4.2l1m2.6m2.3m5.2m3.166n3.2n6.2n2.6n1o2.1o6.3o2.6o2.3o1p2.4p17.5d41c42.3k23l2.1l5.4l5.1l8m3.3m5.1m12.164n18.3n2o10.1o4.4o4.1o2.1p2.2p19.4d41c42.1k24.1l9.2l15m4.1m20.162n20.1n3o16.2o8.2p23.3d41c42.1k23.2l26m25.162n24o26.1p24.3d41c42.2k22.2l26m24.164n23o26p25.3d41c42.3k22.1l26m24.165n22o26p25.3d41c41.3k24l26m24.165n22o26p25.3d41c40.3k25l26m25.163n23o26p25.4d40c40.2k26l26m26.161n24o26p25.4d40c40.2k26l26m27.159n25o26p25.4d40c40.2k26l26m26.160n25o26p25.4d40c39.3k26l26m25.162n24o26p25.5d39c38.4k26l26m24.164n23o26p25.6d38c38.5k25l26m24.164n23o26p25.6d38c38.4k26l26m24.164n23o26p25.6d38c37.5k26l26m25.162n24o26p25.7d37c36.6k26l26m26.160n25o26p25.7d37c35.7k26l26m27.158n26o26p25.9d35c34.8k26l26m27.158n26o26p25.10d34c33.9k26l26m26.160n25o26p25.11d33c32.10k26l26m25.162n24o26p25.12d32c31.11k26l26m24.164n23o26p25.13d31c30.12k26l26m25.162n24o26p25.14d30c30.13k25l26m25.161n25o26p25.15d29c31.13k24l26m24.164n23o26p25.14d30c34.11k23l26m3.2m19.165n18.1n3o26p24.14d31c35.11k3.2k17l7.2l1.2l1.1l2.1l2.2l1.2l2m2.4m9.4m3.168n3.2n11.3n2o3.1o5.2o3.3o1.2o6p3.1p12.2p1.1p2.9d38c36.20k10.3l5.27m6.187n5.28o4.5p4.22d38c37.325d38c36.326d38c35.326d39c35.325d40'};
const Terreno=(()=>{
const C=2,GW=Math.ceil(AW/C),GH=Math.ceil(AH/C),NT=GW*GH;   // un píxel del terreno = 2 del mundo (el dibujo del campo es pixel art)
const D=new Float32Array(NT),A=new Float32Array(NT),M=new Uint8Array(NT),O=new Uint32Array(NT),S=new Uint32Array(NT),E=new Uint8Array(NT),N=new Float32Array(NT);
let cv2=null,g2=null,img=null,px=null,sucio=null,cola=[],brasas=[],golpes=[],total=0,fase=0,ref=null,piedras=0,fuegos=[],OB=[];
const MAT={fire:1,ice:2,water:3,poison:4,ghost:5,dark:5,elec:6,dragon:7,psychic:8,fairy:8};
// Ruido fijo: manchas suaves + grano
{const G=[];for(let i=0;i<64*64;i++)G.push(Math.random());const v=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),u=x-X,w=y-Y,q=(a,b)=>G[(a&63)+(b&63)*64];return(q(X,Y)*(1-u)+q(X+1,Y)*u)*(1-w)+(q(X,Y+1)*(1-u)+q(X+1,Y+1)*u)*w};
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)N[x+y*GW]=v(x/7,y/5)*.55+v(x/2.6+9,y/2.2+5)*.27+Math.random()*.18}
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],u32=h=>{const c=rgb(h);return(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0};
let TIERRA,PASTO,LABIO,FONDO,TERRON,PIEDRA,GRANO,POLVO;
function suelo(s){TIERRA=s.T.map(rgb);PASTO=rgb(s.pasto);LABIO=rgb(s.labio);FONDO=rgb(s.fondo);TERRON=rgb(s.terron);PIEDRA=s.piedra;GRANO=s.grano||s.piedra;POLVO=s.polvo}suelo(SUELOS.hierba);
const PAL={2:['#5fa9da','#9bd6f2','#c9ecfb','#ffffff'],3:['#2f74bd','#4a97dc','#6fb6ee','#d5eefd'],4:['#4c1d74','#7a35ad','#9b55cf','#dcb6f7']};for(const k in PAL)PAL[k]=PAL[k].map(rgb);
const mz=(c,q,u)=>[c[0]+(q[0]-c[0])*u,c[1]+(q[1]-c[1])*u,c[2]+(q[2]-c[2])*u];
const CARBON=rgb('#17110d'),NOCHE=rgb('#22123a'),VIDRIO=rgb('#f5d64f'),DRACO=rgb('#231a4a'),ROSA=rgb('#d58be0');
function marca(x0,y0,x1,y1){x0=Math.max(0,x0-2|0);y0=Math.max(0,y0-2|0);x1=Math.min(GW-1,x1+2|0);y1=Math.min(GH-1,y1+2|0);if(x1<x0||y1<y0)return;sucio=sucio?[Math.min(sucio[0],x0),Math.min(sucio[1],y0),Math.max(sucio[2],x1),Math.max(sucio[3],y1)]:[x0,y0,x1,y1]}
// ---- Bordes: qué píxeles son de cada árbol, arbusto o roca ----
{let i=0;if(GW===400&&GH===225)for(const q of BORDES.mapa.matchAll(/(.)(\d+)/g)){const id=' abcdefghijklmnopqrstuvwxyzABCDEF'.indexOf(q[1]),n=+q[2];if(id>0)E.fill(id,i,i+n);i+=n}
 [...BORDES.clase].forEach((c,j)=>OB.push({c,id:j+1,x0:GW,y0:GH,x1:0,y1:0,v:1}));for(let k=0;k<NT;k++)if(E[k]){const o=OB[E[k]-1],x=k%GW,y=k/GW|0;o.x0=Math.min(o.x0,x);o.x1=Math.max(o.x1,x);o.y0=Math.min(o.y0,y);o.y1=Math.max(o.y1,y)}}
const VIDA={a:2.2,m:.8,r:1.3,v:.9,l:1.2,c:1,t:1.6},repara=()=>{for(const o of OB){o.v=VIDA[o.c];o.roto=false}fuegos=[];if(mask){for(const m of mask)m.data.fill(0);capa=null;if(E1)E.set(E1)}};
const vivo=i=>{const o=E[i]&&OB[E[i]-1];return!!o&&(o.fijo||TERR_CFG.bordes&&!o.roto)};
function dana(o,f,m){if(o.fijo||o.roto||ROTO&&!ROTO.naturalWidth||!TERR_CFG.bordes)return;o.v-=f;if(m)o.m=m;if(o.v<=0)rompe(o)}
function cerca(X,Y,al,f,m){for(const o of OB){if(o.roto)continue;const dx=Math.max(o.x0-X,0,X-o.x1),dy=Math.max(o.y0-Y,0,Y-o.y1)*1.5,d=Math.hypot(dx,dy);if(d<al)dana(o,f*(1-d/al*.8),m)}}
// Decorado y suelo del campo que toca (campos.js)
const E0=E.slice(),OB0=OB;let ROTO=null,mask=null,capa=null,lc=null,E1=null,TRAS=null;
// ROTO = imagen de lo que hay debajo de los objetos: arriba, el campo sin ninguno; debajo, los trozos de objeto que tapaba otro (TRAS dice de cuál son).
// mask = qué píxeles de cada mitad se ven ya · E1 = de quién es cada píxel con todo entero
function viste(c){suelo(SUELOS[c.s]);if(c.id==='pradera'){E.set(E0);OB=OB0}else{E.fill(0);OB=[];const d=typeof CAMPOS_DECORADO!=='undefined'&&CAMPOS_DECORADO[c.id];
  if(d&&GW===400&&GH===225){OB=[...d.clase].map((q,j)=>({c:q,id:j+1,x0:GW,y0:GH,x1:0,y1:0,v:1,pal:[0,6,12].map(z=>'#'+d.pal.substr(j*18+z,6))}));const F=OB.length+1;OB.push({c:'f',fijo:1,id:F,x0:0,y0:0,x1:GW-1,y1:GH-1,v:1});
   let i=0;for(const q of d.mapa.matchAll(/(\D)(\d+)/g)){const n=+q[2],id=q[1]==='.'?0:q[1]==='#'?F:ABC_DECORADO.indexOf(q[1])+1;if(id){E.fill(id,i,i+n);if(id<F){const x=i%GW,o=OB[id-1],y=i/GW|0,z=i+n-1,x2=z%GW,y2=z/GW|0;o.y0=Math.min(o.y0,y);o.y1=Math.max(o.y1,y2);o.x0=Math.min(o.x0,y2>y?0:x);o.x1=Math.max(o.x1,y2>y?GW-1:x2)}}i+=n}
   TRAS=new Uint8Array(NT);i=0;for(const q of (d.tras||'').matchAll(/(\D)(\d+)/g)){const n=+q[2];if(q[1]!=='.')TRAS.fill(ABC_DECORADO.indexOf(q[1])+1,i,i+n);i+=n}
   for(const o of OB){o.a0=o.x0;o.a1=o.x1;o.b0=o.y0;o.b1=o.y1}   // a, b = zona contando lo que tiene tapado
   for(i=0;i<NT;i++)if(TRAS[i]){const o=OB[TRAS[i]-1],x=i%GW,y=i/GW|0;o.a0=Math.min(o.a0,x);o.a1=Math.max(o.a1,x);o.b0=Math.min(o.b0,y);o.b1=Math.max(o.b1,y)}}}
 E1=E.slice();ROTO=c.id==='pradera'?null:Campos.sinObjetos(c);if(ROTO&&!mask)mask=[new ImageData(GW,GH),new ImageData(GW,GH)];limpia()}
// Junta en una capa los trozos de ROTO que se ven (sin leer píxeles de la imagen: abriendo el juego con doble clic el navegador no deja)
function pintaRoto(){if(capa)return;if(!lc)lc=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=GW;c.height=GH;return c});const f=lc[2].getContext('2d');f.clearRect(0,0,GW,GH);
 for(const j of[0,1]){const g=lc[j].getContext('2d');g.globalCompositeOperation='source-over';g.putImageData(mask[j],0,0);g.globalCompositeOperation='source-in';g.drawImage(ROTO,0,j*GH,GW,GH,0,0,GW,GH);f.drawImage(lc[j],0,0)}capa=lc[2]}
const LLAMA=['#dc2626','#f97316','#fde047'];
const HIER=['#72cc52','#5ac654','#6ccc4e','#4fb556'].map(u32);
function P(x,y,c){x|=0;y|=0;if(x<0||y<0||x>=GW||y>=GH)return;const i=x+y*GW;S[i]=u32(c);D[i]=0;A[i]=0;O[i]=0}
function palo(x0,y0,x1,y1,w,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1)*1.4;for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u),q=w*(1-u*.45);for(let j=-q/2;j<=q/2;j+=.7)for(let k=-q/2;k<=q/2;k+=.7)P(x+j,y+k,j+k<-q*.35?c[2]:j+k>q*.35?c[0]:c[1])}}
function mata(x,y,r,cs){for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const q=Math.hypot(a,b*1.35)/r+R(-.12,.12);if(q<1)P(x+a,y+b,q>.82?cs[0]:a+b<-r*.35?cs[2]:cs[1])}}
const MADERA=['#3b2114','#8a5230','#b97a48'],QUEMA=['#0f0b09','#2a211c','#4a3d35'],VERDE=['#0d5b4a','#1f8a52','#4fc05c'];
function rompe(o){if(o.pal)return rompeNuevo(o);o.roto=true;const fu=o.m===1||o.m===6||o.m===7,cxo=(o.x0+o.x1)/2,ce=cxo<GW/2?1:-1;
 // donde estaba queda hierba, y encima lo que ha quedado de él
 for(let y=o.y0;y<=o.y1;y++)for(let x=o.x0;x<=o.x1;x++){const i=x+y*GW;if(E[i]!==o.id)continue;const r=N[i];S[i]=HIER[r>.6?0:r>.42?2:r>.3?1:3];if(fu){const ox=o.c==='a'?(cxo<GW/2?17:GW-18):cxo,oy=o.y1-(o.c==='a'?9:7),w=1-Math.hypot((x-ox)/(o.c==='a'?27:15),(y-oy)/(o.c==='a'?17:10))+(r-.5)*.9;if(w>.12){M[i]=1;A[i]=Math.max(A[i],Math.min(1,.35+w*.8))}}}
 const bx=o.c==='a'?(cxo<GW/2?17:GW-18):cxo,by=o.y1-(o.c==='a'?3:2);
 if(o.c==='a'){if(fu){palo(bx,by,bx+R(-2,2),by-27,7,QUEMA);for(const q of [-1,1]){palo(bx,by-R(13,17),bx+q*R(9,14),by-R(24,30),3,QUEMA);palo(bx+q*6,by-21,bx+q*R(3,9),by-R(30,36),2,QUEMA)}for(let i=0;i<60;i++)P(bx+R(-19,19),by+R(-7,3),i%3?'#2a211c':'#6b625b')}
  else{palo(bx,by,bx,by-9,9,MADERA);for(let j=-4;j<=4;j++){const z=R(1,5)|0;for(let k=0;k<z;k++)P(bx+j,by-13-k,k===z-1?'#f0c890':'#d9a366')}const lx=bx+ce*8,ly=by-2;palo(lx,ly,lx+ce*20,ly-3,8,MADERA);mata(lx+ce*25,ly-5,9,VERDE);mata(lx+ce*18,ly-9,6,VERDE);for(let i=0;i<46;i++)P(R(o.x0,o.x1),R(o.y0+12,o.y1),VERDE[i%3])}}
 else if(o.c==='m'){const w=(o.x1-o.x0)*.4;for(let i=0;i<7;i++){const x=cxo+R(-w,w),y=by-R(0,6);palo(x,y,x+R(-3,3),y-R(4,9),1.6,fu?QUEMA:MADERA);if(!fu&&i%2)mata(x+R(-3,3),y-R(1,6),R(2,3.6)|0,VERDE)}for(let i=0;i<24;i++)P(cxo+R(-w,w)*1.2,by-R(-2,14),fu?(i%2?'#2a211c':'#6b625b'):VERDE[i%3])}
 else{const w=(o.x1-o.x0)*.5,n=w>7?5:3;for(let i=0;i<n;i++){const x=cxo+R(-w,w),y=by-R(0,5),r=Math.max(2,Math.round(w*R(.32,.55)));mata(x,y-r*.5,r,['#3b3f4a','#878b94','#c3c6cb'])}for(let i=0;i<14;i++)P(cxo+R(-w,w)*1.5,by-R(-2,8),i%2?'#878b94':'#5b5f69')}
 marca(o.x0-22,o.y0-4,o.x1+38,o.y1+4);if(ce<0)marca(o.x0-38,o.y0-4,o.x1+4,o.y1+4);
 const wx=cxo*C,wy=o.y1*C-12;shk=Math.max(shk,o.c==='a'?9:4);humo(wx,wy,fu?'#44403c':'#a8a29e',o.c==='a'?9:4,o.c==='a'?24:15);const cs=o.c==='r'?['#878b94','#c3c6cb','#5b5f69']:fu?['#fb923c','#fde047','#44403c']:['#1f8a52','#4fc05c','#8a5230'];for(let i=0;i<(o.c==='a'?34:14);i++){const a=R(-PI,0);pt({x:wx+R(-22,22),y:wy-R(0,o.c==='a'?60:14),vx:Math.cos(a)*R(40,190),vy:Math.sin(a)*R(40,200),gy:320,l:R(.6,1.3),c:cs[i%3],s:R(3,6),sh:o.c==='r'?'r':'l',r:a,vr:R(-8,8)})}
 if(fu)for(let i=0;i<(o.c==='a'?9:4);i++)fuegos.push({x:bx+R(-1,1)*(o.c==='a'?10:(o.x1-o.x0)*.35),y:by-(o.c==='a'?R(0,24):R(0,5)),l:R(5,14),f:R(0,7),h:R(5,9)})}
// Objetos de los campos nuevos: debajo se ve ROTO y encima quedan sus restos, con sus colores
function rompeNuevo(o){o.roto=true;const c=o.c,p=o.pal,W=o.x1-o.x0+1,H=o.y1-o.y0+1,X=(o.x0+o.x1)/2,Y=o.y1-Math.min(4,H*.15),fu=c==='t'||(o.m===1||o.m===6||o.m===7)&&c!=='r'&&c!=='c',ce=X<GW/2?1:-1,z=Math.min(1,W/42),w=W*.42;
 const e=fu?6:0;for(let y=Math.max(0,o.b0-e);y<=Math.min(GH-1,o.b1+e);y++)for(let x=Math.max(0,o.a0-e);x<=Math.min(GW-1,o.a1+e);x++){const i=x+y*GW;
  if(E[i]===o.id){const t=TRAS[i],q=t&&t!==o.id&&!OB[t-1].roto?1:0;mask[q].data[i*4+3]=255;mask[1-q].data[i*4+3]=0;if(q)E[i]=t}   // detrás sigue otro objeto entero: ahora ese píxel es suyo
  if(fu&&!vivo(i)){const q=1-Math.hypot((x-X)/(W*.5+2),(y-Y+H*.1)/(Math.min(H,30)*.3+3))+(N[i]-.5)*.9;if(q>.12){M[i]=1;A[i]=Math.max(A[i],Math.min(1,.3+q*.75))}}}capa=null;
 const S1=fu?QUEMA:p,cas=(n,a,b)=>{for(let i=0;i<n;i++){const r=Math.max(1,Math.round(Math.min(W,34)*R(a,b)));mata(X+R(-w,w),Y-R(0,Math.min(6,H*.2))-r*.5,r,p)}},polvo=(n,cs)=>{for(let i=0;i<n;i++)P(X+R(-w,w)*1.35,Y-R(-2,Math.min(10,H*.3)),cs[i%3])};
 if(c==='a'){const g=Math.max(3,8*z);if(fu){palo(X,Y,X+R(-2,2),Y-26*z,7*z,QUEMA);for(const q of [-1,1]){palo(X,Y-15*z,X+q*R(9,14)*z,Y-R(24,30)*z,3*z,QUEMA);palo(X+q*6*z,Y-20*z,X+q*R(3,9)*z,Y-R(30,36)*z,2*z,QUEMA)}polvo(50*z,QUEMA)}
  else{palo(X,Y,X,Y-9*z,g,MADERA);for(let j=-g/2;j<=g/2;j++){const q=R(1,5)|0;for(let k=0;k<q;k++)P(X+j,Y-9*z-g*.4-k,k===q-1?'#f0c890':'#d9a366')}const lx=X+ce*8*z,ly=Y-2;palo(lx,ly,lx+ce*20*z,ly-3,g,MADERA);mata(lx+ce*25*z,ly-5*z,Math.round(9*z),p);mata(lx+ce*18*z,ly-9*z,Math.round(6*z),p);polvo(50*z,p)}}
 else if(c==='m'){const n=Math.max(2,Math.min(8,W/5|0));for(let i=0;i<n;i++){const x=X+R(-w,w),y=Y-R(0,Math.min(6,H*.25));palo(x,y,x+R(-3,3),y-R(.12,.28)*Math.min(H,30),1.5,S1);if(!fu&&i%2)mata(x+R(-3,3),y-R(1,4),Math.max(1,Math.min(4,W*.09))|0,p)}polvo(W*.9,S1)}
 else if(c==='v'){const n=Math.max(3,Math.min(16,Math.max(W,H)/7|0));for(let i=0;i<n;i++){const x=R(o.x0+3,o.x1-3),y=H>W*1.4&&W<20?R(o.y0+4,o.y1):Y-R(0,Math.min(8,H*.5)),a=R(-.7,.7)+(i%3?0:1.2),L=R(3,7);palo(x-Math.cos(a)*L,y-Math.sin(a)*L*.6,x+Math.cos(a)*L,y+Math.sin(a)*L*.6,2.2,S1);P(x+R(-6,6),y+R(-2,3),S1[2])}}
 else if(c==='c'){for(let i=0;i<Math.max(4,W/4);i++){const x=X+R(-w,w),y=Y-R(0,5);palo(x,y,x+R(-4,4),y-R(3,8),2.4,p);P(x+R(-5,5),y+R(0,3),'#ffffff')}polvo(W*.6,p)}
 else{cas(Math.max(2,Math.min(7,W/6|0)),.14,.27);polvo(W*.7,p);if(c==='t')for(let i=0;i<5;i++){const x=X+R(-w,w);palo(x,Y,x+R(-7,7),Y-R(3,9),1.3,['#111827','#475569','#94a3b8']);brasa(X+R(-w,w),Y-R(0,6),i%2?'#67e8f9':'#fde047')}}
 marca(Math.min(o.a0,o.x0-30),Math.min(o.b0,o.y0-4),Math.max(o.a1,o.x1+30),Math.max(o.b1,o.y1+5));
 const wx=X*C,wy=o.y1*C-10,g=c==='a'&&z>.6||c==='t',n=g?28:Math.max(8,Math.min(18,W*.7));shk=Math.max(shk,g?8:3.5);humo(wx,wy,fu?'#44403c':POLVO,g?8:3,g?22:14);
 for(let i=0;i<n;i++){const a=R(-PI,0);pt({x:X*C+R(-w,w)*C,y:wy-R(0,H*1.2),vx:Math.cos(a)*R(40,190),vy:Math.sin(a)*R(40,200),gy:320,l:R(.6,1.2),c:c==='t'&&i%4===0?'#fde047':fu&&i%3===0?'#fb923c':p[i%3],s:R(2.5,5.5),sh:'rlct'.includes(c)?'r':'l',r:a,vr:R(-8,8)})}
 if(fu||c==='l'){const L=c==='l'?Campos.act.fuego:null,q=c==='l'?3:Math.max(2,Math.min(9,W/5|0));for(let i=0;i<q;i++)fuegos.push({x:X+R(-1,1)*w*.7,y:Y-(c==='a'?R(0,22*z):R(0,4)),l:R(5,14),f:R(0,7),h:R(4,8),c:L})}}
// ---- Color de cada píxel según lo hondo que esté y lo que le haya caído encima ----
function nivel(i){const d=D[i];if(d<=.05)return d<-.06?-1:0;const v=d+(N[i]-.5)*.34*Math.min(1,d*2.2);return v<.13?0:v<.3?1:v<.62?2:v<1.02?3:v<1.5?4:v<2.05?5:6}
function pinta(){if(!sucio)return;if(!cv2){cv2=document.createElement('canvas');cv2.width=GW;cv2.height=GH;g2=cv2.getContext('2d');img=g2.createImageData(GW,GH);px=new Uint32Array(img.data.buffer)}
 const [X0,Y0,X1,Y1]=sucio;sucio=null;for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=x+y*GW;if(E[i]&&vivo(i)){px[i]=0;continue}if(O[i]){px[i]=O[i];continue}
  const n=nivel(i),a=A[i],m=a>.12?M[i]:0,r=N[i];let c=null,al=255;
  if(n===-1)c=r>.52?TERRON:r>.42?PASTO:null;else if(n===1){if((x+y&1)||r>.56)c=PASTO}
  else if(n>1){c=TIERRA[n-2];const ar=y?nivel(i-GW):n,ab=y<GH-1?nivel(i+GW):n;   // borde de arriba en sombra, borde de abajo con luz: parece un agujero
   if(ar<n)c=mz(c,FONDO,ar<2?.72:.42);else if(ab<n)c=mz(c,LABIO,ab<2?.75:.3);else if(r>.66)c=mz(c,LABIO,.16);else if(r<.36)c=mz(c,FONDO,.2)}
  if(m){const f=a+(r-.5)*.5;
   if(m===1||m===6||m===7){const Q=m===7?DRACO:CARBON;if(f>.2){c=mz(c||PASTO,Q,Math.min(.88,.3+f*.62));if(m===6&&r>.7&&f>.45)c=VIDRIO;if(m===7&&r>.74)c=rgb('#8b6cf0')}}
   else if(m===5){if(f>.22)c=mz(c||PASTO,NOCHE,Math.min(.78,.25+f*.5))}
   else if(m===8){if(f>.35&&((x+y&1)||f>.8))c=mz(c||PASTO,ROSA,.45)}
   else if(f>.3){const P=PAL[m],bor=(x&&A[i-1]+(N[i-1]-.5)*.5<=.3)||(x<GW-1&&A[i+1]+(N[i+1]-.5)*.5<=.3)||(y&&A[i-GW]+(N[i-GW]-.5)*.5<=.3)||(y<GH-1&&A[i+GW]+(N[i+GW]-.5)*.5<=.3);
    c=bor?P[0]:r>.72?P[3]:(r+((x+y*2)%23<2?.12:0))>.55?P[2]:P[1];if(n>3)c=mz(c,FONDO,.18*(n-3))}
   else if(f>.12&&m===3&&c)c=mz(c,FONDO,.35)}
  px[i]=c?((al<<24)|(c[2]<<16)|(c[1]<<8)|c[0])>>>0:S[i]}
 g2.putImageData(img,0,0,X0,Y0,X1-X0+1,Y1-Y0+1)}
// ---- Herramientas (en píxeles del terreno) ----
function pon(i,m,a){if(!m||a<=0)return;const q=M[i];if(q===m){A[i]=Math.min(1.25,Math.max(A[i],a)+a*.15);return}
 if(m===1&&q===2&&A[i]>.3){A[i]-=a*.8;if(A[i]<=.3){M[i]=3;A[i]=.42}return}        // el fuego derrite el hielo y deja charco
 if(m===1&&q===3){A[i]-=a*.9;if(A[i]<0)A[i]=0;return}                              // y seca el agua
 if(m===2&&q===3){M[i]=2;A[i]=Math.max(A[i],a);return}                             // el hielo congela los charcos
 if(m===3&&q===1&&a<.55){A[i]*=.6;return}
 if(a>A[i]*.55){M[i]=m;A[i]=a}}
const aro=()=>{const p=[R(0,7),R(0,7),R(0,7)];return b=>1+.13*Math.sin(b*3+p[0])+.09*Math.sin(b*5+p[1])+.06*Math.sin(b*8+p[2])};
function hoyo(X,Y,r,h,m,am,rm){const f=aro(),R2=r*Math.max(1.4,rm||1.35)*1.3+2,x0=X-R2|0,x1=X+R2|0,y0=Y-R2*.55|0,y1=Y+R2*.55|0;for(let y=Math.max(0,y0);y<=Math.min(GH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(GW-1,x1);x++){const dx=x-X,dy=(y-Y)/.52,q=Math.hypot(dx,dy)/(r*f(Math.atan2(dy,dx))),i=x+y*GW;if(E[i]&&vivo(i)){if(q<1)dana(OB[E[i]-1],.006*h*(OB[E[i]-1].c==='a'?.7:1.6),m);continue}
  if(q<1){const s=1-q*q;D[i]=Math.min(2.5,Math.max(0,D[i])+h*Math.pow(s,.7)*(.8+.4*N[i]));if(q<.8&&O[i])O[i]=0}else if(q<1.32&&D[i]<.14&&N[i]>.45)D[i]=-.12;
  if(m){const w=am*(1.18-q/(rm||1.35)*.95);if(w>.1)pon(i,m,w)}}marca(x0,y0,x1,y1)}
function pincel(X,Y,r,h,m,am){const x0=X-r|0,x1=X+r+1|0,y0=Y-r*.6|0,y1=Y+r*.6+1|0;for(let y=Math.max(0,y0);y<=Math.min(GH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(GW-1,x1);x++){const q=Math.hypot(x-X,(y-Y)/.6)/r;if(q>1)continue;const i=x+y*GW;if(E[i]&&vivo(i)){dana(OB[E[i]-1],.004*h*(OB[E[i]-1].c==='a'?.8:1.6),m);continue}if(h>0)D[i]=Math.max(D[i],h*(1-q*q*.55));if(m)pon(i,m,am*(1.15-q*.7));if(O[i]&&q<.6&&h>.3)O[i]=0}marca(x0,y0,x1,y1)}
function piedra(X,Y,s,cs){X|=0;Y|=0;const c=(cs||PIEDRA).map(u32),w=Math.max(1,Math.round(s)),h=Math.max(1,Math.round(s*.8));for(let y=-h;y<=h;y++)for(let x=-w;x<=w;x++){const q=(x/w)**2+(y/h)**2;if(q>1.1)continue;const a=X+x,b=Y+y-h+1;if(a<0||b<0||a>=GW||b>=GH)continue;const bo=q>.62&&w>1;O[a+b*GW]=bo&&(y>0||x>0)?c[0]:(x+y<-w*.3?c[2]:x+y>w*.4?c[3]:c[1])}marca(X-w,Y-h*2,X+w,Y+h)}
function mota(X,Y,c){X|=0;Y|=0;if(X<0||Y<0||X>=GW||Y>=GH)return;O[X+Y*GW]=u32(c);marca(X,Y,X,Y)}
// Grieta: se guarda el camino y se va abriendo poco a poco en cada paso
function grieta(X,Y,a,L,w,h,op){op=op||{};const P=[];let x=X,y=Y,b=a,rec=0;while(rec<L){const s=R(3,6);b+=R(-.55,.55);b=lerp(b,a,.35);x+=Math.cos(b)*s;y+=Math.sin(b)*s*.6;rec+=s;P.push([x,y,w*(op.igual?1:1-rec/L*.75),rec]);if(!op.rama&&Math.random()<(op.ramas==null?.13:op.ramas))cola.push({espera:rec/(op.v||230),P:camino(x,y,b+(Math.random()<.5?1:-1)*R(.5,1.1),L*R(.15,.34),w*.6),i:0,x,y,h:h*.8,v:op.v||230,r:0,m:op.m})}
 cola.push({espera:op.espera||0,P,i:0,x:X,y:Y,h,v:op.v||230,r:0,m:op.m,polvo:op.polvo})}
function camino(X,Y,a,L,w){const P=[];let x=X,y=Y,b=a,rec=0;while(rec<L){const s=R(3,5);b+=R(-.5,.5);x+=Math.cos(b)*s;y+=Math.sin(b)*s*.6;rec+=s;P.push([x,y,w*(1-rec/L*.7),rec])}return P}
function linea(x0,y0,x1,y1,r,h,m,am){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L/Math.max(.8,r*.45)));for(let i=0;i<=n;i++){const u=i/n;pincel(lerp(x0,x1,u)+R(-.4,.4)*r*.5,lerp(y0,y1,u)+R(-.4,.4)*r*.4,Math.max(.7,r*R(.72,1.18)),h,m,am)}}
const nz=(s,d)=>N[((s*GW|0)+(d*2.3|0))%NT];
// Surco irregular: empieza fino y se ensancha, serpentea, a ratos casi no toca el suelo y levanta tierra a los lados. st guarda por dónde va.
function rasga(x0,y0,x1,y1,r,h,m,am,st){const L=Math.hypot(x1-x0,y1-y0);if(L<.01)return;const nx=-(y1-y0)/L,ny=(x1-x0)/L,paso=Math.max(1,r*.32);for(let q=0;q<L;q+=paso){st.d+=paso;const u=q/L,g=st.fijo?1:.3+.85*clamp01(st.d/60),a=nz(st.s,st.d*.45),b=nz(st.s+31,st.d),c=nz(st.s+67,st.d*1.4),rr=Math.max(.8,r*g*(.5+1.05*a)),z=(b-.5)*r*1.5,X=lerp(x0,x1,u)+nx*z,Y=lerp(y0,y1,u)+ny*z*.7;
  if(c<.3){if(m&&Math.random()<.4)pincel(X,Y,rr*.5,h*.3,m,am*.6)}else pincel(X,Y,rr,h*(.35+1.15*c),m,am*(.55+.8*c));
  if(h>.25)for(const s of [-1,1])if(Math.random()<.5){const e=rr*R(1.05,1.7)*s,tx=X+nx*e,ty=Y+ny*e*.75,n=1+R(0,3)|0;for(let j=0;j<n;j++){const i=(tx+R(-1.4,1.4)|0)+(ty+R(-1,1)|0)*GW;if(i>=0&&i<NT&&D[i]<.14&&!O[i])D[i]=-.12}marca(tx-2,ty-2,tx+2,ty+2);if(Math.random()<.05)piedra(tx,ty,R(1,1.8),GRANO)}}}
// Salpicaduras sueltas en vez de una raya
function salpica(X,Y,r,m,h){hoyo(X+R(-2.5,2.5),Y+R(-2,2),r*R(.45,1.05),h==null?.12:h,m,R(.6,.95),1.35);for(let i=0;i<4;i++){const x=X+R(-2.4,2.4)*r|0,y=Y+R(-1.4,1.4)*r|0;if(x>0&&y>0&&x<GW-1&&y<GH){const i2=x+y*GW;if(!vivo(i2)){pon(i2,m,.9);if(Math.random()<.5)pon(i2+1,m,.8)}marca(x,y,x+1,y)}}}
function brasa(X,Y,c){if(brasas.length<TERR_CFG.brasas)brasas.push({x:X|0,y:Y|0,l:R(7,18),f:R(0,7),c})}
const COLB={1:['#fb923c','#f97316','#fde047'],7:['#a78bfa','#c4b5fd','#818cf8']};
// ---- Impacto de un ataque ----
const DURO=['ground','rock','fighting','steel','dragon','normal'];
function impacto(wx,wy,t,k){if(!TERR_CFG.activo)return;if(t==='electric')t='elec';if(t==='grass')t='leaf';k=Math.max(.3,Math.min(2.6,(k||1)))*TERR_CFG.fuerza;const X=wx/C,Y=wy/C,m=MAT[t]||0,du=DURO.includes(t);
 const r=(5.2+9*k)*(du?1.12:.95),h=(.3+.3*k)*(du?1.2:['water','ice','poison','flying','psychic','fairy'].includes(t)?.62:.9);hoyo(X,Y,r,h,m,m?.55+.35*k:0,{fire:2,ice:2.1,water:1.7,poison:1.65,elec:1.5,ghost:1.9,dark:1.9,dragon:1.8}[t]||1.4);
 const ng=Math.round((du?4:2)*k+R(0,1.6));for(let i=0;i<ng;i++){const a=i/ng*PI*2+R(-.4,.4);grieta(X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.36,a,r*R(.9,1.9)*(t==='elec'?1.35:1),1.1+.6*k,1.15+.4*k,{m:t==='elec'?6:t==='fire'?1:0})}
 // piedras: pocas y amontonadas a un lado del cráter, con alguna grande
 const np=Math.round((t==='rock'?6:du?3:.7)*k+R(0,.7)),am0=R(0,7),cp=t==='steel'?['#334155','#94a3b8','#e2e8f0','#64748b']:t==='ground'?GRANO:null;for(let i=0;i<np;i++){const a=am0+(i%5===4?PI:0)+R(-.38,.38),q=r*R(1,1.45);piedra(X+Math.cos(a)*q,Y+Math.sin(a)*q*.52,i===0&&du&&k>.9?R(3.2,5.4):R(1.2,2.4),cp)}
 cerca(X,Y,14+24*k,k,m);
 if(t==='ice')for(let i=0;i<4*k;i++){const a=R(0,7),q=r*R(.7,1.8),x=X+Math.cos(a)*q|0,y=Y+Math.sin(a)*q*.52|0,z=R(2,5)|0;for(let j=0;j<z;j++){mota(x,y-j,j>z-2?'#ffffff':'#9bd6f2');if(j<z-1)mota(x+1,y-j,'#5fa9da')}}
 if(t==='leaf'||t==='bug'||t==='fairy'){const cs=t==='leaf'?['#1f7a34','#2fa84a','#7ed957']:t==='bug'?['#6b8e23','#a3c644','#3f5a16']:['#f9a8d4','#fbcfe8','#f472b6'];for(let i=0;i<16*k;i++){const a=R(0,7),q=r*R(.4,2.1),x=X+Math.cos(a)*q,y=Y+Math.sin(a)*q*.52,c=cs[i%3];mota(x,y,c);mota(x+1,y,c);if(i%3===0)mota(x+1,y-1,cs[2])}}
 if(COLB[m])for(let i=0;i<9*k;i++){const a=R(0,7),q=r*R(0,1.3);brasa(X+Math.cos(a)*q,Y+Math.sin(a)*q*.52,COLB[m][i%3])}
 // grieta que une este cráter con otro grande
 if(k>.95){const L=golpes.filter(g=>{const d=Math.hypot(g.x-X,(g.y-Y)*1.6);return d>r*2.2&&d<120&&!g.u});if(L.length&&Math.random()<.6){const g=L[Math.floor(Math.random()*L.length)];g.u=1;une(X,Y,g.x,g.y,1.5+.4*k,1.5)}golpes.push({x:X,y:Y});if(golpes.length>24)golpes.shift()}
 total+=k*75;while(fase<TERR_CFG.fisuras.length&&total>=TERR_CFG.fisuras[fase]){fase++;fisura(X,Y)}}
function une(x0,y0,x1,y1,w,h,op){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.round(L/5)),P=[];let z=0;for(let i=1;i<=n;i++){const u=i/n;z=z*.6+R(-4,4);const nx=-(y1-y0)/L,ny=(x1-x0)/L,e=Math.sin(u*PI);P.push([lerp(x0,x1,u)+nx*z*e,lerp(y0,y1,u)+ny*z*e*.6,w*(.7+.6*Math.random()),L*u]);if(Math.random()<.12)cola.push({espera:L*u/((op&&op.v)||260),P:camino(P[P.length-1][0],P[P.length-1][1],Math.atan2(ny,nx)*(Math.random()<.5?1:-1)+R(-.5,.5),L*R(.06,.16),w*.6),i:0,x:P[P.length-1][0],y:P[P.length-1][1],h:h*.75,v:260,r:0})}cola.push({espera:0,P,i:0,x:x0,y:y0,h,v:(op&&op.v)||260,r:0,polvo:op&&op.polvo})}
// El campo entero se parte: fisura de lado a lado que pasa por donde ha caído el golpe
function fisura(X,Y){const v=fase%2===1,a=v?R(-.3,.3):PI/2+R(-.35,.35),far=v?GW*.62:GH*.72,op={v:330,polvo:1};une(X,Y,X+Math.cos(a)*far,Y+Math.sin(a)*far,4.2,2.4,op);une(X,Y,X-Math.cos(a)*far,Y-Math.sin(a)*far,4.2,2.4,op);shk=Math.max(shk,15);if(typeof log==='function'&&!(typeof lab!=='undefined'&&lab))log('💥 ¡El campo de batalla se resquebraja!')}
// ---- API en coordenadas del mundo ----
function surco(x0,y0,x1,y1,t,an,ho,st){if(!TERR_CFG.activo)return;const m=MAT[t]||0;rasga(x0/C,y0/C+2,x1/C,y1/C+2,Math.max(.8,(an||10)/C/2),(ho==null?.5:ho)*TERR_CFG.fuerza,m,m?.85:0,st||{d:0,s:R(0,200)|0,fijo:1});if(COLB[m]&&Math.random()<.35)brasa(lerp(x0,x1,.5)/C,lerp(y0,y1,.5)/C+2,COLB[m][0])}
function charco(x,y,r,t,h){if(TERR_CFG.activo)hoyo(x/C,y/C,r/C*.7,h==null?.12:h,MAT[t]||0,.95,1.5)}
function area(o,tg,t,P){if(!TERR_CFG.activo)return;const X=o.x/C,Y=o.y/C,k=Math.min(2.4,P/90),m=MAT[t]||0;cerca(X,Y,46+26*k,.45*k,m);if(t==='water'||t==='poison'||t==='ice'||t==='fire'){for(let i=0;i<9;i++){const a=R(0,7),q=R(10,62);hoyo(X+Math.cos(a)*q,Y+Math.sin(a)*q*.55,R(5,12),t==='fire'?.3:.12,m,.8,1.6)}}
 if(P>=200){impacto(o.x,o.y,t,2.5);impacto(o.x,o.y,t,1.6)}const n=t==='ground'||t==='rock'?9:5;for(let i=0;i<n;i++)grieta(X,Y,i/n*PI*2+R(-.25,.25),R(38,82)*Math.max(.7,Math.min(1.5,k)),2+.5*k,1.75,{v:300,m:t==='elec'?6:0,polvo:i%3===0})}
function limpia(){D.fill(0);A.fill(0);M.fill(0);O.fill(0);S.fill(0);repara();cola=[];brasas=[];golpes=[];total=0;fase=0;piedras=0;if(px){px.fill(0);g2.clearRect(0,0,GW,GH)}sucio=null}
// ---- Cada paso del combate ----
const tipoDe=m=>(m._chP&&m._chP.t)||(m.sc&&CUSTOM[m.sc.id]&&CUSTOM[m.sc.id].fallback&&(CUSTOM[m.sc.id].fallback()||{}).t)||(m.plan&&m.plan.t)||(m.last&&m.last.t)||'normal';
const potDe=m=>(m._chP&&m._chP.p)||(m.last&&m.last.p)||60;
const ALAIRE=new Set(['flying','ghost','psychic','fairy']);
function paso(dt){if(campo!==ref){ref=campo;limpia()}if(!TERR_CFG.activo)return;
 for(let i=cola.length-1;i>=0;i--){const q=cola[i];if(q.espera>0){q.espera-=dt;continue}q.r+=q.v*dt;while(q.i<q.P.length&&q.P[q.i][3]<=q.r){const p=q.P[q.i++];linea(q.x,q.y,p[0],p[1],Math.max(.75,p[2]*.62),q.h,q.m||0,q.m?.8:0);q.x=p[0];q.y=p[1];if(q.polvo&&q.i%5===0)humo(q.x*C,q.y*C,POLVO,1,11)}if(q.i>=q.P.length)cola.splice(i,1)}
 // Embestidas: surco por el camino
 for(const m of mons){const x=m.x,y=m.y,em=!m.dead&&!m.hide&&((typeof embiste==='function'&&embiste(m)));if(em&&m._tx!=null){const d=Math.hypot(x-m._tx,y-m._ty);if(d>1.5&&d<170){const t=tipoDe(m),p=Math.min(1.6,potDe(m)/90),al=(m.z||0)>24;if(!al)surco(m._tx,m._ty,x,y,t,ALAIRE.has(t)?6:t==='ice'||t==='water'?17+7*p:9+8*p,ALAIRE.has(t)?.2:.38+.24*p,m._su=m._su||{d:0,s:R(0,200)|0})}}if(!em)m._su=null;m._tx=x;m._ty=y}
 // Rayos y proyectiles
 for(const e of ents){if(e.anulado)continue;const o=e.o;if(!o)continue;
  if(e.cu==='_fuego'){if(!e._tr&&e.t>.15){e._tr=1;if(Math.hypot(e.x1-e.x0,e.y1-e.y0)<10)hoyo(e.x0/C,e.y0/C,e.w/C*.8,.3,1,1,1.7);else surco(e.x0,e.y0,e.x1,e.y1,'fire',e.w*1.15,.34)}continue}
  if(e.deco)continue;const cu=e.k==='u';if(!cu&&e.k!=='p'&&e.k!=='s')continue;if(cu&&(!CUSTOM[e.cu]||e.cu[0]==='_'))continue;
  if(rayoActivo(e)&&!e.cho){e._rn=(e._rn||0)+1;if(e._rn===4&&!e._tr){e._tr=1;const q=e.ap||e.tg;if(q){const t=tipoE(e),p=Math.min(1.7,(e.pw||e.dm||80)/90),dx=q.x-o.x,dy=q.y-o.y,L=Math.hypot(dx,dy)||1;if(L>50)surco(o.x+dx/L*34,o.y+dy/L*26,q.x,q.y,t,(t==='ice'||t==='water'?15:10)+9*p,.32+.26*p);if(L>50&&MAT[t])for(let z=.25;z<1;z+=R(.12,.3))salpica(lerp(o.x,q.x,z)/C+R(-6,6),lerp(o.y,q.y,z)/C+2+R(-4,4),R(3,6),MAT[t])}}continue}
  const b=posProy(e);if(b&&isFinite(b.x)&&isFinite(b.y)){const t=tipoE(e);if(MAT[t]||t==='ground'||t==='rock'){if(e._bx!=null){const d=Math.hypot(b.x-e._bx,b.y-e._by);if(d<5)continue;if(d<90){e._sd=(e._sd||0)-d;if(e._sd<=0){e._sd=R(16,46);if(MAT[t])salpica(b.x/C,b.y/C+2,R(2.5,6),MAT[t],t==='fire'||t==='elec'||t==='dragon'?.2:.1);else hoyo(b.x/C,b.y/C+2,R(1.8,3.6),.32,0,0)}}}e._bx=b.x;e._by=b.y}}}
 // Escombros que se quedan donde caen
 if(piedras<200)for(const q of FXK.esc)if(!q._t&&q.l<.09){q._t=1;if(Math.random()>.28)continue;piedras++;const X=q.x/C,Y=(q.y-q.z)/C;q.s>4.6?piedra(X,Y,q.s*.3):mota(X,Y,q.c)}
 for(const f of fuegos){f.l-=dt;if(Math.random()<.02)humo(f.x*C,f.y*C-12,'#44403c',1,12)}fuegos=fuegos.filter(f=>f.l>0);
 for(let i=brasas.length-1;i>=0;i--)if((brasas[i].l-=dt)<=0)brasas.splice(i,1)}
function dibuja(){if(!TERR_CFG.activo)return;pinta();if(!cv2)return;cx.save();cx.imageSmoothingEnabled=false;if(dim>0)cx.filter=`brightness(${1-Math.min(.5,dim)})`;if(ROTO&&OB.some(o=>o.roto)){pintaRoto();cx.drawImage(capa,0,0,GW*C,GH*C)}cx.drawImage(cv2,0,0,GW*C,GH*C);cx.restore();
 for(const b of brasas){const a=clamp01(b.l/4)*(.55+.45*Math.sin(T*6+b.f));if(a<.15)continue;cx.globalAlpha=a;cx.fillStyle=b.c;cx.fillRect(b.x*C,b.y*C,C,C)}cx.globalAlpha=1;
 // árboles y arbustos ardiendo (llamas en pixel art)
 for(const f of fuegos){const h=f.h*clamp01(f.l/2)*(1+.25*Math.sin(T*11+f.f)),q=Math.floor(T*9+f.f*3);const L=f.c||LLAMA;for(const [k,c] of [[1,L[0]],[.72,L[1]],[.42,L[2]]]){cx.fillStyle=c;const H=Math.round(h*k);for(let y=0;y<H;y++){const w=Math.max(1,Math.round((1-y/H)*h*.42*k+((y+q)%3===0?1:0))),s=Math.round(Math.sin(y*.8+q)*y/H*1.5);cx.fillRect((Math.round(f.x)+s-w)*C,(Math.round(f.y)-y)*C,(w*2)*C,C)}}}}
Campos.alCambiar(viste);if(Campos.act.id!=='pradera')viste(Campos.act);
return{bordes:()=>OB.map(o=>o.c+(o.roto?'x':'')).join(' '),rompe:(j,m)=>{OB[j].m=m;rompe(OB[j])},impacto,surco,charco,area,limpia,paso,dibuja,grieta:(x,y,a,L)=>grieta(x/C,y/C,a,L/C,1.7,1.2),fisura:(x,y)=>{fase++;fisura(x/C,y/C)},info:()=>({total,fase,cola:cola.length,piedras})}})();
// Las marcas de los golpes fuertes (espectaculo.js) y las que pongan los ataques a mano pasan a ser para siempre
marcaSuelo=function(x,y,t,k){Terreno.impacto(x,y,t,((k||1)-.62)*1.35)};
{const s0=step;step=function(dt){s0(dt);if(hs>0)return;Terreno.paso(dt)}}
{const c0=fxCapa;fxCapa=function(capa){if(capa==='suelo')Terreno.dibuja();c0(capa)}}
// Golpes flojos (dejan una marca pequeña) y ataques en área (destrozan alrededor del que los lanza)
{const h0=hit;hit=function(tg,dm,t,o,e){const hp=tg?tg.hp:0,r=h0.apply(this,arguments);if(!tg||!o||tg.hp>=hp)return r;const v=o.last||{},P=Math.max(dm||0,v.p||0);
 if(P<45&&(tg._tfT==null||T-tg._tfT>.1)){tg._tfT=T;Terreno.impacto(tg.x+R(-9,9),tg.y+8,t,.3+P/130)}
 if(v.cat!=='sta'&&o!==tg&&(v.est==='area'||(typeof AREA_TODOS!=='undefined'&&AREA_TODOS.has(v.key)))&&(o._taT==null||T-o._taT>1.2)){o._taT=T;Terreno.area(o,tg,t,P)}return r}}
// Laboratorio: botón para dejar el campo como nuevo
{const b=typeof document!=='undefined'&&document.querySelector('#lauto');if(b){const n=document.createElement('button');n.id='lter';n.textContent='🧹 Reparar campo';n.title='Borra los destrozos del suelo';n.onclick=()=>Terreno.limpia();b.after(n)}}
