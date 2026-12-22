// Geocontrol (geomancy) — como en X e Y: el Pokémon absorbe la energía de la tierra: del suelo suben columnas y motas de
// luz de colores (verde, azul, rosa, dorado) que giran a su alrededor en espiral y se le meten dentro, hasta que estalla
// en un destello de arcoíris: sube mucho su At. Esp., su Def. Esp. y su Velocidad.
(()=>{
const DUR=1.9,FIN=1.3,COL=['#4ade80','#38bdf8','#f472b6','#facc15','#a78bfa'];
CUSTOM['geomancy']={
 mv:{cu:'geomancy'},
 fallback:()=>({n:'Geocontrol',key:'geomancy',p:0,cd:14,c:1,r:999,u:0,t:'fairy',cat:'sta',ef:{s:{spa:2,spd:2,spe:2},d:'+2 At. Esp., Def. Esp. y Velocidad'},acc:0,cu:'geomancy'}),
 visual(m){m.sc={id:'geomancy',t:0};nuevaFx('geomancy',m,null,{life:DUR,co:Array.from({length:6},(_,i)=>({an:i/6*PI*2,c:COL[i%5]}))})},
 start(){},
 run(m,dt,s){m.z=s.t<FIN?Math.sin(clamp01(s.t/FIN)*PI*.5)*14:Math.max(0,14-(s.t-FIN)*80);return s.t>=FIN+.2||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<FIN&&Math.random()<.9){const a=R(0,7),r=R(70,110);pt({x:C.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r*.4,vx:-Math.cos(a)*r*1.2,vy:-R(60,140),l:.5,c:COL[Math.floor(R(0,5))],s:R(2,3.5),sh:'s',r:a,g:1})}
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['spa','spd','spe']);destello(C.x,C.y,'#fff',70);luz(o.x,o.y,'#f0abfc',180,.6);shk=Math.max(shk,5)}},
 esuelo(e){const o=e.o;if(o.dead)return;const k=clamp01(e.t/.3)*clamp01((DUR-e.t)/.5);aura(o.x,o.y+2,90,34,'#a855f7',.35*k);elipse(o.x,o.y+2,70+Math.sin(T*4)*4,'#f0abfc',.6*k,2,.4)},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/FIN),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;
  // columnas de luz que suben del suelo
  if(e.t<FIN+.1)for(const c of e.co){const an=c.an+T*1.5,r=80*(1-k*.6),x=o.x+Math.cos(an)*r,y=o.y+Math.sin(an)*r*.4,h=70+30*Math.sin(T*6+c.an);const g=cx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,c.c);g.addColorStop(1,'rgba(255,255,255,0)');cx.save();cx.globalAlpha=.55*a;cx.fillStyle=g;cx.fillRect(x-5,y-h,10,h);cx.restore()}
  aura(C.x,C.y,40+20*k,46+20*k,'#e879f9',.3*a*k);
  if(e.t>=FIN){const u=(e.t-FIN)/.5;if(u<1)COL.forEach((c,i)=>elipse(C.x,C.y,20+u*(60+i*14),c,1-u,3,.8))}}
};
})();
