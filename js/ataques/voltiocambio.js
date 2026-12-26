// Voltiocambio (volt-switch) — como en los juegos: el Pokémon concentra su electricidad en una esfera, la lanza contra el
// rival y, tras la descarga, el rayo da media vuelta y regresa a por él en un arco: lo envuelve en luz y se lo lleva del
// campo para que entre otro (el cambio lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.4,VEL=720,VUELVE=.3,TRAS=VUELVE+.5;
function bola(x,y,r,a){if(r<1||a<=0)return;aura(x,y,r*2.4,r*2.4,'#ca8a04',.5*a);aura(x,y,r*1.5,r*1.5,'#facc15',.95*a);cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle='#fffbeb';cx.strokeStyle='#ca8a04';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r*.78,0,7);cx.fill();cx.stroke();cx.lineCap='round';cx.strokeStyle='#38bdf8';cx.lineWidth=2.4;for(let i=0;i<2;i++){cx.beginPath();cx.ellipse(x,y,r*1.4,r*.5,T*7+i*PI/2,0,4.6);cx.stroke()}cx.restore();for(let i=0;i<3;i++){const b=R(0,7);relampago(x+Math.cos(b)*r*.6,y+Math.sin(b)*r*.6,x+Math.cos(b)*r*2.1,y+Math.sin(b)*r*2.1,{n:4,amp:6,w:1.6,c:'#facc15',a})}}
CUSTOM['volt-switch']={
 mv:{cu:'volt-switch',r:280,c:1},
 fallback:()=>({n:'Voltiocambio',key:'volt-switch',p:70,cd:3.6,c:1,r:280,u:0,t:'elec',cat:'spe',acc:100,sty:'orb',cu:'volt-switch'}),
 start(m,tg,p){m.sc={id:'volt-switch',t:0};nuevaFx('volt-switch',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y-34,a:m.a,ox:m.x,oy:m.y})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);if(t<CARGA)m.x+=Math.sin(t*105)*.7;m.sqz=t<CARGA?.25*t/CARGA:t<CARGA+.12?-.25:0;return t>=CARGA+.2||m.dead},
 punto(e,u){const g=e.go,dx=e.ox-g.x,dy=e.oy-34-g.y,L=Math.hypot(dx,dy)||1,s=dx<0?1:-1,q=Math.sin(u*PI)*Math.min(110,L*.45);return{x:g.x+dx*u-dy/L*q*s,y:g.y+dy*u+dx/L*q*s}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(!e.go&&o.dead){e.life=0;return}if(!o.dead){e.ox=o.x;e.oy=o.y}
  if(e.go){const g=e.go,d=e.t-g.t;e.life=TRAS-d;if(d<VUELVE){const P=this.punto(e,suave(d/VUELVE));e.x=P.x;e.y=P.y;for(let i=0;i<2;i++)pt({x:P.x+R(-6,6),y:P.y+R(-6,6),vx:R(-60,60),vy:R(-60,60),l:.3,c:i?'#38bdf8':'#fde047',s:3,sh:'v',g:1})}else if(!g.v){g.v=1;shk=Math.max(shk,8);destello(e.ox,e.oy-34,'#fef9c3',56);luz(e.ox,e.oy,'#facc15',170,.6);chispas(e.ox,e.oy-34,'#fde047',18,340)}return}
  if(e.t<CARGA){const C=cen(o);e.x=C.x+Math.cos(o.a)*28;e.y=C.y+Math.sin(o.a)*14;e.a=o.a;const a=R(0,7);pt({x:e.x+Math.cos(a)*56,y:e.y+Math.sin(a)*50,vx:-Math.cos(a)*230,vy:-Math.sin(a)*205,l:.23,c:Math.random()<.6?'#fde047':'#7dd3fc',s:3,sh:'v',g:1});return}
  if(!e.sa){e.sa=1;shk=Math.max(shk,6);if(t)e.a=Math.atan2(cen(t).y-e.y,cen(t).x-e.x)}if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*6)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};estela(e,e.x,e.y,'#facc15',17);
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<30){e.bola=null;e.go={t:e.t,x:C.x,y:C.y,gx:t.x,gy:t.y};t.flash=.12;shk=Math.max(shk,11);chispas(C.x,C.y,'#fde047',16,380);luz(t.x,t.y,'#facc15',170,.5);golpe(t,o,e.p,e.dm);return}}
  if(e.t>3||e.x<-60||e.x>AW+60||e.y<-90||e.y>AH+60)e.life=0},
 esuelo(e){if(e.t<CARGA){const k=e.t/CARGA;aura(e.ox,e.oy+5,54*k,23*k,'#ca8a04',.55*k)}else if(!e.go)sombra(e.x,e.y+38,11,.2);else{const d=e.t-e.go.t,u=d/.4;if(u<1)elipse(e.go.gx,e.go.gy+5,18+suave(u)*74,'#fde047',1-u,6*(1-u)+1,.42);if(d>VUELVE){const v=(d-VUELVE)/.45;if(v<1){aura(e.ox,e.oy+6,60,26,'#ca8a04',.7*(1-v));elipse(e.ox,e.oy+5,20+suave(v)*70,'#7dd3fc',1-v,6*(1-v)+1,.42)}}}},
 edraw(e){if(!e.go){bola(e.x,e.y,14*(e.t<CARGA?suave(e.t/CARGA):1),1);return}const g=e.go,d=e.t-g.t;
  if(d<.32){const u=d/.32;for(let i=0;i<6;i++){const b=i/6*PI*2+.3;relampago(g.x,g.y,g.x+Math.cos(b)*(38+u*48),g.y+Math.sin(b)*(34+u*42),{n:5,amp:11,w:2.5,c:i%2?'#38bdf8':'#facc15',a:1-u})}aura(g.x,g.y,42,40,'#eab308',.55*(1-u))}
  if(d<VUELVE+.25){const k=suave(clamp01(d/VUELVE)),a=clamp01((VUELVE+.25-d)/.25),N=22;cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [w,c,al] of [[15,'#ca8a04',.4],[7,'#facc15',.95],[2.4,'#fffbeb',1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=N;i++){const u=i/N*k,P=this.punto(e,u),z=i&&i<N?R(-5,5):0;cx.lineTo(P.x+z,P.y+z)}cx.stroke()}cx.restore();if(d<VUELVE)bola(e.x,e.y,13,1)}
  if(d>=VUELVE){const u=(d-VUELVE)/.5;if(u<1){const y=e.oy-34;cx.save();for(const [w,c,al] of [[46,'#ca8a04',.45],[30,'#facc15',.75],[13,'#fffbeb',1]]){cx.globalAlpha=al*(1-u);cx.fillStyle=c;const q=w*(1-u*.8);cx.fillRect(e.ox-q/2,e.oy-190,q,198)}cx.restore();for(let i=0;i<3;i++)relampago(e.ox+R(-16,16),e.oy-180,e.ox+R(-20,20),e.oy+4,{n:9,amp:13,w:2.2,c:i?'#facc15':'#38bdf8',a:1-u});elipse(e.ox,y,24+suave(u*1.5)*50,'#fde047',1-u,6*(1-u)+1,1)}}}
};
})();
