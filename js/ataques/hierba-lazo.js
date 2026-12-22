// Hierba Lazo (grass-knot) — como en los juegos: bajo los pies del rival brotan hierbas que se enredan en un lazo y le
// atan las patas; el rival tropieza y cae de bruces con un golpe. Cuanto más pesa el rival más pega (lo pone el motor).
(()=>{
const BROTA=.35,ATA=.2,DUR=1.6;
CUSTOM['grass-knot']={
 mv:{cu:'grass-knot'},
 fallback:()=>({n:'Hierba Lazo',key:'grass-knot',p:60,cd:3.2,c:1,r:260,u:0,t:'leaf',cat:'spe',acc:100,sty:'orb',cu:'grass-knot'}),
 start(m,tg,p){m.sc={id:'grass-knot',t:0};nuevaFx('grass-knot',m,tg,{life:DUR,p,h:Array.from({length:10},(_,i)=>({dx:(i/9-.5)*44+R(-3,3),h:R(18,34),f:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<.2?.2:0;return s.t>=.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!e.ok){e.x=t.x;e.y=t.y}
  if(e.t<BROTA&&Math.random()<.5)pt({x:e.x+R(-24,24),y:e.y+2,vx:R(-20,20),vy:-R(30,70),gy:300,l:.4,c:'#65a30d',s:R(2,3)});
  if(e.t>=BROTA+ATA&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,8);const C=cen(t);imp(C.x,C.y,'leaf',1.2);humo(t.x,t.y,'#a3e635',3,12);e.cae=Math.cos(Math.atan2(t.y-o.y,t.x-o.x))>0?1:-1}
  if(e.ok&&!t.dead){const u=(e.t-BROTA-ATA)/.7;t.tilt=u<1?e.cae*1.2*Math.sin(Math.min(1,u*3)*PI*.5)*(1-clamp01((u-.6)/.4)):0}},
 esuelo(e){if(e.x==null)return;const k=suave(clamp01(e.t/BROTA)),a=e.ok?clamp01(1-(e.t-BROTA-ATA-.4)/.5):1;if(a<=0)return;
  cx.save();cx.globalAlpha=a;cx.lineCap='round';for(const h of e.h){const x=e.x+h.dx,hh=h.h*k,cu=Math.sin(T*3+h.f)*4;cx.strokeStyle='#3f6212';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,e.y+4);cx.quadraticCurveTo(x+cu,e.y-hh*.5,x+cu*1.5,e.y+4-hh);cx.stroke();cx.strokeStyle='#84cc16';cx.lineWidth=2;cx.stroke()}cx.restore()},
 edraw(e){if(e.x==null||e.t<BROTA*.7)return;const k=clamp01((e.t-BROTA*.7)/(ATA+BROTA*.3)),a=e.ok?clamp01(1-(e.t-BROTA-ATA-.4)/.5):1;if(a<=0)return;const y=e.y-4;
  cx.save();cx.globalAlpha=a;cx.lineCap='round';for(const [lw,c] of [[6,'#3f6212'],[3,'#a3e635']]){cx.strokeStyle=c;cx.lineWidth=lw;
   // lazo alrededor de las patas: dos vueltas y un nudo con orejas
   cx.beginPath();cx.ellipse(e.x,y,24,8,0,0,PI*2*k);cx.stroke();if(k>.6){const q=(k-.6)/.4;cx.beginPath();cx.ellipse(e.x-10,y-6,9*q,5*q,-.5,0,7);cx.stroke();cx.beginPath();cx.ellipse(e.x+10,y-6,9*q,5*q,.5,0,7);cx.stroke()}}
  cx.fillStyle='#65a30d';cx.beginPath();cx.arc(e.x,y-4,3.5,0,7);cx.fill();cx.restore();
  if(e.ok){const u=(e.t-BROTA-ATA)/.4;if(u<1)estrella4(e.x,y-10,40*(1-u*.4),'#ecfccb',1-u,u)}}
};
})();
