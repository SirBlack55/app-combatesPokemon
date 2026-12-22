// Ciclón (twister) — como en los juegos: el Pokémon bate las alas (o agita el cuerpo) y levanta un tornado de viento
// dracónico verde y azulado que avanza girando hasta los rivales (los dos en 2v2) y los zarandea, con hojas y polvo
// dando vueltas dentro (puede hacer retroceder: lo pone el motor).
(()=>{
const CARGA=.25,VIAJE=.5,DUR=1.8;
CUSTOM['twister']={
 mv:{cu:'twister',est:'area'},
 fallback:()=>({n:'Ciclón',key:'twister',p:40,cd:2.8,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'storm',cu:'twister'}),
 start(m,tg,p){m.sc={id:'twister',t:0};nuevaFx('twister',m,tg,{life:DUR,p,mo:Array.from({length:16},()=>({an:R(0,7),h:R(0,1),c:Math.random()<.5?'#86efac':'#a5f3fc'}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA+.3?Math.sin(s.t*30)*.15:0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!t.dead){e.tx=t.x;e.ty=t.y}if(e.tx==null){e.life=0;return}
  if(e.t<CARGA&&!o.dead){e.x0=o.x+Math.cos(o.a)*30;e.y0=o.y+Math.sin(o.a)*12}
  const u=clamp01((e.t-CARGA)/VIAJE);e.x=lerp(e.x0,e.tx,u);e.y=lerp(e.y0,e.ty,u);
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'dragon',1.2)}shk=Math.max(shk,7)}
  if(e.ok&&!t.dead&&e.t<CARGA+VIAJE+.6){t.tilt=Math.sin(e.t*24)*.25}else if(e.ok&&!t.dead&&!e.fin){e.fin=1;t.tilt=0}
  if(e.t>CARGA&&Math.random()<.5)pt({x:e.x+R(-20,20),y:e.y,vx:R(-40,40),vy:-R(20,60),l:.4,c:'#d6d3d1',s:R(2,3)})},
 edraw(e){if(e.x==null||e.t<CARGA*.5)return;const k=suave(clamp01((e.t-CARGA*.5)/.3)),a=clamp01((DUR-e.t)/.4),H=110*k;
  cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const q=i/8,y=e.y-q*H,r=(10+q*36)*k,an=T*14+i*.7;cx.globalAlpha=a*.75;cx.strokeStyle=i%2?'#5eead4':'#a7f3d0';cx.lineWidth=5-q*2;cx.beginPath();cx.ellipse(e.x+Math.sin(T*6+q*3)*6*q,y,r,r*.32,0,an,an+PI*1.4);cx.stroke()}cx.restore();
  for(const m of e.mo){const an=m.an+T*12,q=m.h,r=(10+q*36)*k;if(Math.sin(an)<0)continue;cx.save();cx.globalAlpha=a;cx.fillStyle=m.c;cx.translate(e.x+Math.cos(an)*r,e.y-q*H+Math.sin(an)*r*.32);cx.rotate(an);cx.beginPath();cx.ellipse(0,0,4,2,0,0,7);cx.fill();cx.restore()}
  aura(e.x,e.y-H*.4,40*k,H*.5,'#14b8a6',.15*a)}
};
})();
