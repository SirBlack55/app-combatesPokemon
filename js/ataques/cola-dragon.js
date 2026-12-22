// Cola Dragón (dragon-tail) — como en los juegos y el anime: una enorme cola de dragón de energía, con sus escamas y su
// cresta de púas, sale del Pokémon; toma impulso hacia atrás y barre todo el frente de un latigazo que manda al rival por
// los aires (y lo cambia por otro: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.42,VIAJE=.12,GOLPE=.1,BARRE=.26,DUR=CARGA+VIAJE+BARRE+.8;
// La cola: nace en (x,y), ángulo de la base, curvatura cur (rad repartidos por la cola) y longitud L
function cola(x,y,an,cur,L,a){if(a<=0||L<4)return;const N=16,P=[];let px=x,py=y;for(let i=0;i<=N;i++){const u=i/N,b=an+cur*u*u;P.push([px,py,b,15*Math.pow(1-u,.75)+1.2]);px+=Math.cos(b)*L/N;py+=Math.sin(b)*L/N*.86}
 cx.save();cx.globalAlpha=clamp01(a);cx.lineJoin='round';const S=Math.cos(an)>=0?1:-1;
 cx.fillStyle='#67e8f9';cx.strokeStyle='#164e63';cx.lineWidth=1.5;for(let i=1;i<N;i+=2){const [qx,qy,b,w]=P[i],nx=Math.sin(b)*S,ny=-Math.cos(b)*S;cx.beginPath();cx.moveTo(qx+nx*w*.8-Math.cos(b)*7,qy+ny*w*.8-Math.sin(b)*7);cx.lineTo(qx+nx*(w*1.9+3)-Math.cos(b)*2,qy+ny*(w*1.9+3)-Math.sin(b)*2);cx.lineTo(qx+nx*w*.8+Math.cos(b)*6,qy+ny*w*.8+Math.sin(b)*6);cx.closePath();cx.fill();cx.stroke()}
 const cont=k=>{cx.beginPath();P.forEach(([qx,qy,b,w])=>cx.lineTo(qx-Math.sin(b)*w*k,qy+Math.cos(b)*w*k));for(let i=N;i>=0;i--){const [qx,qy,b,w]=P[i];cx.lineTo(qx+Math.sin(b)*w*k,qy-Math.cos(b)*w*k)}cx.closePath()};
 cont(1);cx.fillStyle='#4338ca';cx.fill();cx.strokeStyle='#1e1b4b';cx.lineWidth=3;cx.stroke();cont(.52);cx.fillStyle='#818cf8';cx.fill();
 cx.strokeStyle='rgba(30,27,75,.7)';cx.lineWidth=1.8;for(let i=1;i<N;i++){const [qx,qy,b,w]=P[i];cx.beginPath();cx.moveTo(qx-Math.sin(b)*w,qy+Math.cos(b)*w);cx.quadraticCurveTo(qx+Math.cos(b)*7,qy+Math.sin(b)*7,qx+Math.sin(b)*w,qy-Math.cos(b)*w);cx.stroke()}
 const [ex,ey,eb]=P[N];cx.translate(ex,ey);cx.rotate(eb);cx.fillStyle='#22d3ee';cx.strokeStyle='#164e63';cx.lineWidth=2;cx.beginPath();cx.moveTo(22,0);cx.lineTo(2,-13);cx.lineTo(5,0);cx.lineTo(2,13);cx.closePath();cx.fill();cx.stroke();cx.restore()}
