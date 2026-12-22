// Voto Agua (water-pledge) — como en los juegos: el Pokémon toca el suelo y bajo el rival se abre un remolino de agua
// azul que estalla en un gran géiser que lo levanta, con salpicaduras que caen alrededor. Deja un charco.
(()=>{
const ABRE=.38,DUR=1.7;
CUSTOM['water-pledge']={
 mv:{cu:'water-pledge'},
 fallback:()=>({n:'Voto Agua',key:'water-pledge',p:80,cd:4,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'orb',cu:'water-pledge'}),
 start(m,tg,p){m.sc={id:'water-pledge',t:0};nuevaFx('water-pledge',m,tg,{life:DUR,p,x:tg.x,y:tg.y})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.25?.4*s.t/.25:0;m.tilt=s.t<.25?.25:0;return s.t>=.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<ABRE){e.x=t.x;e.y=t.y}
  if(e.t<ABRE&&Math.random()<.7){const a=R(0,7);pt({x:e.x+Math.cos(a)*40,y:e.y+2+Math.sin(a)*16,vx:-Math.sin(a)*60,vy:Math.cos(a)*24-30,l:.35,c:'#7dd3fc',s:R(2,3.5)})}
  if(e.t>=ABRE&&!e.ok){e.ok=1;shk=Math.max(shk,10);destello(e.x,e.y-40,'#e0f2fe',60);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'water',1.6)}
   CUSTOM['_charcoV']&&nuevaFx('_charcoV',o,null,{deco:true,life:6,x:e.x,y:e.y+6})}
  if(e.ok&&e.t<ABRE+.55){for(let i=0;i<3;i++)pt({x:e.x+R(-20,20),y:e.y-R(0,30),vx:R(-30,30),vy:-R(220,400),gy:700,l:R(.5,.8),c:['#e0f2fe','#7dd3fc','#38bdf8'][i],s:R(4,7)});
   if(Math.random()<.6){const a=R(PI*1.1,PI*1.9);pt({x:e.x,y:e.y-150,vx:Math.cos(a)*R(80,180),vy:Math.sin(a)*100,gy:700,l:.8,c:'#bae6fd',s:R(3,5)})}}
  if(e.ok&&t&&!t.dead){const u=(e.t-ABRE)/.7;t.z=u<1?Math.sin(u*PI)*30:0}},
 esuelo(e){const k=e.t<ABRE?suave(e.t/ABRE):clamp01(1-(e.t-ABRE)/.9);if(k<=0)return;aura(e.x,e.y+2,60,24,'#0284c7',.55*k);
  cx.save();cx.globalAlpha=k;cx.lineCap='round';for(let i=0;i<3;i++){const r=(14+i*12)*Math.min(1,e.t/ABRE+.2),an=T*(6+i*2);cx.strokeStyle=i%2?'#e0f2fe':'#38bdf8';cx.lineWidth=3;cx.beginPath();cx.ellipse(e.x,e.y+2,r,r*.4,0,an,an+PI*1.3);cx.stroke()}cx.restore()},
 edraw(e){if(e.t<ABRE)return;const u=(e.t-ABRE)/.85;if(u>=1)return;const h=190*Math.sin(Math.min(1,u*2.5)*PI*.5)*(1-u*.3),w=30*(1-u*.4);
  cx.save();cx.globalAlpha=1-u*u;for(let i=0;i<3;i++){const ww=w*(1-i*.3),hh=h*(1-i*.1),G=cx.createLinearGradient(0,e.y-hh,0,e.y);G.addColorStop(0,'rgba(224,242,254,.2)');G.addColorStop(.25,i==2?'#f0f9ff':'#7dd3fc');G.addColorStop(1,i==0?'#0369a1':'#38bdf8');cx.fillStyle=G;
   cx.beginPath();cx.moveTo(e.x-ww,e.y);for(let j=0;j<=8;j++){const q=j/8;cx.lineTo(e.x-ww*(1-q*.4)+Math.sin(T*16+j+i)*4,e.y-hh*q)}for(let j=8;j>=0;j--){const q=j/8;cx.lineTo(e.x+ww*(1-q*.4)+Math.sin(T*15+j+i)*4,e.y-hh*q)}cx.closePath();cx.fill()}cx.restore();
  aura(e.x,e.y-h,40*(1-u)+10,24*(1-u)+6,'#e0f2fe',.6*(1-u))}
};
})();
