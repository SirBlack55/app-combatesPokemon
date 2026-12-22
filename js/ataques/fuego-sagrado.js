// Fuego Sagrado (sacred-fire) — como en Oro y Plata: el Pokémon invoca un fuego místico de colores (dorado, naranja y
// rojo con destellos arcoíris): bajo el rival brota un anillo de llamas sagradas que estalla en una gran columna de fuego
// que lo envuelve (alta probabilidad de quemar: lo pone el motor). Deja el suelo ardiendo.
(()=>{
const ABRE=.4,DUR=1.8,ARC=['#f87171','#fb923c','#facc15','#4ade80','#38bdf8','#a78bfa'];
CUSTOM['sacred-fire']={
 mv:{cu:'sacred-fire',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Fuego Sagrado',key:'sacred-fire',p:100,cd:4.5,c:1,r:260,u:0,t:'fire',cat:'phy',acc:95,sty:'orb',cu:'sacred-fire'}),
 start(m,tg,p){m.sc={id:'sacred-fire',t:0};nuevaFx('sacred-fire',m,tg,{life:DUR,p,x:tg.x,y:tg.y})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.z=s.t<.3?Math.sin(s.t/.3*PI)*14:0;return s.t>=.55||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<ABRE){e.x=t.x;e.y=t.y}
  if(e.t<ABRE&&Math.random()<.8){const a=R(0,7);pt({x:e.x+Math.cos(a)*46,y:e.y+2+Math.sin(a)*18,vx:0,vy:-R(40,90),l:.4,c:ARC[Math.floor(R(0,6))],s:R(2,3.5),sh:'s',r:a,g:1})}
  if(e.t>=ABRE&&!e.ok){e.ok=1;shk=Math.max(shk,14);luz(e.x,e.y,'#f97316',220,.8);destello(e.x,e.y-50,'#fffbeb',80);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.14;const C=cen(t);imp(C.x,C.y,'fire',1.8)}rastroFuego(o,e.x,e.y,e.x,e.y,{w:44})}
  if(e.ok&&e.t<ABRE+.7)for(let i=0;i<4;i++)pt({x:e.x+R(-26,26),y:e.y-R(0,30),vx:R(-25,25),vy:-R(220,420),l:R(.4,.7),c:i==3?ARC[Math.floor(R(0,6))]:['#fde047','#fb923c','#ef4444'][i],s:R(4,8),g:1})},
 esuelo(e){const k=e.t<ABRE?suave(e.t/ABRE):clamp01(1-(e.t-ABRE)/.9);if(k<=0)return;aura(e.x,e.y+2,70,28,'#ea580c',.6*k);
  ARC.forEach((c,i)=>elipse(e.x,e.y+2,(30+i*4)*Math.min(1,e.t/ABRE+.2),c,k*.9,3,.4))},
 edraw(e){if(e.t<ABRE)return;const u=(e.t-ABRE)/.95;if(u>=1)return;const h=240*Math.sin(Math.min(1,u*2.5)*PI*.5)*(1-u*.3),w=40*(1-u*.4);
  cx.save();cx.globalAlpha=1-u*u;for(let i=0;i<3;i++){const ww=w*(1-i*.3),hh=h*(1-i*.12),G=cx.createLinearGradient(0,e.y-hh,0,e.y);G.addColorStop(0,'rgba(254,240,138,0)');G.addColorStop(.3,i==2?'#fffbeb':'#facc15');G.addColorStop(1,i==0?'#b91c1c':'#f97316');cx.fillStyle=G;
   cx.beginPath();cx.moveTo(e.x-ww,e.y);for(let j=0;j<=8;j++){const q=j/8;cx.lineTo(e.x-ww*(1-q*.6)+Math.sin(T*20+j+i)*5,e.y-hh*q)}for(let j=8;j>=0;j--){const q=j/8;cx.lineTo(e.x+ww*(1-q*.6)+Math.sin(T*18+j+i)*5,e.y-hh*q)}cx.closePath();cx.fill()}cx.restore();
  for(let i=0;i<6;i++){const q=(u*2+i/6)%1;estrella4(e.x+Math.sin(i*2.1+T*3)*30,e.y-q*h,8,ARC[i],(1-u)*(1-q),T*5+i)}glow(e.x,e.y-h*.4,70*(1-u),'#fde68a',.7*(1-u))}
};
})();
