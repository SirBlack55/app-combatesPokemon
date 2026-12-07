// Fanfarronear (swagger) — como en los juegos: el Pokémon se hincha de orgullo (se pone más grande, resopla y suelta
// destellos de chulería) y al rival le da vueltas la cabeza: una espiral de confusión y estrellitas sobre él. La subida
// de Ataque del rival la enseñan las flechas automáticas de _fx.js.
(()=>{
const DUR=1.5,HINCHA=.45;
CUSTOM['swagger']={
 mv:{cu:'swagger'},
 fallback:()=>({n:'Fanfarronear',key:'swagger',p:0,cd:10,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{a:{k:'cnf',yo:0},o:{atk:2},d:'Confunde al rival y le sube el Ataque'},acc:85,cu:'swagger'}),
 visual(m,tg){m.sc={id:'swagger',t:0};nuevaFx('swagger',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;m.escFx=t<HINCHA?1+.22*suave(t/HINCHA):t<.8?1.22+.03*Math.sin(t*20):1+.22*clamp01(1-(t-.8)/.15);m.tilt=t<.8?-.12:0;return t>=.95||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  // resoplidos de vapor y destellos de chulería
  if(e.t>.3&&e.t<.8&&Math.random()<.3)for(const sg of[-1,1])pt({x:C.x+Math.cos(o.a)*16+sg*4,y:C.y-8,vx:Math.cos(o.a)*60+sg*40,vy:-R(20,50),l:.4,c:'#f1f5f9',s:R(4,6)});
  if(e.t<.85&&Math.random()<.35){const a=R(0,7);pt({x:C.x+Math.cos(a)*R(30,46),y:C.y+Math.sin(a)*R(30,50),vx:0,vy:-20,l:.35,c:'#fde047',s:R(4,6),sh:'s',r:a,g:1})}},
 edraw(e){const t=e.tg;if(!t||t.dead||e.t<.5)return;const u=clamp01((e.t-.5)/.2),f=e.t<1.25?1:clamp01(1-(e.t-1.25)/.25),C=cen(t),x=C.x,y=C.y-46;
  // espiral de confusión
  cx.save();cx.translate(x,y);cx.rotate(-T*6);cx.scale(u,u*.55);cx.globalAlpha=f;cx.lineCap='round';
  for(const [lw,c] of [[6,'rgba(157,23,77,.5)'],[3,'#f472b6'],[1.2,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();for(let i=0;i<=40;i++){const a=i/40*PI*5,r=3+i*.85;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.stroke()}cx.restore();
  // estrellitas dando vueltas
  for(let i=0;i<3;i++){const an=T*5+i*2.1;estrella5(x+Math.cos(an)*26*u,y+6+Math.sin(an)*8,7,'#fde047',f*u,an)}}
};
})();
