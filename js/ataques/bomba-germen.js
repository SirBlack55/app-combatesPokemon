// Bomba Germen (seed-bomb): el Pokémon lanza una semilla grande y dura que vuela en parábola girando y revienta contra
// el rival en una explosión de tierra, hojas y polen. Proyectil (puede chocar).
(()=>{
const VEL=430,CARGA=.2;
function semilla(x,y,r,rot){cx.save();cx.translate(x,y);cx.rotate(rot);const G=cx.createRadialGradient(-r*.35,-r*.35,1,0,0,r*1.2);G.addColorStop(0,'#bef264');G.addColorStop(.5,'#65a30d');G.addColorStop(1,'#365314');
 cx.fillStyle=G;cx.strokeStyle='#1a2e05';cx.lineWidth=2;cx.beginPath();cx.ellipse(0,0,r*1.15,r,0,0,7);cx.fill();cx.stroke();
 cx.strokeStyle='rgba(26,46,5,.6)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-r*.8,0);cx.quadraticCurveTo(0,-r*.4,r*.8,0);cx.stroke();
 cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.ellipse(-r*.4,-r*.45,r*.3,r*.15,-.5,0,7);cx.fill();cx.restore()}
CUSTOM['seed-bomb']={
 mv:{cu:'seed-bomb',tk:0,est:'distancia'},
 fallback:()=>({n:'Bomba Germen',key:'seed-bomb',p:80,cd:3.9,c:1,r:260,u:0,tk:0,t:'leaf',cat:'phy',acc:100,sty:'orb',cu:'seed-bomb',est:'distancia'}),
 start(m,tg,p){m.sc={id:'seed-bomb',t:0};const d=dirA(m,tg);nuevaFx('seed-bomb',m,tg,{life:4,p,dm:p.p,x:m.x+d.ux*20,y:m.y+d.uy*10,x0:m.x,y0:m.y,z:40,rot:0})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.35*s.t/CARGA:0;m.tilt=s.t<CARGA?-.2*s.t/CARGA:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.6-e.boom;return}
  if(e.t<CARGA){if(o.dead)e.life=0;return}
  // vuelo en parábola: avanza por el suelo (x,y) y sube/baja en altura (z)
  if(e.D==null){const tx=t?t.x:e.x+100,ty=t?t.y:e.y;e.D=Math.hypot(tx-e.x,ty-e.y)||1;e.vx=(tx-e.x)/e.D*VEL;e.vy=(ty-e.y)/e.D*VEL;e.rec=0}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.rec+=VEL*dt;const u=clamp01(e.rec/e.D);e.z=40+Math.sin(u*PI)*70-u*6;e.rot+=dt*14;e.bola={x:e.x,y:e.y};
  if(Math.random()<.5)pt({x:e.x,y:e.y-e.z,vx:R(-20,20),vy:R(-20,20),l:.4,c:'#a3e635',s:R(1.5,2.5),g:1});
  if(t&&!t.dead&&(u>=1||Math.hypot(t.x-e.x,t.y-e.y)<18)){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);const C=cen(t);e.bx=C.x;e.by=C.y;
   shk=Math.max(shk,10);imp(C.x,C.y,'leaf',1.5);destello(C.x,C.y,'#fef9c3',50);humo(C.x,C.y+10,'#a16207',3,14);
   for(let i=0;i<26;i++){const a=R(0,7),v=R(120,340);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,gy:i%2?500:80,sw:i%2?0:120,l:R(.5,1),c:['#4ade80','#16a34a','#a16207','#fde047'][i%4],s:R(3,6),sh:i%4<2?'l':'c',r:a,vr:R(-6,6),g:i%4==3?1:0})}}
  else if(u>=1)e.life=0},
 esuelo(e){if(e.boom!=null||e.t<CARGA)return;sombra(e.x,e.y+4,10,.3)},
 edraw(e){if(e.t<CARGA){const o=e.o,C=cen(o);semilla(C.x+Math.cos(o.a)*16,C.y-8,9*clamp01(e.t/CARGA),0);return}
  if(e.boom!=null){const u=e.boom/.6;aura(e.bx,e.by,30+u*60,30+u*60,'#65a30d',(1-u)*.6);elipse(e.bx,e.by+30,20+u*70,'#a3e635',1-u,5*(1-u)+1);return}
  glow(e.x,e.y-e.z,22,'#bef264',.4);semilla(e.x,e.y-e.z,14,e.rot)}
};
})();
