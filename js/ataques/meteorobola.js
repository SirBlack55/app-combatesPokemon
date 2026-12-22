// Meteorobola (weather-ball) — como en los juegos: el Pokémon lanza al cielo una bola que encierra el tiempo que hace: un
// sol en miniatura con Sol, una gota con mar dentro con Lluvia, una bola de nieve con Granizo o Nieve, una roca con
// Tormenta de Arena… o una nube blanca si está despejado. La bola crece allí arriba y cae en picado sobre el rival (el
// tipo y la potencia los cambia el motor). Al caer es proyectil (puede chocar).
(()=>{
const CARGA=.38,SUBE=.34,ARRIBA=.12,CAE=.3,GOLPE=CARGA+SUBE+ARRIBA+CAE,DUR=GOLPE+.95;
const PAL={normal:['#f8fafc','#cbd5e1','#64748b','#ffffff'],fire:['#fef9c3','#fb923c','#b91c1c','#fde047'],water:['#e0f2fe','#38bdf8','#1e40af','#bae6fd'],ice:['#ffffff','#a5f3fc','#0e7490','#ecfeff'],rock:['#fde68a','#d6a550','#78350f','#fef3c7']};
function bola(x,y,r,t,rot,a){if(a<=0||r<1)return;const P=PAL[t]||PAL.normal;aura(x,y,r*1.9,r*1.9,P[1],.5*a);cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 if(t==='fire')for(let i=0;i<12;i++){const an=i/12*PI*2+rot*.6,l=r*(1.45+.3*Math.sin(T*18+i*2));cx.fillStyle=i%2?P[2]:P[1];cx.beginPath();cx.moveTo(Math.cos(an-.24)*r*.9,Math.sin(an-.24)*r*.9);cx.lineTo(Math.cos(an+.1)*l,Math.sin(an+.1)*l);cx.lineTo(Math.cos(an+.24)*r*.9,Math.sin(an+.24)*r*.9);cx.fill()}
 const g=cx.createRadialGradient(-r*.35,-r*.4,r*.05,0,0,r);g.addColorStop(0,P[0]);g.addColorStop(.55,P[1]);g.addColorStop(1,P[2]);cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();
 cx.save();cx.beginPath();cx.arc(0,0,r,0,7);cx.clip();cx.lineCap='round';
 if(t==='water'){cx.fillStyle='rgba(30,64,175,.55)';cx.beginPath();cx.moveTo(-r,r);for(let i=0;i<=12;i++)cx.lineTo(-r+i/12*r*2,r*.15+Math.sin(i*1.1+T*9)*r*.13);cx.lineTo(r,r);cx.fill();cx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<4;i++){cx.beginPath();cx.arc(Math.sin(i*2.2)*r*.55,r*.8-((T*.9+i*.27)%1)*r*.7,r*.07,0,7);cx.fill()}}
 else if(t==='ice'){cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=r*.09;cx.rotate(rot*.4);for(let i=0;i<6;i++){cx.rotate(PI/3);cx.beginPath();cx.moveTo(0,0);cx.lineTo(r*.8,0);cx.moveTo(r*.45,0);cx.lineTo(r*.65,-r*.2);cx.moveTo(r*.45,0);cx.lineTo(r*.65,r*.2);cx.stroke()}}
 else{cx.rotate(rot*(t==='rock'?.5:.25));cx.strokeStyle=t==='fire'?'rgba(254,240,138,.85)':t==='rock'?'rgba(120,53,15,.6)':'rgba(255,255,255,.95)';cx.lineWidth=r*.17;for(let i=0;i<3;i++){cx.beginPath();for(let j=0;j<=16;j++){const b=j/16*PI*1.5+i*2.1,q=r*(.2+j/16*.72);cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.stroke()}}
 cx.restore();cx.strokeStyle=P[2];cx.lineWidth=1.8;cx.beginPath();cx.arc(0,0,r,0,7);cx.stroke();cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.ellipse(-r*.4,-r*.48,r*.24,r*.13,-.7,0,7);cx.fill();cx.restore()}
CUSTOM['weather-ball']={
 mv:{cu:'weather-ball',r:280},
 fallback:()=>({n:'Meteorobola',key:'weather-ball',p:50,cd:3,c:1,r:280,u:0,t:'normal',cat:'spe',acc:100,sty:'orb',fx:{k:'wb',tipo:'clima',p:50},cu:'weather-ball'}),
 start(m,tg,p){m.sc={id:'weather-ball',t:0};nuevaFx('weather-ball',m,tg,{life:DUR,p,dm:p.p,ty:p.t,x:m.x,y:m.y-60,r:1,gx:tg.x,gy:tg.y,k0:p.t==='normal'?1:1.35})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<CARGA?.3*t/CARGA:t<CARGA+.15?-.25:0;m.z=t>CARGA&&t<CARGA+.3?Math.sin((t-CARGA)/.3*PI)*14:0;return t>=CARGA+SUBE||m.dead},
 eup(e,dt){const o=e.o,t=e.tg,P=PAL[e.p.t]||PAL.normal;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA){e.life=0;return}const R0=15*e.k0,R1=36*e.k0;
  if(t&&!t.dead&&!e.ok&&e.t<GOLPE-.1){e.gx=t.x;e.gy=t.y}
  if(e.t<CARGA){const C=cen(o),k=suave(e.t/CARGA);e.x=C.x;e.y=C.y-52-k*8;e.r=R0*k;const a=R(0,7);pt({x:e.x+Math.cos(a)*46,y:e.y+Math.sin(a)*46,vx:-Math.cos(a)*150,vy:-Math.sin(a)*150,l:.3,c:P[Math.random()<.5?0:1],s:R(2,4),g:1})}
  else if(e.t<CARGA+SUBE){const u=(e.t-CARGA)/SUBE;if(e.xs==null){e.xs=e.x;e.ys=e.y}e.x=lerp(e.xs,(e.xs+e.gx)/2,u);e.y=e.ys-suave(u)*0-u*(e.ys+60);e.r=lerp(R0,R1*.8,u);for(let i=0;i<2;i++)pt({x:e.x+R(-8,8),y:e.y+10,vx:R(-20,20),vy:R(40,110),l:.4,c:P[i],s:R(3,6)})}
  else if(!e.ok){const u=clamp01((e.t-CARGA-SUBE-ARRIBA)/CAE),v=u*u,x0=e.gx-46;e.r=R1;e.x=lerp(x0,e.gx,v);e.y=lerp(-70,e.gy-30,v);if(u>0){e.bola=e.y>e.gy-150?{x:e.x,y:e.y+34}:null;for(let i=0;i<3;i++)pt({x:e.x+R(-e.r,e.r)*.7,y:e.y-e.r*.6,vx:R(-30,30)-40,vy:-R(60,200),l:R(.25,.5),c:P[i],s:R(4,8)})}
   if(e.t>=GOLPE){e.ok=1;e.bola=null;shk=Math.max(shk,14);const X=e.gx,Y=e.gy;e.y=Y-30;e.x=X;if(t&&!t.dead&&Math.hypot(t.x-X,t.y-Y)<60){golpe(t,o,e.p,e.dm);t.flash=.13}luz(X,Y,P[1],190,.55);destello(X,Y-30,P[0],50);
    const ty=e.p.t;if(ty==='fire'){rastroFuego(o,X,Y+4,X,Y+4,{w:28,dura:4.5});humo(X,Y-20,'#44403c',4,18)}else if(ty==='rock'){escombros(X,Y,'#92400e',20,360);humo(X,Y,'#d6a550',8,24)}else if(ty==='ice'){for(let i=0;i<24;i++){const a=R(0,7);pt({x:X,y:Y-26,vx:Math.cos(a)*R(120,360),vy:Math.sin(a)*R(120,300)-60,gy:460,l:R(.5,.9),c:i%2?'#a5f3fc':'#fff',s:R(3,5),sh:'d',r:a,vr:R(-8,8)})}}
    else if(ty==='water'){for(let i=0;i<30;i++){const a=R(-PI,0);pt({x:X+R(-14,14),y:Y-10,vx:Math.cos(a)*R(80,300),vy:Math.sin(a)*R(160,380),gy:720,l:R(.5,.9),c:i%3?'#38bdf8':'#e0f2fe',s:R(3,6)})}}else{humo(X,Y-14,'#f1f5f9',10,24);wind(X,Y)}}}},
 esuelo(e){const P=PAL[e.p.t]||PAL.normal;if(e.t>CARGA&&!e.ok){const u=clamp01((e.t-CARGA-SUBE)/(ARRIBA+CAE));if(u>0){sombra(e.gx,e.gy+5,14+u*30,.15+u*.3);elipse(e.gx,e.gy+5,60-u*22,P[1],.8*u,3,.42)}}
  if(e.ok){const d=e.t-GOLPE,a=clamp01((DUR-e.t)/.4);if(e.p.t==='water'){aura(e.gx,e.gy+6,76*suave(d/.2),30*suave(d/.2),'#0369a1',.6*a)}else if(e.p.t==='ice'){aura(e.gx,e.gy+6,74*suave(d/.2),30*suave(d/.2),'#cffafe',.75*a)}for(let i=0;i<2;i++){const q=clamp01(d/.6-i*.18);if(q>0&&q<1)elipse(e.gx,e.gy+5,28+suave(q)*115,i?P[1]:P[0],1-q,11*(1-q)+1,.42)}}},
 edraw(e){const P=PAL[e.p.t]||PAL.normal;if(!e.ok){if(e.t>=CARGA&&e.t<CARGA+SUBE+.02||e.t<CARGA||e.t>CARGA+SUBE+ARRIBA)bola(e.x,e.y,e.r,e.p.t,T*7,1);if(e.t>CARGA+SUBE*.7&&e.t<GOLPE){const u=(e.t-CARGA-SUBE*.7)/(GOLPE-CARGA-SUBE*.7);for(let i=0;i<2;i++)elipse(e.gx-40,8,(20+u*90)+i*24,P[1],Math.sin(u*PI)*.7,5,.25)}return}
  const u=(e.t-GOLPE)/.55;if(u>=1)return;const q=suave(u*2.6),x=e.gx,y=e.gy-30;aura(x,y,44+q*62,40+q*52,P[1],.75*(1-u));aura(x,y,26+q*34,24+q*30,P[0],.8*(1-u));
  if(e.p.t==='ice'||e.p.t==='water'||e.p.t==='rock'||e.p.t==='fire'){cx.save();cx.translate(x,e.gy+4);for(let i=0;i<9;i++){const b=lerp(-PI+.25,-.25,i/8),h=(58+(i%3)*26)*Math.sin(clamp01(u*1.4+.12)*PI)*(e.p.t==='rock'?.75:1),w=e.p.t==='ice'?8:12,ux=Math.cos(b),uy=Math.sin(b);if(h<2)continue;cx.save();cx.rotate(b);cx.globalAlpha=.92*(1-u*u);cx.fillStyle=i%2?P[1]:P[2];cx.beginPath();cx.moveTo(8,-w);if(e.p.t==='ice'||e.p.t==='rock'){cx.lineTo(h*.7,-w*.6);cx.lineTo(h,0);cx.lineTo(h*.7,w*.6)}else{cx.quadraticCurveTo(h*.6,-w*.9,h,0);cx.quadraticCurveTo(h*.6,w*.9,8,w)}cx.lineTo(8,w);cx.closePath();cx.fill();cx.fillStyle=P[0];cx.globalAlpha*=.75;cx.beginPath();cx.moveTo(8,-w*.4);cx.lineTo(h*.66,0);cx.lineTo(8,w*.4);cx.closePath();cx.fill();cx.restore()}cx.restore()}
  else for(let i=0;i<10;i++){const b=i/10*PI*2,r=24+q*70;aura(x+Math.cos(b)*r,y+10+Math.sin(b)*r*.6,24*(1-u*.4),21*(1-u*.4),i%2?'#fff':'#cbd5e1',.8*(1-u))}
  estrella4(x,y,60*(1-u*.4),P[3],1-u,u)}
};
})();
