// Cañón Resplandor (flash-cannon): el Pokémon concentra luz plateada en una esfera brillante con anillos metálicos y
// dispara un cañonazo de luz de acero (blanco y gris azulado, muy grueso) que revienta en destellos. Choca como rayo.
(()=>{
const DUR=1.35,CARGA=.36,LLEGA=.08,CORTA=.9;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*24,y:d.A.y+d.uy*12,d}}
CUSTOM['flash-cannon']={
 mv:{cu:'flash-cannon'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Cañón Resplandor',key:'flash-cannon',p:80,cd:3.9,c:1,r:260,u:0,t:'steel',cat:'spe',acc:100,sty:'beam',cu:'flash-cannon'}),
 start(m,tg,p){m.sc={id:'flash-cannon',t:0};nuevaFx('flash-cannon',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.06;if(s.t>CARGA&&s.t<CORTA){m.x-=Math.cos(m.a)*12*dt}return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(t.dead&&e.t<CORTA)e.t=CORTA;
  if(e.t>=CARGA)fijaRayo(e);const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){const a=R(0,7),r=R(30,60);pt({x:B.x+Math.cos(a)*r,y:B.y+Math.sin(a)*r,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*4,l:.25,c:'#e2e8f0',s:R(2,3.5),g:1});return}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);shk=Math.max(shk,3);
   if(!e.ok&&rayoToca(e,B,k,t,34)){e.ok=1;golpe(t,o,e.p);const C=cen(t);imp(C.x,C.y,'steel',1.4);shk=Math.max(shk,8)}
   if(e.ok&&rayoToca(e,B,k,t,40)){
    const C=cen(t);for(let i=0;i<2;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,300),vy:Math.sin(a)*R(150,300),l:.3,c:'#f8fafc',s:R(3,6),sh:'s',g:1})}}
   pt({x:lerp(B.x,d.B.x,R(0,k)),y:lerp(B.y,d.B.y,R(0,k)),vx:R(-20,20),vy:R(-20,20),l:.25,c:'#fff',s:R(2,3),sh:'d',r:R(0,6),g:1})}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA+.1){const k=clamp01(e.t/CARGA),f=e.t<CARGA?1:1-(e.t-CARGA)/.1;aura(B.x,B.y,10+k*26,10+k*26,'#94a3b8',.7*f);glow(B.x,B.y,6+k*18,'#ffffff',f);
   for(let i=0;i<2;i++){cx.save();cx.globalAlpha=f*.9;cx.strokeStyle=i?'#cbd5e1':'#f8fafc';cx.lineWidth=2;cx.translate(B.x,B.y);cx.rotate(T*(i?-5:4));cx.beginPath();cx.ellipse(0,0,14+k*16,(14+k*16)*.35,0,0,7);cx.stroke();cx.restore()}}
  if(e.t>CARGA&&e.t<CORTA+.18){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.18,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
   rayoCapas(B.x,B.y,X,Y,[[38,'#475569',.35],[28,'#94a3b8',.7],[18,'#cbd5e1',.9],[9,'#fff',1,'lighter']],f,.06);
   // anillos de luz que recorren el cañonazo
   for(let i=0;i<5;i++){const s=((i/5)+T*3)%1*k,x=lerp(B.x,d.B.x,s),y=lerp(B.y,d.B.y,s);cx.save();cx.globalAlpha=.8*f;cx.strokeStyle='#f8fafc';cx.lineWidth=2.5;cx.translate(x,y);cx.rotate(Math.atan2(d.uy,d.ux));cx.beginPath();cx.ellipse(0,0,5,20,0,0,7);cx.stroke();cx.restore()}
   glow(B.x,B.y,28,'#ffffff',f);glow(X,Y,34,'#e2e8f0',f*.9);if(k>=1)estrella4(X,Y,34,'#f1f5f9',f*.8,T*3)}}
};
})();
