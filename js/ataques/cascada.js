// Cascada (waterfall): una columna de agua brota bajo el Pokémon y lo sube por los aires; cae sobre el rival dentro de
// una tromba de agua que se desploma como una cascada, con espuma y una gran salpicadura en el suelo.
(()=>{
const SUBE=.4,CAE=.22,DUR=1.6;
function columna(x,yBase,h,w,a){if(h<=2||a<=0)return;cx.save();cx.globalAlpha=clamp01(a);
 const G=cx.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,'rgba(14,116,184,.85)');G.addColorStop(.35,'rgba(56,189,248,.9)');G.addColorStop(.6,'rgba(186,230,253,.95)');G.addColorStop(1,'rgba(14,116,184,.85)');
 cx.fillStyle=G;cx.beginPath();cx.moveTo(x-w,yBase);for(let i=0;i<=10;i++){const y=yBase-h*i/10;cx.lineTo(x-w*(1-.15*i/10)+Math.sin(T*20+i)*2,y)}for(let i=10;i>=0;i--){const y=yBase-h*i/10;cx.lineTo(x+w*(1-.15*i/10)+Math.sin(T*20+i+2)*2,y)}cx.closePath();cx.fill();
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2;for(let k=-1;k<=1;k++){cx.beginPath();for(let i=0;i<=10;i++){const y=yBase-h*i/10,ph=((T*4+i/10)%1);cx.lineTo(x+k*w*.45+Math.sin(ph*PI*2)*2,y)}cx.stroke()}
 cx.restore()}
CUSTOM['waterfall']={
 mv:{cu:'waterfall',r:320,tk:0,est:'contacto'},
 fallback:()=>({n:'Cascada',key:'waterfall',p:80,cd:3.9,c:1,r:320,u:0,tk:0,t:'water',cat:'phy',acc:100,sty:'hit',cu:'waterfall',est:'contacto'}),
 start(m,tg,p){m.sc={id:'waterfall',t:0,p,x0:m.x,y0:m.y};nuevaFx('waterfall',m,tg,{life:DUR,p,bx:m.x,by:m.y})},
 run(m,dt,s){const t=s.t,tg=m.tg;if(m.dead){m.z=0;m.embiste=false;return true}
  if(t<SUBE){const u=t/SUBE;m.z=suave(u)*100;m.sqz=.2;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);return false}
  if(!s.h){if(!tg||tg.dead){m.z=0;return true}if(s.x1==null){s.x1=tg.x-Math.cos(m.a)*24;s.y1=tg.y-Math.sin(m.a)*8;s.xa=m.x;s.ya=m.y}
   const u=clamp01((t-SUBE)/CAE);m.embiste=true;m.x=lerp(s.xa,s.x1,u);m.y=lerp(s.ya,s.y1,u);m.z=100*(1-u*u);m.tilt=.4*(1-u);
   if(u>=1){s.h=1;s.th=t;m.embiste=false;m.z=0;m.tilt=0;golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,14);imp(C.x,C.y,'water',1.7);ring(tg.x,tg.y,'#7dd3fc',140,.6,7);
    for(let i=0;i<40;i++){const a=i/40*PI*2;pt({x:tg.x+Math.cos(a)*20,y:tg.y-4+Math.sin(a)*9,vx:Math.cos(a)*R(140,300),vy:-R(280,560),gy:1000,l:R(.6,1.1),c:i%3?'#e0f2fe':'#38bdf8',s:R(3,6),g:1})}
    m.kx=(m.kx||0)-Math.cos(m.a)*140;m.ky=(m.ky||0)-Math.sin(m.a)*70}return false}
  m.sqz=Math.max(0,.45-(t-s.th)*2);return t>=s.th+.35},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<SUBE+CAE)for(let i=0;i<3;i++)pt({x:o.x+R(-16,16),y:o.y-(o.z||0)+R(-6,10),vx:R(-60,60),vy:-R(40,160),gy:700,l:R(.4,.7),c:i%2?'#e0f2fe':'#38bdf8',s:R(2.5,5),g:1});
  const s=o.sc;if(s&&s.h&&!e.cay){e.cay=e.t;e.cx=o.x;e.cy=o.y}},
 esuelo(e){const o=e.o;if(e.t<SUBE+.05){aura(e.bx,e.by+4,50,24,'#0ea5e9',.5);elipse(e.bx,e.by+4,34+Math.sin(T*20)*3,'#e0f2fe',.8,3)}
  if(e.cay!=null){const u=clamp01((e.t-e.cay)/.8);aura(e.cx,e.cy+6,80+u*30,36+u*12,'#1d4ed8',.4*(1-u))}},
 edraw(e){const o=e.o;
  // columna que lo sube
  if(e.t<SUBE+CAE*.5){const h=(o.z||0)+20,a=e.t<SUBE?1:1-(e.t-SUBE)/(CAE*.5);columna(e.bx,e.by+6,h,22,a)}
  // tromba que cae con él sobre el rival
  if(e.t>=SUBE&&(e.cay==null||e.t<e.cay+.35)){const a=e.cay==null?1:1-(e.t-e.cay)/.35,top=o.y-(o.z||0)-120;columna(o.x,o.y+6,o.y+6-top,26,a*.9)}}
};
})();
