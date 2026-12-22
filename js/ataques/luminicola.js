// Luminicola (tail-glow) — como en los juegos: la cola del Pokémon se enciende con una luz amarilla intensa que late
// cada vez más fuerte, con destellos que giran y rayos de luz que salen de ella, hasta un fogonazo final: sube muchísimo
// su At. Esp.
(()=>{
const DUR=1.7,FIN=1.1;
CUSTOM['tail-glow']={
 mv:{cu:'tail-glow'},
 fallback:()=>({n:'Luminicola',key:'tail-glow',p:0,cd:14,c:1,r:999,u:0,t:'bug',cat:'sta',ef:{s:{spa:3},d:'+3 At. Esp.'},acc:0,cu:'tail-glow'}),
 visual(m){m.sc={id:'tail-glow',t:0};nuevaFx('tail-glow',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.tilt=s.t<FIN?Math.sin(s.t*8)*.08:0;return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['spa']);const C=cen(o);destello(C.x-Math.cos(o.a)*26,C.y+14,'#fef9c3',70);luz(o.x,o.y,'#facc15',150,.5)}},
 edraw(e){const o=e.o,C=cen(o),x=C.x-Math.cos(o.a)*26,y=C.y+14,k=clamp01(e.t/FIN),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;const late=.6+.4*Math.sin(T*(8+k*20));
  aura(x,y,(30+40*k)*late,(30+40*k)*late,'#facc15',.5*a);glow(x,y,(10+14*k)*late,'#fef08a',a);glow(x,y,6+6*k,'#fff',a);
  cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const an=i/8*PI*2+T*1.5,L=(30+40*k)*late;cx.globalAlpha=.5*a*k;cx.strokeStyle='#fde047';cx.lineWidth=3;cx.beginPath();cx.moveTo(x+Math.cos(an)*12,y+Math.sin(an)*12);cx.lineTo(x+Math.cos(an)*L,y+Math.sin(an)*L);cx.stroke()}cx.restore();
  for(let i=0;i<3;i++){const an=T*5+i/3*PI*2;estrella4(x+Math.cos(an)*24,y+Math.sin(an)*14,8,'#fff',a*k,T*6)}}
};
})();
