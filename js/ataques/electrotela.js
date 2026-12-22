// Electrotela (electroweb) — como en Blanco y Negro: el Pokémon lanza una red de hilos eléctricos amarillos que se abre
// en el aire y cae sobre los rivales (los dos en 2v2), atrapándolos con chispazos que recorren la red (baja su
// Velocidad: las flechas salen solas).
(()=>{
const CARGA=.2,VIAJE=.4,DUR=1.8;
function red(x,y,r,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.scale(1,.6);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineCap='round';
 for(const [lw,c] of [[5,'rgba(250,204,21,.35)'],[1.8,'#fef08a']]){cx.strokeStyle=c;cx.lineWidth=lw;for(let i=0;i<8;i++){const an=i/8*PI*2;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(an)*r,Math.sin(an)*r);cx.stroke()}
  for(let k=1;k<=3;k++){const rr=r*k/3;cx.beginPath();for(let i=0;i<=8;i++){const an=i/8*PI*2;cx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}cx.stroke()}}cx.restore()}
CUSTOM['electroweb']={
 mv:{cu:'electroweb',est:'area'},
 fallback:()=>({n:'Electrotela',key:'electroweb',p:55,cd:3.2,c:1,r:260,u:0,t:'elec',cat:'spe',acc:95,sty:'orb',cu:'electroweb'}),
 start(m,tg,p){m.sc={id:'electroweb',t:0};nuevaFx('electroweb',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25:0;m.tilt=s.t<CARGA?-.2:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}if(e.cx==null){e.life=0;return}
  if(e.t<CARGA&&!o.dead){const A=cen(o);e.x0=A.x+Math.cos(o.a)*18;e.y0=A.y-10}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;imp(e.cx,e.cy,'elec',1.3)}shk=Math.max(shk,7)}},
 edraw(e){if(e.x0==null||e.cx==null||e.t<CARGA)return;const u=clamp01((e.t-CARGA)/VIAJE),x=lerp(e.x0,e.cx,u),y=lerp(e.y0,e.cy,u)-Math.sin(u*PI)*60,r=12+u*48;
  if(!e.ok){red(x,y,r,1,T*3);return}const d=e.t-CARGA-VIAJE,a=clamp01((DUR-e.t)/.4);red(e.cx,e.cy+10,60,a,0);
  if(d<1&&Math.floor(T*25)%2)for(let i=0;i<3;i++){const an=R(0,7),an2=an+R(.5,1.5);relampago(e.cx+Math.cos(an)*R(10,55),e.cy+10+Math.sin(an)*R(6,33),e.cx+Math.cos(an2)*R(10,55),e.cy+10+Math.sin(an2)*R(6,33),{n:4,amp:6,w:1.6,a:a*(1-d)})}}
};
})();
