// Fragor Escamas (clanging-scales) — como en Sol y Luna: el Pokémon sacude con fuerza todas sus escamas, que chocan
// entre sí con un estruendo metálico: salen ondas de sonido doradas y escamas brillantes en todas direcciones que
// golpean a los rivales (los dos en 2v2). Luego baja su Defensa (las flechas salen solas).
(()=>{
const CARGA=.3,VIAJE=.45,DUR=1.7,N=16;
CUSTOM['clanging-scales']={
 mv:{cu:'clanging-scales',est:'area'},
 fallback:()=>({n:'Fragor Escamas',key:'clanging-scales',p:110,cd:4.8,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'storm',cu:'clanging-scales'}),
 start(m,tg,p){m.sc={id:'clanging-scales',t:0};nuevaFx('clanging-scales',m,tg,{life:DUR,p,D:tg?Math.hypot(tg.x-m.x,tg.y-m.y):200,es:Array.from({length:N},(_,i)=>({an:i/N*PI*2+R(-.1,.1),v:R(.8,1.1),r:R(0,7)}))})},
 run(m,dt,s){m.x+=s.t<CARGA+.3?Math.sin(s.t*90)*1:0;m.sqz=s.t<CARGA+.3?.1*Math.sin(s.t*60):0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(!o.dead){const A=cen(o);e.x=A.x;e.y=A.y}
  if(e.t>=CARGA&&!e.sal){e.sal=1;shk=Math.max(shk,10)}
  if(e.t>=CARGA+VIAJE*.8&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'dragon',1.5)}}},
 edraw(e){if(e.x==null)return;if(e.t<CARGA){const k=e.t/CARGA;aura(e.x,e.y,44,48,'#eab308',.35*k);return}
  const u=(e.t-CARGA)/(VIAJE+.5);if(u>=1)return;const R0=(e.D+60)*Math.min(1,u*1.3);
  for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.12),r=q*(e.D+60);cx.save();cx.globalAlpha=(1-q)*.85;cx.strokeStyle=i%2?'#fde047':'#ca8a04';cx.lineWidth=6*(1-q)+2;cx.setLineDash([14,10]);cx.lineDashOffset=T*80;cx.beginPath();cx.ellipse(e.x,e.y,r,r*.6,0,0,7);cx.stroke();cx.restore()}
  for(const s of e.es){const r=R0*s.v,x=e.x+Math.cos(s.an)*r,y=e.y+Math.sin(s.an)*r*.6;cx.save();cx.translate(x,y);cx.rotate(s.r+T*10);cx.globalAlpha=1-u;cx.fillStyle='#facc15';cx.strokeStyle='#fef9c3';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(0,-7);cx.quadraticCurveTo(6,0,0,7);cx.quadraticCurveTo(-6,0,0,-7);cx.fill();cx.stroke();cx.restore()}}
};
})();
