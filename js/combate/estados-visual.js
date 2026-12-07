// EFECTOS VISUALES DE LOS ESTADOS: cada estado se ve sobre el Pokémon mientras dure.
//  Quemado: llamas alrededor, ascuas y tono rojizo · Paralizado: chispazos y parpadeo amarillo
//  Envenenado / Muy envenenado: burbujas moradas y charco (tóxico más oscuro y con más burbujas)
//  Dormido: Zzz que suben · Congelado: bloque de hielo (se rompe en trozos al descongelarse)
//  Confuso: patitos dando vueltas sobre la cabeza · Enamorado: corazones · Drenadoras: lianas y bolitas de vida
//  Atrapado: torbellino · Maldito: humo morado · Pesadilla: nube negra · Provocado: marca de enfado
//  Con sueño: una "z" pequeña · Canto Mortal: cuenta atrás con notas
// Se dibuja con el tiempo del combate (T): se para con la pausa. Va DESPUÉS de alterados.js.
// Para apagar uno: EST_VIS.off.brn = true   ·   Para apagar el tinte del sprite: EST_VIS.tinte = false
const EST_VIS={off:{},tinte:true};
const evH=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};   // azar fijo: mismo número → mismo valor
const evF=x=>x-Math.floor(x);
// ---- Piezas de dibujo (origen = pies del Pokémon) ----
function evLlama(x,y,h,w,ph,a){const s=Math.sin(ph)*w*.7,g=cx.createLinearGradient(0,y,0,y-h);
 g.addColorStop(0,`rgba(254,240,138,${a})`);g.addColorStop(.35,`rgba(251,146,60,${a*.9})`);g.addColorStop(1,'rgba(220,38,38,0)');cx.fillStyle=g;
 cx.beginPath();cx.moveTo(x-w,y);cx.bezierCurveTo(x-w,y-h*.45,x+s-w*.3,y-h*.7,x+s,y-h);cx.bezierCurveTo(x+s+w*.3,y-h*.7,x+w,y-h*.45,x+w,y);cx.quadraticCurveTo(x,y+w*.7,x-w,y);cx.fill()}
function evCorazon(x,y,r){cx.beginPath();cx.moveTo(x,y+r*.9);cx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.8,y-r*1.4,x,y-r*.5);cx.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9);cx.fill();cx.stroke()}
function evPato(x,y,s,dir){cx.save();cx.translate(x,y);cx.scale(s*dir,s);cx.lineWidth=1;
 cx.fillStyle='#facc15';cx.strokeStyle='#a16207';
 cx.beginPath();cx.moveTo(-6,0);cx.lineTo(-9.5,-3.5);cx.lineTo(-5,-2);cx.fill();                         // cola
 cx.beginPath();cx.ellipse(-1,1,6,4.3,0,0,7);cx.fill();cx.stroke();                                    // cuerpo
 cx.beginPath();cx.arc(4,-3.6,3.5,0,7);cx.fill();cx.stroke();                                          // cabeza
 cx.fillStyle='#f97316';cx.beginPath();cx.moveTo(7,-4);cx.lineTo(10.8,-2.7);cx.lineTo(7,-1.7);cx.fill(); // pico
 cx.fillStyle='#111';cx.beginPath();cx.arc(4.9,-4.5,.85,0,7);cx.fill();                                // ojo
 cx.strokeStyle='#ca8a04';cx.beginPath();cx.arc(-1.8,.6,3,.3,2.7);cx.stroke();                         // ala
 cx.restore()}
function evNota(x,y){cx.save();cx.translate(x,y);cx.fillStyle='#e5e7eb';cx.strokeStyle='#111827';cx.lineWidth=1.2;   // nota musical
 cx.beginPath();cx.ellipse(0,4,3.2,2.4,-.4,0,7);cx.fill();cx.stroke();cx.fillRect(2.2,-7,1.4,11);cx.beginPath();cx.moveTo(3.6,-7);cx.quadraticCurveTo(8,-5,6.5,0);cx.lineTo(3.6,-3.5);cx.fill();cx.restore()}
