// Rayo Umbrío (moongeist-beam) — como en Sol y Luna: el Pokémon se envuelve en la luz de la luna (una luna creciente
// enorme brilla tras él) y dispara un rayo morado y azul oscuro con anillos estelares que arrasa al rival (ignora la
// habilidad del rival: lo pone el motor). No persigue al rival. Choca como rayo.
(()=>{
const DUR=1.8,CARGA=.55,LLEGA=.1,CORTA=1.15;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*26,y:d.A.y+d.uy*12,d}}
CUSTOM['moongeist-beam']={
 mv:{cu:'moongeist-beam'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Rayo Umbrío',key:'moongeist-beam',p:100,cd:4.5,c:1,r:260,u:0,t:'ghost',cat:'spe',acc:100,sty:'beam',cu:'moongeist-beam'}),
 start(m,tg,p){m.sc={id:'moongeist-beam',t:0};nuevaFx('moongeist-beam',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.08;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*10*dt;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA)return;if(!e.sal){e.sal=1;shk=Math.max(shk,10);destello(B.x,B.y,'#ede9fe',70)}
  if(e.t<CORTA){shk=Math.max(shk,4);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,40)){e.ok=1;golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'ghost',1.8);shk=Math.max(shk,13)}
   if(e.ok&&Math.random()<.5){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300),l:.45,c:Math.random()<.5?'#c4b5fd':'#fff',s:R(2,3.5),sh:'s',r:a,g:1})}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const B=boca(e),d=B.d,C=cen(o);
  const lk=e.t<CARGA?clamp01(e.t/.3):clamp01(1-(e.t-CORTA)/.4);if(lk>0){const mx=C.x-Math.cos(o.a)*20,my=C.y-50;cx.save();cx.beginPath();cx.rect(mx-60,my-60,120,120);cx.arc(mx+14,my-8,30,0,PI*2,true);cx.clip();cx.globalAlpha=lk*.85;cx.fillStyle='#e0e7ff';cx.beginPath();cx.arc(mx,my,34,0,7);cx.fill();cx.restore();aura(mx,my,60,60,'#6366f1',.3*lk)}
  if(e.t<CARGA){const k=e.t/CARGA;glow(B.x,B.y,8+k*20,'#a78bfa',.9*k);return}
  if(e.t>=CORTA+.2)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
  rayoCapas(B.x,B.y,X,Y,[[54,'rgba(49,46,129,.5)',1],[34,'#6d28d9',.85],[18,'#a78bfa',.9],[7,'#f5f3ff',1,'lighter']],f,.05);
  const L=Math.hypot(X-B.x,Y-B.y);for(let i=0;i<6;i++){const s=((i/6)+T*1.5)%1;elipse(B.x+d.ux*L*s,B.y+d.uy*L*s,22,'#e0e7ff',.7*f,2,1)}glow(B.x,B.y,30,'#ede9fe',.9*f)}
};
})();
