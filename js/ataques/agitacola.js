// Agitacola (tail-whip) — como en los juegos: el Pokémon se da la vuelta y menea la cola de un lado a otro con gracia
// (rayitas de movimiento junto a la cola) y vuelve a girarse; el rival baja la guardia (se encoge un poco). La bajada
// de Defensa la enseñan las flechas automáticas de _fx.js (a los dos rivales en 2v2: dobles-area.js).
(()=>{
const DUR=1.3,GIRA=.15,MENEA=.65;
CUSTOM['tail-whip']={
 mv:{cu:'tail-whip'},
 fallback:()=>({n:'Agitacola',key:'tail-whip',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{def:-1},d:'Rival: −1 Defensa'},acc:100,cu:'tail-whip'}),
 visual(m,tg){m.sc={id:'tail-whip',t:0,a0:m.a};const L=(typeof dob==='function'&&dob()&&typeof rivalesDe==='function')?rivalesDe(m):[tg];
  L.filter(Boolean).forEach((t,i)=>nuevaFx('tail-whip',m,t,{life:DUR,yo:i===0}))},
 start(){},
 run(m,dt,s){const t=s.t,tg=m.tg,fr=tg?Math.atan2(tg.y-m.y,tg.x-m.x):s.a0;
  if(t<GIRA)m.a=fr+PI*t/GIRA;else if(t<GIRA+MENEA){m.a=fr+PI;m.tilt=Math.sin((t-GIRA)*28)*.22;m.x+=Math.cos((t-GIRA)*28)*1.2}else{m.tilt=0;m.a=fr+PI*(1-clamp01((t-GIRA-MENEA)/GIRA))}
  return t>=GIRA*2+MENEA+.05||m.dead},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.o.dead||!t||t.dead){e.life=0;return}if(e.t>GIRA+.2&&e.t<GIRA+MENEA)t.x+=Math.sin(e.t*40)*.3},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;
  // rayitas de meneo junto a la cola (detrás del Pokémon, del lado del rival)
  if(e.yo&&e.t>GIRA&&e.t<GIRA+MENEA){const C=cen(o),an=Math.atan2(t.y-o.y,t.x-o.x),x=C.x+Math.cos(an)*26,y=C.y+18,s=Math.sin((e.t-GIRA)*28);
   cx.save();cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.lineCap='round';for(const sg of[-1,1]){const xx=x+sg*16;cx.globalAlpha=sg*s>0?1:.35;cx.beginPath();for(let i=0;i<3;i++){cx.moveTo(xx+sg*i*5,y-8+i*7);cx.quadraticCurveTo(xx+sg*(i*5+6),y-4+i*7,xx+sg*i*5,y+i*7)}cx.stroke()}cx.restore();
   if(Math.random()<.08)pt({x:x+R(-10,10),y:y-10,vx:R(-20,20),vy:-40,l:.6,c:'#fda4af',s:4,sh:'s',g:1})}
  // el rival se distrae: un "?" de despiste
  if(e.t>GIRA+.25&&e.t<DUR-.1){const C=cen(t),f=clamp01((e.t-GIRA-.25)/.15)*clamp01((DUR-.1-e.t)/.2);cx.save();cx.globalAlpha=f;cx.font='bold 20px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#1e293b';cx.fillStyle='#fde68a';
   const y=C.y-46+Math.sin(T*6)*3;cx.strokeText('?',C.x+18,y);cx.fillText('?',C.x+18,y);cx.restore()}}
};
})();
