// Bola de Polen (pollen-puff) — como en Sol y Luna: el Pokémon forma una bola esponjosa de polen amarillo y rosa (con
// motitas que flotan alrededor) y la lanza haciendo un arco; al llegar revienta en una nube de polen y florecillas.
// Proyectil (puede chocar).
(()=>{
const CARGA=.35,VIAJE=.6;
function pompon(x,y,r,a,rot){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);for(let i=0;i<9;i++){const an=i/9*PI*2+rot,dx=Math.cos(an)*r*.55,dy=Math.sin(an)*r*.55;cx.fillStyle=i%2?'#fde68a':'#fbcfe8';cx.beginPath();cx.arc(x+dx,y+dy,r*.55,0,7);cx.fill()}
 cx.fillStyle='#fef9c3';cx.beginPath();cx.arc(x,y,r*.6,0,7);cx.fill();cx.fillStyle='#f59e0b';for(let i=0;i<7;i++){const an=i*2.4+rot;cx.beginPath();cx.arc(x+Math.cos(an)*r*.35,y+Math.sin(an)*r*.35,1.6,0,7);cx.fill()}cx.restore()}
CUSTOM['pollen-puff']={
 mv:{cu:'pollen-puff'},
 fallback:()=>({n:'Bola de Polen',key:'pollen-puff',p:90,cd:4.2,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'orb',cu:'pollen-puff'}),
 start(m,tg,p){m.sc={id:'pollen-puff',t:0};nuevaFx('pollen-puff',m,tg,{life:3,p,dm:p.p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA?-.15:s.t<CARGA+.1?.2:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=1-e.boom;return}if(!t){e.life=0;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const A=cen(o);e.x0=A.x+Math.cos(o.a)*22;e.y0=A.y-14;e.x=e.x0;e.y=e.y0;return}
  const C=t.dead?{x:e.x1||e.x,y:e.y1||e.y}:cen(t);e.x1=C.x;e.y1=C.y;const u=clamp01((e.t-CARGA)/VIAJE);e.x=lerp(e.x0,C.x,u);e.y=lerp(e.y0,C.y,u)-Math.sin(u*PI)*70;e.bola={x:e.x,y:e.y+34};
  if(Math.random()<.5)pt({x:e.x+R(-8,8),y:e.y+R(-8,8),vx:R(-20,20),vy:R(-30,10),l:.6,c:Math.random()<.5?'#fde047':'#f9a8d4',s:R(1.5,3)});
  if(u>=1){e.bola=null;e.boom=0;if(!t.dead){golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'bug',1.2)}
   for(let i=0;i<24;i++){const a=R(0,7),v=R(60,200);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-30,l:R(.6,1.1),c:['#fde047','#f9a8d4','#fef3c7'][i%3],s:R(2,4.5)})}}},
 edraw(e){if(e.x==null)return;if(e.boom!=null){const u=e.boom;for(let i=0;i<6;i++){const an=i/6*PI*2+.3,d=20+u*40;aura(e.x+Math.cos(an)*d,e.y+Math.sin(an)*d*.7,26+u*14,22+u*12,i%2?'#fde68a':'#fbcfe8',.6*(1-u))}
   for(let i=0;i<5;i++){const an=i/5*PI*2,d=30+u*50;estrella5(e.x+Math.cos(an)*d,e.y+Math.sin(an)*d*.7-u*20,8,'#f9a8d4',1-u,an+u*3)}return}
  const k=e.t<CARGA?clamp01(e.t/CARGA):1;aura(e.x,e.y,26*k,26*k,'#fde047',.35);pompon(e.x,e.y,16*k,1,T*3)}
};
})();
