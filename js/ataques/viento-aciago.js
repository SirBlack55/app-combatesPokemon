// Viento Aciago (ominous-wind) — como en los juegos: sopla un viento siniestro: ráfagas moradas y negras que avanzan en
// remolinos hacia el rival arrastrando caras fantasmales de humo; a veces sube todas las características del usuario
// (las flechas las pone _fx.js solo).
(()=>{
const CARGA=.2,VIAJE=.5,DUR=1.5;
function cara(x,y,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle='rgba(196,181,253,.6)';cx.beginPath();cx.arc(0,0,s,PI,0);cx.lineTo(s,s*.9);
 for(let i=0;i<4;i++)cx.lineTo(s-(i+.5)*s/2,s*(i%2?.9:.6));cx.lineTo(-s,s*.9);cx.closePath();cx.fill();cx.fillStyle='#1e1b4b';cx.beginPath();cx.ellipse(-s*.35,-s*.1,s*.18,s*.28,0,0,7);cx.ellipse(s*.35,-s*.1,s*.18,s*.28,0,0,7);cx.fill();
 cx.beginPath();cx.ellipse(0,s*.4,s*.2,s*.25,0,0,7);cx.fill();cx.restore()}
CUSTOM['ominous-wind']={
 mv:{cu:'ominous-wind'},
 fallback:()=>({n:'Viento Aciago',key:'ominous-wind',p:60,cd:3.4,c:1,r:260,u:0,t:'ghost',cat:'spe',acc:100,sty:'storm',cu:'ominous-wind'}),
 start(m,tg,p){m.sc={id:'ominous-wind',t:0};nuevaFx('ominous-wind',m,tg,{life:DUR,p,ca:Array.from({length:4},(_,i)=>({d:i*.08,w:R(-1,1)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.A={x:A.x+Math.cos(o.a)*16,y:A.y}}if(!t.dead)e.C=cen(t);
  if(e.A&&e.C&&e.t>CARGA&&e.t<CARGA+VIAJE&&Math.random()<.8){const u=R(0,(e.t-CARGA)/VIAJE);pt({x:lerp(e.A.x,e.C.x,u)+R(-14,14),y:lerp(e.A.y,e.C.y,u)+R(-14,14),vx:R(-40,40),vy:-R(10,50),l:.6,c:Math.random()<.5?'#4c1d95':'#a78bfa',s:R(4,8)})}
  if(!e.ok&&e.t>=CARGA+VIAJE*.85&&!t.dead){e.ok=1;golpe(t,o,e.p);t.flash=.1;imp(e.C.x,e.C.y,'ghost',1.2)}},
 edraw(e){if(!e.A||!e.C||e.t<CARGA)return;const A=e.A,C=e.C,an=Math.atan2(C.y-A.y,C.x-A.x),L=Math.hypot(C.x-A.x,C.y-A.y),nx=-Math.sin(an),ny=Math.cos(an),f=e.t<CARGA+VIAJE+.3?1:clamp01(1-(e.t-CARGA-VIAJE-.3)/.3),k=clamp01((e.t-CARGA)/VIAJE);if(f<=0)return;
  cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const off=(i-1.5)*14;for(const [lw,c] of [[7,'rgba(46,16,101,.45)'],[2.5,'#a78bfa']]){cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
   for(let j=0;j<=16;j++){const u=j/16*k,w=off*(.5+u)+Math.sin(u*14-T*10+i)*8;cx.lineTo(A.x+Math.cos(an)*L*u+nx*w,A.y+Math.sin(an)*L*u+ny*w)}cx.stroke()}}cx.restore();
  for(const c of e.ca){const u=clamp01((e.t-CARGA-c.d)/VIAJE);if(u<=0||u>=1)continue;const w=Math.sin(u*PI)*c.w*30;cara(A.x+Math.cos(an)*L*u+nx*w,A.y+Math.sin(an)*L*u+ny*w-10,12,f*Math.sin(u*PI))}}
};
})();
