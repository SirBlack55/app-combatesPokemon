// Roca Veloz (accelerock) — como en los juegos y el anime (Lycanroc): unas piedras se levantan a su alrededor, se pegan a él y sale disparado
// dejando una ristra de rocas en el aire; al chocar saltan todas en pedazos. Es un ataque con prioridad. Choca como embestida.
(()=>{
const CARGA=.2,VIAJE=.14,DUR=1.25;
CUSTOM['accelerock']={
 mv:{cu:'accelerock',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Roca Veloz',key:'accelerock',p:40,cd:2.6,c:1,r:300,u:0,tk:1,pr:1,t:'rock',cat:'phy',acc:100,sty:'hit',cu:'accelerock',est:'contacto'}),
 start(m,tg,p){m.sc={id:'accelerock',t:0,p};nuevaFx('accelerock',m,tg,{life:DUR,p,sc:m.sc,x0:m.x,y0:m.y,R:Array.from({length:7},(_,i)=>({a:i/7*PI*2,s:R(7,12),i,h:R(10,60)})),L:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.26,rebote:.8,sqz:.36,sep:28,alGolpe(tg){const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,an:Math.atan2(tg.y-s.y0,tg.x-s.x0)};golpe(tg,m,s.p);tg.flash=.09;shk=Math.max(shk,10)}});if(m.embiste){m.z=6;m.tilt=(Math.cos(m.a)<0?-1:1)*.36}else{m.z=0;m.tilt=0}return r},
 eup(e,dt){const o=e.o,g=e.go=e.sc.go;e.t+=dt;e.life=DUR-e.t;if(!g&&(o.dead||o.sc!==e.sc)){e.life=0;return}if(e.t<CARGA){e.x0=o.x;e.y0=o.y;if(Math.random()<.6)pt({x:o.x+R(-34,34),y:o.y+R(0,8),vx:R(-10,10),vy:-R(60,140),l:.3,c:'#a8a29e',s:R(2,4),sh:'d',r:R(0,7)});return}
  if(!e.sa){e.sa=1;humo(e.x0,e.y0+6,'#b8a58a',8,14);escombros(e.x0,e.y0+4,'#78716c',6,190)}if(!g){const u=clamp01((e.t-CARGA)/VIAJE);while(e.L.length<=u*7)e.L.push({x:o.x+R(-6,6),y:o.y-R(12,54),s:R(8,14),r:R(0,7),i:e.L.length,t0:e.t,vx:-Math.cos(o.a)*R(10,50)});for(let i=0;i<2;i++)pt({x:o.x+R(-10,10),y:o.y-R(4,54),vx:-Math.cos(o.a)*R(80,220),vy:R(-30,30),l:.3,c:i?'#e7d5b1':'#a8a29e',s:3.4,sh:'k',r:o.a})}
  else if(!e.ok){e.ok=1;destello(g.x,g.y,'#fff7e0',56);onda(g.x,g.y,'#d6b98a',90);escombros(g.gx,g.gy,'#78716c',12,300);for(let i=0;i<20;i++){const a=g.an+R(-1.5,1.5);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(120,360),vy:Math.sin(a)*R(110,300)-70,gy:560,l:R(.4,.8),c:['#a8a29e','#d6b98a','#57534e'][i%3],s:R(4,8),sh:'d',r:a,vr:R(-9,9)})}}
  for(const q of e.L){const d=e.t-q.t0;if(d>.1){q.vy=(q.vy||0)+900*dt;q.y+=q.vy*dt;q.x+=q.vx*dt;const s=e.y0+(q.sy||0)+4;if(q.y>s){q.y=s;q.vy*=-.35;q.vx*=.5}}}},
 esuelo(e){const g=e.go,v=clamp01((DUR-e.t)/.4);if(e.t<CARGA&&!e.o.dead){const k=e.t/CARGA;aura(e.x0,e.y0+6,54*k,24*k,'#57432a',.7);elipse(e.x0,e.y0+6,20+k*32,'#d6b98a',k,3,.42)}else if(e.sa){const x1=g?g.gx:e.o.x,y1=g?g.gy:e.o.y;cx.save();cx.lineCap='round';cx.globalAlpha=.5*v;cx.strokeStyle='#6b5a42';cx.lineWidth=9;cx.beginPath();cx.moveTo(e.x0,e.y0+6);cx.lineTo(x1,y1+6);cx.stroke();cx.restore()}if(g){const d=(T-g.T0)/.42;if(d<1)for(let i=0;i<2;i++)elipse(g.gx,g.gy+6,16+suave(d)*(76+i*30),i?'#a8a29e':'#fff7e0',1-d,7*(1-d)+1,.42)}},
 edraw(e){const o=e.o,g=e.go;if(e.t<CARGA&&!o.dead){const k=suave(e.t/CARGA);for(const q of e.R){const b=q.a+e.t*14,r=lerp(58,24,k*k);roca(o.x+Math.cos(b)*r,o.y-lerp(0,q.h,k)+Math.sin(b)*r*.35,q.s*(.4+.6*k),b*2,q.i,1)}return}
  const v=clamp01((DUR-e.t)/.35);if(e.sa&&e.t<CARGA+VIAJE+.22){const f=clamp01((CARGA+VIAJE+.22-e.t)/.22),x1=g?g.x:o.x,y1=g?g.y:o.y-34;cx.save();cx.lineCap='round';for(const [w,c,a] of [[30,'#7c5c36',.45],[17,'#d6b98a',.75],[6,'#fff7e0',1]]){for(let i=1;i<=10;i++){cx.globalAlpha=a*f*(i/10);cx.strokeStyle=c;cx.lineWidth=w*i/10*f+.5;cx.beginPath();cx.moveTo(lerp(e.x0,x1,(i-1)/10),lerp(e.y0-34,y1,(i-1)/10));cx.lineTo(lerp(e.x0,x1,i/10),lerp(e.y0-34,y1,i/10));cx.stroke()}}cx.restore()}
  for(const q of e.L)roca(q.x,q.y,q.s,q.r+(e.t-q.t0)*7,q.i,v);if(o.embiste&&!o.dead){const C=cen(o);for(const q of e.R){const b=q.a+T*20;roca(C.x+Math.cos(o.a)*14+Math.cos(b)*20,C.y+Math.sin(b)*26,q.s,b,q.i,1)}}
  if(g){const u=(T-g.T0)/.3;if(u<1){estrella4(g.x,g.y,66*(1-u*.4),'#fff7e0',1-u,g.an);for(let i=0;i<7;i++){const b=g.an+(i-3)*.42,r=16+suave(u)*70;roca(g.x+Math.cos(b)*r,g.y+Math.sin(b)*r*.8,13*(1-u*.5),b+u*8,i,1-u*u)}}}}
};
})();
