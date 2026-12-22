// Cambio de Marcha (shift-gear) — como en Blanco y Negro (Klink): junto al Pokémon aparecen dos engranajes plateados que
// encajan y giran, cada vez más deprisa, soltando chispas; al final dan un "clac" y brillan: sube el Ataque y mucho la
// Velocidad.
(()=>{
const DUR=1.6,FIN=1;
function engranaje(x,y,r,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);const n=10;
 cx.fillStyle='#94a3b8';cx.strokeStyle='#334155';cx.lineWidth=2;cx.beginPath();for(let i=0;i<n*2;i++){const an=i/(n*2)*PI*2,rr=i%2?r:r*1.22;cx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}cx.closePath();cx.fill();cx.stroke();
 const G=cx.createRadialGradient(-r*.3,-r*.3,1,0,0,r);G.addColorStop(0,'#f8fafc');G.addColorStop(1,'#64748b');cx.fillStyle=G;cx.beginPath();cx.arc(0,0,r*.8,0,7);cx.fill();
 cx.fillStyle='#334155';cx.beginPath();cx.arc(0,0,r*.25,0,7);cx.fill();cx.restore()}
CUSTOM['shift-gear']={
 mv:{cu:'shift-gear'},
 fallback:()=>({n:'Cambio de Marcha',key:'shift-gear',p:0,cd:12,c:1,r:999,u:0,t:'steel',cat:'sta',ef:{s:{atk:1,spe:2},d:'+1 Ataque, +2 Velocidad'},acc:0,cu:'shift-gear'}),
 visual(m){m.sc={id:'shift-gear',t:0};nuevaFx('shift-gear',m,null,{life:DUR,rot:0})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.05+.05*Math.sin(s.t*30):0;return s.t>=FIN+.15||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.rot+=dt*(2+12*clamp01(e.t/FIN));const C=cen(o);
  if(e.t>.3&&e.t<FIN&&Math.random()<.3+e.t*.4)pt({x:C.x+R(-30,30),y:C.y-40+R(-10,10),vx:R(-120,120),vy:-R(40,160),gy:600,l:.35,c:Math.random()<.5?'#fde047':'#fff',s:R(1.5,3),sh:'v',g:1});
  if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,4);destello(C.x,C.y-40,'#f1f5f9',50);flechasStat(o,['atk','spe','spe'])}},
 edraw(e){const o=e.o,C=cen(o),a=e.t<FIN+.15?clamp01(e.t/.2):clamp01(1-(e.t-FIN-.15)/.35);if(a<=0)return;const y=C.y-70,r=20;
  engranaje(C.x-r*1.05,y,r,e.rot,a);engranaje(C.x+r*1.05,y,r,-e.rot+PI/10,a);
  if(e.ok){const u=(e.t-FIN)/.4;if(u<1)estrella4(C.x,y,50*(1-u*.4),'#fff',1-u,u)}}
};
})();
