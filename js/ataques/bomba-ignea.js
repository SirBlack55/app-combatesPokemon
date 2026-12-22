// Bomba Ígnea (searing-shot) — como en Blanco y Negro: el Pokémon se rodea de bolas de fuego que giran a su alrededor y
// de golpe las dispara en todas direcciones: estallan por el campo alcanzando a todos los que estén cerca (los dos
// rivales en 2v2) en explosiones de fuego (puede quemar: lo pone el motor).
(()=>{
const CARGA=.45,VIAJE=.35,DUR=1.8,N=10;
CUSTOM['searing-shot']={
 mv:{cu:'searing-shot',est:'area'},
 fallback:()=>({n:'Bomba Ígnea',key:'searing-shot',p:100,cd:4.5,c:1,r:260,u:0,t:'fire',cat:'spe',acc:100,sty:'storm',cu:'searing-shot'}),
 start(m,tg,p){m.sc={id:'searing-shot',t:0};nuevaFx('searing-shot',m,tg,{life:DUR,p,b:Array.from({length:N},(_,i)=>({an:i/N*PI*2,L:R(110,170)}))})},
 run(m,dt,s){m.sqz=s.t<CARGA?.3*s.t/CARGA:s.t<CARGA+.12?-.3:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(!o.dead){const C=cen(o);e.ox=C.x;e.oy=C.y}if(t&&!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=CARGA&&!e.sal){e.sal=1;shk=Math.max(shk,8);luz(o.x,o.y,'#f97316',180,.5);const tg=e.cx!=null?Math.atan2(e.cy-e.oy,e.cx-e.ox):0,D=e.cx!=null?Math.hypot(e.cx-e.ox,e.cy-e.oy):150;let mj=e.b[0],md=9;for(const b of e.b){const d=Math.abs(Math.atan2(Math.sin(b.an-tg),Math.cos(b.an-tg)));if(d<md){md=d;mj=b}}mj.an=tg;mj.L=D;mj.dir=1}
  for(const b of e.b){if(!b.ok&&e.t>=CARGA+VIAJE){b.ok=1;b.T0=T;const x=e.ox+Math.cos(b.an)*b.L,y=e.oy+Math.sin(b.an)*b.L*.7;b.x=x;b.y=y;imp(x,y,'fire',.8);for(let i=0;i<5;i++){const a=R(0,7);pt({x,y,vx:Math.cos(a)*R(60,160),vy:Math.sin(a)*R(60,160)-60,l:.5,c:['#fde047','#f97316','#dc2626'][i%3],s:R(3,6),g:1})}}}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;shk=Math.max(shk,11);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}}},
 edraw(e){if(e.ox==null)return;
  if(e.t<CARGA){const k=clamp01(e.t/CARGA);aura(e.ox,e.oy,50*k,54*k,'#ea580c',.4*k);for(const b of e.b){const an=b.an+T*6,r=40;aura(e.ox+Math.cos(an)*r,e.oy+Math.sin(an)*r*.7,16*k,16*k,'#dc2626',.6*k);glow(e.ox+Math.cos(an)*r,e.oy+Math.sin(an)*r*.7,8*k,'#f97316',k)}return}
  for(const b of e.b){if(!b.ok){const u=(e.t-CARGA)/VIAJE,an=b.an,x=e.ox+Math.cos(an)*lerp(40,b.L,u),y=e.oy+Math.sin(an)*lerp(40,b.L,u)*.7-Math.sin(u*PI)*30;aura(x,y,24,24,'#dc2626',.6);glow(x,y,11,'#f97316',1);glow(x,y,4,'#fef9c3',1);continue}
   const u=(T-b.T0)/.6;if(u<1){aura(b.x,b.y,34+u*34,30+u*26,'#dc2626',.65*(1-u));aura(b.x,b.y,20+u*20,18+u*16,'#f97316',.7*(1-u));glow(b.x,b.y,8*(1-u),'#fde047',1-u)}}}
};
})();
