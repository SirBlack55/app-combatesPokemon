// Colmillo Ígneo (fire-fang) — como en los juegos: el Pokémon se lanza y unas fauces de fuego naranja con colmillos
// ardientes se cierran sobre el rival; al morder estallan en llamas y ascuas (puede quemar o hacer retroceder: lo pone
// el motor). Choca como embestida.
(()=>{
const CARGA=.24,VIAJE=.13,ABRE=.12,CIERRA=.07,DUR=1.4;
function mandibula(x,y,w,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const enc=()=>{cx.beginPath();cx.moveTo(-w/2,0);cx.quadraticCurveTo(0,dir*w*.4,w/2,0);cx.quadraticCurveTo(0,dir*w*.06,-w/2,0);cx.closePath()};
 cx.fillStyle='rgba(234,88,12,.6)';enc();cx.fill();cx.strokeStyle='#fde047';cx.lineWidth=2.5;enc();cx.stroke();
 const n=6;for(let i=0;i<n;i++){const u=(i+.5)/n,bx=-w/2+w*u,by=dir*w*.06*4*u*(1-u),L=(i==1||i==n-2?24:13),hw=w/n*.42;
  const g=cx.createLinearGradient(bx,by,bx,by-dir*L);g.addColorStop(0,'#f97316');g.addColorStop(1,'#fef9c3');cx.fillStyle=g;cx.strokeStyle='#9a3412';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(bx-hw,by);cx.lineTo(bx,by-dir*L);cx.lineTo(bx+hw,by);cx.closePath();cx.fill();cx.stroke()}
 cx.restore()}
CUSTOM['fire-fang']={
 mv:{cu:'fire-fang',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Colmillo Ígneo',key:'fire-fang',p:65,cd:3.4,c:1,r:300,u:0,tk:1,t:'fire',cat:'phy',acc:95,sty:'bite',cu:'fire-fang',est:'contacto'}),
 start(m,tg,p){m.sc={id:'fire-fang',t:0,p};nuevaFx('fire-fang',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ABRE+CIERRA+.3,rebote:0,sep:30,alGolpe(tg){s.mord={T0:T,tg}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const s=o.sc;if(s&&s.mord&&!e.M)e.M=s.mord;
  const M=e.M;if(M){const d=T-M.T0,t=M.tg;if(t&&!t.dead){const C=cen(t);M.x=C.x;M.y=C.y}
   if(M.x!=null&&d<ABRE+CIERRA&&Math.random()<.6)pt({x:M.x+R(-36,36),y:M.y+R(-30,30),vx:R(-20,20),vy:-R(60,140),l:.3,c:Math.random()<.5?'#f97316':'#fde047',s:R(2,4),g:1});
   if(d>=ABRE+CIERRA&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}shk=Math.max(shk,10);imp(M.x,M.y,'fire',1.4);luz(M.x,M.y+30,'#f97316',140,.4);
    for(let i=0;i<18;i++){const a=R(0,7);pt({x:M.x,y:M.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300)-80,l:R(.4,.7),c:['#fde047','#f97316','#dc2626'][i%3],s:R(3,6),g:1})}
    o.kx=(o.kx||0)-Math.cos(o.a)*130;o.ky=(o.ky||0)-Math.sin(o.a)*55}}},
 edraw(e){const M=e.M;if(!M){if(e.t<CARGA+VIAJE){const C=cen(e.o);aura(C.x,C.y,36,40,'#ea580c',.4*clamp01(e.t/CARGA))}return}if(M.x==null)return;
  const d=T-M.T0,w=92;let ab;if(d<ABRE)ab=lerp(10,48,suave(d/ABRE));else if(d<ABRE+CIERRA){const u=(d-ABRE)/CIERRA;ab=lerp(48,4,u*u)}else ab=4;
  const a=d<.05?d/.05:d>ABRE+CIERRA+.12?1-(d-ABRE-CIERRA-.12)/.25:1;if(a<=0)return;aura(M.x,M.y,w*.7,w*.55,'#ea580c',.4*a);
  mandibula(M.x,M.y-ab,w,1,a);mandibula(M.x,M.y+ab,w,-1,a);
  if(d>=ABRE+CIERRA){const u=(d-ABRE-CIERRA)/.5;if(u<1){aura(M.x,M.y,50+u*40,46+u*30,'#f97316',.6*(1-u));glow(M.x,M.y,24*(1-u),'#fde047',1-u)}}}
};
})();
