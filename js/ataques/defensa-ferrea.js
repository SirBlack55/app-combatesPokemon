// Defensa Férrea (iron-defense) — como en los juegos: el cuerpo del Pokémon se endurece como el hierro: se vuelve
// plateado, un brillo metálico lo recorre de arriba abajo y a su alrededor se forma un caparazón de placas hexagonales
// de acero que brillan y se desvanecen: sube mucho su Defensa.
(()=>{
const DUR=1.6,FIN=1;
function hexa(x,y,r,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);cx.beginPath();for(let i=0;i<6;i++){const an=i/6*PI*2+PI/6;cx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r)}cx.closePath();cx.fillStyle='rgba(203,213,225,.25)';cx.fill();cx.strokeStyle='#f1f5f9';cx.lineWidth=1.8;cx.stroke();cx.restore()}
CUSTOM['iron-defense']={
 mv:{cu:'iron-defense'},
 fallback:()=>({n:'Defensa Férrea',key:'iron-defense',p:0,cd:12.6,c:1,r:999,u:0,t:'steel',cat:'sta',ef:{s:{def:2},d:'+2 Defensa'},acc:0,cu:'iron-defense'}),
 visual(m){m.sc={id:'iron-defense',t:0};nuevaFx('iron-defense',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.12*clamp01(s.t/.2):0;return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['def']);const C=cen(o);destello(C.x,C.y,'#f8fafc',44);shk=Math.max(shk,3)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/FIN),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;
  copiaSprite(o,o.x,o.y,.55*a*clamp01(e.t/.2),'grayscale(1) brightness(1.5) contrast(1.2)');
  // brillo metálico que baja
  const y=C.y-50+((e.t*1.6)%1)*100;cx.save();cx.globalCompositeOperation='lighter';const g=cx.createLinearGradient(0,y-10,0,y+10);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(255,255,255,${.7*a})`);g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.beginPath();cx.ellipse(C.x,y,34,10,0,0,7);cx.fill();cx.restore();
  // caparazón de placas
  const n=Math.floor(k*14);for(let i=0;i<14;i++){if(i>=n)break;const an=i/14*PI*2,r=48;hexa(C.x+Math.cos(an)*r,C.y+Math.sin(an)*r*.85,11,a*(.6+.4*Math.sin(T*8+i)))}
  if(e.t>=FIN-.1&&e.t<FIN+.3){const u=(e.t-FIN+.1)/.4;elipse(C.x,C.y,44+u*30,'#e2e8f0',1-u,4,.9)}}
};
})();
