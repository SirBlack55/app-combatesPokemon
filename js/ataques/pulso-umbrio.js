// Pulso Umbrío (dark-pulse): de la frente del Pokémon salen ondas de energía siniestra: anillos negros y morados en
// espiral, uno tras otro, que se ensanchan hasta envolver al rival y le aprietan en un remolino oscuro.
(()=>{
const DUR=1.45,CARGA=.25,VEL=520,N=5;
CUSTOM['dark-pulse']={
 mv:{cu:'dark-pulse'},
 fallback:()=>({n:'Pulso Umbrío',key:'dark-pulse',p:80,cd:3.9,c:1,r:260,u:0,t:'dark',cat:'spe',acc:100,sty:'wave',cu:'dark-pulse'}),
 start(m,tg,p){m.sc={id:'dark-pulse',t:0};const d=dirA(m,tg);nuevaFx('dark-pulse',m,tg,{life:DUR,p,D:d.L})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.25*s.t/CARGA:0;return s.t>=CARGA+.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}const A=cen(o);
  if(e.t<CARGA){const a=R(0,7),r=R(30,55);pt({x:A.x+Math.cos(a)*r,y:A.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.3,c:'#6b21a8',s:R(3,5)});return}
  if(!e.ok&&(e.t-CARGA)*VEL>=e.D-20){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,9);imp(C.x,C.y,'dark',1.3);humo(C.x,C.y,'#1e1b4b',4,16)}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),d=dirA(o,t);
  if(e.t<CARGA){aura(A.x,A.y-6,20+e.t*80,20+e.t*80,'#3b0764',.7);return}
  cx.save();cx.lineCap='round';
  // anillos que viajan del usuario al rival y se ensanchan
  for(let k=0;k<N;k++){const q=e.t-CARGA-k*.1;if(q<0)continue;const s=Math.min(1,q*VEL/d.L);if(q>.75)continue;const x=lerp(A.x,C.x,s),y=lerp(A.y,C.y,s),r=18+s*62,a=1-q/.75;
   cx.save();cx.translate(x,y);cx.rotate(Math.atan2(d.uy,d.ux));
   for(const [lw,c,al] of [[11,'#1e1b4b',.85],[5,'#7e22ce',.9],[1.6,'#e9d5ff',.9]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(0,0,r*.35,r,0,0,7);cx.stroke()}
   // espiral dentro del anillo
   cx.globalAlpha=.8*a;cx.strokeStyle='#c084fc';cx.lineWidth=2;cx.beginPath();for(let i=0;i<=20;i++){const an=i/20*PI*3-T*10,rr=r*i/20;cx.lineTo(Math.cos(an)*rr*.35,Math.sin(an)*rr)}cx.stroke();cx.restore()}
  cx.restore();
  // remolino oscuro sobre el rival
  if(e.ok){const u=(e.t-CARGA-e.D/VEL)/.6;if(u>0&&u<1){aura(C.x,C.y,40+u*30,40+u*30,'#1e1b4b',(1-u)*.7);for(let i=0;i<3;i++){cx.save();cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#a855f7':'#4c1d95';cx.lineWidth=4;cx.beginPath();cx.arc(C.x,C.y,20+i*12+u*20,T*8+i*2,T*8+i*2+3.2);cx.stroke();cx.restore()}}}}
};
})();
