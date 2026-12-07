// Destello (flash) — como en los juegos: el Pokémon se ilumina y suelta un fogonazo de luz blanca que lo deja todo en
// blanco un instante; el rival queda deslumbrado (estrellitas dando vueltas). La bajada de Precisión la enseñan las
// flechas automáticas de _fx.js.
(()=>{
const DUR=1.15,LUZ=.22;
CUSTOM['flash']={
 mv:{cu:'flash'},
 fallback:()=>({n:'Destello',key:'flash',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{acc:-1},d:'Rival: −1 Precisión'},acc:100,cu:'flash'}),
 visual(m,tg){m.sc={id:'flash',t:0};nuevaFx('flash',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<LUZ?.3*s.t/LUZ:0;return s.t>=.6||m.dead},
 eup(e,dt){e.t+=dt;e.life=DUR-e.t;if(e.o.dead){e.life=0;return}
  if(e.t>=LUZ&&!e.ok){e.ok=1;const C=cen(e.o);shk=Math.max(shk,4);destello(C.x,C.y,'#fff',130);
   for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(220,440),vy:Math.sin(a)*R(220,440),l:.45,c:i%3?'#fff':'#fef9c3',s:R(3,5),sh:'s',r:a,g:1})}}},
 edraw(e){const C=cen(e.o);if(e.t<LUZ){const k=e.t/LUZ;glow(C.x,C.y,20+k*34,'#fffbeb',k);estrella4(C.x,C.y,10+k*24,'#fff',k,k*3);return}
  const u=(e.t-LUZ)/.75;if(u>=1)return;
  // fogonazo que lo blanquea todo
  cx.save();cx.globalAlpha=(1-u)*(1-u)*.7;cx.fillStyle='#fff';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();
  glow(C.x,C.y,90+u*320,'#fff',1-u);estrella4(C.x,C.y,130*(1-u*.5),'#fffbeb',1-u,u*2);
  const t=e.tg;if(t&&!t.dead){const D=cen(t);for(let i=0;i<3;i++){const an=T*7+i*2.1;estrella5(D.x+Math.cos(an)*22,D.y-32+Math.sin(an)*7,7,'#fde047',1-u,an)}}}
};
})();
