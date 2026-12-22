// Llave Giro (circle-throw) — como en Blanco y Negro: el Pokémon agarra al rival, lo hace girar a su alrededor cada vez
// más rápido, levantando un remolino de viento, y lo suelta por los aires: sale volando, dibuja un arco y se estrella
// contra el suelo (y sale otro en su lugar: lo pone el motor). A un Pokémon dinamaxizado no puede levantarlo: solo le da
// el golpe. Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.13,GIRA=.78,VUELA=.36,DUR=CARGA+VIAJE+GIRA+VUELA+.8,VUELTAS=2.5;
const lx=x=>Math.max(LIM.x0,Math.min(LIM.x1,x)),ly=y=>Math.max(LIM.y0,Math.min(LIM.y1,y));
CUSTOM['circle-throw']={
 mv:{cu:'circle-throw',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Llave Giro',key:'circle-throw',p:60,cd:3.3,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:90,sty:'hit',cu:'circle-throw',est:'contacto'}),
 start(m,tg,p){m.sc={id:'circle-throw',t:0,p};nuevaFx('circle-throw',m,tg,{life:DUR,p,sc:m.sc,H:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:GIRA+.25,rebote:0,sep:36,alGolpe(tg){s.ag={T0:T,tg,a0:Math.atan2(tg.y-m.y,tg.x-m.x),sg:tg.x>=m.x?1:-1,cx:m.x,cy:m.y,x0:tg.x,y0:tg.y,no:!!tg.dmx};tg.flash=.05;humo(m.x,m.y,'#d6d3d1',3,12)}});
  if(s.ag){const d=T-s.ag.T0;if(d<GIRA&&!s.ag.no){m.a=s.ag.an==null?s.ag.a0:s.ag.an;m.tilt=Math.sin(d*30)*.06;m.x=s.ag.cx;m.y=s.ag.cy;m.kx=m.ky=0;m.sqz=.15}else m.tilt=0}return r},
 // posición del rival mientras gira
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const A=e.A=e.sc.ag;if(!A){if(o.dead||o.sc!==e.sc)e.life=0;return}const t=A.tg,d=T-A.T0;
  const suelta=()=>{if(t){t.z=0;t.tilt=0}};if(!t||(t.dead&&!e.ok)){suelta();e.life=0;return}
  if((o.dead||(o.sc!==e.sc&&d<GIRA))&&!e.la&&!e.ok){suelta();e.life=0;return}
  if(A.no){if(!e.ok){e.ok=1;e.g={x:t.x,y:t.y,T0:T};golpe(t,o,e.p);shk=Math.max(shk,10)}return}
  if(d<GIRA){const u=d/GIRA,an=A.an=A.a0+A.sg*VUELTAS*PI*2*Math.pow(u,1.7),r=lerp(36,62,suave(u*2));t.x=lx(A.cx+Math.cos(an)*r);t.y=ly(A.cy+Math.sin(an)*r*.52);t.z=lerp(0,29,suave(u*2));t.tilt=Math.cos(an)*1.35;t.kx=t.ky=0;t.freeze=Math.max(t.freeze||0,.1);
   e.H.push({x:t.x,y:t.y-30-t.z});if(e.H.length>11)e.H.shift();shk=Math.max(shk,u*4);if(Math.random()<.3+u*.5){const a=R(0,7);pt({x:A.cx+Math.cos(a)*70,y:A.cy+Math.sin(a)*32,vx:-Math.sin(a)*180*A.sg,vy:Math.cos(a)*80*A.sg-30,l:.4,c:'#e7e5e4',s:R(3,6)})}return}
  if(!e.la){e.la={T0:T,x0:t.x,y0:t.y};const b=A.a0,q=Math.cos(b)>=0?1:-1;let X=lx(A.cx+Math.cos(b)*190),Y=ly(A.cy+Math.sin(b)*110);if(Math.abs(X-A.cx)<70&&Math.abs(Y-A.cy)<60)X=lx(A.cx-q*150);e.la.x1=X;e.la.y1=Y;e.H=[];const C=cen(t);destello(C.x,C.y,'#fff',50);onda(A.cx,A.cy-30,'#fdba74',100)}
  const L=e.la,v=(T-L.T0)/VUELA;if(v<1){t.x=lerp(L.x0,L.x1,v);t.y=lerp(L.y0,L.y1,v);t.z=29*(1-v)+Math.sin(v*PI)*74;t.tilt=A.sg*v*PI*3;t.kx=t.ky=0;t.freeze=Math.max(t.freeze||0,.1);e.H.push({x:t.x,y:t.y-30-t.z});if(e.H.length>9)e.H.shift();return}
  if(!e.ok){e.ok=1;t.z=0;t.tilt=0;t.x=L.x1;t.y=L.y1;e.g={x:t.x,y:t.y,T0:T};golpe(t,o,e.p);t.flash=.14;shk=Math.max(shk,16);escombros(t.x,t.y,'#78716c',12,300);humo(t.x,t.y,'#d6d3d1',7,20)}if(e.H.length)e.H.shift()},
 esuelo(e){const A=e.A;if(!A)return;const d=T-A.T0;if(!A.no&&d<GIRA+.25){const k=clamp01(d/.3)*clamp01((GIRA+.25-d)/.25);cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const an=A.sg*T*(9+i)+i*1.6;cx.globalAlpha=k*(.75-i*.12);cx.strokeStyle=i%2?'#fdba74':'#fafaf9';cx.lineWidth=5-i*.8;cx.beginPath();cx.ellipse(A.cx,A.cy+4,38+i*14,17+i*6.5,0,an,an+2);cx.stroke()}cx.restore()}
  const g=e.g;if(g){const u=(T-g.T0)/.8;if(u<1){cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#292524';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<7;i++){const an=i/7*PI*2+.3;cx.beginPath();cx.moveTo(g.x+Math.cos(an)*8,g.y+4+Math.sin(an)*3);cx.lineTo(g.x+Math.cos(an+.15)*30,g.y+4+Math.sin(an+.15)*12);cx.lineTo(g.x+Math.cos(an)*52,g.y+4+Math.sin(an)*21);cx.stroke()}cx.restore();for(let i=0;i<2;i++){const q=suave(u*1.8-i*.2);elipse(g.x,g.y+4,22+q*96,i?'#a8a29e':'#fed7aa',1-q,9*(1-q)+1,.42)}}}},
 edraw(e){const A=e.A;if(!A)return;const d=T-A.T0,H=e.H,n=H.length;if(n>2){cx.save();cx.lineCap='round';cx.lineJoin='round';for(const [w,c,al] of [[34,'#c2410c',.38],[20,'#fdba74',.55],[7,'#fff',.8]])for(let i=1;i<n;i++){const u=i/n;cx.globalAlpha=al*u;cx.strokeStyle=c;cx.lineWidth=w*u;cx.beginPath();cx.moveTo(H[i-1].x,H[i-1].y);cx.lineTo(H[i].x,H[i].y);cx.stroke()}cx.restore()}
  if(!A.no&&d<GIRA){const u=d/GIRA;cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const h=i*17,an=A.sg*T*(13-i)+i*1.3,r=46+i*7;cx.globalAlpha=.55*u*(1-i*.12);cx.strokeStyle=i%2?'#fff':'#e7e5e4';cx.lineWidth=3.4;cx.beginPath();cx.ellipse(A.cx,A.cy-h,r,r*.36,0,an,an+1.7);cx.stroke()}cx.restore()}
  const g=e.g;if(g){const u=(T-g.T0)/.45;if(u<1){estrella4(g.x,g.y-14,90*(1-u*.4),'#fff',1-u,u);estrella5(g.x,g.y-14,46*(1-u*.3),'#fb923c',1-u,u*2)}}}
};
})();
