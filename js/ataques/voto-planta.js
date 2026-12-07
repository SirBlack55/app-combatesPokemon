// Voto Planta (grass-pledge) — como en los juegos: el Pokémon toca el suelo y bajo el rival brota un círculo de hierba
// del que surge de golpe una columna de plantas, hojas y lianas que lo envuelve y lo lanza hacia arriba.
(()=>{
const ABRE=.35,DUR=1.6;
CUSTOM['grass-pledge']={
 mv:{cu:'grass-pledge'},
 fallback:()=>({n:'Voto Planta',key:'grass-pledge',p:80,cd:4,c:1,r:260,u:0,t:'leaf',cat:'spe',acc:100,sty:'orb',cu:'grass-pledge'}),
 start(m,tg,p){m.sc={id:'grass-pledge',t:0};nuevaFx('grass-pledge',m,tg,{life:DUR,p,x:tg.x,y:tg.y,li:Array.from({length:6},(_,i)=>({a:i/6*PI*2+R(-.2,.2),h:R(.7,1.1)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.25?.4*s.t/.25:0;m.tilt=s.t<.25?.25:0;return s.t>=.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<ABRE){e.x=t.x;e.y=t.y}
  if(e.t>=ABRE&&!e.ok){e.ok=1;shk=Math.max(shk,11);destello(e.x,e.y-40,'#f0fdf4',56);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'leaf',1.5)}}
  if(e.ok&&e.t<ABRE+.6)for(let i=0;i<2;i++)pt({x:e.x+R(-20,20),y:e.y-R(0,30),vx:R(-60,60),vy:-R(150,320),gy:250,l:R(.6,1),c:i?'#4ade80':'#86efac',s:R(3.5,5),sh:'l',r:R(0,6),vr:R(-8,8)})},
 esuelo(e){const k=e.t<ABRE?suave(e.t/ABRE):clamp01(1-(e.t-ABRE)/.8);if(k<=0)return;aura(e.x,e.y+2,60,24,'#16a34a',.6*k);
  cx.save();cx.globalAlpha=k;cx.fillStyle='#15803d';for(let i=0;i<14;i++){const an=i/14*PI*2,r=38*Math.min(1,e.t/ABRE+.2),x=e.x+Math.cos(an)*r,y=e.y+2+Math.sin(an)*r*.4;cx.beginPath();cx.moveTo(x-3,y);cx.lineTo(x,y-10-Math.sin(i*2.1)*4);cx.lineTo(x+3,y);cx.fill()}cx.restore()},
 edraw(e){if(e.t<ABRE)return;const u=(e.t-ABRE)/.8;if(u>=1)return;const h=190*Math.sin(Math.min(1,u*2.5)*PI*.5)*(1-u*.3),a=1-u*u;
  cx.save();cx.globalAlpha=a;const G=cx.createLinearGradient(0,e.y-h,0,e.y);G.addColorStop(0,'rgba(187,247,208,0)');G.addColorStop(.3,'#4ade80');G.addColorStop(1,'#14532d');cx.fillStyle=G;
  cx.beginPath();cx.moveTo(e.x-30,e.y);cx.quadraticCurveTo(e.x-24,e.y-h*.6,e.x-8,e.y-h);cx.lineTo(e.x+8,e.y-h);cx.quadraticCurveTo(e.x+24,e.y-h*.6,e.x+30,e.y);cx.closePath();cx.fill();
  // lianas que se enroscan en la columna
  cx.lineCap='round';cx.strokeStyle='#166534';cx.lineWidth=4;for(const l of e.li){cx.beginPath();for(let i=0;i<=20;i++){const q=i/20,an=l.a+q*PI*3+T*3;cx.lineTo(e.x+Math.cos(an)*26*(1-q*.6),e.y-h*l.h*q+Math.sin(an)*6)}cx.stroke()}
  cx.restore();glow(e.x,e.y-h*.5,50*(1-u),'#bbf7d0',.5*(1-u))}
};
})();
