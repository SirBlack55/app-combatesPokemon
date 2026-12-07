// Lanzamugre (gunk-shot) — como en los juegos: el Pokémon junta una masa enorme de basura y lodo tóxico (morado oscuro,
// con trozos de porquería y burbujas) y la arroja en arco; revienta contra el rival en un salpicón asqueroso y deja un
// charco tóxico que burbujea. Proyectil (puede chocar).
(()=>{
const CARGA=.38,VEL=400;
function mugre(x,y,r,a,sem){cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);const P=[];for(let i=0;i<16;i++){const an=i/16*PI*2,q=r*(1+.16*Math.sin(an*4+sem)+.08*Math.sin(an*7-T*10));P.push([Math.cos(an)*q,Math.sin(an)*q])}
 cx.fillStyle='#1e0b2e';cx.beginPath();P.forEach(p=>cx.lineTo(p[0]*1.08,p[1]*1.08));cx.closePath();cx.fill();
 const G=cx.createRadialGradient(-r*.3,-r*.35,1,0,0,r);G.addColorStop(0,'#a855f7');G.addColorStop(.5,'#6b21a8');G.addColorStop(1,'#3b0764');cx.fillStyle=G;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fill();
 cx.fillStyle='#57534e';for(let i=0;i<5;i++){const an=i*1.3+sem,d=r*.5;cx.fillRect(Math.cos(an)*d-3,Math.sin(an)*d-2,6,4)}cx.fillStyle='#65a30d';cx.beginPath();cx.arc(r*.3,r*.2,r*.15,0,7);cx.fill();
 cx.fillStyle='rgba(243,232,255,.7)';cx.beginPath();cx.ellipse(-r*.35,-r*.42,r*.22,r*.12,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['gunk-shot']={
 mv:{cu:'gunk-shot',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Lanzamugre',key:'gunk-shot',p:120,cd:5,c:1,r:260,u:0,tk:0,t:'poison',cat:'phy',acc:80,sty:'orb',cu:'gunk-shot',est:'distancia'}),
 start(m,tg,p){m.sc={id:'gunk-shot',t:0};nuevaFx('gunk-shot',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y,z:50,sem:R(0,9)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<CARGA?-.3*s.t/CARGA:s.t<CARGA+.1?.3:0;m.sqz=s.t<CARGA?.3*s.t/CARGA:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.9-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}e.x=o.x-Math.cos(o.a)*10;e.y=o.y;e.z=60;if(Math.random()<.6){const a=R(0,7);pt({x:e.x+Math.cos(a)*40,y:e.y-60+Math.sin(a)*30,vx:-Math.cos(a)*100,vy:-Math.sin(a)*80,l:.3,c:'#7e22ce',s:R(2,4)})}return}
  if(e.D==null){const tx=t?t.x:e.x+100,ty=t?t.y:e.y;e.D=Math.hypot(tx-e.x,ty-e.y)||1;e.vx=(tx-e.x)/e.D*VEL;e.vy=(ty-e.y)/e.D*VEL;e.rec=0}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.rec+=VEL*dt;const u=clamp01(e.rec/e.D);e.z=50+Math.sin(u*PI)*90-u*10;e.bola={x:e.x,y:e.y};
  if(Math.random()<.7)pt({x:e.x+R(-12,12),y:e.y-e.z+R(6,14),vx:R(-20,20),vy:R(20,60),gy:700,l:.5,c:Math.random()<.5?'#6b21a8':'#3b0764',s:R(3,5)});
  if(t&&!t.dead&&(u>=1||Math.hypot(t.x-e.x,t.y-e.y)<20)){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);const C=cen(t);e.bx=C.x;e.by=C.y;e.gy=t.y;t.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'poison',1.7);
   for(let i=0;i<36;i++){const a=R(-PI,0)+R(-.4,.4),v=R(140,400);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:950,l:R(.6,1.1),c:['#6b21a8','#3b0764','#a855f7','#57534e'][i%4],s:R(3,8),sh:i%4==3?'r':undefined,r:a})}
   nuevaFx('_charcoT',o,null,{deco:true,life:7,x:t.x,y:t.y+4,r:R(30,36),sem:R(0,9)})}
  else if(u>=1){e.life=0;nuevaFx('_charcoT',o,null,{deco:true,life:5,x:e.x,y:e.y,r:24,sem:R(0,9)})}},
 esuelo(e){if(e.boom!=null){const u=e.boom/.9;elipse(e.bx,e.gy+4,24+u*80,'#6b21a8',(1-u)*.8,7*(1-u)+1);return}if(e.t>=CARGA)sombra(e.x,e.y+4,22,.35)},
 edraw(e){const o=e.o;if(e.t<CARGA){const k=e.t/CARGA;mugre(o.x-Math.cos(o.a)*10,o.y-60,6+k*18,1,e.sem);return}
  if(e.boom!=null){const u=e.boom/.9;cx.save();cx.globalAlpha=1-u;cx.fillStyle='#6b21a8';for(let i=0;i<11;i++){const an=-PI+i/10*PI,L=(20+u*50)*(i%2?1:.7);cx.beginPath();cx.ellipse(e.bx+Math.cos(an)*L,e.by+Math.sin(an)*L,5*(1-u)+2,10*(1-u)+3,an+PI/2,0,7);cx.fill()}cx.restore();aura(e.bx,e.by,40+u*40,40+u*40,'#3b0764',.5*(1-u));return}
  mugre(e.x,e.y-e.z,24,1,e.sem)}
};
})();