// giro de la cola en función del tiempo desde que llega (u 0-1)
const giro=u=>lerp(-2.5,1.5,suave(u));
CUSTOM['dragon-tail']={
 mv:{cu:'dragon-tail',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cola Dragón',key:'dragon-tail',p:60,cd:3.3,c:1,r:300,u:0,tk:1,t:'dragon',cat:'phy',acc:90,sty:'whip',cu:'dragon-tail',est:'contacto'}),
 start(m,tg,p){m.sc={id:'dragon-tail',t:0,p};nuevaFx('dragon-tail',m,tg,{life:DUR,p,sc:m.sc,sg:tg.x>=m.x?1:-1})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:BARRE+.3,rebote:0,sep:58,alGolpe(tg){s.go={T0:T,tg,an:Math.atan2(tg.y-m.y,tg.x-m.x)}}});
  if(s.go){const u=clamp01((T-s.go.T0)/BARRE);m.a=s.go.an+(u<1?Math.sin(u*PI)*.5:0);m.tilt=u<1?Math.sin(u*PI)*.25*(Math.cos(s.go.an)<0?1:-1):0;m.z=u<1?Math.sin(u*PI)*14:0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){const q=e.sc.go;if(q&&q.tg&&e.ok&&!e.fin)q.tg.tilt=0;e.life=0;return}const g=e.go=e.sc.go;if(!g){if(o.sc!==e.sc)e.life=0;else if(Math.random()<.6){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*34,y:C.y+Math.sin(a)*34,vx:0,vy:-R(30,80),l:.4,c:Math.random()<.5?'#818cf8':'#22d3ee',s:R(3,5),g:1})}return}
  const d=T-g.T0,t=g.tg;if(d>=GOLPE&&!e.ok){e.ok=1;if(t&&!t.dead){const C=cen(t);e.g={x:C.x,y:C.y,gx:t.x,gy:t.y};golpe(t,o,e.p);t.flash=.14;const q=g.an+.35*e.sg;t.kx=(t.kx||0)+Math.cos(q)*430;t.ky=(t.ky||0)+Math.sin(q)*200;imp(C.x,C.y,'dragon',1.7);chispas(C.x,C.y,'#22d3ee',18,420);humo(t.x,t.y,'#a5b4fc',4,16)}shk=Math.max(shk,15)}
  if(e.ok&&t&&d<.5+GOLPE){if(!t.dead)t.tilt=Math.sin((d-GOLPE)*26)*.35*(1-(d-GOLPE)/.5)}else if(e.ok&&!e.fin){e.fin=1;if(t)t.tilt=0}},
 esuelo(e){const g=e.go;if(g){const u=(T-g.T0)/.6;if(u<1){cx.save();cx.lineCap='round';cx.globalAlpha=.55*(1-u);cx.strokeStyle='#4338ca';cx.lineWidth=16*(1-u)+2;cx.beginPath();const a0=g.an+giro(0)*e.sg,a1=g.an+giro((T-g.T0)/BARRE)*e.sg;cx.ellipse(e.o.x,e.o.y+4,92,40,0,a0,a1,e.sg<0);cx.stroke();cx.restore()}}},
 edraw(e){const o=e.o;if(o.dead)return;const C=cen(o),g=e.go,sg=e.sg;let an,cur,L=112,a=1;
  if(!g){const k=suave(e.t/CARGA);an=o.a+sg*lerp(-3.4,-2.5,k);cur=sg*lerp(1.8,-1.2,k)+Math.sin(T*9)*.12;L=112*suave(e.t/.28);a=k*1.4}
  else{const u=(T-g.T0)/BARRE,d=T-g.T0;an=g.an+giro(u)*sg;cur=-sg*(u<1?1.5*Math.sin(Math.min(1,u*1.2)*PI*.8):-.7);L=112+30*Math.sin(clamp01(u)*PI);a=clamp01(1-(d-BARRE-.05)/.3);
   if(u<1.5){cx.save();for(let i=0;i<5;i++)mediaLuna(C.x,C.y+6,an-sg*(1.05+i*.22),104+Math.sin(clamp01(u)*PI)*16,24-i*3,['#cffafe','#67e8f9','#818cf8','#6366f1','#4338ca'][i],(.75-i*.13)*clamp01(3-u*2))
    cx.restore()}}
  cola(C.x-Math.cos(o.a)*6,C.y+14,an,cur,L,a);
  if(e.g){const u=(T-g.T0-GOLPE)/.45;if(u<1){estrella4(e.g.x,e.g.y,84*(1-u*.4),'#e0e7ff',1-u,u);for(let i=0;i<2;i++){const q=suave(u*1.5-i*.2);elipse(e.g.x,e.g.y,16+q*78,i?'#22d3ee':'#818cf8',1-q,8*(1-q)+1,.8)}}}}
};
})();
