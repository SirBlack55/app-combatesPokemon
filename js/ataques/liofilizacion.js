// Liofilización (freeze-dry) — como en los juegos: un aire helado envuelve al rival y lo congela de golpe: unos cristales
// de hielo crecen a su alrededor formando un bloque y estallan en esquirlas con escarcha (es muy eficaz contra el tipo
// Agua y puede congelar: lo pone el motor).
(()=>{
const CARGA=.25,CRECE=.45,DUR=1.6;
function cristal(x,y,h,w,an,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,0,0,-h);g.addColorStop(0,'rgba(56,189,248,.85)');g.addColorStop(1,'rgba(240,249,255,.95)');
 cx.fillStyle=g;cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-w,0);cx.lineTo(-w*.8,-h*.75);cx.lineTo(0,-h);cx.lineTo(w*.8,-h*.75);cx.lineTo(w,0);cx.closePath();cx.fill();cx.stroke();
 cx.globalAlpha*=.7;cx.strokeStyle='#fff';cx.beginPath();cx.moveTo(-w*.3,-h*.1);cx.lineTo(-w*.25,-h*.8);cx.stroke();cx.restore()}
CUSTOM['freeze-dry']={
 mv:{cu:'freeze-dry'},
 fallback:()=>({n:'Liofilización',key:'freeze-dry',p:70,cd:3.6,c:1,r:260,u:0,t:'ice',cat:'spe',acc:100,sty:'orb',cu:'freeze-dry'}),
 start(m,tg,p){m.sc={id:'freeze-dry',t:0};nuevaFx('freeze-dry',m,tg,{life:DUR,p,cr:Array.from({length:9},(_,i)=>({an:(i/9-.5)*2.2+R(-.1,.1),h:R(30,56),w:R(7,11),d:R(14,26)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.15:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(t.dead&&!e.ok){e.life=0;return}const C=cen(t);e.x=C.x;e.y=C.y;e.gy=t.y;
  if(e.t>CARGA&&e.t<CARGA+CRECE&&Math.random()<.9){const a=R(0,7),r=R(40,70);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.6,vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r*1.2,l:.35,c:'#e0f2fe',s:R(1.5,3),sh:'s',r:a})}
  if(e.t>=CARGA+CRECE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,10);imp(C.x,C.y,'ice',1.5);destello(C.x,C.y,'#e0f2fe',60);
   for(let i=0;i<22;i++){const a=R(0,7),v=R(150,360);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,gy:500,l:R(.4,.8),c:i%2?'#bae6fd':'#fff',s:R(3,6),sh:'d',r:a,vr:R(-12,12)})}}},
 esuelo(e){if(e.t<CARGA||e.x==null)return;const k=clamp01((e.t-CARGA)/CRECE),a=e.ok?clamp01(1-(e.t-CARGA-CRECE)/.8):1;cx.save();cx.globalAlpha=.5*a;cx.fillStyle='#e0f2fe';cx.beginPath();cx.ellipse(e.x,e.gy+4,30+40*k,(30+40*k)*.4,0,0,7);cx.fill();cx.restore()},
 edraw(e){if(e.t<CARGA||e.x==null)return;const o=e.o;if(e.t<CARGA+.3){const A=cen(o),u=(e.t)/(CARGA+.3);cx.save();cx.globalAlpha=.6*(1-u);cx.strokeStyle='#e0f2fe';cx.lineWidth=3;cx.setLineDash([6,8]);cx.lineDashOffset=-T*80;cx.beginPath();cx.moveTo(A.x,A.y);cx.quadraticCurveTo((A.x+e.x)/2,Math.min(A.y,e.y)-60,e.x,e.y);cx.stroke();cx.restore()}
  if(!e.ok){const k=suave((e.t-CARGA)/CRECE);aura(e.x,e.y,50,50,'#7dd3fc',.35*k);for(const c of e.cr)cristal(e.x+Math.sin(c.an)*c.d,e.gy+4,c.h*k,c.w,c.an*.6,1);return}
  const u=(e.t-CARGA-CRECE)/.5;if(u<1){aura(e.x,e.y,60+u*30,60+u*30,'#bae6fd',.5*(1-u));estrella4(e.x,e.y,70*(1-u*.4),'#fff',1-u,u);for(let i=0;i<3;i++)estrella4(e.x+(i-1)*30,e.y-20+i%2*30,14*(1-u),'#e0f2fe',1-u,T*3+i)}}
};
})();
