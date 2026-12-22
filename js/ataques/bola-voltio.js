// Bola Voltio (electro-ball) — como en los juegos: el Pokémon reúne electricidad en una esfera amarilla chisporroteante
// (con rayos que la rodean y anillos girando) y la lanza contra el rival; al llegar estalla en una descarga de rayos.
// Cuanto más rápido es el usuario más pega (lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.4,VEL=520;
CUSTOM['electro-ball']={
 mv:{cu:'electro-ball'},
 fallback:()=>({n:'Bola Voltio',key:'electro-ball',p:80,cd:3.9,c:1,r:260,u:0,t:'elec',cat:'spe',acc:100,sty:'orb',cu:'electro-ball'}),
 start(m,tg,p){m.sc={id:'electro-ball',t:0};const d=dirA(m,tg);nuevaFx('electro-ball',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*26,y:d.A.y-6,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.18:0;m.flash=s.t<CARGA&&Math.floor(s.t*24)%2?.04:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*26;e.y=d.A.y-6;e.a=Math.atan2(d.uy,d.ux);
   if(Math.random()<.7){const a=R(0,7),r=R(30,50);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.3,c:'#fde047',s:2,sh:'v',g:1})}return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.6)pt({x:e.x+R(-8,8),y:e.y+R(-8,8),vx:-Math.cos(e.a)*80+R(-40,40),vy:-Math.sin(e.a)*80+R(-40,40),l:.25,c:'#fef08a',s:R(2,3),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.12;shk=Math.max(shk,9);imp(C.x,C.y,'elec',1.4);destello(C.x,C.y,'#fef08a',60);luz(C.x,C.y,'#facc15',140,.35);e.x=C.x;e.y=C.y;
   e.ra=Array.from({length:6},(_,i)=>{const a=i/6*PI*2+R(-.3,.3),L=R(50,80);return[Math.cos(a)*L,Math.sin(a)*L]})}}
  if(e.t>4||e.x<-60||e.x>AW+60)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.6;aura(e.x,e.y,50+u*30,50+u*30,'#facc15',.6*(1-u));if(u<.6)for(const [dx,dy] of e.ra)relampago(e.x,e.y,e.x+dx*(.6+u),e.y+dy*(.6+u),{n:5,amp:12,w:2.5,a:1-u/.6});glow(e.x,e.y,20*(1-u),'#fff',1-u);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1,r=6+12*k;aura(e.x,e.y,r*2.4,r*2.4,'#facc15',.45);glow(e.x,e.y,r,'#fde047',.95);glow(e.x,e.y,r*.55,'#fff',1);
  for(let i=0;i<2;i++)elipse(e.x,e.y,r*1.5,'#fef9c3',.7,2,i?.35:1);
  if(Math.floor(T*30)%2)for(let i=0;i<3;i++){const a=R(0,7);relampago(e.x,e.y,e.x+Math.cos(a)*r*2.2,e.y+Math.sin(a)*r*2.2,{n:3,amp:6,w:1.5})}}
};
})();
