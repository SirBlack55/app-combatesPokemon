// Zumbido (bug-buzz): el Pokémon hace vibrar las alas; ondas de sonido verdes en forma de panal (hexágonos que vibran)
// salen hacia el rival con zumbido (líneas que tiemblan) y lo sacuden.
(()=>{
const DUR=1.4,VEL=560,N=7;
function hexa(x,y,r,rot,c,a,w){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<6;i++){const an=i/6*PI*2;cx.lineTo(Math.cos(an)*r,Math.sin(an)*r)}cx.closePath();cx.stroke();cx.restore()}
CUSTOM['bug-buzz']={
 mv:{cu:'bug-buzz'},
 fallback:()=>({n:'Zumbido',key:'bug-buzz',p:90,cd:4,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'wave',cu:'bug-buzz'}),
 start(m,tg,p){m.sc={id:'bug-buzz',t:0};const d=dirA(m,tg);nuevaFx('bug-buzz',m,tg,{life:DUR,p,an:Math.atan2(d.uy,d.ux),D:d.L})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.x+=s.t<.9?Math.sin(s.t*120)*.9:0;m.sqz=s.t<.9?.08*Math.sin(s.t*60):0;return s.t>=.95||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}const A=cen(o);if(e.t<.9)shk=Math.max(shk,2);
  if(!e.ok&&e.t*VEL>=e.D-30){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,8);imp(C.x,C.y,'bug',1.2)}
  if(e.ok&&e.t<.95){t.x+=Math.sin(e.t*140)*.8;if(Math.random()<.4){const C=cen(t);pt({x:C.x+R(-24,24),y:C.y+R(-24,24),vx:R(-40,40),vy:R(-40,40),l:.3,c:'#bef264',s:R(2,4),g:1})}}
  if(e.t<.85&&Math.random()<.6)pt({x:A.x+R(-24,24),y:A.y+R(-30,10),vx:R(-80,80),vy:R(-80,20),l:.25,c:'#d9f99d',s:R(1.5,3),g:1})},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o);cx.save();cx.lineCap='round';
  // ondas de sonido en arco con borde que vibra
  for(let k=0;k<N;k++){const q=e.t-k*.11;if(q<0||q>.95)continue;const r=22+q*VEL,a=1-q/.95;
   for(const [lw,c,al] of [[16,'rgba(77,124,15,.55)',.8],[7,'#84cc16',1],[2.5,'#ecfccb',1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*(1-q*.4);cx.beginPath();for(let i=0;i<=24;i++){const an=e.an-.45+.9*i/24,rr=r+Math.sin(i*2.2+T*60)*3;cx.lineTo(A.x+Math.cos(an)*rr,A.y+Math.sin(an)*rr)}cx.stroke()}
   // panal: hexágonos que viajan con la onda
   for(let j=-1;j<=1;j++){const an=e.an+j*.25,x=A.x+Math.cos(an)*r,y=A.y+Math.sin(an)*r;hexa(x,y,12+q*14,T*4+j,'#d9f99d',a,3)}}
  cx.restore();
  if(e.t<.9){const v=Math.sin(T*80)*4;for(const sg of[-1,1])aura(A.x+sg*22,A.y-14+v,20,30,'#a3e635',.45)}}
};
})();
