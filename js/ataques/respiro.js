// Respiro (roost) — como en los juegos: el Pokémon se posa, unas grandes alas de luz se pliegan sobre él como un nido
// mientras caen plumas blancas meciéndose; descansa con un resplandor verde y las alas se abren de golpe con una ráfaga
// (los PS los da el motor).
(()=>{
const BAJA=.35,DESC=.75,ABRE=BAJA+DESC,DUR=ABRE+.65;
function pluma(x,y,s,rot,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.fillStyle='#fff';cx.strokeStyle='#64748b';cx.lineWidth=.09;cx.beginPath();cx.moveTo(-1.5,.1);cx.bezierCurveTo(-.9,-.75,.9,-.7,1.5,-.05);cx.bezierCurveTo(.8,.55,-.7,.55,-1.5,.1);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-2,.22);cx.quadraticCurveTo(0,-.12,1.2,-.05);cx.stroke();cx.restore()}
// Un ala: ab = 0 plegada sobre el cuerpo, 1 abierta
function ala(x,y,sg,ab,a,s){if(a<=0)return;cx.save();cx.translate(x,y);cx.scale(sg*s,s);cx.lineJoin='round';const N=8;for(let c=1;c>=0;c--)for(let i=N-1;i>=0;i--){const u=i/(N-1),an=lerp(lerp(1.25,2.35,u),lerp(-1.05,.75,u),ab),L=(c?64:42)*(1-.36*u)*lerp(.92,1.12,ab),w=c?9:8;cx.save();cx.translate(lerp(8,2,ab)+u*2,lerp(-26,-10,ab)+u*5);cx.rotate(an);cx.globalAlpha=clamp01(a)*(c?.9:.95);cx.fillStyle=c?(i%2?'#86bfa0':'#a3d0b5'):(i%2?'#c4dccb':'#d6e6da');cx.strokeStyle='#166534';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(0,-w*.4);cx.quadraticCurveTo(L*.6,-w,L,0);cx.quadraticCurveTo(L*.6,w*.8,0,w*.4);cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}
CUSTOM['roost']={
 mv:{cu:'roost'},
 fallback:()=>({n:'Respiro',key:'roost',p:0,cd:25.2,c:1,r:999,u:0,t:'flying',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'roost'}),
 visual(m){m.sc={id:'roost',t:0};nuevaFx('roost',m,null,{life:DUR,P:Array.from({length:13},(_,i)=>({x:R(-62,62),d:R(0,.75),f:R(0,7),s:R(5,8),y1:R(-6,18)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<BAJA?18*Math.sin(clamp01(t/BAJA*.5+.5)*PI):0;m.sqz=t<BAJA?0:t<ABRE?.42+.06*Math.sin(t*9):-.18*clamp01(1-(t-ABRE)/.2);return t>=ABRE+.25||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);if(e.t>BAJA&&!e.po){e.po=1;humo(o.x,o.y+7,'#e7e5e4',4,12)}
  if(e.t>BAJA&&e.t<ABRE&&Math.random()<.6)pt({x:C.x+R(-34,34),y:o.y+R(-6,10),vx:R(-8,8),vy:-R(40,90),l:.75,c:Math.random()<.5?'#86efac':'#fff',s:R(2,4),sh:'s',r:R(0,7)});
  if(e.t>=ABRE&&!e.ok){e.ok=1;shk=Math.max(shk,5);destello(C.x,C.y,'#dcfce7',54);onda(C.x,C.y,'#86efac',105);wind(o.x,o.y);for(let i=0;i<16;i++){const a=i/16*PI*2;pt({x:C.x+Math.cos(a)*22,y:C.y+Math.sin(a)*20,vx:Math.cos(a)*R(140,260),vy:Math.sin(a)*R(100,190)-40,gy:60,l:R(.6,1),c:i%2?'#fff':'#bbf7d0',s:R(3,5),sh:'l',r:a,vr:R(-5,5)})}}},
 esuelo(e){const o=e.o,k=suave(e.t/.3)*clamp01((DUR-e.t)/.4);aura(o.x,o.y+6,64*k,27*k,'#16a34a',.5*k);cx.save();cx.lineCap='round';for(let i=0;i<14;i++){const b=i/14*PI*2;cx.save();cx.translate(o.x+Math.cos(b)*37,o.y+7+Math.sin(b)*15);cx.restore();if(k>.2)pluma(o.x+Math.cos(b)*37,o.y+7+Math.sin(b)*15,6.4*k,b+PI/2+.3*(i%2?1:-1),.95*k)}cx.restore()},
 edraw(e){const o=e.o;if(o.dead)return;const Y=o.y-(o.z||0)-30,t=e.t,ab=t<BAJA?1-suave((t-.08)/(BAJA-.08)):t<ABRE?.04*Math.sin(T*4)+.04:suave((t-ABRE)/.14),a=clamp01(t/.12)*(t<ABRE?.92:clamp01(1-(t-ABRE-.15)/.35)),s=t<ABRE?.92:.92+.4*suave((t-ABRE)/.2);
  if(t>BAJA&&t<ABRE)aura(o.x,Y+4,56,52,'#22c55e',.35+.1*Math.sin(T*6));ala(o.x-3,Y,-1,ab,a,s);ala(o.x+3,Y,1,ab,a,s);
  for(const p of e.P){const u=(t-p.d*.8)/.95;if(u<=0||u>1.25)continue;const q=Math.min(1,u);pluma(o.x+p.x+Math.sin(q*9+p.f)*17*(1-q*.4),lerp(o.y-122,o.y+p.y1,q),p.s,Math.sin(q*9+p.f+1.2)*.7*(1-(u>1?1:0)*.5),clamp01(u*5)*clamp01((1.25-u)/.2)*clamp01((DUR-t)/.2))}}
};
})();
