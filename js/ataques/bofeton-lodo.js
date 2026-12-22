// Bofetón Lodo (mud-slap) — como en los juegos: el Pokémon le lanza al rival un manotazo de barro a la cara: una
// salpicadura de lodo marrón que vuela en abanico y le deja manchas de barro en la cara (baja su Precisión: las flechas
// salen solas). Deja un charquito de barro.
(()=>{
const CARGA=.2,VIAJE=.25,DUR=1.4;
CUSTOM['mud-slap']={
 mv:{cu:'mud-slap'},
 fallback:()=>({n:'Bofetón Lodo',key:'mud-slap',p:20,cd:2.4,c:1,r:260,u:0,t:'ground',cat:'spe',acc:100,sty:'orb',cu:'mud-slap'}),
 start(m,tg,p){m.sc={id:'mud-slap',t:0};nuevaFx('mud-slap',m,tg,{life:DUR,p,ma:Array.from({length:4},()=>({dx:R(-14,14),dy:R(-14,6),s:R(3,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<CARGA?.25:s.t<CARGA+.1?-.25:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}
  if(e.t>CARGA&&e.t<CARGA+.08){const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),v=Math.hypot(C.x-A.x,C.y-A.y)/VIAJE;for(let i=0;i<6;i++){const b=an+R(-.18,.18);pt({x:A.x+Math.cos(an)*16,y:A.y,vx:Math.cos(b)*v*R(.9,1.1),vy:Math.sin(b)*v*R(.9,1.1)-50,gy:300,l:VIAJE+.05,c:['#78350f','#92400e','#a16207'][i%3],s:R(4,7)})}}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.08;const C=cen(t);for(let i=0;i<12;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(80,200),vy:Math.sin(a)*R(80,200),gy:600,l:.5,c:'#78350f',s:R(3,5)})}}
   nuevaFx('_barro',o,null,{deco:true,life:4,x:t.x,y:t.y+6,r:18,sem:R(0,9)})}},
 edraw(e){const t=e.tg;if(!t||!e.ok||t.dead)return;const u=(e.t-CARGA-VIAJE)/.9;if(u>=1)return;const C=cen(t);cx.save();cx.globalAlpha=1-u*u;cx.fillStyle='#78350f';for(const m of e.ma){cx.beginPath();cx.ellipse(C.x+m.dx,C.y-10+m.dy+u*6,m.s,m.s*.8,0,0,7);cx.fill()}cx.restore()}
};
})();
