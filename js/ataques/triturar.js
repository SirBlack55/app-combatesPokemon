// Triturar (crunch) — como en los juegos: el Pokémon se lanza sobre el rival y aparecen unas fauces enormes de energía
// siniestra (encías moradas casi negras con dientes blancos y colmillos) que se abren de par en par alrededor del rival y
// se cierran de golpe: crujido, grietas de energía y chispas oscuras. Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.15,ABRE=.13,CIERRA=.07,DUR=1.45;
// Una mandíbula: dir=-1 la de arriba (dientes hacia abajo), dir=1 la de abajo (dientes hacia arriba)
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineJoin='round';
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,-dir*-w*.42,w/2,0);cx.quadraticCurveTo(0,-dir*-w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='#a855f7';cx.save();cx.translate(0,dir*3);enc();cx.fill();cx.restore();                   // brillo del borde
 const G=cx.createLinearGradient(0,dir*w*.4,0,0);G.addColorStop(0,'#1e1033');G.addColorStop(1,'#4c1d95');cx.fillStyle=G;enc();cx.fill();
 cx.strokeStyle='#0f0a1e';cx.lineWidth=2.5;enc();cx.stroke();
 // dientes (los colmillos, más largos)
 const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=-dir*-w*.06*4*u*(1-u),L=(i==1||i==n-2?22:12),hw=w/n*.42;
  cx.fillStyle='#f8fafc';cx.strokeStyle='#1e1b4b';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='rgba(148,163,184,.6)';cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill()}
 cx.restore()}
CUSTOM['crunch']={
 mv:{cu:'crunch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Triturar',key:'crunch',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'bite',cu:'crunch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'crunch',t:0,p};nuevaFx('crunch',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:0,sep:30,
  alGolpe(tg){s.mord={T0:T,x:tg.x,y:tg.y-34,tg};s.p2=s.p}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  if(e.t<CARGA+VIAJE){const C=cen(o);pt({x:C.x+R(-24,24),y:C.y+R(-20,26),vx:R(-20,20),vy:-R(30,70),l:R(.35,.6),c:Math.random()<.5?'#4c1d95':'#1e1b4b',s:R(4,7)})}
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){M.x=t.x;M.y=t.y-34}
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1}shk=Math.max(shk,13);imp(M.x,M.y,'dark',1.6);destello(M.x,M.y,'#ede9fe',50);
    for(let i=0;i<20;i++){const a=R(0,7);pt({x:M.x,y:M.y,vx:Math.cos(a)*R(160,360),vy:Math.sin(a)*R(160,360),l:R(.3,.6),c:i%2?'#a855f7':'#f5f3ff',s:R(2,4),sh:'v',g:i%2})}
    o.kx=(o.kx||0)-Math.cos(o.a)*140;o.ky=(o.ky||0)-Math.sin(o.a)*60}}},
 esuelo(e){const o=e.o,k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE?1:clamp01(1-(e.t-CARGA-VIAJE)/.3);aura(o.x,o.y+2,56,24,'#3b0764',.5*a*k)},
 edraw(e){const M=e.M;if(!M)return;const d=T-M.T0,w=104;
  // abertura: se abren (aparecen) y luego se cierran de golpe; quedan apretadas un momento y se desvanecen
  let ab;if(d<ABRE)ab=lerp(10,52,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(52,4,u*u)}else ab=4+Math.sin((d-ABRE-CIERRA)*60)*1.5;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.12?1-(d-ABRE-CIERRA-.12)/.25:1;if(a<=0)return;
  aura(M.x,M.y,w*.75,w*.6,'#2e1065',.55*a);
  mandibula(M.x,M.y-ab,w,-1,a);mandibula(M.x,M.y+ab,w,1,a);
  // al cerrarse: grietas de energía alrededor
  if(d>=ABRE+CIERRA){const u=(d-ABRE-CIERRA)/.35;if(u<1){cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#c4b5fd';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<8;i++){const an=i/8*PI*2+.2,r0=w*.5,r1=r0+20+u*20;cx.beginPath();cx.moveTo(M.x+Math.cos(an)*r0,M.y+Math.sin(an)*r0*.7);cx.lineTo(M.x+Math.cos(an+.12)*(r0+r1)/2,M.y+Math.sin(an+.12)*(r0+r1)/2*.7);cx.lineTo(M.x+Math.cos(an)*r1,M.y+Math.sin(an)*r1*.7);cx.stroke()}cx.restore()}}}
};
})();
