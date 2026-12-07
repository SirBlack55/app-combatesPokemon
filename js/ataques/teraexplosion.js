// Teraexplosión (tera-blast) — como en Escarlata y Púrpura: fragmentos de cristal Tera (prismas facetados con brillo de
// arcoíris) giran alrededor del Pokémon y se juntan delante de él en un gran cristal que palpita; el cristal estalla en un
// rayo de luz cristalina del color de su teratipo (blanco si no está teracristalizado, arcoíris si es Astral), con facetas
// que lo recorren, y revienta en el rival en una explosión de esquirlas de cristal. No persigue al rival. Choca como rayo.
(()=>{
const DUR=1.6,CARGA=.48,LLEGA=.09,CORTA=1.02;
const ARCO=['#f87171','#fbbf24','#4ade80','#38bdf8','#a78bfa','#f472b6'];
function colTera(e){return e.estelar?ARCO[Math.floor(T*10)%ARCO.length]:(TCOL[e.ty]||'#e5e7eb')}
// Teratipo Astral: el haz lleva todos los colores a lo largo y van corriendo
function arcoGrad(x1,y1,x2,y2){const g=cx.createLinearGradient(x1,y1,x2,y2),k=Math.floor(T*8);for(let i=0;i<=6;i++)g.addColorStop(i/6,ARCO[(i+k)%6]);return g}
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*28,y:d.A.y+d.uy*14,d}}
// Prisma de cristal: rombo alargado con caras de luz y sombra y reflejo blanco
function prisma(x,y,s,rot,c,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';
 cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(s*.42,0);cx.lineTo(0,s);cx.lineTo(-s*.42,0);cx.closePath();cx.fill();
 cx.fillStyle='rgba(255,255,255,.65)';cx.beginPath();cx.moveTo(0,-s);cx.lineTo(-s*.42,0);cx.lineTo(0,-s*.1);cx.closePath();cx.fill();
 cx.fillStyle='rgba(0,0,0,.18)';cx.beginPath();cx.moveTo(0,s);cx.lineTo(s*.42,0);cx.lineTo(0,s*.1);cx.closePath();cx.fill();
 cx.strokeStyle='rgba(15,23,42,.55)';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(s*.42,0);cx.lineTo(0,s);cx.lineTo(-s*.42,0);cx.closePath();cx.stroke();
 cx.strokeStyle='#ffffff';cx.lineWidth=1.2;cx.stroke();cx.restore()}
// Gran cristal Tera (octaedro visto de lado) con las aristas brillando
function cristal(x,y,s,rot,c,a){if(a<=0)return;aura(x,y,s*2.2,s*2.2,c,.45*a);glow(x,y,s*1.4,'#ffffff',.6*a);cx.save();cx.translate(x,y);cx.rotate(rot*.3);cx.globalAlpha=clamp01(a);cx.lineJoin='round';
 const w=s*.75,v=Math.sin(rot)*w*.35;
 cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(w,0);cx.lineTo(0,s);cx.lineTo(-w,0);cx.closePath();cx.fill();
 cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.moveTo(0,-s);cx.lineTo(v,0);cx.lineTo(-w,0);cx.closePath();cx.fill();
 cx.fillStyle='rgba(255,255,255,.25)';cx.beginPath();cx.moveTo(0,s);cx.lineTo(v,0);cx.lineTo(-w,0);cx.closePath();cx.fill();
 cx.fillStyle='rgba(0,0,0,.15)';cx.beginPath();cx.moveTo(0,s);cx.lineTo(v,0);cx.lineTo(w,0);cx.closePath();cx.fill();
 cx.strokeStyle='rgba(15,23,42,.5)';cx.lineWidth=3.2;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(w,0);cx.lineTo(0,s);cx.lineTo(-w,0);cx.closePath();cx.stroke();
 cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(w,0);cx.lineTo(0,s);cx.lineTo(-w,0);cx.closePath();cx.moveTo(0,-s);cx.lineTo(v,0);cx.lineTo(0,s);cx.moveTo(-w,0);cx.lineTo(w,0);cx.stroke();cx.restore()}
