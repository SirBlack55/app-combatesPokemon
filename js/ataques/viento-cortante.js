// Viento Cortante (razor-wind) — como en los juegos: el Pokémon reúne el viento a su alrededor (un torbellino de aire que
// gira cada vez más deprisa) y lo suelta en un abanico de cuchillas de viento blancas que cortan a los rivales (los dos
// en 2v2). Con animación propia la carga va aquí (conversor.js no le pone el "dos turnos").
(()=>{
const CARGA=.75,VEL=600,N=5;
function cuchilla(x,y,an,r,a){if(a<=0)return;cx.save();cx.globalAlpha=clamp01(a);cx.translate(x,y);cx.rotate(an);
 for(const [k,c] of [[1.25,'rgba(186,230,253,.45)'],[1,'#f8fafc']]){cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*k,-1.2,1.2);cx.arc(-r*.5*k,0,r*.9*k,1.05,-1.05,true);cx.closePath();cx.fill()}cx.restore()}
CUSTOM['razor-wind']={
 mv:{cu:'razor-wind'},
 fallback:()=>({n:'Viento Cortante',key:'razor-wind',p:80,cd:4.5,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'slash',cu:'razor-wind'}),
 start(m,tg,p){m.sc={id:'razor-wind',t:0};nuevaFx('razor-wind',m,tg,{life:4,p,dm:p.p,c:Array.from({length:N},(_,i)=>({f:0,of:(i-(N-1)/2)*.28}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<CARGA?.15:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let vivas=0;
  if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);if(Math.random()<.8){const a=R(0,7),r=R(30,60);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.5,vx:-Math.sin(a)*200,vy:Math.cos(a)*100,l:.25,c:'#fff',s:2,sh:'k',r:a+PI/2})}e.life=4;return}
  for(const c of e.c){if(c.f===0){const C=cen(o);c.x=C.x;c.y=C.y;const an=o.a+c.of;c.vx=Math.cos(an)*VEL;c.vy=Math.sin(an)*VEL;c.f=1}
   if(c.f===1){vivas++;c.x+=c.vx*dt;c.y+=c.vy*dt;const C=t&&!t.dead?cen(t):null;
    if(C&&Math.hypot(C.x-c.x,C.y-c.y)<28){c.f=2;c.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);t.flash=.1;imp(C.x,C.y,'normal',1.3);shk=Math.max(shk,7)}}
    else if(c.x<-60||c.x>AW+60||c.y<-80||c.y>AH+60)c.f=3}
   if(c.f===2&&T-c.T0<.3)vivas++}
  if(!e.sal){e.sal=1;shk=Math.max(shk,5)}const f=e.c.find(c=>c.f===1);e.bola=f?{x:f.x,y:f.y+34}:null;e.life=vivas?4:0},
 edraw(e){const o=e.o;if(e.t<CARGA){const C=cen(o),k=e.t/CARGA;cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const an=-T*(6+k*16)+i*1.6,r=36+i*6;cx.globalAlpha=.4+.5*k;cx.strokeStyle=i%2?'#e0f2fe':'#fff';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(C.x,C.y+4,r,r*.4,0,an,an+2);cx.stroke()}cx.restore();return}
  for(const c of e.c){if(c.f===1)cuchilla(c.x,c.y,Math.atan2(c.vy,c.vx),22,1);if(c.f===2){const u=(T-c.T0)/.3;if(u<1)estrella4(c.x,c.y,30*(1-u),'#fff',1-u,u*3)}}}
};
})();
