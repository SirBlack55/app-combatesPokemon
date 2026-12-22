// Beso Drenaje (draining-kiss) — como en los juegos: el Pokémon lanza un beso: unos labios rosas con corazones vuelan
// hasta el rival y al tocarle sueltan un destello de corazones; luego unas lucecitas rosas vuelven desde el rival hasta
// el usuario y lo curan (la curación la pone el motor).
(()=>{
const CARGA=.25,VIAJE=.4,VUELTA=.55,DUR=1.8;
function labios(x,y,s,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle='#ec4899';cx.strokeStyle='#fff';cx.lineWidth=1.5;
 cx.beginPath();cx.moveTo(-s,0);cx.bezierCurveTo(-s*.6,-s*.7,-s*.15,-s*.55,0,-s*.3);cx.bezierCurveTo(s*.15,-s*.55,s*.6,-s*.7,s,0);cx.bezierCurveTo(s*.5,s*.75,-s*.5,s*.75,-s,0);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle='#9d174d';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(-s*.85,0);cx.quadraticCurveTo(0,s*.18,s*.85,0);cx.stroke();cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.ellipse(-s*.35,-s*.3,s*.18,s*.08,-.3,0,7);cx.fill();cx.restore()}
function corazon(x,y,s,a,c){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.fill();cx.restore()}
CUSTOM['draining-kiss']={
 mv:{cu:'draining-kiss'},
 fallback:()=>({n:'Beso Drenaje',key:'draining-kiss',p:50,cd:3,c:1,r:260,u:0,t:'fairy',cat:'spe',acc:100,sty:'orb',cu:'draining-kiss'}),
 start(m,tg,p){m.sc={id:'draining-kiss',t:0};nuevaFx('draining-kiss',m,tg,{life:DUR,p,lu:Array.from({length:7},()=>({d:R(0,.25),o:R(-30,30),f:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.tilt=s.t<CARGA?.15:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}const A=cen(o),C=t.dead?{x:e.cx,y:e.cy}:cen(t);e.cx=C.x;e.cy=C.y;
  const u=clamp01((e.t-CARGA)/VIAJE);e.x=lerp(A.x+Math.cos(o.a)*16,C.x,u);e.y=lerp(A.y-10,C.y,u)-Math.sin(u*PI)*24;if(e.t>CARGA&&!e.ok)e.bola={x:e.x,y:e.y+34};
  if(u>=1&&!e.ok){e.ok=1;e.bola=null;if(!t.dead){golpe(t,o,e.p);t.flash=.1;imp(C.x,C.y,'fairy',1.1)}for(let i=0;i<8;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(60,160),vy:Math.sin(a)*R(60,160)-40,l:.6,c:'#f9a8d4',s:R(3,5)})}}
  if(e.ok&&!e.cur&&e.t>CARGA+VIAJE+VUELTA+.2&&!o.dead){e.cur=1;destello(A.x,A.y,'#fbcfe8',36)}},
 edraw(e){if(e.t<CARGA||e.x==null)return;const o=e.o;
  if(!e.ok){labios(e.x,e.y,13,1);for(let i=1;i<4;i++){const q=clamp01((e.t-CARGA)/VIAJE)-i*.08;if(q<=0)continue;const A=cen(o);corazon(lerp(A.x,e.cx,q),lerp(A.y-10,e.cy,q)-Math.sin(q*PI)*24+Math.sin(T*10+i)*4,5,.7-i*.15,'#f9a8d4')}return}
  const d=e.t-CARGA-VIAJE;if(d<.4){const u=d/.4;for(let i=0;i<6;i++){const an=i/6*PI*2;corazon(e.cx+Math.cos(an)*u*40,e.cy+Math.sin(an)*u*30-u*10,7,1-u,i%2?'#ec4899':'#fbcfe8')}labios(e.cx,e.cy,13*(1+u*.5),1-u*2)}
  if(o.dead)return;const A=cen(o);for(const l of e.lu){const q=(d-.15-l.d)/VUELTA;if(q<0||q>1)continue;const x=lerp(e.cx,A.x,suave(q)),y=lerp(e.cy,A.y,suave(q))-Math.sin(q*PI)*(30+l.o)+Math.sin(T*8+l.f)*5;glow(x,y,6,'#f472b6',.9*(1-q*.4));glow(x,y,2.5,'#fff',1)}
  const h=d-.15-VUELTA;if(h>0&&h<.6){const u=h/.6;aura(A.x,A.y,34,40,'#f9a8d4',.45*(1-u));for(let i=0;i<4;i++)corazon(A.x+(i-1.5)*14,A.y-u*40-i%2*10,5,1-u,'#f472b6')}}
};
})();
