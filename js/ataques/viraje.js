// Viraje (flip-turn) — como en los juegos: el Pokémon se lanza cabalgando una ola, da una voltereta de nadador justo
// delante del rival y le planta la patada con un chapuzón enorme; el impulso lo manda de vuelta dentro de la misma
// corriente, que dibuja la curva del viraje, y se va para que entre otro (el cambio lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.26,VIAJE=.24,DUR=CARGA+VIAJE+1.05,VUELVE=.36;
function chorro(P,w,a){if(P.length<2||a<=0)return;cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [k,c,al] of [[1.5,'#075985',.55],[1,'#0ea5e9',.85],[.55,'#7dd3fc',.95],[.16,'#fff',1]]){cx.strokeStyle=c;for(let i=1;i<P.length;i++){cx.globalAlpha=clamp01(al*a);cx.lineWidth=Math.max(.5,w*k*(.25+.75*i/P.length));cx.beginPath();cx.moveTo(P[i-1][0],P[i-1][1]);cx.lineTo(P[i][0],P[i][1]);cx.stroke()}}cx.restore()}
CUSTOM['flip-turn']={
 mv:{cu:'flip-turn',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Viraje',key:'flip-turn',p:60,cd:3.3,c:1,r:300,u:0,tk:1,t:'water',cat:'phy',acc:100,sty:'hit',cu:'flip-turn',est:'contacto'}),
 start(m,tg,p){m.sc={id:'flip-turn',t:0,p};nuevaFx('flip-turn',m,tg,{life:DUR,p,sc:m.sc,H:[],sg:tg.x>=m.x?1:-1,x0:m.x,y0:m.y})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:VUELVE+.06,rebote:0,sqz:.4,sep:32,
   alGolpe(tg){m.z=0;m.tilt=0;const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,an:Math.atan2(tg.y-m.y,tg.x-m.x),mx:m.x,my:m.y};tg.flash=.12;shk=Math.max(shk,12);destello(C.x,C.y,'#e0f2fe',44);luz(tg.x,tg.y,'#38bdf8',170,.5);for(let i=0;i<28;i++){const a=R(-PI,0);pt({x:C.x,y:C.y+16,vx:Math.cos(a)*R(80,300),vy:Math.sin(a)*R(140,360),gy:720,l:R(.45,.85),c:i%3?'#38bdf8':'#fff',s:R(3,6)})}golpe(tg,m,s.p)}});
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.z=10+Math.sin(u*PI)*20;m.tilt=(Math.cos(m.a)<0?-1:1)*(u<.5?.25:.25+(u-.5)*2*PI*2)}
  else if(s.go&&!m.dead){const v=clamp01((T-s.go.T0)/VUELVE),q=suave(v),P=curva(s.go,s.x0,s.y0,q);m.x=P.x;m.y=Math.max(LIM.y0,Math.min(LIM.y1,P.y));m.kx=m.ky=0;m.z=Math.sin(v*PI)*14;m.tilt=0;if(r)m.z=0}
  if(r){m.z=0;m.tilt=0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(!g&&(o.dead||o.sc!==e.sc)){e.life=0;return}if(!g){e.x0=e.sc.x0==null?o.x:e.sc.x0;e.y0=e.sc.y0==null?o.y:e.sc.y0}
  if(o.embiste){const C=cen(o);e.H.push([C.x-Math.cos(o.a)*12,C.y+26]);for(let i=0;i<2;i++)pt({x:C.x+R(-14,14),y:o.y-R(0,14),vx:-Math.cos(o.a)*R(40,140),vy:-R(30,130),gy:420,l:.45,c:i?'#e0f2fe':'#38bdf8',s:R(3,5.5)})}
  else if(e.t<CARGA&&Math.random()<.7)pt({x:o.x+R(-34,34),y:o.y+R(-2,10),vx:R(-20,20),vy:-R(40,120),gy:300,l:.4,c:Math.random()<.5?'#7dd3fc':'#0ea5e9',s:R(3,5)});
  if(g){const v=(T-g.T0)/VUELVE;if(v<1){const P=curva(g,e.x0,e.y0,suave(v));pt({x:P.x+R(-8,8),y:P.y-24+R(-8,8),vx:R(-40,40),vy:-R(20,80),gy:360,l:.45,c:'#bae6fd',s:R(3,5)})}else if(!e.fi){e.fi=1;for(let i=0;i<12;i++){const a=R(-PI,0);pt({x:e.x0,y:e.y0,vx:Math.cos(a)*R(50,170),vy:Math.sin(a)*R(80,200),gy:560,l:.55,c:i%2?'#38bdf8':'#fff',s:R(3,5)})}}}},
 esuelo(e){const o=e.o,g=e.go;if(e.t<CARGA&&!o.dead){const k=e.t/CARGA;aura(o.x,o.y+6,56*k,24*k,'#0369a1',.6*k);for(let i=0;i<2;i++){const q=(e.t*3+i*.5)%1;elipse(o.x,o.y+6,12+q*46,'#bae6fd',(1-q)*k,3*(1-q)+1,.42)}}
  if(g){const d=T-g.T0,a=clamp01((DUR-e.t)/.5);aura(g.gx,g.gy+6,58*suave(d/.15),25*suave(d/.15),'#0369a1',.55*a);for(let i=0;i<2;i++){const q=clamp01(d/.5-i*.18);if(q>0&&q<1)elipse(g.gx,g.gy+5,20+suave(q)*88,i?'#7dd3fc':'#fff',1-q,7*(1-q)+1,.42)}}},
 edraw(e){const o=e.o,g=e.go;
  if(o.embiste){chorro(e.H,30,1);const C=cen(o),x=C.x+Math.cos(o.a)*8,y=o.y+6,s=e.sg;cx.save();cx.translate(x,y);cx.scale(s,1);cx.globalAlpha=.88;cx.fillStyle='#0284c8';cx.beginPath();cx.moveTo(-52,0);cx.quadraticCurveTo(-22,-12,-2,-40);cx.quadraticCurveTo(16,-58,36,-40);cx.quadraticCurveTo(20,-42,20,-26);cx.quadraticCurveTo(22,-8,34,0);cx.closePath();cx.fill();cx.fillStyle='#38bdf8';cx.beginPath();cx.moveTo(-34,0);cx.quadraticCurveTo(-8,-12,4,-32);cx.quadraticCurveTo(12,-14,24,0);cx.closePath();cx.fill();cx.strokeStyle='#f0f9ff';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-4,-39);cx.quadraticCurveTo(16,-58,36,-40);cx.stroke();cx.restore()}
  if(g){const d=T-g.T0,k=suave(clamp01(d/VUELVE)),a=clamp01(1-(d-VUELVE*.8)/.4);if(e.H.length>1)chorro(e.H,28,clamp01(1-d/.35));if(a>0&&k>.02){const P=[],n=20;for(let i=0;i<=n;i++){const q=curva(g,e.x0,e.y0,i/n*k);P.push([q.x+Math.sin(i*.9+T*16)*2,q.y-22+Math.cos(i*.8+T*14)*2.5])}chorro(P,25,a)}
   const u=d/.42;if(u<1){cx.save();cx.translate(g.x,g.gy+3);for(let i=0;i<9;i++){const b=lerp(-PI+.25,-.25,i/8),h=(52+(i%2)*34)*Math.sin(clamp01(u*1.1+.1)*PI);if(h<3)continue;cx.save();cx.rotate(b);cx.globalAlpha=.9*(1-u*.7);cx.fillStyle=i%2?'#7dd3fc':'#0284c8';cx.beginPath();cx.moveTo(10,-10);cx.quadraticCurveTo(10+h*.7,-8,10+h,0);cx.quadraticCurveTo(10+h*.7,8,10,10);cx.closePath();cx.fill();cx.restore()}cx.restore();for(let i=0;i<3;i++)mediaLuna(g.x,g.y,g.an-.3,30+u*30+i*7,14-i*4,['#0284c8','#7dd3fc','#fff'][i],(1-u)*.9);estrella4(g.x,g.y,46*(1-u*.4),'#e0f2fe',1-u,u)}}}
};
// Curva de vuelta (la U del nadador): del punto del golpe al de salida
function curva(g,x0,y0,u){const dx=x0-g.mx,dy=y0-g.my,L=Math.hypot(dx,dy)||1,s=(g.my>AH/2?-1:1)*(dx<0?-1:1),q=Math.sin(u*PI)*Math.min(70,L*.35);return{x:g.mx+dx*u-dy/L*q*s,y:g.my+dy*u+dx/L*q*s}}
})();
