// Esporagodón (cotton-spore) — como en los juegos: el Pokémon se sacude y suelta una nube de bolas de algodón que flotan
// despacio hasta el rival, meciéndose en el aire; se le pegan una a una por todo el cuerpo, se hinchan y lo dejan
// hecho una pelota mullida que apenas puede moverse (en 2v2, a los dos rivales). La bajada de Velocidad la enseñan las
// flechas automáticas de _fx.js.
(()=>{
const DUR=2.1,SALE=.25,VIAJE=.62,SUELTA=1.7,N=11;
function algodon(x,y,r,rot,a){if(a<=0||r<=.5)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);
 cx.fillStyle='#475569';for(let i=0;i<6;i++){const an=i/6*PI*2;cx.beginPath();cx.arc(Math.cos(an)*r*.58,Math.sin(an)*r*.58,r*.52+1.3,0,7);cx.fill()}
 cx.fillStyle='#b6c2d1';for(let i=0;i<6;i++){const an=i/6*PI*2;cx.beginPath();cx.arc(Math.cos(an)*r*.58,Math.sin(an)*r*.58,r*.52,0,7);cx.fill()}
 cx.rotate(-rot);cx.fillStyle='#e8edf3';cx.beginPath();cx.arc(-r*.12,-r*.14,r*.74,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(-r*.28,-r*.34,r*.4,0,7);cx.fill();
 cx.strokeStyle='#8496ab';cx.lineWidth=1.4;cx.beginPath();cx.arc(r*.1,r*.12,r*.36,.2,2.2);cx.stroke();cx.restore()}
// dónde se pega cada bola (cubren el cuerpo de abajo arriba)
const SITIOS=Array.from({length:N},(_,i)=>{const f=i<4?0:i<8?1:2,k=[4,4,3][f],j=i-[0,4,8][f];return{dx:(j-(k-1)/2)*[15,14,13][f],dy:[24,6,-14][f]+(j%2?4:-2),r:[12,13,11][f]}});
CUSTOM['cotton-spore']={
 mv:{cu:'cotton-spore',r:320},
 fallback:()=>({n:'Esporagodón',key:'cotton-spore',p:0,cd:12,c:1,r:320,u:0,t:'leaf',cat:'sta',ef:{o:{spe:-2},d:'Rival: −2 Velocidad'},acc:100,cu:'cotton-spore'}),
 visual(m,tg){m.sc={id:'cotton-spore',t:0};const L=(typeof dob==='function'&&dob()&&typeof rivalesDe==='function')?rivalesDe(m):[tg];
  for(const t of L.filter(Boolean))nuevaFx('cotton-spore',m,t,{life:DUR,B:SITIOS.map((s,i)=>({...s,d:i*.028,w:R(-34,34),f:R(0,7),g:R(-3,3)}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<SALE?.3*t/SALE:t<SALE+.3?-.15*Math.cos((t-SALE)*20):0;m.tilt=t>SALE&&t<SALE+.35?Math.sin(t*46)*.16:0;return t>=SALE+.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<SALE)){e.life=0;return}
  if(e.t>=SALE&&!e.sal){e.sal=1;const A=cen(o);for(let i=0;i<16;i++){const a=R(0,7);pt({x:A.x,y:A.y,vx:Math.cos(a)*R(40,130),vy:Math.sin(a)*R(30,90)-20,gy:20,sw:140,l:R(.7,1.2),c:'#fff',s:R(2,4)})}}
  for(const b of e.B)if(e.t>=SALE+b.d+VIAJE&&!b.p){b.p=T;const C=cen(t);pt({x:C.x+b.dx,y:C.y+b.dy,vx:R(-60,60),vy:R(-70,0),gy:40,sw:120,l:.8,c:'#f8fafc',s:3})}
  if(e.t>=SUELTA&&!e.fin){e.fin=1;const C=cen(t);for(const b of e.B)for(let i=0;i<2;i++)pt({x:C.x+b.dx,y:C.y+b.dy,vx:b.dx*4+R(-30,30),vy:b.dy*2-R(20,60),gy:50,sw:160,l:R(.6,1),c:i?'#fff':'#e2e8f0',s:R(3,6)})}},
 esuelo(e){const t=e.tg;if(!t)return;for(const b of e.B){const u=(e.t-SALE-b.d)/VIAJE;if(u>0&&u<1)sombra(lerp(e.o.x,t.x,u),lerp(e.o.y,t.y,u)+6,7,.13)}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t);
  if(e.t<SALE){const k=e.t/SALE;for(let i=0;i<7;i++){const an=i/7*PI*2+.4;algodon(A.x+Math.cos(an)*25*k,A.y+6+Math.sin(an)*25*k,9*k,an,k)}return}
  const fin=e.t<SUELTA?1:clamp01(1-(e.t-SUELTA)/.25),ex=e.t<SUELTA?1:1+(e.t-SUELTA)*2;
  for(const b of e.B){const u=(e.t-SALE-b.d)/VIAJE;if(u<=0)continue;
   if(u<1){const v=suave(u),x=lerp(A.x,C.x+b.dx,v)+Math.sin(u*PI*2+b.f)*10*(1-u),y=lerp(A.y,C.y+b.dy,v)+Math.sin(u*PI)*(b.w-26);algodon(x,y,(6+u*4),b.g*u*2+b.f,1)}
   else{const q=clamp01((T-(b.p||T))/.3),hin=q<1?1+Math.sin(q*PI)*.45:1+.04*Math.sin(T*5+b.f);algodon(C.x+b.dx*ex,C.y+b.dy*ex,b.r*hin*lerp(.75,1,q),b.f,fin)}}}
};
})();
