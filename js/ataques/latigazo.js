// Latigazo (power-whip) — como en los juegos: del Pokémon sale una liana larga y gruesa que se echa atrás, restalla
// en el aire y azota al rival con un chasquido enorme (hojas que salen volando y una marca de latigazo verde).
(()=>{
const ALZA=.3,AZOTA=.12,DUR=1.4;
CUSTOM['power-whip']={
 mv:{cu:'power-whip',r:240,tk:0,est:'distancia'},
 fallback:()=>({n:'Latigazo',key:'power-whip',p:120,cd:5,c:1,r:240,u:0,tk:0,t:'leaf',cat:'phy',acc:85,sty:'hit',cu:'power-whip',est:'distancia'}),
 start(m,tg,p){m.sc={id:'power-whip',t:0};nuevaFx('power-whip',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<ALZA?-.25:s.t<ALZA+AZOTA?.3:0;return s.t>=ALZA+AZOTA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}
  if(e.t>=ALZA+AZOTA&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'leaf',1.6);shk=Math.max(shk,12);destello(C.x,C.y,'#f0fdf4',60);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,280),vy:Math.sin(a)*R(100,280)-60,gy:250,l:R(.6,1),c:i%2?'#4ade80':'#86efac',s:R(3.5,5),sh:'l',r:a,vr:R(-8,8)})}}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),L=Math.hypot(C.x-A.x,C.y-A.y),f=e.t<ALZA+AZOTA+.2?1:clamp01(1-(e.t-ALZA-AZOTA-.2)/.25);if(f<=0)return;
  // la liana: se echa hacia atrás (arco alto) y luego se estira de golpe sobre el rival
  let k,alt;if(e.t<ALZA){k=suave(e.t/ALZA)*.6;alt=-120*k}else{const u=clamp01((e.t-ALZA)/AZOTA);k=.6+.4*u;alt=lerp(-72,0,u*u)}
  const x0=A.x+Math.cos(an)*14,y0=A.y,X=lerp(x0,C.x,k),Y=lerp(y0,C.y,k)+(e.t<ALZA?alt:0),mx=(x0+X)/2-Math.sin(an)*alt*.5,my=(y0+Y)/2+alt;
  cx.save();cx.lineCap='round';for(const [lw,c] of [[11,'#14532d'],[7,'#16a34a'],[2,'#86efac']]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(mx,my,X,Y);cx.stroke()}cx.restore();
  if(e.ok){const u=(e.t-ALZA-AZOTA)/.4;if(u<1){estrella4(C.x,C.y,70*(1-u*.4),'#dcfce7',1-u,u);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<6;i++){const b=i/6*PI*2;cx.beginPath();cx.moveTo(C.x+Math.cos(b)*24,C.y+Math.sin(b)*24);cx.lineTo(C.x+Math.cos(b)*(36+u*16),C.y+Math.sin(b)*(36+u*16));cx.stroke()}cx.restore()}}}
};
})();
