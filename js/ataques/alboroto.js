// Alboroto (uproar): el Pokémon grita con todas sus fuerzas; ondas de sonido en abanico salen de su boca con notas y
// signos de ruido, la pantalla vibra y las ondas golpean al rival.
(()=>{
const DUR=1.4,VEL=520,N=6;
CUSTOM['uproar']={
 mv:{cu:'uproar'},
 fallback:()=>({n:'Alboroto',key:'uproar',p:90,cd:4,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'wave',cu:'uproar'}),
 start(m,tg,p){m.sc={id:'uproar',t:0};const d=dirA(m,tg);nuevaFx('uproar',m,tg,{life:DUR,p,an:Math.atan2(d.uy,d.ux),D:d.L})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<.9?.2+.12*Math.sin(s.t*40):0;m.x+=s.t<.9?Math.sin(s.t*70)*.8:0;return s.t>=.95||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}const A=cen(o);if(e.t<.9){shk=Math.max(shk,3.5);e.an=Math.atan2(cen(t).y-A.y,cen(t).x-A.x)}
  if(e.t<.85&&Math.random()<.25){const a=e.an+R(-.5,.5);pt({x:A.x+Math.cos(a)*30,y:A.y+Math.sin(a)*30,vx:Math.cos(a)*R(160,260),vy:Math.sin(a)*R(160,260)-30,l:.7,c:['#fde047','#f472b6','#60a5fa'][Math.floor(R(0,3))],s:R(5,8),sh:'s',g:1})}
  if(!e.ok&&e.t*VEL>=e.D-30){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,9);imp(C.x,C.y,'normal',1.2)}
  if(e.ok&&e.t<.95&&Math.random()<.3){const C=cen(t);pt({x:C.x+R(-20,20),y:C.y+R(-20,20),vx:R(-60,60),vy:-R(40,100),l:.3,c:'#fff',s:R(3,5),sh:'k',r:R(0,6)})}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o);cx.save();cx.lineCap='round';
  // ondas de sonido en abanico (cada una nace en la boca y viaja)
  for(let k=0;k<N;k++){const q=e.t-k*.13;if(q<0||q>.95)continue;const r=20+q*VEL,a=1-q/.95;
   for(const [lw,c,al] of [[14,'rgba(251,191,36,.55)',.7],[6,'#fff',1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*(1-q*.5);cx.beginPath();cx.arc(A.x,A.y,r,e.an-.42,e.an+.42);cx.stroke()}}
  // signos de ruido junto a la boca
  if(e.t<.9)for(let i=0;i<3;i++){const a=e.an+(i-1)*.7,x=A.x+Math.cos(a)*34,y=A.y+Math.sin(a)*34;cx.globalAlpha=.9;cx.strokeStyle='#fde047';cx.lineWidth=3;cx.beginPath();for(let j=0;j<4;j++){const s=j*5;cx.lineTo(x+Math.cos(a)*s+Math.cos(a+PI/2)*(j%2?4:-4),y+Math.sin(a)*s+Math.sin(a+PI/2)*(j%2?4:-4))}cx.stroke()}
  cx.restore();glow(A.x+Math.cos(e.an)*16,A.y+Math.sin(e.an)*16,26,'#fef3c7',e.t<.9?.6:0)}
};
})();
