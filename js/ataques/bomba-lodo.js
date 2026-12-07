// Bomba Lodo (sludge-bomb) — como en los juegos: el Pokémon junta en la boca una bola de lodo venenoso morado, espesa y
// brillante, y la lanza en arco; la bola tiembla como gelatina y va goteando. Al dar en el rival revienta en un gran
// salpicón de lodo con burbujas y deja un charco tóxico que burbujea. Proyectil (puede chocar).
(()=>{
const CARGA=.3,VEL=430;
// Bola de lodo que tiembla: contorno irregular animado, brillo y burbujas dentro
function lodo(x,y,r,a,sem){cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);const P=[];for(let i=0;i<18;i++){const an=i/18*PI*2,q=r*(1+.09*Math.sin(an*3+T*14+sem)+.06*Math.sin(an*5-T*9));P.push([Math.cos(an)*q,Math.sin(an)*q])}
 cx.fillStyle='#3b0764';cx.beginPath();P.forEach(p=>cx.lineTo(p[0]*1.08,p[1]*1.08));cx.closePath();cx.fill();
 const G=cx.createRadialGradient(-r*.35,-r*.4,1,0,0,r*1.1);G.addColorStop(0,'#c026d3');G.addColorStop(.5,'#86198f');G.addColorStop(1,'#3b0764');cx.fillStyle=G;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fill();
 cx.strokeStyle='rgba(250,232,255,.7)';cx.lineWidth=1.3;for(let i=0;i<3;i++){const q=(T*1.3+i/3+sem)%1,bx=Math.sin(i*2.1+sem)*r*.45,by=r*.4-q*r*.8;cx.globalAlpha=clamp01(a)*(1-q);cx.beginPath();cx.arc(bx,by,1.5+q*r*.2,0,7);cx.stroke()}
 cx.globalAlpha=clamp01(a)*.85;cx.fillStyle='#fdf4ff';cx.beginPath();cx.ellipse(-r*.38,-r*.45,r*.26,r*.14,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['sludge-bomb']={
 mv:{cu:'sludge-bomb'},
 fallback:()=>({n:'Bomba Lodo',key:'sludge-bomb',p:90,cd:4,c:1,r:260,u:0,t:'poison',cat:'spe',acc:100,sty:'orb',cu:'sludge-bomb'}),
 start(m,tg,p){m.sc={id:'sludge-bomb',t:0};nuevaFx('sludge-bomb',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y,z:40,sem:R(0,9)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.35*s.t/CARGA:0;m.tilt=s.t<CARGA?-.18*s.t/CARGA:s.t<CARGA+.1?.15:0;return s.t>=CARGA+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.8-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}e.x=o.x+Math.cos(o.a)*22;e.y=o.y+Math.sin(o.a)*8;if(Math.random()<.5){const a=R(0,7);pt({x:e.x+Math.cos(a)*30,y:e.y-44+Math.sin(a)*24,vx:-Math.cos(a)*90,vy:-Math.sin(a)*70,l:.3,c:'#c026d3',s:R(2,4)})}return}
  if(e.D==null){const tx=t?t.x:e.x+100,ty=t?t.y:e.y;e.D=Math.hypot(tx-e.x,ty-e.y)||1;e.vx=(tx-e.x)/e.D*VEL;e.vy=(ty-e.y)/e.D*VEL;e.rec=0}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.rec+=VEL*dt;const u=clamp01(e.rec/e.D);e.z=40+Math.sin(u*PI)*75-u*6;e.bola={x:e.x,y:e.y};
  if(Math.random()<.6)pt({x:e.x+R(-8,8),y:e.y-e.z+R(4,10),vx:R(-15,15),vy:R(20,60),gy:700,l:.45,c:Math.random()<.5?'#a21caf':'#701a75',s:R(2.5,4.5)});
  if(t&&!t.dead&&(u>=1||Math.hypot(t.x-e.x,t.y-e.y)<18)){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);const C=cen(t);e.bx=C.x;e.by=C.y;e.gy=t.y;
   shk=Math.max(shk,10);imp(C.x,C.y,'poison',1.5);t.flash=.1;
   for(let i=0;i<34;i++){const a=R(-PI,0)+R(-.4,.4),v=R(140,380);pt({x:C.x+R(-8,8),y:C.y+R(-8,8),vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:950,l:R(.6,1.1),c:['#a21caf','#c026d3','#701a75','#f0abfc'][i%4],s:R(3,7)})}
   nuevaFx('_charcoT',o,null,{deco:true,life:6,x:t.x+R(-8,8),y:t.y+R(-2,6),r:R(24,30),sem:R(0,9)})}
  else if(u>=1){e.life=0;nuevaFx('_charcoT',o,null,{deco:true,life:5,x:e.x,y:e.y,r:R(18,24),sem:R(0,9)})}},
 esuelo(e){if(e.boom!=null){const u=e.boom/.8;elipse(e.bx,e.gy+4,20+u*70,'#a21caf',(1-u)*.8,6*(1-u)+1);return}if(e.t>=CARGA)sombra(e.x,e.y+4,18,.32)},
 edraw(e){const o=e.o;
  if(e.t<CARGA){const k=e.t/CARGA,C=cen(o);lodo(C.x+Math.cos(o.a)*18,C.y-6,4+k*16,1,e.sem);return}
  if(e.boom!=null){const u=e.boom/.8;
   // corona de salpicadura
   cx.save();cx.globalAlpha=(1-u);cx.fillStyle='#a21caf';for(let i=0;i<9;i++){const an=-PI+i/8*PI,L=(18+u*40)*(i%2?1:.7),x=e.bx+Math.cos(an)*L,y=e.by+Math.sin(an)*L*.9;cx.beginPath();cx.ellipse(x,y,4*(1-u)+2,8*(1-u)+3,an+PI/2,0,7);cx.fill()}cx.restore();
   aura(e.bx,e.by,30+u*40,30+u*40,'#86198f',(1-u)*.6);return}
  aura(e.x,e.y-e.z,30,30,'#701a75',.3);lodo(e.x,e.y-e.z,20,1,e.sem)}
};
})();
