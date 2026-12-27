// Día de Pago (pay-day) — como en los juegos y el anime (Meowth, Persian): el Pokémon lanza al aire un puñado de monedas de oro, las hace girar delante de él y las dispara como
// metralla; al dar suena la caja, ¡chin, chin!, y las monedas ruedan por el suelo un buen rato, brillando. Las monedas son proyectil.
(()=>{
const LANZA=.44,VEL=620,FIN=.95;
function moneda(x,y,r,f,a){if(a<=0||r<1)return;const k=Math.cos(f);cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.scale(Math.max(.16,Math.abs(k)),1);cx.fillStyle='#78350f';cx.beginPath();cx.arc(0,0,r+1.8,0,7);cx.fill();cx.fillStyle='#fbbf24';cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.strokeStyle='#b45309';cx.lineWidth=Math.max(1,r*.17);cx.beginPath();cx.arc(0,0,r*.68,0,7);cx.stroke();cx.fillStyle='#fef3c7';cx.beginPath();cx.roundRect(-r*.16,-r*.42,r*.32,r*.84,r*.1);cx.fill();cx.beginPath();cx.ellipse(-r*.45,-r*.45,r*.2,r*.12,-.7,0,7);cx.fill();cx.restore()}
CUSTOM['pay-day']={
 mv:{cu:'pay-day',r:300,c:1,tk:0,est:'distancia'},
 fallback:()=>({n:'Día de Pago',key:'pay-day',p:40,cd:2.6,c:1,r:300,u:0,t:'normal',cat:'phy',acc:100,sty:'orb',cu:'pay-day',est:'distancia'}),
 start(m,tg,p){m.sc={id:'pay-day',t:0};const d=dirA(m,tg);nuevaFx('pay-day',m,tg,{life:4,p,dm:p.p,x:d.A.x+d.ux*34,y:d.A.y+d.uy*17,a:Math.atan2(d.uy,d.ux),M:Array.from({length:13},(_,i)=>({b:i*2.4,q:Math.sqrt(i/13),r:R(7,10),f:R(0,7),v:R(12,22),d:R(0,46)}))})},
 run(m,dt,s){const t=s.t,sg=Math.cos(m.a)<0?-1:1;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t<LANZA?-sg*.18*suave(t/LANZA):sg*.24*clamp01(1-(t-LANZA)/.18);const f=t>=LANZA+.18||m.dead;if(f)m.tilt=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.g!=null){e.g+=dt;e.life=FIN-e.g;return}if(e.t<LANZA){if(o.dead||!t){e.life=0;return}const d=dirA(o,t);e.x=d.A.x+d.ux*36;e.y=d.A.y+d.uy*18;e.a=Math.atan2(d.uy,d.ux);if(Math.random()<.5)pt({x:e.x+R(-26,26),y:e.y+R(-26,26),vx:0,vy:-R(20,60),l:.4,c:'#fef08a',s:R(3,5),sh:'s',g:1});return}
  if(!e.s){e.s=1;shk=Math.max(shk,5);destello(e.x,e.y,'#fef9c3',48);onda(e.x,e.y,'#fbbf24',84)}if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3.5)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};pt({x:e.x+R(-16,16),y:e.y+R(-16,16),vx:-Math.cos(e.a)*60,vy:R(-30,30),l:.35,c:Math.random()<.5?'#fde047':'#fff',s:R(3,4.5),sh:'s',g:1});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<24){e.bola=null;e.g=0;e.gx=t.x;e.gy=t.y;golpe(t,o,e.p,e.dm);t.flash=.09;hs=Math.max(hs,.04);shk=Math.max(shk,11);destello(C.x,C.y,'#fef9c3',66);onda(C.x,C.y,'#fbbf24',115);luz(t.x,t.y,'#fde047',150,.5);txt.push({x:C.x,y:C.y-58,s:'¡Chin, chin!',c:'#fef08a',l:.8,sm:1});nuevaFx('_monedas',o,null,{deco:true,life:7,dura:7,x:t.x,y:t.y,z0:34,K:e.M.map((m,i)=>{const b=i/13*PI*2+R(-.2,.2),r=R(34,96);return{x:Math.cos(b)*r,y:Math.sin(b)*r*.45+8,h:R(30,86),d:R(.45,.75),r:m.r,f:m.f,v:m.v}})})}}
  if(e.x<-40||e.x>AW+40||e.y<-60||e.y>AH+40)e.life=0},
 esuelo(e){const o=e.o;if(e.g==null){if(e.t<LANZA&&!o.dead)aura(o.x,o.y+6,54*suave(e.t/.2),24*suave(e.t/.2),'#78350f',.6);else if(e.t>=LANZA)aura(e.x,e.y+42,30,12,'#78350f',.5);return}const u=e.g/.45;if(u<1)elipse(e.gx,e.gy+6,18+suave(u)*88,'#fef08a',1-u,8*(1-u)+1,.42)},
 edraw(e){const o=e.o;if(e.g==null){if(e.t<LANZA){if(o.dead)return;for(const m of e.M){const u=clamp01((e.t-m.q*.12)/.3),b=m.b+T*5,R1=26*m.q;moneda(lerp(o.x,e.x+Math.cos(b)*R1,suave(u)),lerp(o.y-20,e.y+Math.sin(b)*R1,suave(u))-Math.sin(u*PI)*44,m.r*clamp01(u*3),T*m.v+m.f,u>0?1:0)}return}aura(e.x,e.y,40,32,'#f59e0b',.5);const c=Math.cos(e.a),s=Math.sin(e.a);for(const m of e.M){const w=Math.sin(m.b*3)*17*m.q,z=m.d-14,x=e.x-c*z-s*w,y=e.y-s*z+c*w;cx.save();cx.globalAlpha=.5;cx.strokeStyle='#fde047';cx.lineWidth=m.r*.8;cx.lineCap='round';cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-c*26,y-s*26);cx.stroke();cx.restore();moneda(x,y,m.r,T*m.v+m.f,1)}return}const u=e.g/.35;if(u<1)estrella4(e.gx,e.gy-34,78*(1-u*.4),'#fef9c3',1-u,.3)}
};
// Las monedas que caen y se quedan un rato en el suelo (decoración)
CUSTOM['_monedas']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=e.dura-e.t},
 esuelo(e){const a=clamp01(e.life/.8);e.K.forEach((k,i)=>{const u=e.t/k.d;if(u<1)return;const v=clamp01((u-1)/.6),x=e.x+k.x*(1+.12*v),y=e.y+k.y;cx.save();cx.globalAlpha=.3*a;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y+3,k.r,k.r*.4,0,0,7);cx.fill();cx.restore();cx.save();cx.translate(x,y-(1-v)*k.r*.6*Math.abs(Math.cos(e.t*14)));cx.scale(1,lerp(1,.5,v));moneda(0,0,k.r,(1-v)*e.t*k.v,a);cx.restore();const b=Math.sin(T*2.2+i*1.9);if(b>.9)estrella4(x+k.r*.3,y-3,13*(b-.9)*10,'#fff',a,0)})},
 edraw(e){for(const k of e.K){const u=e.t/k.d;if(u>=1)continue;moneda(e.x+k.x*u,lerp(e.y-e.z0,e.y+k.y,u)-Math.sin(u*PI)*k.h,k.r,e.t*k.v+k.f,1)}}
};
})();
