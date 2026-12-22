// Psicocarga (psyshock) — como en Blanco y Negro: alrededor del rival aparecen bloques de energía psíquica rosa y morada
// que flotan girando y de golpe se lanzan contra él desde todas partes, estallando en ondas psíquicas (es especial pero
// calcula el daño con la Defensa del rival: lo pone el motor).
(()=>{
const CARGA=.2,APARECE=.35,CIERRA=.18,DUR=1.5,N=8;
function bloque(x,y,s,an,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#fdf4ff';cx.lineWidth=1.5;cx.beginPath();cx.roundRect(-s/2,-s/2,s,s,3);cx.fill();cx.stroke();
 cx.globalAlpha*=.5;cx.fillStyle='#fff';cx.fillRect(-s/2+2,-s/2+2,s*.35,s*.35);cx.restore()}
CUSTOM['psyshock']={
 mv:{cu:'psyshock'},
 fallback:()=>({n:'Psicocarga',key:'psyshock',p:80,cd:3.9,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'psyshock'}),
 start(m,tg,p){m.sc={id:'psyshock',t:0};nuevaFx('psyshock',m,tg,{life:DUR,p,b:Array.from({length:N},(_,i)=>({an:i/N*PI*2+R(-.2,.2),d:R(56,76),s:R(10,15),rot:R(0,7),c:i%2?'#e879f9':'#c084fc'}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.flash=s.t<CARGA+APARECE&&Math.floor(s.t*12)%2?.04:0;return s.t>=CARGA+APARECE||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!t.dead){const C=cen(t);e.x=C.x;e.y=C.y}
  if(e.t>=CARGA+APARECE+CIERRA&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,10);imp(e.x,e.y,'psychic',1.5);destello(e.x,e.y,'#fae8ff',56);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:e.x,y:e.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300),l:.5,c:i%2?'#f0abfc':'#fff',s:R(2.5,4),sh:'d',r:a,vr:R(-8,8),g:1})}}},
 edraw(e){if(e.x==null||e.t<CARGA)return;const o=e.o;
  if(e.t<CARGA+APARECE+.1){const A=cen(o),k=clamp01((e.t-CARGA)/.15);aura(A.x,A.y,36,40,'#d946ef',.35*k)}
  if(!e.ok){const ap=clamp01((e.t-CARGA)/APARECE),ci=clamp01((e.t-CARGA-APARECE)/CIERRA);aura(e.x,e.y,70,60,'#a21caf',.25*ap);
   e.b.forEach((b,i)=>{const d=lerp(b.d,8,ci*ci),an=b.an+T*1.5*(1-ci),a=clamp01(ap*N-i*.6);bloque(e.x+Math.cos(an)*d,e.y+Math.sin(an)*d*.75+Math.sin(T*6+i)*3*(1-ci),b.s,b.rot+T*3,b.c,a)});return}
  const u=(e.t-CARGA-APARECE-CIERRA)/.5;if(u<1){for(let i=0;i<3;i++){const q=clamp01(u*1.4-i*.15);elipse(e.x,e.y,12+q*80,i%2?'#f5d0fe':'#d946ef',1-q,5*(1-q)+1,.8)}estrella4(e.x,e.y,54*(1-u*.4),'#fdf4ff',1-u,u)}}
};
})();
