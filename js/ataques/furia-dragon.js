// Furia Dragón (dragon-rage) — como en los juegos: el Pokémon ruge y escupe una bola de fuego dracónico azul y morado
// que vuela ondulando, con llamitas detrás, y al llegar estalla en un torbellino de llamas azules sobre el rival
// (siempre hace el mismo daño: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.3,VEL=440;
CUSTOM['dragon-rage']={
 mv:{cu:'dragon-rage'},
 fallback:()=>({n:'Furia Dragón',key:'dragon-rage',p:40,cd:3,c:1,r:260,u:0,t:'dragon',cat:'spe',acc:100,sty:'orb',cu:'dragon-rage'}),
 start(m,tg,p){m.sc={id:'dragon-rage',t:0};const d=dirA(m,tg);nuevaFx('dragon-rage',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*24,y:d.A.y-6,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.1?-.2:0;if(s.t<CARGA&&!s.rug&&s.t>.1){s.rug=1;onda(m.x,m.y,'#818cf8',90)}return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.8-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t||o);e.x=d.A.x+d.ux*24;e.y=d.A.y-6;e.a=Math.atan2(d.uy,d.ux);return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}const w=Math.sin(e.t*14)*60;e.x+=(Math.cos(e.a)*VEL-Math.sin(e.a)*w)*dt;e.y+=(Math.sin(e.a)*VEL+Math.cos(e.a)*w)*dt;e.bola={x:e.x,y:e.y+34};
  pt({x:e.x+R(-6,6),y:e.y+R(-6,6),vx:-Math.cos(e.a)*80+R(-30,30),vy:-Math.sin(e.a)*80-R(20,60),l:.35,c:Math.random()<.5?'#818cf8':'#c084fc',s:R(3,5),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,9);imp(C.x,C.y,'dragon',1.4);luz(t.x,t.y,'#6366f1',150,.4)}}
  if(e.t>4||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.8;aura(e.x,e.y,50+u*20,56+u*20,'#4338ca',.55*(1-u));cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const an=i/8*PI*2+u*6,r=10+u*36;cx.globalAlpha=1-u;cx.fillStyle=i%2?'#818cf8':'#c084fc';cx.beginPath();cx.ellipse(e.x+Math.cos(an)*r,e.y+Math.sin(an)*r*.7-u*20,6,14*(1-u)+4,an+PI/2,0,7);cx.fill()}cx.restore();return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1;aura(e.x,e.y,26*k,26*k,'#6366f1',.5);glow(e.x,e.y,12*k,'#a5b4fc',.95);glow(e.x,e.y,6*k,'#fff',1);
  cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const an=T*10+i*1.3;cx.globalAlpha=.6;cx.fillStyle=i%2?'#818cf8':'#c084fc';cx.beginPath();cx.ellipse(e.x+Math.cos(an)*8*k,e.y+Math.sin(an)*8*k,5*k,10*k,an,0,7);cx.fill()}cx.restore()}
};
})();
