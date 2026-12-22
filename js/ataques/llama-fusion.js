// Llama Fusión (fusion-flare) — como en Blanco y Negro 2: el Pokémon reúne sobre él una bola de fuego blanco-azulado
// enorme, como un sol pequeño, rodeada de llamaradas; la lanza contra el rival y estalla en una explosión de fuego blanco
// y naranja (descongela y pega más tras Rayo Fusión: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.55,VEL=420;
CUSTOM['fusion-flare']={
 mv:{cu:'fusion-flare'},
 fallback:()=>({n:'Llama Fusión',key:'fusion-flare',p:100,cd:4.5,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'orb',cu:'fusion-flare'}),
 start(m,tg,p){m.sc={id:'fusion-flare',t:0};nuevaFx('fusion-flare',m,tg,{life:4,p,dm:p.p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?-.15:s.t<CARGA+.1?.3:0;return s.t>=CARGA+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.boom!=null){e.boom+=dt;e.life=1-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const A=cen(o);e.x=A.x;e.y=A.y-70;e.a=t?Math.atan2(cen(t).y-e.y,cen(t).x-e.x):o.a;if(Math.random()<.8){const a=R(0,7),r=R(40,70);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*2.5,vy:-Math.sin(a)*r*2.5,l:.3,c:Math.random()<.5?'#fde68a':'#bfdbfe',s:R(2,4),g:1})}return}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  for(let i=0;i<2;i++)pt({x:e.x+R(-14,14),y:e.y+R(-14,14),vx:-Math.cos(e.a)*80+R(-30,30),vy:-Math.sin(e.a)*80-R(10,60),l:.4,c:['#fff','#fde047','#f97316'][Math.floor(R(0,3))],s:R(4,7),g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<34){e.bola=null;e.boom=0;e.x=C.x;e.y=C.y;golpe(t,o,e.p,e.dm);t.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'fire',2);destello(C.x,C.y,'#fff',100);luz(t.x,t.y,'#f97316',220,.7);
   for(let i=0;i<30;i++){const a=R(0,7),v=R(150,420);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,l:R(.4,.9),c:['#fff','#fde047','#f97316','#dc2626'][i%4],s:R(4,8),g:1})}}}
  if(e.t>4||e.x<-80||e.x>AW+80)e.life=0},
 edraw(e){if(e.x==null)return;if(e.boom!=null){const u=e.boom,r=130*suave(clamp01(u*3));aura(e.x,e.y,r*1.1,r*.9,'#ea580c',.6*(1-u));aura(e.x,e.y,r*.7,r*.6,'#fde047',.6*(1-u)*(1-u));glow(e.x,e.y,r*.4,'#fff',1-u);return}
  const k=e.t<CARGA?suave(e.t/CARGA):1,r=26*k;aura(e.x,e.y,r*2.4,r*2.4,'#f97316',.45);cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const an=T*4+i/8*PI*2,L=r*(1.4+.4*Math.sin(T*16+i));cx.globalAlpha=.55;cx.fillStyle=i%2?'#f97316':'#dc2626';cx.beginPath();cx.ellipse(e.x+Math.cos(an)*L*.75,e.y+Math.sin(an)*L*.75,r*.22,r*.85*(.7+.3*Math.sin(T*30+i)),an+PI/2,0,7);cx.fill()}cx.restore();
  glow(e.x,e.y,r,'#fef3c7',1);glow(e.x,e.y,r*.6,'#fff',1);aura(e.x,e.y,r*.8,r*.8,'#bfdbfe',.4)}
};
})();
