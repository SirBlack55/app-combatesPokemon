// CORONAS DE TERACRISTAL · una joya por teratipo (diseño propio). Va DESPUÉS de _escena.js y ANTES de tera.js.
// Cada joya se talla una sola vez en un lienzo de 200×200 y luego se copia: dibujarla no cuesta nada.
// Para cambiar una corona: edita su entrada en JOYAS. Las piezas se dan como polígonos y gema() pone las facetas, las luces y las aristas solo.
//   TeraCorona.spr(tipo) → lienzo de la corona · TeraCorona.pon(tipo,x,y,ancho,t,alfa) → la dibuja con su resplandor y sus destellos
const TeraCorona=(()=>{
const{lienzo,rgb,rgba,ARCO7,colorTipo,oscuroTipo}=TRF,HEX=c=>'#'+c.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join(''),mx=(a,b,u)=>{const p=rgb(a),q=rgb(b);return HEX([0,1,2].map(i=>p[i]+(q[i]-p[i])*u))};
const col=t=>t==='stellar'?'#7dd3fc':mx(colorTipo(t),oscuroTipo(t),t==='normal'?.12:.4),osc=c=>mx(c,'#0a0f2e',.62);
// Talla una pieza: P = contorno, (X,Y) = centro, k = tamaño de la mesa de arriba (0-1). cs = colores por faceta (para la Astral)
function gema(g,P,X,Y,c,k,cs){const n=P.length,Q=P.map(p=>[X+(p[0]-X)*k,Y+(p[1]-Y)*k]),D=osc(c);g.lineJoin='round';
 g.lineWidth=9;g.strokeStyle='rgba(8,12,36,.55)';g.beginPath();P.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.stroke();
 for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],e=Q[(i+1)%n],d=Q[i],ux=b[0]-a[0],uy=b[1]-a[1],L=Math.hypot(ux,uy)||1;let nx=uy/L,ny=-ux/L;if(nx*((a[0]+b[0])/2-X)+ny*((a[1]+b[1])/2-Y)<0){nx=-nx;ny=-ny}
  const l=-.55*nx-.8*ny+(i%2?.1:-.06),q=cs?cs[i%cs.length]:c;g.fillStyle=l>0?mx(q,'#ffffff',Math.min(.74,l*.66+.04)):mx(q,osc(q),Math.min(.85,-l*.8+.05));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(e[0],e[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill()}
 if(k>.02){const x0=Math.min(...Q.map(p=>p[0])),x1=Math.max(...Q.map(p=>p[0])),y0=Math.min(...Q.map(p=>p[1])),y1=Math.max(...Q.map(p=>p[1])),G=g.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,mx(c,'#ffffff',.88));G.addColorStop(.42,mx(c,'#ffffff',.42));G.addColorStop(.5,mx(c,'#ffffff',.08));G.addColorStop(1,mx(c,D,.25));
  g.fillStyle=G;g.beginPath();Q.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill()}
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<n;i++){g.moveTo(P[i][0],P[i][1]);g.lineTo(Q[i][0],Q[i][1])}Q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
 g.lineWidth=3;g.strokeStyle='#ffffff';g.beginPath();P.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.stroke();g.lineWidth=1.2;g.strokeStyle=D;g.stroke()}
