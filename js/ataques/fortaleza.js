// Fortaleza (harden) — como en los juegos: el Pokémon tensa todo el cuerpo y se endurece: se encoge, un brillo blanco
// lo recorre de arriba abajo, el contorno se le vuelve rígido y brillante con un destello: sube su Defensa.
(()=>{
const DUR=1.2,FIN=.7;
CUSTOM['harden']={
 mv:{cu:'harden'},
 fallback:()=>({n:'Fortaleza',key:'harden',p:0,cd:9,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{def:1},d:'+1 Defensa'},acc:0,cu:'harden'}),
 visual(m){m.sc={id:'harden',t:0};nuevaFx('harden',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.2*Math.min(1,s.t/.15)+.04*Math.sin(s.t*60):0;return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['def']);const C=cen(o);destello(C.x,C.y,'#fff',44)}},
 edraw(e){const o=e.o,C=cen(o),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;copiaSprite(o,o.x,o.y,.45*a*clamp01(e.t/.15),'brightness(2) contrast(1.4) grayscale(.5)');
  const y=C.y-44+clamp01(e.t/FIN)*88;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=a;const g=cx.createLinearGradient(0,y-8,0,y+8);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.fillRect(C.x-38,y-8,76,16);cx.restore();
  for(let i=0;i<4;i++){const an=i/4*PI*2+PI/4;estrella4(C.x+Math.cos(an)*34,C.y+Math.sin(an)*38,8,'#fff',a*clamp01((e.t-.2)/.2),T*3+i)}elipse(C.x,C.y,40,'#f1f5f9',.6*a,2.5,1.1)}
};
})();
