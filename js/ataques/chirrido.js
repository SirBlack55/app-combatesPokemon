// Chirrido (screech) — como en los juegos: el Pokémon chilla con un sonido agudísimo; de su boca salen ondas en zigzag
// (afiladas, moradas y blancas) que llegan al rival, que se estremece tapándose los oídos (rayitas de dolor). La bajada
// de Defensa la enseñan las flechas automáticas de _fx.js.
(()=>{
const DUR=1.2,N=6,SEP=.08,VIAJE=.32;
CUSTOM['screech']={
 mv:{cu:'screech'},
 fallback:()=>({n:'Chirrido',key:'screech',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{def:-2},d:'Rival: −2 Defensa'},acc:85,cu:'screech'}),
 visual(m,tg){m.sc={id:'screech',t:0};nuevaFx('screech',m,tg,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg&&t<.1)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.tilt=t<.7?-.15+Math.sin(t*60)*.05:0;m.x+=t<.7?Math.sin(t*90)*.5:0;return t>=.75||m.dead},
 eup(e,dt){const t=e.tg;e.t+=dt;e.life=DUR-e.t;if(e.o.dead||!t||t.dead){e.life=0;return}if(e.t>VIAJE&&e.t<VIAJE+N*SEP+.15){t.x+=Math.sin(e.t*140)*.9;shk=Math.max(shk,2)}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),bx=A.x+Math.cos(an)*18,by=A.y-6+Math.sin(an)*6;
  cx.save();cx.lineCap='round';cx.lineJoin='miter';
  for(let k=0;k<N;k++){const q=(e.t-k*SEP)/VIAJE;if(q<0||q>1.15)continue;const u=Math.min(1,q),x=lerp(bx,C.x,u),y=lerp(by,C.y,u),a=q<1?1:1-(q-1)/.15,r=14+u*20;
   for(const [lw,c] of [[7,'rgba(88,28,135,.5)'],[3,'#c084fc'],[1.2,'#fff']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
    for(let i=0;i<=10;i++){const b=an-.8+1.6*i/10,w=r+(i%2?6:-4);cx.lineTo(x+Math.cos(b)*w,y+Math.sin(b)*w)}cx.stroke()}}
  cx.restore();
  // rayas de chillido junto a la boca y de dolor sobre el rival
  if(e.t<.72){cx.save();cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.lineCap='round';for(let i=-2;i<=2;i++){const b=an+i*.4,r1=22+Math.abs(Math.sin(T*40+i))*8;cx.beginPath();cx.moveTo(bx+Math.cos(b)*12,by+Math.sin(b)*12);cx.lineTo(bx+Math.cos(b)*r1,by+Math.sin(b)*r1);cx.stroke()}cx.restore()}
  if(e.t>VIAJE&&e.t<VIAJE+.7){const f=1-(e.t-VIAJE)/.7;cx.save();cx.globalAlpha=f;cx.strokeStyle='#e9d5ff';cx.lineWidth=2.5;cx.lineCap='round';for(const sg of[-1,1])for(let i=0;i<3;i++){const b=(sg<0?PI:0)+(i-1)*.45,r0=30,r1=40+Math.sin(T*50+i)*4;cx.beginPath();cx.moveTo(C.x+Math.cos(b)*r0,C.y-12+Math.sin(b)*r0);cx.lineTo(C.x+Math.cos(b)*r1,C.y-12+Math.sin(b)*r1);cx.stroke()}cx.restore()}}
};
})();
