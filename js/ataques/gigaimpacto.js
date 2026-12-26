// Gigaimpacto (giga-impact) — como en los juegos y el anime: el Pokémon revienta el suelo bajo sus pies y enciende un aura
// dorada y verde que crece a golpes mientras las rocas flotan; por un instante todo se recoge dentro de él… y sale disparado
// como un cometa, rompiendo la barrera del sonido y abriendo un surco en el campo. Al chocar, el tiempo se para y una bomba
// amarilla levanta un hongo de humo, deja un cráter y al atacante agotado, jadeando. Choca como embestida.
(()=>{
const CARGA=.86,IMPL=.7,VIAJE=.18,GOLPE=CARGA+VIAJE,CANSA=.9,DUR=GOLPE+1.45;
// ---- Humo y polvo de dibujos animados: bolas con contorno, base y luz, que se funden en una sola nube ----
const POLVO=[['#5b4b32','#a48e66','#bfab82'],['#524530','#927e5a','#b09c74']];
const BOMBA=[[0,'#ea580c','#fde047','#fffef0'],[.22,'#c2410c','#facc15','#fef3a8'],[.42,'#7c2d12','#fb923c','#fdba74'],[.62,'#3f3a36','#8a7f76','#b8aea4'],[2,'#3f3a36','#8a7f76','#b8aea4']];
const mezcla=(a,b,u)=>{const f=(c,i)=>parseInt(c.slice(i,i+2),16);return'rgb('+[1,3,5].map(i=>Math.round(lerp(f(a,i),f(b,i),u))).join(',')+')'};
function tonos(q){if(q.c!=null)return POLVO[q.c];const v=1-q.l/q.m;let i=0;while(i<BOMBA.length-2&&v>=BOMBA[i+1][0])i++;const A=BOMBA[i],B=BOMBA[i+1],u=clamp01((v-A[0])/(B[0]-A[0]));return[1,2,3].map(j=>mezcla(A[j],B[j],u))}
function nube(L){if(!L.length)return;const D=L.map(q=>{const v=1-q.l/q.m;return{q,r:Math.max(.1,q.r*(.35+.65*suave(v/.18))*(1+q.gr*v)*(v>.6?1-suave((v-.6)/.4):1)),c:tonos(q)}});cx.save();const bola=(x,y,r,c)=>{if(r<=.2)return;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};for(const d of D)if(d.r>1.5)bola(d.q.x,d.q.y,d.r+2,d.c[0]);for(const d of D)bola(d.q.x,d.q.y,d.r,d.c[1]);for(const d of D)bola(d.q.x-d.r*.22,d.q.y-d.r*.26,d.r*.62,d.c[2]);cx.restore()}
function mueve(L,dt){for(const q of L){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.pow(q.f||.03,dt);q.vy*=Math.pow(q.f||.03,dt)}return L.filter(q=>q.l>0)}
const polvo=(x,y,vx,vy,r,l)=>({x,y,vx,vy,r,gr:.35,l,m:l,c:Math.random()<.5?0:1});
function vista(){const M=cx.getTransform(),a=M.a||1,d=M.d||1;return{x:-M.e/a,y:-M.f/d,w:cx.canvas.width/a,h:cx.canvas.height/d}}
// Aura de llamas: lenguas afiladas que suben por todo el cuerpo (fuera verde, dentro dorada, núcleo casi blanco)
function llamas(x,y,k,h){if(k<=.02)return;cx.save();for(const [e,c,a] of [[1.22,'#15803d',.5],[1.02,'#4ade80',.75],[.84,'#eab308',.9],[.62,'#fde047',.95],[.36,'#fffbe0',.8]]){cx.globalAlpha=a*clamp01(k*1.4);cx.fillStyle=c;cx.beginPath();const n=9,w=52*e*(.7+.3*k);cx.moveTo(x-w,y+8);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,al=h*e*k*(1-u*u*.4)*(.78+.3*Math.sin(T*23+i*2.3+e*4)),px=x+u*w,sw=Math.sin(T*15+i*1.9)*7*k;cx.quadraticCurveTo(px-w/n*.5+sw*.3,y-al*.55,px+sw,y-al);cx.quadraticCurveTo(px+w/n*.7,y-al*.45,x+((i+1)/n*2-1)*w,y-al*.16)}cx.lineTo(x+w,y+8);cx.quadraticCurveTo(x,y+24*e,x-w,y+8);cx.fill()}cx.restore()}
function grietas(n,l0,l1){return Array.from({length:n},(_,i)=>{const b=i/n*PI*2+R(-.2,.2),L=R(l0,l1),P=[[0,0]];for(let j=1;j<=5;j++){const u=j/5,z=R(-.16,.16);P.push([Math.cos(b+z)*L*u,Math.sin(b+z)*L*u])}return P})}
function pintaGrietas(x,y,G,u,cal,a){if(a<=0||u<=0)return;cx.save();cx.translate(x,y);cx.scale(1,.42);cx.lineCap='round';cx.lineJoin='round';for(const [w,c,q] of [[9,'#1c1917',.85],[4.5,'#f59e0b',cal],[1.8,'#fef9c3',cal]]){if(q<=0)continue;cx.globalAlpha=clamp01(q*a);cx.strokeStyle=c;for(const P of G)for(let i=1;i<P.length;i++){if((i-1)/5>=u)break;cx.lineWidth=w*(1.1-i/6);cx.beginPath();cx.moveTo(P[i-1][0],P[i-1][1]);cx.lineTo(P[i][0],P[i][1]);cx.stroke()}}cx.restore()}
CUSTOM['giga-impact']={
 mv:{cu:'giga-impact',r:360,tk:0,est:'contacto'},choque:{},
 fallback:()=>({n:'Gigaimpacto',key:'giga-impact',p:150,cd:10,c:1,r:360,u:0,t:'normal',cat:'phy',acc:90,sty:'hit',cu:'giga-impact',est:'contacto'}),
 start(m,tg,p){m.sc={id:'giga-impact',t:0,p};bn={s:p.n,c:'#facc15',l:1.8};cz=.07;
  nuevaFx('giga-impact',m,tg,{life:DUR,p,sc:m.sc,x0:m.x,y0:m.y,po:[],bo:[],H:[],an:[],G0:grietas(9,44,86),fu:0,pi:Array.from({length:9},(_,i)=>({b:i/9*PI*2+R(-.2,.2),r:R(40,74),s:R(5,10),h:R(34,84),d:R(0,.3),i,v:R(-5,5)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:CANSA,rebote:0,sqz:.24,sep:34,alGolpe(tg){m.tilt=0;const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,an:Math.atan2(tg.y-s.y0,tg.x-s.x0),tg};golpe(tg,m,s.p);tg.flash=.16;hs=Math.max(hs,.13);shk=Math.max(shk,26)}});
  if(m.dead)return r;const t=s.t;
  if(t<CARGA){m.x+=Math.sin(t*95)*(.4+1.1*t/CARGA);m.z=11*suave(t/.5)*(1-suave((t-IMPL)/.1));if(t>IMPL)m.sqz=.24+.2*suave((t-IMPL)/.1)}else if(m.embiste){m.z=5;m.tilt=(Math.cos(m.a)<0?-1:1)*.4}
  else if(s.go){const d=T-s.go.T0;m.z=0;m.sqz=(.24+.1*Math.sin(d*17))*clamp01((CANSA-d)/.2);m.tilt=(Math.cos(m.a)<0?-1:1)*.07*clamp01((CANSA-d)/.2)}
  if(r){m.z=0;m.tilt=0;m.sqz=0}return r},
 eup(e,dt){const o=e.o,g=e.go=e.sc.go;e.t+=dt;e.life=DUR-e.t;e.po=mueve(e.po,dt);e.bo=mueve(e.bo,dt);
  if(!g&&(o.dead||o.sc!==e.sc)){e.corte=(e.corte||.35)-dt;e.life=Math.max(0,e.corte-.02);e.fu=0;return}
  if(e.t<CARGA){e.x0=o.x;e.y0=o.y;const p=e.t<.12?0:e.t<.4?1:2;e.fu=[0,.62,1][p]*(p===1?suave((e.t-.12)/.09):p?lerp(.62,1,suave((e.t-.4)/.1)):1)*(1-suave((e.t-IMPL)/.11));shk=Math.max(shk,2+4*e.t/CARGA);
   // dos estallidos de poder: el suelo se hunde y el polvo sale en corona
   if(p>(e.pa||0)){e.pa=p;shk=Math.max(shk,p*6+4);luz(o.x,o.y,'#fde047',120+p*40,.5);onda(o.x,o.y-30,p>1?'#4ade80':'#fde047',90+p*35);for(let i=0;i<26;i++){const b=i/26*PI*2;e.po.push(polvo(o.x+Math.cos(b)*18,o.y+8+Math.sin(b)*7,Math.cos(b)*R(190,300)*p**.5,Math.sin(b)*R(70,115)*p**.5,R(7,15),R(.35,.65)))}}
   if(e.t>IMPL){const C=cen(o),a=R(0,7);for(let i=0;i<3;i++){const b=a+i*2.1;pt({x:C.x+Math.cos(b)*88,y:C.y+Math.sin(b)*76,vx:-Math.cos(b)*620,vy:-Math.sin(b)*540,l:.13,c:i?'#fde047':'#4ade80',s:3.4,sh:'v',g:1})}}
   else if(e.t>.12)pt({x:o.x+R(-44,44),y:o.y+R(-10,16),vx:R(-8,8),vy:-R(220,420),l:.35,c:['#fde047','#4ade80','#fff'][Math.floor(R(0,3))],s:R(2.4,4),sh:'v',g:1});return}
  if(!e.sa){e.sa=1;e.x0=e.sc.x0==null?o.x:e.sc.x0;e.y0=e.sc.y0==null?o.y:e.sc.y0;shk=Math.max(shk,16);destello(e.x0,e.y0-32,'#fffbe0',70);escombros(e.x0,e.y0,'#78716c',12,300);for(let i=0;i<20;i++){const b=e.t+i/20*PI*2;e.po.push(polvo(e.x0,e.y0+6,Math.cos(b)*R(170,340),Math.sin(b)*R(60,130)-15,R(11,19),R(.6,1)))}}
  if(o.embiste){e.fu=1;shk=Math.max(shk,9);const L=e.H[e.H.length-1];e.H.push({x:o.x,y:o.y});if(L){const an=Math.atan2(o.y-L.y,o.x-L.x);e.ang=an;if(!e.an.length||Math.hypot(o.x-e.an[e.an.length-1].x,o.y-e.an[e.an.length-1].y)>62)e.an.push({x:o.x,y:o.y-32,a:an,t:e.t});const n=Math.max(1,Math.round(Math.hypot(o.x-L.x,o.y-L.y)/9));for(let i=0;i<n&&e.po.length<110;i++){const u=i/n,s=Math.random()<.5?1:-1;e.po.push(polvo(lerp(L.x,o.x,u),lerp(L.y,o.y,u)+7,-Math.sin(an)*s*R(30,110)-Math.cos(an)*40,Math.cos(an)*s*R(30,110)*.6-R(8,36),R(7,14),R(.45,.9)))}}return}
  if(!g)return;const d=T-g.T0;e.fu=clamp01(1-d/.14);
  if(!e.ex){e.ex=1;e.H.push({x:g.gx,y:g.gy});e.G=grietas(13,96,178);luz(g.gx,g.gy,'#fde047',340,1);sfl=.22;sfc='#fffbe0';escombros(g.gx,g.gy,'#78716c',22,430);
   e.ro=Array.from({length:12},(_,i)=>({b:i/12*PI*2+R(-.2,.2),v:R(120,290),h:R(330,560),s:R(7,14),i,w:R(-9,9)}));
   // la bomba: bola que se abre, corona a ras de suelo y tallo que sube
   for(let i=0;i<26;i++){const b=R(0,7),v=R(60,380);e.bo.push({x:g.x+Math.cos(b)*8,y:g.y+Math.sin(b)*6,vx:Math.cos(b)*v,vy:Math.sin(b)*v*.8-R(20,120),r:R(17,31),gr:.35,f:.012,l:0,m:0})}
   for(let i=0;i<18;i++){const b=i/18*PI*2;e.bo.push({x:g.gx,y:g.gy+4,vx:Math.cos(b)*R(330,470),vy:Math.sin(b)*R(130,190),r:R(12,20),gr:.4,f:.02,l:0,m:0})}
   for(const q of e.bo)q.l=q.m=R(.75,1.25)}
  if(d>.12&&d<.42&&e.bo.length<80){const l=R(.7,1);e.bo.push({x:g.x+R(-16,16),y:g.y+R(-14,8),vx:R(-46,46),vy:-R(220,380),r:R(13,22),gr:.5,f:.05,l,m:l})}
  if(d<.3)for(let i=0;i<3;i++){const b=R(0,7);pt({x:g.x,y:g.y,vx:Math.cos(b)*R(260,620),vy:Math.sin(b)*R(220,520),l:R(.25,.5),c:['#fff','#fde047','#4ade80'][i],s:R(3,5),sh:'v',g:1})}
  // agotado: jadea, suelta vapor y gotas de sudor
  if(!o.dead&&d>.4&&d<CANSA&&(e.va=(e.va||0)-dt)<=0){e.va=.16;const C=cen(o),q=polvo(C.x+R(-14,14),C.y-22,R(-16,16),-R(40,75),R(4,7),.6);e.po.push(q);pt({x:C.x+R(-24,24),y:C.y-R(14,32),vx:R(-60,60),vy:-R(50,100),gy:420,l:.5,c:'#7dd3fc',s:3.4})}},
 // surco abierto en el campo por la embestida
 surco(e,a){const H=e.H;if(H.length<2||a<=0)return;const A=H[0],B=H[H.length-1],an=Math.atan2(B.y-A.y,B.x-A.x),L=Math.hypot(B.x-A.x,B.y-A.y),n=Math.max(3,Math.round(L/16)),az=i=>{const s=Math.sin(i*91.7+e.x0)*4371.3;return s-Math.floor(s)};cx.save();cx.globalAlpha=clamp01(a);for(const [w,c] of [[15,'#5b4a30'],[10,'#2b2115']]){cx.fillStyle=c;cx.beginPath();for(const s of [1,-1])for(let j=0;j<=n;j++){const i=s>0?j:n-j,u=i/n,q=w*(.25+.75*Math.sin(clamp01(u*1.1+.08)*PI*.62))*(.75+.5*az(i+s*40));cx.lineTo(lerp(A.x,B.x,u)-Math.sin(an)*q*s,lerp(A.y,B.y,u)+7+Math.cos(an)*q*s*.55)}cx.closePath();cx.fill()}cx.restore();const q=clamp01(1-(e.t-GOLPE)/.4);if(q>0){cx.save();cx.globalAlpha=.9*q;cx.strokeStyle='#fbbf24';cx.lineCap='round';cx.lineWidth=3.5;cx.beginPath();cx.moveTo(A.x,A.y+7);cx.lineTo(B.x,B.y+7);cx.stroke();cx.restore()}},
 esuelo(e){const o=e.o,g=e.go,f=clamp01((DUR-e.t)/.45)*(e.corte!=null?clamp01(e.corte/.35):1),V=vista();
  if(e.t<GOLPE+.5){const k=suave(e.t/.3)*(g?clamp01(1-(T-g.T0)/.5):1)*(e.corte!=null?clamp01(e.corte/.35):1);cx.save();cx.globalAlpha=.46*k;cx.fillStyle='#14100a';cx.fillRect(V.x-40,V.y-40,V.w+80,V.h+80);cx.restore()}
  if(e.t>.12){const k=suave((e.t-.12)/.12);aura(e.x0,e.y0+7,60*k,26*k,'#1c1917',.8*f);pintaGrietas(e.x0,e.y0+7,e.G0,e.t<.4?.55*k:.55+.45*suave((e.t-.4)/.1),e.t<CARGA?1:clamp01(1-(e.t-CARGA)/.5),f)}
  if(e.t<CARGA&&e.corte==null)for(let i=0;i<3;i++){const u=(e.t*2.6+i/3)%1;elipse(e.x0,e.y0+7,24+u*94,i%2?'#4ade80':'#fde047',(1-u)*e.fu,4*(1-u)+1,.42)}
  this.surco(e,f);
  if(g){const d=T-g.T0,k=suave(d/.1);aura(g.gx,g.gy+6,130*k,56*k,'#1c1917',.85*f);
   // cráter: borde levantado y fondo oscuro
   cx.save();cx.globalAlpha=f;for(const [r,c,dy] of [[60,'#8a7350',0],[53,'#4a3b26',2],[42,'#241b10',4]]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<=22;i++){const b=i/22*PI*2,q=r*k*(1+.09*Math.sin(i*2.6)+.06*Math.sin(i*5.1));cx.lineTo(g.gx+Math.cos(b)*q,g.gy+6+dy+Math.sin(b)*q*.42)}cx.closePath();cx.fill()}cx.restore();
   pintaGrietas(g.gx,g.gy+6,e.G||[],suave(d/.12),clamp01(1-(d-.25)/.7),f);aura(g.gx,g.gy+6,170,72,'#facc15',.6*clamp01(1-d/.45));
   for(let i=0;i<4;i++){const u=clamp01((d-i*.07)/.5);if(u>0&&u<1)elipse(g.gx,g.gy+6,26+suave(u)*(235-i*28),['#fff','#fde047','#4ade80','#fb923c'][i],1-u,15*(1-u)+1,.42)}}},
 edraw(e){const o=e.o,g=e.go,V=vista();
  if(e.t<CARGA&&e.corte==null&&!o.dead){const C=cen(o),y=o.y+4-(o.z||0),k=e.fu;
   for(const p of e.pi){const u=suave((e.t-.12-p.d)/.4);if(u>0){const x=o.x+Math.cos(p.b)*p.r,Y=o.y+6+Math.sin(p.b)*p.r*.42;sombra(x,Y,p.s*.7,.25);roca(x+Math.sin(T*50+p.i)*.8,Y-p.h*u-Math.sin(T*4+p.i)*4,p.s,p.i+e.t*p.v,p.i)}}
   if(k>.02){const w=(13+9*Math.sin(T*47))*k;cx.save();const q=cx.createLinearGradient(0,y,0,V.y-10);q.addColorStop(0,'rgba(253,224,71,.6)');q.addColorStop(.5,'rgba(74,222,128,.3)');q.addColorStop(1,'rgba(74,222,128,0)');cx.fillStyle=q;cx.fillRect(o.x-w-14,V.y-10,(w+14)*2,y-V.y+10);cx.restore();cx.save();cx.globalAlpha=.82;llamas(o.x,y,k,e.t<.4?104:142);cx.restore();copiaSprite(o,o.x,o.y,.9,'brightness(1.25) saturate(1.2)');for(let i=0;i<(e.t>.4?3:1);i++){const a=R(0,7);relampago(C.x+Math.cos(a)*26,C.y+Math.sin(a)*30,C.x+Math.cos(a+1)*54,C.y+Math.sin(a+1)*58,{n:6,amp:11,w:1.7,c:i%2?'#4ade80':'#facc15',a:k})}}
   if(e.t>IMPL){const u=clamp01((e.t-IMPL)/(CARGA-IMPL));cx.save();cx.lineWidth=3;for(let i=0;i<2;i++){cx.globalAlpha=.9*u;cx.strokeStyle=i?'#4ade80':'#fef08a';cx.beginPath();cx.arc(C.x,C.y,Math.max(.1,lerp(120-i*34,8,suave(u))),0,7);cx.stroke()}cx.restore();copiaSprite(o,o.x,o.y,.85*u,'brightness(0) invert(1)');estrella4(C.x+8,C.y-14,40*Math.sin(u*PI),'#fef9c3',1,u*1.5)}}
  // cometa: anillos sónicos que se quedan, estela trenzada y cabeza de energía
  const H=e.H,dg=g?T-g.T0:0,v=g?clamp01(1-dg/.26):e.corte!=null?0:1;
  if(e.t>=CARGA&&H.length&&v>0){const A={x:e.x0,y:e.y0-32},B=g?{x:g.x-Math.cos(g.an)*30,y:g.y}:{x:o.x,y:o.y-36},an=Math.atan2(B.y-A.y,B.x-A.x),L=Math.hypot(B.x-A.x,B.y-A.y),nx=-Math.sin(an),ny=Math.cos(an);
   if(L>4){cx.save();for(const [w,c,a] of [[46,'#15803d',.5],[37,'#4ade80',.75],[27,'#facc15',.95],[15,'#fef08a',1],[6,'#fff',1]]){cx.globalAlpha=a*v;cx.fillStyle=c;cx.beginPath();cx.moveTo(A.x,A.y);const n=10;for(const s of [1,-1])for(let j=0;j<=n;j++){const i=s>0?j:n-j,u=i/n,q=w*Math.pow(u,.7)*(1+.14*Math.sin(u*16-T*70+s))*(.5+.5*v);cx.lineTo(lerp(A.x,B.x,u)+nx*q*s,lerp(A.y,B.y,u)+ny*q*s)}cx.closePath();cx.fill()}
    cx.lineCap='round';for(let h=0;h<2;h++){cx.globalAlpha=v;cx.strokeStyle=h?'#dcfce7':'#fffbe0';cx.lineWidth=3.5;cx.beginPath();for(let i=0;i<=26;i++){const u=i/26,q=Math.sin(u*L/26-T*46+h*PI)*42*Math.pow(u,.6);cx.lineTo(lerp(A.x,B.x,u)+nx*q,lerp(A.y,B.y,u)+ny*q)}cx.stroke()}cx.restore()}
   for(const r of e.an){const u=(e.t-r.t)/.34;if(u<1){cx.save();cx.translate(r.x,r.y);cx.rotate(r.a);cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=6*(1-u)+1;cx.beginPath();cx.ellipse(0,0,8+u*13,28+suave(u)*56,0,0,7);cx.stroke();cx.strokeStyle='#4ade80';cx.lineWidth=2;cx.beginPath();cx.ellipse(-5,0,6+u*11,24+suave(u)*48,0,0,7);cx.stroke();cx.restore()}}
   if(o.embiste&&!o.dead){const a=e.ang==null?o.a:e.ang;copiaSprite(o,o.x,o.y,1,'brightness(1.5) saturate(1.3)');cx.save();cx.translate(B.x,B.y);cx.rotate(a);for(const [r,c,q] of [[62,'#22c55e',.55],[55,'#facc15',.8],[48,'#fffbe0',.95]]){cx.globalAlpha=q;cx.strokeStyle=c;cx.lineWidth=7;cx.lineCap='round';cx.beginPath();cx.moveTo(-r*1.1,-r*.82);cx.quadraticCurveTo(r*.95,-r*.5,r,0);cx.quadraticCurveTo(r*.95,r*.5,-r*1.1,r*.82);cx.stroke()}cx.restore()}}
  nube(e.po);
  if(!g)return;const d=dg;
  if(d>=.05)nube(e.bo);
  if(e.ro)for(const r of e.ro){const y=r.h*d-520*d*d;if(y>-4&&d<1.2){const x=g.gx+Math.cos(r.b)*r.v*d,Y=g.gy+4+Math.sin(r.b)*r.v*d*.42;sombra(x,Y,r.s*.7,.22);roca(x,Y-y,r.s,r.w*d+r.i,r.i)}}
  // bola de luz y rayos de la explosión
  if(d<.34){const u=d/.34,r=26+suave(u*1.4)*92;cx.save();cx.translate(g.x,g.y);for(let i=0;i<16;i++){const b=i/16*PI*2+.2,l=r*(1.25+(i%3)*.32),w=(i%2?.09:.055)*(1-u*.6);cx.globalAlpha=.9*(1-u);cx.fillStyle=i%4===0?'#4ade80':i%2?'#fde047':'#fffbe0';cx.beginPath();cx.moveTo(Math.cos(b-w)*r*.3,Math.sin(b-w)*r*.3);cx.lineTo(Math.cos(b-w)*l*.8,Math.sin(b-w)*l*.8);cx.lineTo(Math.cos(b)*l*1.15,Math.sin(b)*l*1.15);cx.lineTo(Math.cos(b+w)*l*.8,Math.sin(b+w)*l*.8);cx.closePath();cx.fill()}for(const [k,c,a] of [[1,'#facc15',.75],[.82,'#fef08a',.9],[.6,'#fff',1]]){cx.globalAlpha=a*(1-u*u);cx.fillStyle=c;cx.beginPath();cx.arc(0,0,Math.max(.1,r*k*(1-u*.25)),0,7);cx.fill()}cx.restore()}
  // instante congelado del choque: viñeta de líneas de impacto y los dos a contraluz
  if(d<.05){cx.save();cx.fillStyle='#fffbe6';cx.fillRect(V.x-40,V.y-40,V.w+80,V.h+80);cx.translate(g.x,g.y);cx.fillStyle='#171307';const Rm=Math.hypot(V.w,V.h);for(let i=0;i<54;i++){const b=i/54*PI*2+((i*7)%5)*.012,w=.012+((i*13)%7)*.0045,r0=86+((i*29)%11)*9;cx.beginPath();cx.moveTo(Math.cos(b)*r0,Math.sin(b)*r0*.8);cx.lineTo(Math.cos(b-w)*Rm,Math.sin(b-w)*Rm);cx.lineTo(Math.cos(b+w)*Rm,Math.sin(b+w)*Rm);cx.closePath();cx.fill()}cx.fillStyle='#facc15';cx.beginPath();for(let i=0;i<26;i++){const b=i/26*PI*2,q=i%2?48:84+((i*5)%7)*5;cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill();cx.restore();if(!o.dead)copiaSprite(o,o.x,o.y,1,'brightness(0)');if(!g.tg.hide)copiaSprite(g.tg,g.tg.x,g.tg.y,1,'brightness(0)')}}
};
})();
