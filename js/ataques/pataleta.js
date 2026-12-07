// Pataleta (stomping-tantrum) — como en los juegos: el Pokémon, rabioso, patalea con fuerza tres veces (marca de enfado,
// polvo en cada pisotón); cada pisotón agrieta el suelo un poco más hacia el rival y al final la tierra revienta bajo
// sus pies en un géiser de tierra y piedras.
(()=>{
const PISA=[.18,.38,.58],SALTA=.78,DUR=1.7,N=14;
function grieta(e,k,a){if(a<=0||k<=0)return;const n=Math.max(1,Math.round(N*k));cx.save();cx.lineCap='round';cx.lineJoin='round';
 for(const [lw,c,al,dy] of [[7,'rgba(41,28,15,.85)',1,0],[2,'#d6a550',.9,-2]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
  for(let i=0;i<=n;i++){const P=e.gr[i];cx.lineTo(P.x,P.y+dy)}cx.stroke()}
 cx.restore()}
CUSTOM['stomping-tantrum']={
 mv:{cu:'stomping-tantrum',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Pataleta',key:'stomping-tantrum',p:75,cd:3.8,c:1,r:260,u:0,tk:0,t:'ground',cat:'phy',acc:100,sty:'quake',cu:'stomping-tantrum',est:'distancia'}),
 start(m,tg,p){m.sc={id:'stomping-tantrum',t:0};const x0=m.x,y0=m.y+4,x1=tg.x,y1=tg.y+4,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,sem=R(0,9);
  nuevaFx('stomping-tantrum',m,tg,{life:DUR,p,x0,y0,x1,y1,n:0,gr:Array.from({length:N+1},(_,i)=>{const u=i/N,q=i&&i<N?Math.sin(i*2.3+sem)*9+R(-3,3):0;return{x:x0+dx*u-dy/L*q,y:y0+dy*u+dx/L*q*.5}})})},
 run(m,dt,s){const t=s.t;let z=0,q=0;for(const p of PISA){const d=t-(p-.12);if(d>0&&d<.12)z=Math.sin(d/.12*PI)*15;const d2=t-p;if(d2>=0&&d2<.1)q=.45*(1-d2/.1)}
  m.z=z;m.sqz=q;m.tilt=t<.7?Math.sin(t*30)*.12:0;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);return t>=.86||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  if(e.n<PISA.length&&e.t>=PISA[e.n]){e.n++;shk=Math.max(shk,4+e.n*2);humo(e.x0,e.y0+2,'#a8a29e',3,12);escombros(e.x0,e.y0,'#78716c',6,200)}
  if(e.t>=SALTA&&!e.ok){e.ok=1;const x=t&&!t.dead?t.x:e.x1,y=t&&!t.dead?t.y+4:e.y1;e.ex=x;e.ey=y;shk=Math.max(shk,12);
   if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y+16,'ground',1.4)}
   escombros(x,y,'#78716c',16,380);humo(x,y,'#a8a29e',6,18);
   for(let i=0;i<18;i++)pt({x:x+R(-18,18),y:y-R(0,10),vx:R(-90,90),vy:-R(250,480),gy:1000,l:R(.5,.9),c:['#78716c','#a16207','#d6a550'][i%3],s:R(3,7),sh:i%2?'r':undefined,r:R(0,6),vr:R(-8,8)})}},
 esuelo(e){const k=e.n?clamp01((e.t-PISA[0])/(SALTA-PISA[0])):0,a=e.t<1.1?1:clamp01(1-(e.t-1.1)/.5);grieta(e,k,a);
  PISA.forEach(p=>{const u=(e.t-p)/.4;if(u>0&&u<1)elipse(e.x0,e.y0,16+u*60,'#a16207',(1-u)*.8,5*(1-u)+1)});
  if(e.ok){const u=clamp01((e.t-SALTA)/.6);elipse(e.ex,e.ey,20+u*50,'#78350f',(1-u)*.8,8*(1-u)+1);sombra(e.ex,e.ey,30*(1-u*.5),.35*(1-u))}},
 edraw(e){const o=e.o,C=cen(o);
  // marca de enfado mientras patalea
  if(e.t<.72){const p=1+.2*Math.sin(T*34);cx.save();cx.translate(C.x+16,C.y-36);cx.scale(p,p);cx.lineCap='round';
   for(const [lw,c] of [[5.5,'#fff'],[3,'#e11d48']]){cx.strokeStyle=c;cx.lineWidth=lw;for(let i=0;i<4;i++){cx.save();cx.rotate(i*PI/2);cx.beginPath();cx.moveTo(3,-9);cx.quadraticCurveTo(3,-3,9,-3);cx.stroke();cx.restore()}}cx.restore()}
  // géiser de tierra bajo el rival
  if(e.ok){const u=(e.t-SALTA)/.45;if(u<1){const h=Math.sin(u*PI)*80;cx.save();cx.globalAlpha=1-u*u;
    for(let i=-2;i<=2;i++){const w=14-Math.abs(i)*3,hh=h*(1-Math.abs(i)*.2);const G=cx.createLinearGradient(0,e.ey-hh,0,e.ey);G.addColorStop(0,'#d6a550');G.addColorStop(1,'#78350f');cx.fillStyle=G;
     cx.beginPath();cx.moveTo(e.ex+i*11-w,e.ey);cx.lineTo(e.ex+i*11-w*.3,e.ey-hh);cx.lineTo(e.ex+i*11+w*.3,e.ey-hh-6);cx.lineTo(e.ex+i*11+w,e.ey);cx.closePath();cx.fill()}cx.restore()}}}
};
})();
