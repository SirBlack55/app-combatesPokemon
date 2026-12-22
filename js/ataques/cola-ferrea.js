// Cola Férrea (iron-tail) — como en los juegos: la cola del Pokémon se vuelve de acero brillante, salta, gira en el aire
// y le da un coletazo metálico al rival: un arco plateado enorme con chispas y un estruendo de metal (puede bajar la
// Defensa: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.28,VIAJE=.16,DUR=1.4;
CUSTOM['iron-tail']={
 mv:{cu:'iron-tail',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cola Férrea',key:'iron-tail',p:100,cd:4.5,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:75,sty:'hit',cu:'iron-tail',est:'contacto'}),
 start(m,tg,p){m.sc={id:'iron-tail',t:0,p,ang:m.a};nuevaFx('iron-tail',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'steel',1.5);destello(C.x,C.y,'#f8fafc',56);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(150,340),l:R(.25,.45),c:i%2?'#fde047':'#fff',s:R(2,3.5),sh:'v',g:1})}}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=Math.sin(u*PI)*40;s.ang+=dt*30;m.a=s.ang}else if(s.h&&m.tg)m.a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x);return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE){const k=clamp01(e.t/CARGA),C=cen(o),x=C.x-Math.cos(o.a)*24,y=C.y+14;aura(x,y,24*k,20*k,'#94a3b8',.6*k);glow(x,y,12*k,'#f8fafc',.9*k);const q=(T*3)%1;estrella4(x+(q-.5)*20,y-6,10*k,'#fff',k,q*4)}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<4;i++)mediaLuna(g.x,g.y,g.an-1.2+u*2-i*.3,54,14,i?'rgba(203,213,225,.5)':'#f8fafc',(1-u)*(1-i*.25));cx.restore();estrella4(g.x,g.y,70*(1-u*.4),'#f1f5f9',1-u,u)}}}
};
})();
