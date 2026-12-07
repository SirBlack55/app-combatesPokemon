// Escaldar (scald): el Pokémon dispara un chorro de agua hirviendo: agua azul con el núcleo casi blanco y nubes de vapor
// que salen a lo largo; el rival queda envuelto en vapor y el suelo queda con un charco humeante.
// El chorro NO persigue (apunta a donde estaba el rival). Choca como rayo.
(()=>{
const DUR=1.4,CARGA=.22,LLEGA=.14,CORTA=.95;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*20,y:d.A.y+d.uy*10,d}}
CUSTOM['scald']={
 mv:{cu:'scald'},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Escaldar',key:'scald',p:80,cd:3.9,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'beam',cu:'scald'}),
 start(m,tg,p){m.sc={id:'scald',t:0};nuevaFx('scald',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:.06;return s.t>=CORTA+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}
  if(e.t>=CARGA)fijaRayo(e);const B=boca(e),d=B.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){pt({x:B.x+R(-8,8),y:B.y+R(-8,8),vx:R(-30,30),vy:-R(40,90),l:.5,c:'#f1f5f9',s:R(4,7)});return}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);
   if(Math.random()<.7){const s=R(.1,k);pt({x:lerp(B.x,d.B.x,s),y:lerp(B.y,d.B.y,s),vx:R(-30,30),vy:-R(40,100),l:R(.6,1),c:'#e2e8f0',s:R(6,11),sw:30})}
   if(Math.random()<.6)pt({x:lerp(B.x,d.B.x,R(0,k)),y:lerp(B.y,d.B.y,R(0,k)),vx:d.ux*R(60,160),vy:d.uy*R(60,160)+R(-40,40),gy:500,l:.4,c:'#bae6fd',s:R(2,4),g:1});
   if(!e.ok&&rayoToca(e,B,k,t,32)){e.ok=1;golpe(t,o,e.p);shk=Math.max(shk,5)}
   if(e.ok&&rayoToca(e,B,k,t,40)){const C=cen(t);for(let i=0;i<2;i++)pt({x:C.x+R(-20,20),y:C.y+R(-10,20),vx:R(-60,60),vy:-R(60,140),l:R(.7,1.1),c:'#f1f5f9',s:R(7,12)});if(Math.random()<.5)pt({x:C.x,y:C.y,vx:R(-160,160),vy:-R(60,240),gy:700,l:.5,c:'#e0f2fe',s:R(2,4),g:1})}}
  else if(!e.fin){e.fin=1;if(e.ok&&!t.dead){const C=cen(t);imp(C.x,C.y,'water',1.1);humo(C.x,C.y-20,'#e2e8f0',6,20)}
   if(!e.cho&&e.ap)nuevaFx('_charcoV',o,null,{deco:true,life:6,x:e.ap.x,y:e.ap.y})}},
 edraw(e){const t=e.tg;if(!t)return;const B=boca(e),d=B.d;
  if(e.t<CARGA){const k=e.t/CARGA;aura(B.x,B.y,8+k*18,8+k*18,'#38bdf8',.8);glow(B.x,B.y,5+k*10,'#fff',1);return}
  if(e.t<CORTA+.15){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.15,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);
   rayoCapas(B.x,B.y,X,Y,[[22,'#0369a1',.5],[15,'#0ea5e9',.85],[8,'#bae6fd',.95],[3,'#fff',1,'lighter']],f,.1);
   cx.save();cx.globalAlpha=.7*f;cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.beginPath();for(let i=0;i<=30;i++){const s=i/30*k,w=Math.sin(s*d.L/10-T*30)*5;cx.lineTo(lerp(B.x,d.B.x,s)+d.nx*w,lerp(B.y,d.B.y,s)+d.ny*w)}cx.stroke();cx.restore();
   if(k>=1)for(let i=0;i<5;i++){const a=R(-1,1)+Math.atan2(-d.uy,-d.ux);cx.save();cx.globalAlpha=.8*f;cx.fillStyle='#e0f2fe';cx.beginPath();cx.arc(X+Math.cos(a)*R(6,20),Y+Math.sin(a)*R(6,20),R(2,4),0,7);cx.fill();cx.restore()}}}
};
// Charco humeante (decoración): agua que se evapora con volutas de vapor
CUSTOM['_charcoV']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=6-e.t;if(Math.random()<.12*clamp01(e.life/3))pt({x:e.x+R(-24,24),y:e.y+R(-4,8),vx:R(-6,6),vy:-R(20,40),l:R(1,1.6),c:'#f1f5f9',s:R(5,9),sw:20})},
 esuelo(e){const a=Math.min(1,e.t/.2)*clamp01(e.life/1.5);cx.globalAlpha=.5*a;cx.drawImage(humoSpr('#0284c7'),e.x-40,e.y-14,80,28);cx.globalAlpha=.7*a;cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(e.x,e.y+1,30,10,0,0,7);cx.stroke();
  cx.globalAlpha=.6*a;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(e.x-8,e.y-2,8,2.5,0,0,7);cx.fill()},
 edraw(){}};
})();
