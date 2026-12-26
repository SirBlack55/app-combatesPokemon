// REGRESIÓN PRIMIGENIA (Groudon y Kyogre) · la escena de mega.js con otros materiales. Va DESPUÉS de mega.js. Reglas en js/combate/megas.js.
// Groudon: cintas de lava, una esfera de roca con las grietas al rojo que revienta en pedruscos y columnas de magma detrás.
// Kyogre: cintas de agua, una esfera de océano que se rompe en gemas de agua, haces de luz desde la superficie y columnas de agua detrás.
(()=>{
const{tr,sale,bote,rgba,mez,rayos,part,escena}=TRF,PI2=PI*2;
// Columna de lava o de agua que sale del suelo: borde ondulado y corazón claro
function columna(x,w,h,t,c1,c2,c3,a,luz){if(h<4||a<=0)return;cx.save();if(luz)cx.globalCompositeOperation='lighter';for(const[k,c,al]of[[1,c1,.55],[.66,c2,.75],[.3,c3,.85]]){const g=cx.createLinearGradient(0,-h,0,6);g.addColorStop(0,rgba(c,.1));g.addColorStop(.12,rgba(c,1));g.addColorStop(1,rgba(c,.75));cx.fillStyle=g;cx.globalAlpha=al*a;cx.beginPath();const n=12;
  for(let i=0;i<=n;i++){const u=i/n,q=w*k*(.62+.38*u*u+.14*Math.sin(u*9+t*9+x))*(u<.1?.55+u*4.5:1);cx.lineTo(x-q+Math.sin(u*7-t*7+x)*w*.1,-h*(1-u)+4)}for(let i=n;i>=0;i--){const u=i/n,q=w*k*(.62+.38*u*u+.14*Math.sin(u*8-t*10+x*2))*(u<.1?.55+u*4.5:1);cx.lineTo(x+q+Math.sin(u*7-t*7+x)*w*.1,-h*(1-u)+4)}cx.closePath();cx.fill()}cx.restore()}
const COL=[[-300,44,250],[300,44,240],[-196,34,196],[204,34,204]];
const columnas=(A,t,cs,luz)=>{const u=t-3.05;if(u<.05)return;COL.forEach(([x,w,h],i)=>{const k=bote(tr(u,.06+i*.07,.55+i*.07));columna(x,w,h*k*(1+.07*Math.sin(t*5+i*2)),t,cs[0],cs[1],cs[2],1,luz);glow(x,0,w*2.6,cs[0],.6*k);if(Math.random()<.3)part(A,{k:'p',x:x+R(-w,w),y:-h*k+R(0,30),vx:R(-70,70),vy:R(-150,-30),g:340,l:R(.6,1.1),c:cs[1],s:R(3,7)})})};
const SUELO=(c0,c1,c2)=>{const g=cx.createLinearGradient(0,-14,0,120);g.addColorStop(0,c0);g.addColorStop(.3,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.fillRect(-640,-14,1280,300)};
const ondas=(t,c,a)=>{cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle=c;for(let j=0;j<6;j++){const y=-8+j*j*4.2;cx.globalAlpha=a*(.25+.14*j);cx.lineWidth=1+j*.7;cx.beginPath();for(let x=-560;x<=560;x+=28)cx.lineTo(x,y+Math.sin(x*.021*(1.6-j*.12)+t*2.2+j*1.7)*(1+j*.9));cx.stroke()}cx.restore()};
const MAGMA={cols:['#ff3b1f','#ff8a1f','#ffd23f','#ff5a2a','#ffb347'],fondo:['#5a1408','#210504','#060101'],esfera:['#7a3a20','#4a1c10','#260c07','#0b0302'],oscura:1,bandas:7,anchoBanda:.13,halo:'#ff6a1f',luz:'#ffe9b0',tono:'#ff8a3c',sol:['#ff5a1f','#ffd23f'],
 trozo:i=>['#3a1a10','#54261a','#26100a','#6b2e18'][i%4],filoTrozo:'#ff8a3c',opaco:1,gravedad:420,sinHilos:1,colTitulo:['#ff3b1f','#ffd23f','#ff3b1f'],colFrase:'#fdba74',
 frase:(A,n)=>`¡La ${A.piedra} despierta el poder de ${n}!`,titulo:(A,n)=>`${n} Primigenio`,sub:(A,n)=>`¡${n} ha recuperado su forma primigenia!`,
 detras(A,t){SUELO('#ffb03a','#e0440f','#3d0a04');ondas(t*.6,'#ffe08a',.9);glow(0,-10,520,'#ff5a1f',.5);columnas(A,t,['#ff3b1f','#ff9a2a','#fff0b0'],true);if(Math.random()<.7)part(A,{k:'p',x:R(-420,420),y:R(0,60),vx:R(-20,20),vy:R(-190,-70),l:R(1,1.8),c:Math.random()<.5?'#ff8a1f':'#ffd23f',s:R(1.5,3.5)})}};
const OCEANO={cols:['#1f8bff','#38e1ff','#9af7ff','#2a5bff','#5ad1ff'],fondo:['#0c4a94','#041b4a','#010716'],esfera:['#f0fdff','#7fdcff','#1f74dc','#06235e'],bandas:8,anchoBanda:.36,halo:'#4cc9ff',luz:'#ffffff',tono:'#7dd3fc',sol:['#38bdf8','#a5f3fc'],
 trozo:i=>['#38bdf8','#7dd3fc','#1d6fe0','#a5f3fc'][i%4],filoTrozo:'#ffffff',opaco:.7,gravedad:330,sinHilos:1,colTitulo:['#1f8bff','#d5fbff','#1f8bff'],colFrase:'#bae6fd',
 frase:(A,n)=>`¡La ${A.piedra} despierta el poder de ${n}!`,titulo:(A,n)=>`${n} Primigenio`,sub:(A,n)=>`¡${n} ha recuperado su forma primigenia!`,
 detras(A,t){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=-420+i*140+Math.sin(t*.7+i)*40,w=34+18*Math.sin(i*2+t);cx.globalAlpha=.13+.05*Math.sin(t*1.6+i*1.7);const g=cx.createLinearGradient(0,-340,0,0);g.addColorStop(0,'#bff4ff');g.addColorStop(1,'rgba(191,244,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(x-w*.5,-340);cx.lineTo(x+w*.5,-340);cx.lineTo(x+w*1.7+60,0);cx.lineTo(x-w*1.7+60,0);cx.fill()}cx.restore();   // haces de luz desde la superficie
  SUELO('#2f9bea','#0d4aa0','#031433');ondas(t,'#c9f6ff',1);columnas(A,t,['#1f74dc','#5ad1ff','#f0fdff'],false);
  if(Math.random()<.6)part(A,{k:'p',x:R(-420,420),y:R(0,60),vx:R(-14,14),vy:R(-130,-50),l:R(1.2,2),c:Math.random()<.5?'#a5f3fc':'#38bdf8',s:R(1.6,4)})}};
TRF.MAT={'groudon-primal':MAGMA,'kyogre-primal':OCEANO};
escena('primal',TRF.escenaMega);
{const r0=regresion;regresion=function(m){const r=r0(m),A=MEGA_ANIM;if(r&&A&&A.tipo==='primal'&&A.m===m){A.esc='primal';A.mat=TRF.MAT[A.f]||MAGMA;A.pc1=A.f==='kyogre-primal'?'#2f7bff':'#ef3b2f';A.pc2=A.f==='kyogre-primal'?'#a5f3fc':'#fbbf24'}return r}}
})();
