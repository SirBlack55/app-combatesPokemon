// Descanso (rest) — como en los juegos: el Pokémon se echa a dormir: sale una media luna, una luz verde de curación lo
// envuelve con destellos que suben, y empiezan a flotar las «Z» de dormir. Recupera todos los PS y se queda dormido
// (lo pone el motor).
(()=>{
const DUR=2;
CUSTOM['rest']={
 mv:{cu:'rest'},
 fallback:()=>({n:'Descanso',key:'rest',p:0,cd:12,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{h:1,a:{k:'slp',yo:1},d:'Cura todos los PS y duerme'},acc:0,cu:'rest'}),
 visual(m){m.sc={id:'rest',t:0};nuevaFx('rest',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<.5?-.15*s.t/.5:-.15;m.tilt=s.t<.5?.25*s.t/.5:.25;if(s.t>=.9){m.sqz=0;m.tilt=0;return true}return m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);if(e.t<1.2&&Math.random()<.6)pt({x:C.x+R(-28,28),y:C.y+R(0,24),vx:0,vy:-R(40,80),l:.7,c:Math.random()<.5?'#86efac':'#fff',s:R(2,3.5),sh:'s',r:R(0,7)})},
 edraw(e){const o=e.o,C=cen(o),a=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);if(a<=0)return;
  aura(C.x,C.y,44,48,'#22c55e',.35*a*clamp01(1-(e.t-1)/.6));
  // media luna
  const mx=C.x+30,my=C.y-52;cx.save();cx.beginPath();cx.rect(mx-20,my-20,40,40);cx.arc(mx+5,my-3,9,0,PI*2,true);cx.clip();cx.globalAlpha=a;cx.fillStyle='#fde68a';cx.beginPath();cx.arc(mx,my,11,0,7);cx.fill();cx.restore();glow(mx,my,16,'#fef9c3',.3*a);
  // las Z
  cx.save();cx.fillStyle='#e0f2fe';cx.strokeStyle='#1e3a8a';cx.lineWidth=3;cx.textAlign='center';cx.textBaseline='middle';
  for(let i=0;i<3;i++){const q=((e.t-.3)*.9+i/3)%1;if(e.t<.3+i*.25)continue;const s=12+q*10;cx.globalAlpha=a*(1-q);cx.font=`bold ${s}px sans-serif`;const x=C.x+10+q*24+Math.sin(q*6)*4,y=C.y-30-q*40;cx.strokeText('Z',x,y);cx.fillText('Z',x,y)}cx.restore()}
};
})();
