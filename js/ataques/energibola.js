// Energibola (energy-ball): el Pokémon reúne la energía de la naturaleza en una esfera verde (las hojas giran hacia ella),
// la dispara latiendo y con una estela de hojas y luz, y estalla en hojas, esporas y un anillo de luz.
(()=>{
const CARGA=.38,VEL=430;
CUSTOM['energy-ball']={
 mv:{cu:'energy-ball',est:'distancia'},
 fallback:()=>({n:'Energibola',key:'energy-ball',p:90,cd:4,c:1,r:260,u:0,t:'leaf',cat:'spe',acc:100,sty:'orb',cu:'energy-ball'}),
 start(m,tg,p){m.sc={id:'energy-ball',t:0};const d=dirA(m,tg);nuevaFx('energy-ball',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*26,y:d.A.y+d.uy*14,a:Math.atan2(d.uy,d.ux)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:0;return s.t>=CARGA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*26;e.y=d.A.y+d.uy*14;
   for(let i=0;i<2;i++){const a=R(0,7),r=R(40,70);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3.2+Math.sin(a)*120,vy:-Math.sin(a)*r*3.2-Math.cos(a)*120,l:.3,c:i?'#86efac':'#4ade80',s:R(3,5),sh:'l',r:a,vr:8,g:1})}return}
  e.rayo=false;if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  pt({x:e.x+R(-6,6),y:e.y+R(-6,6),vx:R(-20,20),vy:R(-20,20),l:.45,c:Math.random()<.5?'#bbf7d0':'#4ade80',s:R(2,4),g:1});
  if(Math.random()<.5)pt({x:e.x,y:e.y,vx:R(-40,40),vy:R(-40,40),l:.6,c:'#22c55e',s:R(3,5),sh:'l',r:R(0,6),vr:R(-6,6)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<20){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);
   golpeFuerte(e.x,e.y,'leaf',1.3);chispas(e.x,e.y,'#bbf7d0',16,300);
   for(let i=0;i<22;i++){const a=R(0,7),v=R(80,260);pt({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,gy:120,sw:140,l:R(.7,1.2),c:['#4ade80','#86efac','#16a34a'][i%3],s:R(3.5,6),sh:'l',r:a,vr:R(-6,6)})}
   for(let i=0;i<14;i++)pt({x:e.x+R(-20,20),y:e.y+R(-20,20),vx:R(-30,30),vy:-R(10,50),sw:60,l:R(1,1.6),c:'#d9f99d',s:R(1.5,2.5),g:1})}}
  if(e.x<-40||e.x>AW+40||e.y<-60||e.y>AH+40)e.life=0},
 edraw(e){if(e.boom!=null){const u=e.boom/.6;glow(e.x,e.y,40+u*70,'#4ade80',1-u);elipse(e.x,e.y,20+u*60,'#bbf7d0',(1-u)*.9,4,1);return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1,r=(5+k*15)*(1+.12*Math.sin(T*22));
  aura(e.x,e.y,r*2.6,r*2.6,'#16a34a',.5);glow(e.x,e.y,r*2,'#86efac',.6);
  cx.save();cx.translate(e.x,e.y);const G=cx.createRadialGradient(-r*.3,-r*.3,1,0,0,r);G.addColorStop(0,'#f0fdf4');G.addColorStop(.45,'#86efac');G.addColorStop(1,'#15803d');
  cx.fillStyle=G;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();
  cx.strokeStyle='rgba(240,253,244,.85)';cx.lineWidth=1.6;for(let i=0;i<3;i++){cx.beginPath();cx.arc(0,0,r*.68,T*7+i*2.1,T*7+i*2.1+1.2);cx.stroke()}
  cx.restore()}
};
})();
