// Rayo Solar (solar-beam) — como en los juegos: el Pokémon absorbe la luz del sol (rayos dorados que bajan sobre él y
// motas de luz que se le juntan, cada vez brilla más) y dispara un rayo enorme de luz blanca y dorada que arrasa al
// rival. Con sol la carga es casi instantánea. Con animación propia la carga va aquí (conversor.js no le pone el «dos
// turnos»). Choca como rayo.
(()=>{
const LLEGA=.1,DURR=.7;
const sol=()=>typeof campo!=='undefined'&&campo&&campo.cl&&campo.cl.k==='sun';
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*26,y:d.A.y+d.uy*12,d}}
CUSTOM['solar-beam']={
 mv:{cu:'solar-beam'},
 choque:{fija:.86},
 fallback:()=>({n:'Rayo Solar',key:'solar-beam',p:120,cd:5.6,c:1,r:260,u:0,t:'leaf',cat:'spe',acc:100,sty:'beam',cu:'solar-beam'}),
 start(m,tg,p){const cg=sol()?.3:.85;m.sc={id:'solar-beam',t:0,cg};nuevaFx('solar-beam',m,tg,{life:cg+DURR+.3,p,cg,ry:Array.from({length:5},()=>({x:R(-40,40),w:R(8,16),ph:R(0,6)}))})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<s.cg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<s.cg?.3*s.t/s.cg:.1;if(s.t>s.cg&&s.t<s.cg+DURR)m.x-=Math.cos(m.a)*10*dt;return s.t>=s.cg+DURR+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=e.cg+DURR+.3-e.t;if(o.dead||!t){e.life=0;return}const CG=e.cg;if(e.t>=CG)fijaRayo(e);const B=boca(e);e.rayo=e.t>CG&&e.t<CG+DURR;
  if(e.t<CG){const C=cen(o);for(let i=0;i<2;i++){const a=R(0,7),r=R(50,90);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*2.2,vy:-Math.sin(a)*r*1.6,l:.4,c:Math.random()<.5?'#fef08a':'#bef264',s:R(2,3.5),sh:'s',g:1})}return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,10);destello(B.x,B.y,'#fefce8',80);luz(o.x,o.y,'#facc15',160,.4)}
  if(e.t<CG+DURR){shk=Math.max(shk,4);const k=clamp01((e.t-CG)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,40)){e.ok=1;golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'leaf',1.8);shk=Math.max(shk,13);luz(t.x,t.y,'#fde047',180,.5)}
   if(e.ok&&Math.random()<.6){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,300),vy:Math.sin(a)*R(120,300),l:.45,c:Math.random()<.5?'#fef08a':'#fff',s:R(2,4),sh:'s',g:1})}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const CG=e.cg,B=boca(e),d=B.d,C=cen(o);
  if(e.t<CG+.1){const k=clamp01(e.t/.2)*(e.t<CG?1:1-(e.t-CG)/.1);cx.save();for(const r of e.ry){const x=C.x+r.x*(1-clamp01(e.t/CG)*.6),G=cx.createLinearGradient(0,C.y-260,0,C.y+20);G.addColorStop(0,'rgba(254,249,195,0)');G.addColorStop(.6,'rgba(254,240,138,.45)');G.addColorStop(1,'rgba(254,249,195,.1)');
    cx.globalAlpha=k*(.7+.3*Math.sin(T*8+r.ph));cx.fillStyle=G;cx.beginPath();cx.moveTo(x-r.w,C.y-260);cx.lineTo(x+r.w,C.y-260);cx.lineTo(C.x+r.w*.4,C.y+10);cx.lineTo(C.x-r.w*.4,C.y+10);cx.closePath();cx.fill()}cx.restore();
   const q=clamp01(e.t/CG);glow(B.x,B.y,8+q*26,'#fef08a',.9*k);glow(B.x,B.y,4+q*12,'#fff',k)}
  if(e.t<CG||e.t>=CG+DURR+.2)return;const k=clamp01((e.t-CG)/LLEGA),f=e.t<CG+DURR?1:1-(e.t-CG-DURR)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
  rayoCapas(B.x,B.y,X,Y,[[64,'rgba(163,230,53,.35)',1],[44,'#fde047',.75],[26,'#fef9c3',.95],[11,'#ffffff',1,'lighter']],f,.06);
  glow(B.x,B.y,34,'#fefce8',.9*f);if(k>=1&&e.ok){aura(X,Y,60,60,'#facc15',.5*f);estrella4(X,Y,60,'#fffbeb',f,T*4)}}
};
})();