const esp=P=>P.map(p=>[200-p[0],p[1]]).reverse();                                                   // la misma pieza en espejo
const poli=(X,Y,r,n,a0,k)=>Array.from({length:n},(_,i)=>{const a=a0+i/n*PI*2,q=k&&i%2?r*k:r;return[X+Math.cos(a)*q,Y+Math.sin(a)*q]});
const punta=(X,Y,a,l,w)=>{const p=(u,v)=>[X+Math.cos(a)*u-Math.sin(a)*v,Y+Math.sin(a)*u+Math.cos(a)*v];return[p(0,-w*.7),p(l*.72,-w),p(l,0),p(l*.72,w),p(0,w*.7)]};   // cristal con punta hacia el ángulo a
const JOYAS={
 normal(g,c){for(const s of[0,1]){const P=[[60,118],[40,104],[34,84],[52,90],[70,104]];gema(g,s?esp(P):P,s?146:54,100,c,.4)}gema(g,[[30,56],[62,56],[100,56],[138,56],[170,56],[100,130]],100,76,c,.0);gema(g,[[58,20],[100,15],[142,20],[170,56],[100,57],[30,56]],100,40,mx(c,'#ffffff',.3),.55)},
 fire(g,c){for(const s of[0,1]){const P=[[70,122],[48,104],[40,80],[48,54],[56,72],[66,64],[78,92]];gema(g,s?esp(P):P,s?138:62,92,mx(c,'#fde047',.35),.4)}
  gema(g,[[106,8],[113,34],[130,50],[137,80],[128,108],[112,126],[88,126],[72,108],[64,82],[74,56],[84,68],[92,36]],100,86,c,.5);gema(g,[[101,66],[112,88],[108,108],[100,116],[91,108],[88,90]],100,96,'#fde68a',.45)},
 water(g,c){for(const s of[0,1]){const P=[[78,124],[50,116],[34,94],[40,66],[54,82],[74,92]];gema(g,s?esp(P):P,s?146:54,96,mx(c,'#e0f2fe',.3),.42)}
  gema(g,[[100,8],[117,42],[134,72],[136,98],[122,120],[100,128],[78,120],[64,98],[66,72],[83,42]],100,84,c,.52)},
 elec(g,c){for(const a of[-.62,.62])gema(g,punta(100+a*52,118,-PI/2+a,62,9),100+a*70,90,mx(c,'#f59e0b',.4),.35);gema(g,[[118,6],[70,74],[94,78],[78,130],[134,58],[108,54]],101,66,c,.42)},
 leaf(g,c){const H=[[100,130],[84,102],[78,70],[86,36],[100,8],[114,36],[122,70],[116,102]],R0=(P,a,x,y,k)=>P.map(p=>{const u=(p[0]-100)*k,v=(p[1]-130)*k;return[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]});
  for(const a of[-1.02,1.02]){const P=R0(H,a,100,128,.78),m=P.reduce((q,p)=>[q[0]+p[0]/8,q[1]+p[1]/8],[0,0]);gema(g,P,m[0],m[1],mx(c,'#bbf7d0',.2),.34)}for(const a of[-.5,.5]){const P=R0(H,a,100,130,.84),m=P.reduce((q,p)=>[q[0]+p[0]/8,q[1]+p[1]/8],[0,0]);gema(g,P,m[0],m[1],mx(c,'#14532d',.18),.34)}gema(g,H,100,74,c,.36)},
 ice(g,c){for(const[a,l,w]of[[-1.12,74,10],[1.12,74,10],[-.58,96,12],[.58,96,12]])gema(g,punta(100+a*14,126,-PI/2+a,l,w),100+a*14+Math.sin(a)*l*.5,126-Math.cos(a)*l*.5,mx(c,'#38bdf8',.22),.42);gema(g,punta(100,130,-PI/2,122,15),100,72,c,.44)},
 fighting(g,c){gema(g,poli(100,72,64,16,-PI/2,.56),100,72,c,.52);gema(g,poli(100,72,20,6,0),100,72,'#fde68a',.5)},
 poison(g,c){gema(g,poli(66,102,22,9,.2),66,102,mx(c,'#a3e635',.35),.5);gema(g,poli(138,98,26,9,.5),138,98,mx(c,'#4c1d95',.2),.5);gema(g,poli(100,64,40,11,-PI/2),100,64,c,.52);gema(g,poli(146,44,12,7,0),146,44,mx(c,'#a3e635',.3),.5);gema(g,poli(54,54,10,7,0),54,54,c,.5)},
 ground(g,c){for(const[x,y,w,h,q]of[[62,126,36,66,.12],[140,126,34,60,.2],[100,130,48,116,0]]){const b=mx(c,'#78350f',q);gema(g,[[x,y-h],[x+w,y],[x+w*.12,y+6]],x+w*.36,y-h*.32,mx(b,'#3b1d08',.28),.02);gema(g,[[x,y-h],[x+w*.12,y+6],[x-w,y]],x-w*.3,y-h*.32,mx(b,'#fff7ed',.22),.02)}},
 flying(g,c){const A=[[98,112],[80,92],[52,84],[20,62],[8,30],[34,42],[30,16],[56,40],[60,14],[82,54],[96,78]];gema(g,A,60,60,mx(c,'#ffffff',.25),.34);gema(g,esp(A),140,60,mx(c,'#ffffff',.25),.34);gema(g,[[100,44],[116,76],[100,130],[84,76]],100,80,c,.42)},
 psychic(g,c){for(const a of[-.74,-.38,0,.38,.74])gema(g,punta(100+a*62,58+Math.abs(a)*16,-PI/2+a,a?40:52,6),100+a*78,36+Math.abs(a)*16,mx(c,'#fbcfe8',.3),.4);
  gema(g,[[32,86],[60,60],[100,48],[140,60],[168,86],[140,112],[100,124],[60,112]],100,86,c,.66);gema(g,poli(100,86,22,10,0),100,86,'#7dd3fc',.5);g.fillStyle='#1e1b4b';g.beginPath();g.ellipse(100,86,5,11,0,0,7);g.fill()},
 bug(g,c){const A=[[96,86],[70,44],[36,16],[14,28],[20,58],[52,80]],B=[[96,92],[56,92],[28,106],[34,128],[62,126],[88,110]];for(const P of[A,B]){gema(g,P,P===A?50:58,P===A?54:110,mx(c,'#ecfccb',.35),.46);gema(g,esp(P),P===A?150:142,P===A?54:110,mx(c,'#ecfccb',.35),.46)}
  g.strokeStyle='#ffffff';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(100+s*4,44);g.quadraticCurveTo(100+s*12,22,100+s*26,14);g.stroke()}gema(g,[[100,34],[112,54],[112,104],[100,130],[88,104],[88,54]],100,80,mx(c,'#365314',.18),.46)},
 rock(g,c){gema(g,[[40,92],[62,82],[74,104],[66,128],[40,126],[30,110]],52,106,mx(c,'#44403c',.25),.5);gema(g,[[140,86],[164,96],[170,118],[152,130],[130,122],[126,102]],148,108,mx(c,'#fef3c7',.18),.5);gema(g,[[82,22],[116,14],[138,42],[146,82],[126,122],[84,126],[60,96],[58,54]],102,72,c,.5)},
 ghost(g,c){gema(g,[[92,6],[122,20],[140,52],[140,92],[156,126],[128,116],[112,132],[98,116],[80,132],[68,114],[44,124],[60,90],[62,50],[78,28],[104,30]],100,72,c,.6);g.fillStyle='#fef08a';for(const s of[-1,1]){g.beginPath();g.ellipse(100+s*16,68,6,11,s*.25,0,7);g.fill()}g.fillStyle='#1e1b4b';for(const s of[-1,1]){g.beginPath();g.arc(100+s*15,71,3,0,7);g.fill()}},
 dragon(g,c){const A=[[82,122],[54,106],[34,74],[30,34],[14,10],[50,24],[62,60],[78,82],[94,94]];gema(g,A,54,68,mx(c,'#1e1b4b',.12),.38);gema(g,esp(A),146,68,mx(c,'#1e1b4b',.12),.38);gema(g,[[100,24],[122,62],[100,130],[78,62]],100,72,mx(c,'#f0abfc',.2),.44)},
 dark(g,c){const d=mx(c,'#1e293b',.4),Q=[],R0=[],n=8;for(let i=0;i<=n;i++){const a=-.72+i/n*(PI+1.44),w=30*Math.pow(Math.sin(i/n*PI),.75);Q.push([100+Math.cos(a)*62,66+Math.sin(a)*60]);R0.push([100+Math.cos(a)*(62-w),66+Math.sin(a)*(60-w)])}   // luna con las puntas hacia arriba, faceta a faceta
  for(let i=0;i<n;i++)gema(g,i===0?[Q[0],Q[1],R0[1]]:i===n-1?[Q[i],Q[n],R0[i]]:[Q[i],Q[i+1],R0[i+1],R0[i]],(Q[i][0]+R0[i+1][0])/2,(Q[i][1]+R0[i+1][1])/2,d,.38);gema(g,poli(100,48,27,8,-PI/2,.42),100,48,'#f87171',.5)},
 steel(g,c){const P=[];for(let i=0;i<8;i++)for(const[d,r]of[[-.2,56],[.2,56],[.27,42],[.52,42]]){const a=i/8*PI*2+d-PI/2;P.push([100+Math.cos(a)*r,72+Math.sin(a)*r])}gema(g,P,100,72,c,.62);gema(g,poli(100,72,20,6,PI/6),100,72,mx(c,'#334155',.45),.55)},
 fairy(g,c){for(const s of[0,1]){const P=[[62,96],[34,96],[14,76],[12,50],[36,60],[60,72]];gema(g,s?esp(P):P,s?162:38,76,mx(c,'#ffffff',.45),.4)}gema(g,[[100,130],[60,90],[48,60],[56,34],[78,26],[93,36],[100,52],[107,36],[122,26],[144,34],[152,60],[140,90]],100,72,c,.52)},
 stellar(g){for(let i=0;i<9;i++){const a=-PI+i/8*PI;gema(g,punta(100+Math.cos(a)*26,78+Math.sin(a)*22,a,i%2?44:56,8),100+Math.cos(a)*50,78+Math.sin(a)*46,mx(ARCO7[i%7],'#ffffff',.12),.4)}gema(g,poli(100,82,46,12,-PI/2,.6),100,82,'#bae6fd',.46,ARCO7)},
};
const SPR={};
// La corona entera: diadema de puntas de cristal + aro + joya del tipo
function spr(t){if(SPR[t])return SPR[t];const L=lienzo(200,200),g=L.getContext('2d'),c=col(t),as=t==='stellar',ci=i=>as?mx(ARCO7[i%7],'#ffffff',.1):mx(c,'#ffffff',i%2?0:.16);
 for(const i of[0,6,1,5,2,4,3]){const u=(i-3)/3,x=100+u*62,y=160-Math.abs(u)*11,l=30+(3-Math.abs(i-3))*3;gema(g,punta(x,y,-PI/2+u*.5,l,8.5),x+Math.sin(u*.5)*l*.45,y-Math.cos(u*.5)*l*.45,ci(i),.4)}
 g.save();(JOYAS[t]||JOYAS.normal)(g,c);g.restore();
 // aro de delante
 const P=[],n=8;for(let i=0;i<=n;i++){const u=i/n*2-1;P.push([100+u*72,146+Math.sqrt(1-u*u*.86)*24])}for(let i=n;i>=0;i--){const u=i/n*2-1;P.push([100+u*66,132+Math.sqrt(1-u*u*.86)*22])}
 gema(g,P,100,160,as?'#e0f2fe':mx(c,'#ffffff',.04),.0);for(let i=0;i<5;i++){const u=(i-2)/2.6;gema(g,poli(100+u*62,143+Math.sqrt(1-u*u*.8)*23,i===2?10:6.5,6,0),100+u*62,143+Math.sqrt(1-u*u*.8)*23,as?ARCO7[(i*2)%7]:mx(c,'#ffffff',.5),.45)}
 L._k='corona-'+t;return SPR[t]=L}
