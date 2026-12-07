// Disparo Lodo (mud-shot): el Pokémon escupe tres bolas de barro que vuelan en arco girando y salpican al rival; el
// barro deja manchas en el suelo que se secan poco a poco. Cada bola es un proyectil (puede chocar).
(()=>{
const N=3,VEL=420,SEP=.12,CARGA=.16;
function bola(x,y,r,rot){cx.save();cx.translate(x,y);cx.rotate(rot);const G=cx.createRadialGradient(-r*.3,-r*.3,1,0,0,r);G.addColorStop(0,'#a16207');G.addColorStop(.6,'#78350f');G.addColorStop(1,'#451a03');
 cx.fillStyle=G;cx.beginPath();for(let i=0;i<10;i++){const an=i/10*PI*2,q=r*(i%2?.85:1.08);cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();
 cx.fillStyle='rgba(253,230,138,.35)';cx.beginPath();cx.arc(-r*.35,-r*.35,r*.25,0,7);cx.fill();cx.restore()}
CUSTOM['mud-shot']={
 mv:{cu:'mud-shot'},
 fallback:()=>({n:'Disparo Lodo',key:'mud-shot',p:55,cd:3,c:1,r:260,u:0,t:'ground',cat:'spe',acc:95,sty:'orb',cu:'mud-shot'}),
 start(m,tg,p){m.sc={id:'mud-shot',t:0};for(let i=0;i<N;i++)nuevaFx('mud-shot',m,tg,{life:4,p,dm:p.p/N,f:i==0,i,x:m.x,y:m.y,z:36,t:-(CARGA+i*SEP),rot:0,ox:(i-1)*16})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);const q=(s.t%SEP)/SEP;m.sqz=s.t>CARGA&&s.t<CARGA+N*SEP?.25*Math.sin(q*PI):0;return s.t>=CARGA+N*SEP+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.hit!=null){e.hit+=dt;e.life=.4-e.hit;return}
  if(e.t<0){if(o.dead)e.life=0;else{e.x=o.x+Math.cos(o.a)*20;e.y=o.y+Math.sin(o.a)*8}return}
  if(e.D==null){const tx=t?t.x+e.ox*.5:e.x+100,ty=t?t.y+e.ox*.3:e.y;e.D=Math.hypot(tx-e.x,ty-e.y)||1;e.vx=(tx-e.x)/e.D*VEL;e.vy=(ty-e.y)/e.D*VEL;e.rec=0}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.rec+=VEL*dt;const u=clamp01(e.rec/e.D);e.z=36+Math.sin(u*PI)*55-u*4;e.rot+=dt*12;e.bola={x:e.x,y:e.y};
  if(Math.random()<.4)pt({x:e.x,y:e.y-e.z,vx:R(-20,20),vy:R(0,40),gy:500,l:.4,c:'#78350f',s:R(1.5,3)});
  if(t&&!t.dead&&(u>=1||Math.hypot(t.x-e.x,t.y-e.y)<18)){e.bola=null;e.hit=0;golpe(t,o,e.p,e.dm,e.f);const C=cen(t);shk=Math.max(shk,4+e.i*2);imp(C.x,C.y,'ground',.8);
   for(let i=0;i<12;i++){const a=R(0,7),v=R(80,240);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,gy:700,l:R(.4,.8),c:i%2?'#78350f':'#a16207',s:R(2.5,5)})}
   nuevaFx('_barro',o,null,{deco:true,life:6,x:t.x+R(-20,20),y:t.y+R(-4,10),r:R(14,22),sem:R(0,9)})}
  else if(u>=1){e.life=0;nuevaFx('_barro',o,null,{deco:true,life:6,x:e.x,y:e.y,r:R(12,18),sem:R(0,9)})}},
 esuelo(e){if(e.t<0||e.hit!=null)return;sombra(e.x,e.y+4,8,.3)},
 edraw(e){if(e.t<0||e.hit!=null)return;bola(e.x,e.y-e.z,14,e.rot)}
};
// Mancha de barro en el suelo (decoración): se seca y se aclara antes de desaparecer
CUSTOM['_barro']={mv:{},fallback:()=>null,start(){},run(){return true},eup(e,dt){e.t+=dt;e.life=6-e.t},
 esuelo(e){const a=Math.min(1,e.t/.1)*clamp01(e.life/1.5),seco=clamp01(e.t/4);cx.save();cx.translate(e.x,e.y+4);cx.scale(1,.5);cx.globalAlpha=.8*a;
  cx.fillStyle=seco>.5?'#8a6a3f':'#5b3714';cx.beginPath();for(let i=0;i<12;i++){const an=i/12*PI*2,q=e.r*(.75+.35*Math.sin(i*2.7+e.sem));cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();
  for(let i=0;i<4;i++){const an=e.sem+i*1.6;cx.beginPath();cx.arc(Math.cos(an)*e.r*1.25,Math.sin(an)*e.r*1.25,e.r*.15,0,7);cx.fill()}
  if(seco<.6){cx.globalAlpha=.5*a*(1-seco/.6);cx.fillStyle='#fde68a';cx.beginPath();cx.ellipse(-e.r*.3,-e.r*.3,e.r*.3,e.r*.12,0,0,7);cx.fill()}cx.restore()},edraw(){}};
})();