function evZ(x,y,sz,a,c1,c2){cx.save();cx.globalAlpha*=a;cx.translate(x,y);cx.rotate(-.18);cx.font=`900 ${sz}px system-ui`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=Math.max(2,sz/4);cx.strokeStyle=c2;cx.strokeText('Z',0,0);cx.fillStyle=c1;cx.fillText('Z',0,0);cx.restore()}
// Polilínea en anillo (elipse) partida en "delante"/"atrás" según el lado en que cae cada tramo
function evAnillo(cy,rx,ry,a0,a1,capa,trazo){const n=12;for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;if((Math.sin((p+q)/2)>0)!==(capa==='delante'))continue;
 cx.beginPath();cx.moveTo(Math.cos(p)*rx,cy+Math.sin(p)*ry);cx.lineTo(Math.cos(q)*rx,cy+Math.sin(q)*ry);trazo(i/n)}}
// ---- Un dibujo por estado: (m, capa, s) · capa = 'atras' (antes del sprite) o 'delante' (después) · s = datos del estado ----
const EV={
 brn(m,capa){const t=T;
  if(capa==='atras'){brillo(0,-22,'#f97316',48,.3+.12*Math.sin(t*9));brillo(0,2,'#dc2626',34,.35)}
  for(let i=0;i<8;i++){const a=i/8*PI*2+t*.8,del=Math.sin(a)>0;if(del!==(capa==='delante'))continue;
   const x=Math.cos(a)*21,y=Math.sin(a)*7+2-evH(i)*20,h=15+8*Math.sin(t*11+i*2.3)+6*evH(i+3),w=5+2*evH(i+7);
   evLlama(x,y,h,w,t*9+i*1.7,del?.6:.85);evLlama(x,y,h*.55,w*.5,t*12+i,.9)}
  if(capa==='delante'){cx.globalCompositeOperation='lighter';cx.fillStyle='#fde047';for(let i=0;i<9;i++){const u=evF(t*.9+evH(i)),x=(evH(i+9)-.5)*40+Math.sin(t*4+i)*5,y=-8-u*64;cx.globalAlpha=(1-u)*.9;cx.beginPath();cx.arc(x,y,1.6*(1-u*.5),0,7);cx.fill()}}},
 par(m,capa){if(capa!=='delante')return;const t=T,ven=evF(t*1.5+evH(m.side+3));
  cx.globalCompositeOperation='lighter';cx.lineJoin='round';
  if(ven<.45){const sd=Math.floor(t*16);
   for(let j=0;j<2;j++){const a0=evH(sd*3+j)*PI*2,a1=a0+.9+evH(sd*5+j)*1.4,pts=[];
    for(let k=0;k<=6;k++){const a=a0+(a1-a0)*k/6,jt=k%6?(evH(sd*7+k+j*11)-.5)*12:0;pts.push([Math.cos(a)*(26+jt),-24+Math.sin(a)*(30+jt)])}
    for(const [lw,c,al] of [[5,'#facc15',.45],[1.6,'#fff',1]]){cx.globalAlpha=al;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}
    brillo(pts[0][0],pts[0][1],'#fde047',9,.9);brillo(pts[6][0],pts[6][1],'#fde047',9,.9)}}
  cx.fillStyle='#fef08a';for(let i=0;i<3;i++){const b=evF(t*3+i*.37);if(b>.3)continue;const sd=Math.floor(t*3+i*.37)*13+i;cx.globalAlpha=1-b/.3;cx.save();cx.translate((evH(sd)-.5)*50,-8-evH(sd+1)*44);spk(5);cx.restore()}},
 psn(m,capa,s,tox){const t=T,n=tox?10:6;
  if(capa==='atras'){cx.globalAlpha=tox?.4:.28;cx.fillStyle=tox?'#581c87':'#7e22ce';cx.beginPath();cx.ellipse(0,8,28+2*Math.sin(t*2),10,0,0,7);cx.fill();cx.globalAlpha=1;
   if(tox){cx.globalCompositeOperation='lighter';brillo(0,-20,'#7e22ce',44,.25+.1*Math.sin(t*5))}}
  for(let i=0;i<n;i++){const u=evF(t*(tox?.75:.6)+evH(i+1)),del=i%2==0;if(del!==(capa==='delante'))continue;
   const x=(evH(i+4)-.5)*42+Math.sin(t*2+i)*4,y=-4-u*58,pop=u>.85?(u-.85)/.15:0,r=(2.5+3*evH(i+8))*(1+pop*.8);
   cx.globalAlpha=(pop?1-pop:Math.min(1,u*5))*(del?.85:.6);cx.fillStyle=tox?'rgba(88,28,135,.75)':'rgba(168,85,247,.6)';cx.strokeStyle=tox?'#c084fc':'#e9d5ff';cx.lineWidth=1.2;
   cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x-r*.35,y-r*.35,r*.25,0,7);cx.fill()}},
 tox(m,capa,s){EV.psn(m,capa,s,true)},
 slp(m,capa){if(capa!=='delante')return;for(let i=0;i<3;i++){const u=evF(T*.5+i/3);evZ(14+u*26+Math.sin(u*9)*3,-46-u*34,8+u*12,Math.sin(u*PI),'#e0e7ff','#1e3a8a')}},
 frz(m,capa){const t=T;
  if(capa==='atras'){cx.globalAlpha=.4;cx.fillStyle='#bae6fd';cx.beginPath();cx.ellipse(0,9,36,12,0,0,7);cx.fill();cx.globalAlpha=.7;cx.strokeStyle='#e0f2fe';cx.lineWidth=1;
   for(let i=0;i<7;i++){const a=i/7*PI*2;cx.beginPath();cx.moveTo(Math.cos(a)*10,9+Math.sin(a)*3);cx.lineTo(Math.cos(a)*34,9+Math.sin(a)*11);cx.stroke()}return}
  const P=[[-30,14],[-37,-16],[-27,-56],[3,-66],[31,-52],[37,-14],[29,14],[0,19]];
  const g=cx.createLinearGradient(-30,-60,30,15);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(.45,'rgba(165,243,252,.22)');g.addColorStop(1,'rgba(56,189,248,.32)');
  cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle=g;cx.fill();
  cx.save();cx.clip();cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=1;for(const i of[1,3,5,7]){cx.beginPath();cx.moveTo(-3,-24);cx.lineTo(P[i][0],P[i][1]);cx.stroke()}
  const b=evF(t*.35)*140-70;cx.globalAlpha=.35;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(b-20,-70);cx.lineTo(b-8,-70);cx.lineTo(b+22,20);cx.lineTo(b+10,20);cx.fill();cx.restore();   // reflejo que pasa
  cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.globalAlpha=.9;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke();
  const v=P[Math.floor(t*1.5)%P.length],k=Math.sin(evF(t*1.5)*PI);cx.globalCompositeOperation='lighter';brillo(v[0],v[1],'#a5f3fc',14*k,k);cx.fillStyle='#fff';cx.globalAlpha=k;cx.save();cx.translate(v[0],v[1]);spk(7*k);cx.restore()},
 cnf(m,capa){const t=T;for(let i=0;i<3;i++){const a=t*3.2+i*2.094,del=Math.sin(a)>0;if(del!==(capa==='delante'))continue;
  cx.globalAlpha=del?1:.8;evPato(Math.cos(a)*24,-54+Math.sin(a)*7+Math.sin(t*14+i)*1.2,.95+.15*Math.sin(a),-Math.sin(a)>=0?1:-1)}},
 inf(m,capa){if(capa!=='delante')return;cx.fillStyle='#fb7185';cx.strokeStyle='#fff';cx.lineWidth=1;
  for(let i=0;i<4;i++){const u=evF(T*.55+i/4),x=(evH(i+2)-.5)*40+Math.sin(T*3+i)*5,y=-28-u*42;cx.globalAlpha=Math.sin(u*PI);evCorazon(x,y,(4+2*Math.sin(T*8+i))*(.7+u*.5))}},
 seed(m,capa){const t=T;cx.lineCap='round';
  for(let v=0;v<2;v++)evAnilloVid(capa,v,t);
  if(capa==='delante'){cx.fillStyle='#22c55e';for(let i=0;i<5;i++){const sv=i/5,a=sv*PI*3+i,x=Math.cos(a)*22*(1-sv*.25),y=4-sv*46+Math.sin(a)*6;if(Math.sin(a)<=0)continue;cx.save();cx.translate(x,y);cx.rotate(a);cx.beginPath();cx.ellipse(3,0,4,1.8,0,0,7);cx.fill();cx.restore()}}},
 trap(m,capa){const t=T;cx.lineCap='round';
  for(let r=0;r<3;r++){const cy=-4-r*16,rx=30-r*3,ry=9,a0=t*(7+r)+r*2;
   for(let j=0;j<2;j++)evAnillo(cy,rx,ry,a0+j*PI,a0+j*PI+2,capa,u=>{cx.globalAlpha=(capa==='delante'?.85:.5)*Math.sin(u*PI);cx.strokeStyle=r%2?'#fdba74':'#ea580c';cx.lineWidth=3;cx.stroke()})}},
 curse(m,capa){if(capa!=='atras')return;const t=T;
  for(let i=0;i<6;i++){const u=evF(t*.4+i/6),x=(evH(i+5)-.5)*36+Math.sin(t*1.5+i)*6,y=-6-u*56,r=10+u*16;cx.globalAlpha=.55*Math.sin(u*PI);cx.drawImage(humoSpr(i%2?'#581c87':'#1e1b4b'),x-r,y-r,r*2,r*2)}},
 nmare(m,capa){if(capa!=='delante')return;const t=T,y=-74+Math.sin(t*2)*2;
  if(evF(t*.9)<.12){cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='#c4b5fd';cx.lineWidth=2;cx.beginPath();cx.moveTo(-4,y+6);cx.lineTo(2,y+14);cx.lineTo(-3,y+18);cx.lineTo(4,y+28);cx.stroke();cx.restore()}
  cx.fillStyle='#1e1b4b';cx.globalAlpha=.9;for(const [x,yy,r] of [[-14,3,8],[-4,-3,10],[9,-1,9],[17,4,7],[0,5,9]]){cx.beginPath();cx.arc(x,y+yy,r,0,7);cx.fill()}
  cx.fillStyle='#6d28d9';cx.globalAlpha=.5;cx.beginPath();cx.arc(-5,y-5,4,0,7);cx.fill()},
 taunt(m,capa){if(capa!=='delante')return;const k=1+.25*Math.abs(Math.sin(T*6));cx.save();cx.translate(18,-52);cx.scale(k,k);cx.strokeStyle='#dc2626';cx.lineWidth=2.6;cx.lineCap='round';
  for(let q=0;q<4;q++){cx.rotate(PI/2);cx.beginPath();cx.moveTo(2,7);cx.quadraticCurveTo(2,2,7,2);cx.stroke()}cx.restore()},
 yawn(m,capa){if(capa!=='delante')return;const u=evF(T*.4);evZ(14+u*14,-44-u*18,6+u*5,Math.sin(u*PI)*.8,'#e2e8f0','#475569')},
 perish(m,capa,s){if(capa!=='delante')return;const n=Math.max(1,Math.ceil(s.l)),f=evF(s.l),k=1+(f>.75?(f-.75)*1.6:0);
  cx.save();cx.translate(0,-78);cx.scale(k,k);cx.font='900 18px system-ui';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#111827';cx.strokeText(n,0,6);cx.fillStyle='#e5e7eb';cx.fillText(n,0,6);cx.restore();
  for(let i=0;i<2;i++){const a=T*2.4+i*PI;evNota(Math.cos(a)*22,-72+Math.sin(a)*5)}},
};
function evAnilloVid(capa,v,t){let prev=null;
 for(let i=0;i<=24;i++){const sv=i/24,a=sv*PI*3+v*PI+Math.sin(t*1.5)*.2,p=[Math.cos(a)*22*(1-sv*.25),4-sv*46+Math.sin(a)*6];
  if(prev&&(Math.sin(a)>0)===(capa==='delante')){cx.globalAlpha=capa==='delante'?1:.7;for(const [lw,c] of [[3.2,'#166534'],[1.3,'#4ade80']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(prev[0],prev[1]);cx.lineTo(p[0],p[1]);cx.stroke()}}
  prev=p}}
// Tinte del sprite (filtro del canvas) según el estado principal
function evFiltro(m){const k=m.ail&&m.ail.k;if(!k||EST_VIS.off[k])return'';
 if(k=='frz')return'sepia(.5) hue-rotate(160deg) saturate(1.7) brightness(1.15)';
 if(k=='par')return evF(T*1.1+m.side*.4)<.07?'sepia(1) saturate(5) brightness(1.7)':'';
 if(k=='slp')return'brightness(.8) saturate(.75)';
 if(k=='tox')return'sepia(.45) hue-rotate(225deg) saturate(1.5)';
 if(k=='psn')return'sepia(.3) hue-rotate(225deg) saturate(1.3)';
 if(k=='brn')return`sepia(.3) saturate(${1.5+.3*Math.sin(T*10)}) hue-rotate(-12deg)`;
 return''}
// Dibuja los estados de un Pokémon en una capa
function evCapa(m,capa){const L=[];if(m.ail)L.push([m.ail.k,m.ail]);if(m.vol)for(const k in m.vol)L.push([k,m.vol[k]]);
 for(const [k,s] of L){if(!EV[k]||EST_VIS.off[k])continue;cx.save();cx.translate(m.x,m.y-(m.z||0));const e=m.dmxK||1;if(e>1.001){cx.translate(0,16);cx.scale(e,e);cx.translate(0,-16)}
  const a=m.invA!=null?m.invA:1;cx.globalAlpha=a;try{EV[k](m,capa,s)}catch(err){}cx.restore()}}
// Drenadoras: bolitas verdes de vida que van al que las puso (en coordenadas del campo)
function evDrenaje(m){const s=m.vol&&m.vol.seed,b=s&&s.by;if(!b||b.dead||b===m||EST_VIS.off.seed)return;cx.save();cx.globalCompositeOperation='lighter';
 for(let i=0;i<3;i++){const u=evF(T*.7+i/3),x=m.x+(b.x-m.x)*u,y=m.y-20+(b.y-m.y)*u-Math.sin(u*PI)*40;brillo(x,y,'#4ade80',11,.9*Math.sin(u*PI)+.1);cx.globalAlpha=.9;cx.fillStyle='#dcfce7';cx.beginPath();cx.arc(x,y,2.2,0,7);cx.fill()}cx.restore()}
// Al descongelarse: el bloque de hielo se rompe
function evHielo(m){const f=!!(m.ail&&m.ail.k=='frz');if(m._evFrz&&!f&&!m.dead&&!EST_VIS.off.frz&&typeof escombros==='function'){escombros(m.x,m.y-20,'#a5f3fc',14,240);chispas(m.x,m.y-28,'#e0f2fe',16,260);humo(m.x,m.y-20,'#e0f2fe',5,14)}m._evFrz=f}
// Al recibir el estado: estallido propio de cada uno
function evAlAplicar(m,k){if(typeof chispas!=='function'||EST_VIS.off[k])return;const x=m.x,y=m.y-22;
 if(k=='brn'){chispas(x,y,'#fb923c',18,280);humo(x,y+10,'#44403c',4,14);luz(x,m.y,'#f97316',90,.5)}
 else if(k=='frz'){humo(x,y,'#e0f2fe',6,16);chispas(x,y,'#a5f3fc',16,240);destello(x,y,'#bae6fd',50)}
 else if(k=='par'){chispas(x,y,'#fde047',20,340);destello(x,y,'#fef08a',45);luz(x,m.y,'#facc15',80,.35)}
 else if(k=='psn'||k=='tox'){humo(x,y,'#7e22ce',5,14);chispas(x,y,'#c084fc',10,160)}
 else if(k=='cnf'||k=='inf')chispas(x,y-20,k=='cnf'?'#f9a8d4':'#fb7185',10,160);
 else if(k=='slp')humo(x,y-20,'#cbd5e1',3,10)}
// ---- Enganches ----
{const a0=aplicarEst;aplicarEst=function(m,k){const r=a0.apply(this,arguments);if(r&&m&&!m.dead)try{evAlAplicar(m,k)}catch(e){}return r}}
{const d0=drawApi;drawApi=function(m){if(!EST_VIS.tinte||m.dead||cx.filter!=='none')return d0(m);const f=evFiltro(m);if(!f)return d0(m);cx.filter=f;try{return d0(m)}finally{cx.filter='none'}}}
{const d0=drawM;drawM=function(m){evHielo(m);const ok=!m.dead&&!m.hide&&!(m.enter>0)&&(m.ail||m.vol);
 if(ok)evCapa(m,'atras');const r=d0.apply(this,arguments);if(ok){evCapa(m,'delante');evDrenaje(m)}return r}}
