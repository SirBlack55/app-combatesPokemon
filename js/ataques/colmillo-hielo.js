// Colmillo Hielo (ice-fang) — como en los juegos: el Pokémon se lanza y unas fauces de hielo azul claro, con colmillos
// de cristal, se cierran sobre el rival; al morder estallan en esquirlas de hielo y escarcha (puede congelar o hacer
// retroceder: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,ABRE=.12,CIERRA=.07,DUR=1.4;
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,dir*w*.4,w/2,0);cx.quadraticCurveTo(0,dir*w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='rgba(56,189,248,.5)';enc();cx.fill();cx.strokeStyle='#e0f2fe';cx.lineWidth=2.5;enc();cx.stroke();
 const n=6;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=dir*w*.06*4*u*(1-u),L=(i==0||i==n-1?24:14),hw=w/n*.45;
  const g=cx.createLinearGradient(bx,by,bx,by-dir*L);g.addColorStop(0,'#7dd3fc');g.addColorStop(1,'#fff');cx.fillStyle=g;cx.strokeStyle='#0284c7';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke()}
 cx.restore()}
CUSTOM['ice-fang']={
 mv:{cu:'ice-fang',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Colmillo Hielo',key:'ice-fang',p:65,cd:3.4,c:1,r:300,u:0,tk:1,t:'ice',cat:'phy',acc:95,sty:'bite',cu:'ice-fang',est:'contacto'}),
 start(m,tg,p){m.sc={id:'ice-fang',t:0,p};nuevaFx('ice-fang',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:0,sep:30,alGolpe(tg){s.mord={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){const C=cen(t);M.x=C.x;M.y=C.y;M.gy=t.y}
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}shk=Math.max(shk,10);imp(M.x,M.y,'ice',1.4);destello(M.x,M.y,'#e0f2fe',54);
    for(let i=0;i<18;i++){const a=R(0,7);pt({x:M.x,y:M.y,vx:Math.cos(a)*R(140,320),vy:Math.sin(a)*R(140,320)-60,gy:500,l:R(.4,.7),c:i%2?'#bae6fd':'#fff',s:R(3,5),sh:'d',r:a,vr:R(-10,10)})}
    o.kx=(o.kx||0)-Math.cos(o.a)*130;o.ky=(o.ky||0)-Math.sin(o.a)*55}}},
 esuelo(e){const M=e.M;if(!M||!e.ok||M.gy==null)return;const u=clamp01((T-M.T0-ABRE-CIERRA)/1);cx.save();cx.globalAlpha=.55*(1-u);cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(M.x,M.gy+4,44,16,0,0,7);cx.fill();cx.restore()},
 edraw(e){const M=e.M;if(!M){if(e.t<CARGA+VIAJE){const C=cen(e.o);aura(C.x,C.y,36,40,'#38bdf8',.35*clamp01(e.t/CARGA));if(Math.random()<.4)pt({x:C.x+R(-20,20),y:C.y+R(-20,20),vx:0,vy:-30,l:.4,c:'#e0f2fe',s:2,sh:'s',r:R(0,7)})}return}
  const d=T-M.T0,w=92;let ab;if(d<ABRE)ab=lerp(10,48,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(48,4,u*u)}else ab=4;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.12?1-(d-ABRE-CIERRA-.12)/.25:1;if(a<=0)return;aura(M.x,M.y,w*.7,w*.55,'#0ea5e9',.35*a);
  mandibula(M.x,M.y-ab,w,1,a);mandibula(M.x,M.y+ab,w,-1,a);
  if(d>=ABRE+CIERRA){const u=(d-ABRE-CIERRA)/.45;if(u<1){estrella4(M.x,M.y,60*(1-u*.4),'#fff',1-u,u);for(let i=0;i<4;i++){const an=i/4*PI*2+.4;estrella4(M.x+Math.cos(an)*(20+u*40),M.y+Math.sin(an)*(20+u*40),10*(1-u),'#e0f2fe',1-u,an)}}}}
};
})();
