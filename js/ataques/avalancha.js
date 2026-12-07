// Avalancha (rock-slide): el Pokémon da la orden, aparecen sombras en el suelo alrededor del rival y caen rocas desde el
// cielo girando; cada una levanta polvo y piedras y deja su marca. En 2v2 el sistema de área reparte el golpe solo.
(()=>{
const DUR=1.9,ALTO=270,CAIDA=.42;
CUSTOM['rock-slide']={
 mv:{cu:'rock-slide',est:'area'},
 fallback:()=>({n:'Avalancha',key:'rock-slide',p:75,cd:4,c:1,r:260,u:0,t:'rock',cat:'phy',acc:90,sty:'orb',cu:'rock-slide'}),
 start(m,tg,p){m.sc={id:'rock-slide',t:0};const L=[];
  for(let i=0;i<6;i++){const a=i==0?0:R(0,7),d=i==0?0:R(20,48);L.push({dx:Math.cos(a)*d,dy:Math.sin(a)*d*.55,t0:.22+i*.09+(i==0?.05:R(-.02,.03)),s:i==0?40:R(22,32),rot:R(0,6),vr:R(-5,5),i:Math.floor(R(0,6)),ok:0})}
  L.sort((a,b)=>a.t0-b.t0);nuevaFx('rock-slide',m,tg,{life:DUR,p,L,bx:tg.x,by:tg.y})},
 run(m,dt,s){m.sqz=s.t<.2?.3*s.t/.2:Math.max(0,.3-(s.t-.2)*2);return s.t>=.5||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(t&&!t.dead&&e.t<.6){e.bx=t.x;e.by=t.y}
  for(const r of e.L){const u=(e.t-r.t0)/CAIDA;if(u>=1&&!r.ok){r.ok=1;const x=e.bx+r.dx,y=e.by+r.dy;shk=Math.max(shk,r.s>20?12:6);
    humo(x,y+8,'#a8a29e',2,12);escombros(x,y,'#78716c',10,260);for(let i=0;i<8;i++){const a=R(0,7);pt({x:x+Math.cos(a)*r.s,y:y+6+Math.sin(a)*r.s*.4,vx:Math.cos(a)*R(60,140),vy:Math.sin(a)*R(15,40)-R(10,40),gy:150,l:.6,c:'#d6d3d1',s:R(3,5)})}ring(x,y,'#a8a29e',40+r.s,.4,4);
    typeof marcaSuelo==='function'&&marcaSuelo(x,y+6,'rock',r.s/22);
    if(!e.ok){e.ok=1;golpe(t,o,e.p);imp(t?t.x:x,(t?t.y:y)-24,'rock',1.3);destello(t?t.x:x,(t?t.y:y)-24,'#fff7ed',40)}}}},
 esuelo(e){for(const r of e.L){const u=(e.t-r.t0)/CAIDA,x=e.bx+r.dx,y=e.by+r.dy+6;if(u<-.5)continue;
   if(u<1)sombra(x,y,r.s*(.4+.8*clamp01(u+.5)),.15+.35*clamp01(u+.5));
   else{const f=clamp01((DUR-e.t)/.4);sombra(x,y,r.s*1.1,.35*f)}}},
 edraw(e){for(const r of e.L){const u=(e.t-r.t0)/CAIDA,x=e.bx+r.dx,y=e.by+r.dy;if(u<0)continue;
   if(u<1){const z=ALTO*(1-u*u);roca(x,y-z-r.s*.4,r.s,r.rot+u*r.vr,r.i,clamp01(u*6+.3));
    cx.save();cx.globalAlpha=.4*clamp01(u*3);cx.strokeStyle='#e7e5e4';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-r.s*.4,y-z-r.s*2.4);cx.lineTo(x-r.s*.4,y-z-r.s*1.3);cx.moveTo(x+r.s*.4,y-z-r.s*2.2);cx.lineTo(x+r.s*.4,y-z-r.s*1.2);cx.stroke();cx.restore()}
   else{const f=clamp01((DUR-e.t)/.4);roca(x,y-r.s*.45,r.s,r.rot+r.vr,r.i,f)}}}
};
})();
