// Tornado (gust) — como en los juegos y el anime (Pidgey): el Pokémon bate las alas y de las ráfagas nace un remolino que
// rueda por el suelo hasta el rival, arrastrando hierba y polvo, lo hace girar como una peonza y se deshace en jirones de
// aire. Proyectil (puede chocar).
(()=>{
const CARGA=.36,VEL=430,GIRA=.55,H=92,N=9;
const rad=s=>8+27*Math.pow(s,1.15);
CUSTOM['gust']={
 mv:{cu:'gust',r:260},
 fallback:()=>({n:'Tornado',key:'gust',p:40,cd:2.6,c:1,r:260,u:0,t:'flying',cat:'spe',acc:100,sty:'orb',cu:'gust'}),
 start(m,tg,p){m.sc={id:'gust',t:0};nuevaFx('gust',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y,fu:0,D:Array.from({length:12},(_,i)=>({s:R(.05,.95),f:R(0,7),v:R(9,13),r:R(1,1.4),c:i%3?'#65a30d':'#d6d3d1',z:R(2.6,4.6)}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=t<CARGA?.24*Math.sin(t/CARGA*PI*4):0;m.z=t<CARGA+.2?Math.sin(clamp01(t/(CARGA+.2))*PI)*16:0;return t>=CARGA+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.go){const d=e.t-e.go.t;e.life=GIRA+.4-d;if(t&&!t.dead&&!t.dmx){if(d<GIRA){e.x=lerp(e.x,t.x,.25);e.y=lerp(e.y,t.y,.25);t.a+=dt*26;t.z=20*Math.sin(d/GIRA*PI);t.kx*=.8;t.ky*=.8;t.freeze=Math.max(t.freeze||0,.06);e.lev=1}else if(e.lev){e.lev=0;t.z=0;humo(t.x,t.y+6,'#d6d3d1',3,11)}}return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}e.x=o.x+Math.cos(o.a)*42;e.y=o.y+Math.sin(o.a)*26;e.fu=suave((e.t-.1)/(CARGA-.1));const C=cen(o);pt({x:C.x+R(-14,14),y:C.y+R(-18,18),vx:Math.cos(o.a)*320,vy:Math.sin(o.a)*200,l:.22,c:'#fff',s:R(3,6),sh:'k',r:o.a});e.a=o.a;return}
  e.fu=1;if(t&&!t.dead)e.a=turn(e.a,Math.atan2(t.y-e.y,t.x-e.x),dt*7);e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y};
  pt({x:e.x+R(-12,12),y:e.y+5,vx:-Math.cos(e.a)*60+R(-60,60),vy:-R(20,90),gy:220,l:.45,c:['#d6d3d1','#84cc16','#e7e5e4'][Math.floor(R(0,3))],s:R(3,5)});
  if(t&&!t.dead&&Math.hypot(t.x-e.x,t.y-e.y)<24){e.bola=null;e.go={t:e.t};golpe(t,o,e.p,e.dm);t.flash=.08;shk=Math.max(shk,7);return}
  if(e.t>3||e.x<-60||e.x>AW+60||e.y<-60||e.y>AH+80)e.life=0},
 capas(e,tras){const d=e.go?e.t-e.go.t:0,f=e.go?clamp01((GIRA+.4-d)/.4):1,ex=e.go?1+.35*suave(d/GIRA)+(1-f)*.7:1,k=e.fu;if(k<=.03||f<=0)return;cx.save();cx.lineCap='round';for(let i=0;i<N;i++){const s=i/(N-1),r=Math.max(.1,rad(s)*k*ex),x=e.x+Math.sin(T*7+s*3)*6*s,y=e.y+4-s*H*k,a0=tras?PI:0;cx.globalAlpha=(tras?.45:.24)*f;cx.fillStyle=tras?'#94a3b8':'#cbd5e1';cx.beginPath();cx.ellipse(x,y,r,r*.28+4,0,a0,a0+PI);cx.fill();for(let j=0;j<2;j++){const b=(T*(17-s*5)+i*.8+j*PI)%(PI*2),b0=Math.max(a0,b),b1=Math.min(a0+PI,b+2);if(b1-b0>.08){cx.globalAlpha=(tras?.5:.95)*f;cx.strokeStyle=j?'#e0f2fe':'#fff';cx.lineWidth=1.8+s*1.8;cx.beginPath();cx.ellipse(x,y,r,r*.28,0,b0,b1);cx.stroke()}}}cx.restore();
  for(const q of e.D){const b=T*q.v+q.f,sn=Math.sin(b);if((sn<0)!==tras)continue;const r=rad(q.s)*q.r*k*ex;cx.save();cx.translate(e.x+Math.cos(b)*r,e.y+4-q.s*H*k+sn*r*.28);cx.rotate(b*2);cx.globalAlpha=f*k;cx.fillStyle=q.c;cx.beginPath();cx.ellipse(0,0,q.z*1.3,q.z*.55,0,0,7);cx.fill();cx.restore()}},
 esuelo(e){const k=e.fu*(e.go?clamp01(e.life/.4):1);if(k>0){sombra(e.x,e.y+6,26*k,.22);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=T*(13-i*2)+i*2;cx.globalAlpha=.7*k;cx.strokeStyle=i%2?'#e7e5e4':'#fff';cx.lineWidth=2.6;cx.beginPath();cx.ellipse(e.x,e.y+6,(18+i*11)*k,(8+i*4.6)*k,0,an,an+1.8);cx.stroke()}cx.restore()}this.capas(e,true)},
 edraw(e){this.capas(e,false);const o=e.o;if(e.t<CARGA+.1&&!o.dead){const C=cen(o);for(let i=0;i<3;i++){const q=(e.t*2.8+i/3)%1;mediaLuna(C.x+Math.cos(o.a)*(14+q*50),C.y+Math.sin(o.a)*(14+q*50),o.a,16+q*16,7,'#f0f9ff',(1-q)*.85)}}if(e.go){const u=(e.t-e.go.t)/.3;if(u<1)elipse(e.x,e.y-30,18+u*56,'#fff',1-u,5*(1-u)+1,.6)}}
};
})();
