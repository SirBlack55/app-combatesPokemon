// Desarrollo (growth): un rayo de sol cae sobre el Pokémon, brotan plantitas a su alrededor, suben chispas verdes y el
// Pokémon crece de golpe (como en los juegos) antes de volver a su tamaño. Suben el Ataque y el At. Esp.
(()=>{
const DUR=1.5;
function brote(x,y,h,a,giro){if(h<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.strokeStyle='#15803d';cx.lineWidth=2.5;cx.lineCap='round';cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(giro*4,-h*.5,0,-h);cx.stroke();
 for(const s of[-1,1]){cx.save();cx.translate(0,-h);cx.rotate(s*.9);cx.fillStyle=s<0?'#22c55e':'#4ade80';cx.beginPath();cx.ellipse(s*5,0,6*Math.min(1,h/10),3*Math.min(1,h/10),0,0,7);cx.fill();cx.restore()}cx.restore()}
CUSTOM['growth']={
 mv:{cu:'growth'},
 fallback:()=>({n:'Desarrollo',key:'growth',p:0,cd:12.6,c:1,r:999,u:0,t:'leaf',cat:'sta',ef:{s:{atk:1,spa:1},d:'+1 Ataque, +1 At. Esp.'},acc:0,cu:'growth'}),
 visual(m){m.sc={id:'growth',t:0};nuevaFx('growth',m,null,{life:DUR,br:Array.from({length:8},(_,i)=>({a:i/8*PI*2+R(-.2,.2),d:R(26,46),h:R(10,18),g:R(-1,1)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.escFx=t<.45?1:t<.7?1+.35*suave((t-.45)/.15):1.35-.35*suave((t-.8)/.2);if(m.dead||t>=1){m.escFx=1;return true}return false},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.escFx=1;e.life=0;return}
  if(e.t<1.1&&Math.random()<.7)pt({x:o.x+R(-30,30),y:o.y+R(-4,8),vx:R(-10,10),vy:-R(50,110),l:R(.6,1),c:Math.random()<.5?'#bbf7d0':'#fde68a',s:R(1.5,3),g:1,sw:20});
  if(e.t>=.5&&!e.fl){e.fl=1;ring(o.x,o.y,'#86efac',90,.5,5);destello(o.x,o.y-50,'#f0fdf4',50);for(let i=0;i<12;i++){const a=R(0,7);pt({x:o.x,y:o.y-40,vx:Math.cos(a)*R(80,180),vy:Math.sin(a)*R(80,180)-40,gy:150,l:R(.6,1),c:'#4ade80',s:R(3,5),sh:'l',r:a,vr:R(-5,5)})}flechasStat(o,['atk','spa'],.1)}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.4)*PI);aura(o.x,o.y+2,60,28,'#65a30d',a*.4);
  for(const b of e.br){const u=clamp01((e.t-.1)/.4);brote(o.x+Math.cos(b.a)*b.d,o.y+4+Math.sin(b.a)*b.d*.45,b.h*u,a*1.2,b.g)}
  // rayo de sol que baja del cielo (detrás del Pokémon)
  cx.save();const G=cx.createLinearGradient(0,0,0,o.y);G.addColorStop(0,'rgba(254,249,195,0)');G.addColorStop(.6,'rgba(254,249,195,.35)');G.addColorStop(1,'rgba(254,240,138,.55)');
  cx.globalAlpha=a;cx.fillStyle=G;cx.beginPath();cx.moveTo(o.x-26,0);cx.lineTo(o.x+26,0);cx.lineTo(o.x+46,o.y+6);cx.lineTo(o.x-46,o.y+6);cx.closePath();cx.fill();cx.restore()},
 edraw(e){const o=e.o,C=cen(o),a=Math.sin(clamp01(e.t/1.4)*PI);
  // brillo suave encima (sin tapar el sprite)
  for(let i=0;i<3;i++){const q=(e.t*1.5+i/3)%1;estrella4(C.x+Math.sin(i*2.2)*24,C.y+20-q*50,8*Math.sin(q*PI),'#ecfccb',a*Math.sin(q*PI),q)}}
};
})();
