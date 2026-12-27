// Torbellino (whirlpool) — como en los juegos y el anime (Vaporeon, Lapras): el Pokémon hace girar el agua a los pies del rival, se abre un remolino con el
// ojo oscuro que lo hunde y lo zarandea dando vueltas entre espuma (lo deja atrapado: lo pone el motor).
(()=>{
const ABRE=.55,DUR=1.9;
CUSTOM['whirlpool']={
 mv:{cu:'whirlpool',r:280,est:'distancia'},
 fallback:()=>({n:'Torbellino',key:'whirlpool',p:35,cd:2.6,c:1,r:280,u:0,t:'water',cat:'spe',acc:85,sty:'orb',cu:'whirlpool',est:'distancia',sec:{a:'trap',pa:100}}),
 start(m,tg,p){m.sc={id:'whirlpool',t:0};nuevaFx('whirlpool',m,tg,{life:DUR,p,x:tg.x,y:tg.y})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t<ABRE?Math.sin(t*16)*.12:0;m.z=t<ABRE?7*suave(t/.2):0;const f=t>=ABRE||m.dead;if(f)m.tilt=m.z=0;return f},
 k(e){return suave(e.t/ABRE)*clamp01((DUR-e.t)/.4)},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.ok&&(o.dead||!t||t.dead)){e.life=0;return}if(t&&!t.dead){e.x=t.x;e.y=t.y}const k=this.k(e),b=R(0,7),r=R(30,92)*k;pt({x:e.x+Math.cos(b)*r,y:e.y+6+Math.sin(b)*r*.42,vx:-Math.sin(b)*190-Math.cos(b)*70,vy:Math.cos(b)*80-R(10,70),gy:180,l:.38,c:['#e0f7ff','#38bdf8','#0284c8'][Math.floor(R(0,3))],s:R(3,5)});
  if(e.t>=ABRE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.09;shk=Math.max(shk,10);destello(e.x,e.y-20,'#e0f7ff',60);onda(e.x,e.y,'#38bdf8',130);luz(e.x,e.y,'#38bdf8',170,.5);for(let i=0;i<22;i++){const a=R(-PI,0);pt({x:e.x+R(-30,30),y:e.y,vx:Math.cos(a)*R(50,210),vy:Math.sin(a)*R(110,310),gy:620,l:R(.4,.8),c:i%2?'#38bdf8':'#e0f7ff',s:R(3,6)})}}if(e.ok&&t&&!t.dead&&e.t<DUR-.35){t.x+=Math.cos(T*13)*1.7;t.y+=Math.sin(T*13)*.8;t.tilt=Math.sin(T*13)*.14}else if(e.ok&&!e.li){e.li=1;if(t&&!t.sc)t.tilt=0}},
 esuelo(e){const k=this.k(e),R1=98*k;if(k<=.02)return;cx.save();cx.translate(e.x,e.y+7);cx.scale(1,.44);for(const [q,c] of [[1,'#075985'],[.86,'#0284c8'],[.66,'#0369a1'],[.44,'#0c4a6e'],[.24,'#082f49']]){cx.globalAlpha=.92*Math.min(1,k*2);cx.fillStyle=c;cx.beginPath();for(let i=0;i<=40;i++){const b=i/40*PI*2,r=R1*q*(1+.05*Math.sin(b*5+T*9));cx.lineTo(Math.cos(b)*r,Math.sin(b)*r)}cx.closePath();cx.fill()}cx.lineCap='round';for(let i=0;i<4;i++){cx.globalAlpha=k;cx.strokeStyle=i%2?'#7dd3fc':'#f0fbff';cx.lineWidth=6;cx.beginPath();for(let j=0;j<=22;j++){const u=j/22,b=i*PI/2+T*7+u*4.4,r=R1*(1-u*.84);cx.lineWidth=6;cx.lineTo(Math.cos(b)*r,Math.sin(b)*r)}cx.stroke()}cx.restore()},
 edraw(e){const k=this.k(e),o=e.o;if(!e.ok&&!o.dead){const u=e.t/ABRE;cx.save();cx.lineCap='round';for(let i=0;i<2;i++){const b=T*10+i*PI,C=cen(o);cx.globalAlpha=.85*(1-u*.5);cx.strokeStyle=i?'#7dd3fc':'#e0f7ff';cx.lineWidth=4;cx.beginPath();cx.ellipse(C.x,C.y,38,15,0,b,b+2);cx.stroke()}cx.restore()}
  // pared de agua por delante, que tapa los pies
  if(e.ok){cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const h=i*15,b=T*(10-i)+i,r=(62-i*8)*k;for(const [w,c,a] of [[13,'#0284c8',.55],[5,i%2?'#e0f7ff':'#7dd3fc',.95]]){cx.globalAlpha=a*k;cx.strokeStyle=c;cx.lineWidth=w;const z=((b%(PI*2))+PI*2)%(PI*2);cx.beginPath();cx.ellipse(e.x,e.y+4-h,r,r*.36,0,.15+.5*Math.sin(z),PI-.15+.4*Math.cos(z));cx.stroke()}}cx.restore()}}
};
})();
