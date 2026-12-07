// Hidroariete (liquidation): el agua gira alrededor del Pokémon hasta envolverlo en una armadura líquida, embiste
// al rival dejando una estela de salpicaduras y revienta en una corona de agua. Choca como embestida.
(()=>{
const CARGA=.34,VIAJE=.2,DUR=1.2;
function capa(x,y,r,a,rot){cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 const G=cx.createRadialGradient(-r*.3,-r*.4,2,0,0,r);G.addColorStop(0,'rgba(224,242,254,.35)');G.addColorStop(.7,'rgba(56,189,248,.35)');G.addColorStop(1,'rgba(14,116,184,.7)');
 cx.fillStyle=G;cx.beginPath();cx.ellipse(0,0,r,r*1.12,0,0,7);cx.fill();
 cx.strokeStyle='rgba(224,242,254,.85)';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<3;i++){const a0=rot+i*2.1;cx.beginPath();cx.ellipse(0,0,r*.94,r*1.05,0,a0,a0+1.1);cx.stroke()}
 cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.ellipse(-r*.4,-r*.55,r*.2,r*.1,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['liquidation']={
 mv:{cu:'liquidation',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Hidroariete',key:'liquidation',p:85,cd:4.2,c:1,r:300,u:0,tk:0,t:'water',cat:'phy',acc:100,sty:'hit',cu:'liquidation',est:'contacto'}),
 start(m,tg,p){m.sc={id:'liquidation',t:0,p};nuevaFx('liquidation',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(m.dead)return true;if((!tg||tg.dead)&&!s.h){m.sqz=0;m.embiste=false;return true}
  if(t<CARGA){m.sqz=.35*t/CARGA;m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*12);return false}
  if(!s.x0){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;s.x0=m.x;s.y0=m.y;s.x1=tg.x-dx/L*36;s.y1=tg.y-dy/L*14;m.sqz=0}
  if(!s.h){const u=clamp01((t-CARGA)/VIAJE);m.embiste=true;m.x=lerp(s.x0,s.x1,u*u);m.y=lerp(s.y0,s.y1,u*u);m.tilt=0;
   if(u>=1){s.h=1;m.embiste=false;golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,10);golpeFuerte(C.x,C.y,'water',1.4);ring(tg.x,tg.y,'#7dd3fc',120,.6,6);
    for(let i=0;i<34;i++){const a=i/34*PI*2;pt({x:tg.x+Math.cos(a)*16,y:tg.y-6+Math.sin(a)*8,vx:Math.cos(a)*R(120,260),vy:-R(260,480),gy:1000,l:R(.6,1),c:i%3?'#e0f2fe':'#38bdf8',s:R(2.5,5),g:1})}
    m.kx=(m.kx||0)-(s.x1-s.x0)*.9;m.ky=(m.ky||0)-(s.y1-s.y0)*.9}return false}
  m.sqz=Math.max(0,.4-(t-CARGA-VIAJE)*2);return t>=CARGA+VIAJE+.3},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<CARGA+VIAJE){const a=R(0,7);pt({x:o.x+Math.cos(a)*R(30,46),y:o.y-30+Math.sin(a)*R(20,34),vx:-Math.sin(a)*160,vy:Math.cos(a)*160,l:.3,c:'#bae6fd',s:R(2,4),g:1})}
  if(o.embiste)for(let i=0;i<4;i++)pt({x:o.x+R(-16,16),y:o.y-R(0,50),vx:R(-60,60),vy:-R(60,200),gy:700,l:R(.4,.7),c:i%2?'#e0f2fe':'#38bdf8',s:R(2.5,5),g:1})},
 esuelo(e){const o=e.o,a=e.t<CARGA+VIAJE+.1?1:clamp01(1-(e.t-CARGA-VIAJE-.1)/.4);glow(o.x,o.y+2,50,'#0ea5e9',.4*a);elipse(o.x,o.y+4,40,'#bae6fd',.6*a,3)},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA),fin=e.t<CARGA+VIAJE+.05?1:clamp01(1-(e.t-CARGA-VIAJE-.05)/.3);if(fin<=0)return;
  // anillos de agua girando que se cierran sobre el Pokémon y luego la armadura de agua
  if(e.t<CARGA){for(let i=0;i<3;i++){const r=lerp(70,40,k)-i*6;cx.save();cx.globalAlpha=.8;cx.strokeStyle=i%2?'#e0f2fe':'#38bdf8';cx.lineWidth=4-i;cx.lineCap='round';cx.beginPath();cx.ellipse(o.x,C.y+6,r,r*.45,0,T*9+i*2,T*9+i*2+2.4);cx.stroke();cx.restore()}}
  capa(C.x,C.y+2,40*Math.max(k,.2),fin*Math.max(.3,k),T*8);
  if(o.embiste){const a=Math.atan2(e.tg.y-o.y,e.tg.x-o.x);cx.save();cx.translate(C.x,C.y);cx.rotate(a);cx.globalAlpha=.85;cx.strokeStyle='#fff';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.arc(10,0,46,-1,1);cx.stroke();cx.strokeStyle='#7dd3fc';cx.lineWidth=7;cx.beginPath();cx.arc(4,0,46,-1.1,1.1);cx.stroke();cx.restore()}}
};
})();
