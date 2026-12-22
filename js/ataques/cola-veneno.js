// Cola Veneno (poison-tail) — como en los juegos: la cola del Pokémon se tiñe de morado venenoso y gotea; salta, gira y
// le da un coletazo al rival: un arco morado con gotas de veneno que salpican (alta probabilidad de crítico y puede
// envenenar: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.15,DUR=1.4;
CUSTOM['poison-tail']={
 mv:{cu:'poison-tail',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cola Veneno',key:'poison-tail',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'poison',cat:'phy',acc:100,sty:'hit',cu:'poison-tail',est:'contacto'}),
 start(m,tg,p){m.sc={id:'poison-tail',t:0,p,ang:m.a};nuevaFx('poison-tail',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.1;shk=Math.max(shk,9);imp(C.x,C.y,'poison',1.3);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,260),vy:Math.sin(a)*R(100,260)-60,gy:600,l:R(.4,.7),c:i%2?'#c084fc':'#7e22ce',s:R(3,5)})}}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI)*30;s.ang+=dt*28;m.a=s.ang}else if(s.h&&m.tg)m.a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x);return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(!e.go&&e.t<CARGA+VIAJE&&Math.random()<.4){const C=cen(o);pt({x:C.x-Math.cos(o.a)*24,y:C.y+14,vx:0,vy:R(20,60),gy:400,l:.4,c:'#a855f7',s:R(2,3)})}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o),x=C.x-Math.cos(o.a)*24,y=C.y+14;aura(x,y,22*k,18*k,'#9333ea',.6*k);glow(x,y,9*k,'#e9d5ff',.8*k)}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<4;i++)mediaLuna(g.x,g.y,g.an-1.2+u*2-i*.3,52,14,i?'rgba(147,51,234,.5)':'#e9d5ff',(1-u)*(1-i*.25));cx.restore();aura(g.x,g.y,40+u*30,40+u*30,'#6b21a8',.5*(1-u))}}}
};
})();