CUSTOM['tera-blast']={
 mv:{cu:'tera-blast'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Teraexplosión',key:'tera-blast',p:80,cd:3.9,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'beam',cu:'tera-blast'}),
 start(m,tg,p){m.sc={id:'tera-blast',t:0};nuevaFx('tera-blast',m,tg,{life:DUR,p,ty:p.t,estelar:!!p.teraEx,fr:Array.from({length:9},(_,i)=>({a:i/9*PI*2,r:R(70,96),s:R(12,17),v:R(-1,1)}))})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.06;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*12*dt;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}
  if(e.t>=CARGA)fijaRayo(e);const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;const c=colTera(e);
  if(e.t<CARGA){if(Math.random()<.5){const a=R(0,7);pt({x:B.x+Math.cos(a)*50,y:B.y+Math.sin(a)*40,vx:-Math.cos(a)*150,vy:-Math.sin(a)*120,l:.3,c:Math.random()<.5?'#fff':c,s:R(2,4),sh:'d',r:a,g:1})}return}
  if(!e.sal){e.sal=1;destello(B.x,B.y,'#fff',60);shk=Math.max(shk,7);for(let i=0;i<14;i++){const a=R(0,7);pt({x:B.x,y:B.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320),l:.4,c:i%2?'#fff':c,s:R(3,6),sh:'d',r:a,vr:R(-10,10),g:1})}}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);shk=Math.max(shk,3);
   if(!e.ok&&rayoToca(e,B,k,t,34)){e.ok=1;golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,e.ty in TCOL?e.ty:'normal',1.6);shk=Math.max(shk,10)}
   if(e.ok&&rayoToca(e,B,k,t,42)&&Math.random()<.6){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320),l:R(.3,.6),c:Math.random()<.5?'#fff':c,s:R(3,6),sh:'d',r:a,vr:R(-10,10),g:1})}}
  else if(!e.fin){e.fin=1;if(e.ok&&!t.dead){const C=cen(t);destello(C.x,C.y,'#fff',60)}}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d,c=colTera(e);
  // fragmentos que giran y se juntan en el gran cristal
  if(e.t<CARGA+.06){const k=clamp01(e.t/CARGA);for(const f of e.fr){const an=f.a+e.t*(5+f.v*2),r=f.r*(1-k*k),x=B.x+Math.cos(an)*r,y=B.y+Math.sin(an)*r*.75;prisma(x,y,f.s*(1-k*.4),an+PI/2,e.estelar?ARCO[Math.floor(f.a*3)%6]:c,1)}
   cristal(B.x,B.y,6+k*24,e.t*8,c,k)}
  if(e.t>CARGA&&e.t<CORTA+.2){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
   // haz de luz cristalina: capas del color del teratipo, núcleo blanco y bordes de arcoíris
   const cg=e.estelar?arcoGrad(B.x,B.y,d.B.x,d.B.y):c;rayoCapas(B.x,B.y,X,Y,[[46,cg,.3],[32,cg,.75],[20,'#ffffff',.55],[9,'#ffffff',1,'lighter']],f,.06);
   cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';[-1,1].forEach((sg,i)=>{cx.globalAlpha=.6*f;cx.strokeStyle=ARCO[(Math.floor(T*12)+i*3)%6];cx.lineWidth=2.5;cx.beginPath();cx.moveTo(B.x+d.nx*sg*17,B.y+d.ny*sg*17);cx.lineTo(X+d.nx*sg*17,Y+d.ny*sg*17);cx.stroke()});cx.restore();
   // facetas de cristal que recorren el haz
   for(let i=0;i<7;i++){const s=((i/7)+T*2.2)%1*k,x=lerp(B.x,d.B.x,s),y=lerp(B.y,d.B.y,s);prisma(x,y,11,Math.atan2(d.uy,d.ux)+PI/2+T*6+i,'rgba(255,255,255,.35)',f)}
   cristal(B.x,B.y,22*(1+.1*Math.sin(T*40)),e.t*8,c,f);
   if(k>=1&&e.ok)estrella4(X,Y,46,c,f*.9,T*4)}}
};
})();
