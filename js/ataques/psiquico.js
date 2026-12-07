// Psíquico (psychic): los ojos del Pokémon brillan y lanza ondas mentales; alrededor del rival aparecen anillos de
// energía rosa y morada que se cierran sobre él, el aire se deforma en ondas y lo aprietan hasta reventar.
(()=>{
const DUR=1.45,GOLPE=.72;
CUSTOM['psychic']={
 mv:{cu:'psychic'},
 fallback:()=>({n:'Psíquico',key:'psychic',p:90,cd:4,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'psychic'}),
 start(m,tg,p){m.sc={id:'psychic',t:0};nuevaFx('psychic',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=.12*Math.sin(s.t*14);return s.t>=GOLPE+.15||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}const C=cen(t);
  if(e.t<GOLPE){shk=Math.max(shk,1.5+e.t*4);if(Math.random()<.7){const a=R(0,7),r=R(50,80);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.8,vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r*1.6,l:.35,c:Math.random()<.5?'#f0abfc':'#c084fc',s:R(2,3.5),g:1})}}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;golpe(t,o,e.p);shk=Math.max(shk,10);imp(C.x,C.y,'psychic',1.5);onda(C.x,C.y,'#f5d0fe',150);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320),l:R(.4,.7),c:i%2?'#f0abfc':'#a855f7',s:R(2,4),g:i%2,sh:'d',r:a})}}},
 esuelo(e){const t=e.tg;if(!t)return;const a=Math.sin(clamp01(e.t/(GOLPE+.4))*PI);aura(t.x,t.y+4,70,32,'#a21caf',a*.35)},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),a=Math.sin(clamp01(e.t/(GOLPE+.35))*PI);
  // ojos/frente del usuario brillando y ondas que salen hacia el rival
  glow(A.x,A.y-10,22,'#f0abfc',a);
  const d=dirA(o,t),an=Math.atan2(d.uy,d.ux);cx.save();cx.lineCap='round';
  for(let k=0;k<4;k++){const u=(e.t*2.2+k/4)%1;if(e.t>GOLPE)break;const x=lerp(A.x,C.x,u),y=lerp(A.y,C.y,u);cx.globalAlpha=Math.sin(u*PI)*.8;cx.strokeStyle=k%2?'#f0abfc':'#c084fc';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,14+u*10,an-1,an+1);cx.stroke()}
  cx.restore();
  // anillos que se cierran sobre el rival (inclinados, girando) y el rival tiñéndose de rosa
  if(e.t<GOLPE+.1){const k=clamp01(e.t/GOLPE);for(let i=0;i<3;i++){const r=lerp(90,34,k)+i*10,rot=T*(2+i)*(i%2?-1:1);cx.save();cx.translate(C.x,C.y);cx.rotate(rot*.3);
    for(const [lw,c,al] of [[8,'#a21caf',.35],[3,'#f0abfc',.9]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(0,0,r,r*(.35+i*.15),0,0,7);cx.stroke()}cx.restore()}
   copiaSprite(t,t.x+Math.sin(T*60)*2,t.y,.45*k,'sepia(1) hue-rotate(260deg) saturate(4) brightness(1.3)');
   for(let i=0;i<3;i++){const y=C.y-26+i*18+Math.sin(T*9+i)*4;cx.save();cx.globalAlpha=.5*k;cx.strokeStyle='#f5d0fe';cx.lineWidth=2;cx.beginPath();for(let x=-50;x<=50;x+=5)cx.lineTo(C.x+x,y+Math.sin(x*.15+T*20+i)*4);cx.stroke();cx.restore()}}
  if(e.t>=GOLPE){const u=(e.t-GOLPE)/.5;if(u<1){elipse(C.x,C.y,20+u*90,'#e879f9',1-u,6*(1-u)+1,1);glow(C.x,C.y,50*(1-u)+16,'#f5d0fe',.5*(1-u))}}}
};
})();