// (x,y) = parte de abajo de la corona, ancho en píxeles
function pon(t,x,y,w,tt,al,sinLuz){const S=spr(t),c=t==='stellar'?ARCO7[Math.floor(tt*3)%7]:colorTipo(t),a=al==null?1:al,h=w;if(a<=0)return;
 if(!sinLuz){aura(x,y-h*.55,w*.85,w*.8,c,.5*a);glow(x,y-h*.55,w*.8,c,.35*a)}
 cx.save();cx.globalAlpha*=a;cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(S,x-w/2,y-h*.9,w,h);
 if(w>60){cx.globalCompositeOperation='multiply';cx.globalAlpha*=.75;cx.drawImage(S,x-w/2,y-h*.9,w,h);cx.globalCompositeOperation='source-over';cx.globalAlpha/=.75}   // en grande, más color: el resplandor de la escena la aclara
 const b=(tt*.55)%1.9;if(b<1){const q=sprBrillo(S,b);cx.globalCompositeOperation='lighter';cx.drawImage(q,x-w/2,y-h*.9,w,h)}cx.restore();   // brillo que la recorre
 for(let i=0;i<3;i++){const f=(tt*.8+i*.37)%1,s=Math.sin(f*PI),P=[[-.24,-.62],[.2,-.78],[.02,-.36]][i];if(s>.5)estrella4(x+P[0]*w,y+P[1]*h,w*.17*s,'#ffffff',a*(s-.5)*2,f)}}
let _br=null;
function sprBrillo(S,b){if(!_br)_br=lienzo(100,100);const g=_br.getContext('2d');g.globalCompositeOperation='copy';g.globalAlpha=1;g.drawImage(S,0,0,100,100);g.globalCompositeOperation='source-in';const G=g.createLinearGradient(-14+b*130,0,6+b*130,14);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.5)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,100,100);return _br}
// La joya sola, sin diadema (la usa el Poder Z)
const JS={};function joya(t){if(!JS[t]){const L=lienzo(200,140);(JOYAS[t]||JOYAS.normal)(L.getContext('2d'),col(t));JS[t]=L}return JS[t]}
return{spr,pon,joya,JOYAS,gema,col,mx}
})();
