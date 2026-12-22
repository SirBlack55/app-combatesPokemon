// Romperrocas (rock-wrecker) — como en los juegos: el Pokémon reúne piedras que se juntan girando en una roca enorme
// sobre él y la lanza contra el rival; la roca vuela girando, choca y revienta en pedazos con una nube de polvo enorme
// (luego necesita recargar: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.6,VEL=430;
CUSTOM['rock-wrecker']={
 mv:{cu:'rock-wrecker',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Romperrocas',key:'rock-wrecker',p:150,cd:10,c:1,r:260,u:0,t:'rock',cat:'phy',acc:90,sty:'orb',cu:'rock-wrecker'}),
 start(m,tg,p){m.sc={id:'rock-wrecker',t:0};nuevaFx('rock-wrecker',m,tg,{life:5,p,dm:p.p,pi:Array.from({length:10},(_,i)=>({an:i/10*PI*2,r:R(60,90),s:R(6,10),i})),tr:Array.from({length:12},(_,i)=>({an:R(0,7),v:R(140,320),s:R(8,16),r:R(0,7),i}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.1?-.2:0;return s.t>=CARGA+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=1.1-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const A=cen(o);e.x=A.x;e.y=A.y-70;e.a=t?Math.atan2(cen(t).y-e.y,cen(t).x-e.x):o.a;return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,6)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.6)pt({x:e.x+R(-20,20),y:e.y+R(-20,20),vx:R(-30,30),vy:R(0,60),gy:400,l:.4,c:'#a8a29e',s:R(2,4)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<34){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;e.gx=t.x;e.gy=t.y;golpe(t,o,e.p,e.dm);t.flash=.15;shk=Math.max(shk,18);imp(C.x,C.y,'rock',2);destello(C.x,C.y,'#fef3c7',70);
   humo(t.x,t.y,'#a8a29e',10,30);escombros(t.x,t.y,'#78716c',16,360)}}
  if(e.t>5||e.x<-80||e.x>AW+80)e.life=0},
 edraw(e){if(e.x==null)return;
  if(e.boom!=null){const u=e.boom/1.1;for(const p of e.tr){const x=e.x+Math.cos(p.an)*p.v*u,y=e.y+Math.sin(p.an)*p.v*u*.6+u*u*300;roca(x,y,p.s,p.r+u*8,p.i,1-u)}aura(e.x,e.y,70+u*50,60+u*40,'#a8a29e',.5*(1-u));return}
  if(e.t<CARGA){const k=e.t/CARGA;for(const p of e.pi){const an=p.an+T*5,r=p.r*(1-k);roca(e.x+Math.cos(an)*r,e.y+Math.sin(an)*r*.6,p.s,an,p.i,clamp01(k*3))}if(k>.3)roca(e.x,e.y,38*suave((k-.3)/.7),T*2,3,1);aura(e.x,e.y,50*k,40*k,'#d6d3d1',.3*k);return}
  sombra(e.x,e.y+60,24,.35);roca(e.x,e.y,38,T*9,3,1);cx.save();cx.globalAlpha=.5;cx.strokeStyle='#e7e5e4';cx.lineWidth=3;for(let i=0;i<3;i++){const b=e.a+PI+(i-1)*.35;cx.beginPath();cx.moveTo(e.x+Math.cos(b)*40,e.y+Math.sin(b)*40);cx.lineTo(e.x+Math.cos(b)*76,e.y+Math.sin(b)*76);cx.stroke()}cx.restore()}
};
})();
