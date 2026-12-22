// Ácido (acid) — como en los juegos: el Pokémon escupe un chorro de ácido morado que cae sobre el rival en arco, gota tras
// gota; al tocarlo salpica, le chorrea por el cuerpo y forma a sus pies un charco burbujeante que humea y corroe el suelo
// (puede bajar la Def. Esp. y en 2v2 da a los dos rivales: lo pone el motor). El chorro es proyectil (puede chocar).
(()=>{
const CARGA=.26,VUELO=.42,N=24,CAD=.014,FIN=CARGA+VUELO+N*CAD,DUR=FIN+1.7;
function gota(x,y,r,an,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle='#581c87';cx.beginPath();cx.ellipse(0,0,r*1.45+1.5,r+1.5,0,0,7);cx.fill();const g=cx.createRadialGradient(-r*.2,-r*.3,1,0,0,r*1.3);g.addColorStop(0,'#f0abfc');g.addColorStop(.5,'#a855f7');g.addColorStop(1,'#7e22ce');cx.fillStyle=g;cx.beginPath();cx.ellipse(0,0,r*1.45,r,0,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(r*.35,-r*.4,r*.36,r*.18,0,0,7);cx.fill();cx.restore()}
function pos(g,e,u){const h=62+g.h;return{x:lerp(g.x0,e.X+g.dx,u),y:lerp(g.y0,e.Y+g.dy,u)-Math.sin(u*PI)*h}}
CUSTOM['acid']={
 mv:{cu:'acid'},
 fallback:()=>({n:'Ácido',key:'acid',p:40,cd:2.6,c:1,r:230,u:0,t:'poison',cat:'spe',acc:100,sty:'orb',cu:'acid'}),
 start(m,tg,p){m.sc={id:'acid',t:0};const C=cen(tg);nuevaFx('acid',m,tg,{life:DUR,p,dm:p.p,X:C.x,Y:C.y,sx:tg.x,sy:tg.y,G:Array.from({length:N},(_,i)=>({d:i*CAD,dx:R(-15,15),dy:R(-14,20),h:R(-6,6),r:R(5,9.5)*(i<2||i>N-3?.7:1)})),
  ch:Array.from({length:6},(_,i)=>({x:-15+i*6+R(-3,3),y:R(-22,-2)+Math.abs(i-2.5)*4,l:R(10,36),d:R(0,.35)})),bu:Array.from({length:9},()=>({x:R(-.8,.8),y:R(-.6,.6),f:R(0,1),r:R(2.5,5)}))})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<CARGA?-.2*t/CARGA:t<CARGA+N*CAD?.28+.05*Math.sin(t*70):0;m.tilt=t<CARGA?-.12*Math.sign(Math.cos(m.a)||1):0;return t>=CARGA+N*CAD+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA){e.life=0;return}
  if(t&&!t.dead&&e.t<CARGA+VUELO*.5){const C=cen(t);e.X=C.x;e.Y=C.y;e.sx=t.x;e.sy=t.y}
  let pri=null;for(const g of e.G){if(e.t<CARGA+g.d)continue;if(g.x0==null){if(o.dead){g.f=1;continue}const A=cen(o);g.x0=A.x+Math.cos(o.a)*20;g.y0=A.y-6}if(g.f)continue;const u=(e.t-CARGA-g.d)/VUELO,P=pos(g,e,Math.min(1,u));g.an=g.x!=null?Math.atan2(P.y-g.y,P.x-g.x):0;g.x=P.x;g.y=P.y;if(!pri)pri=g;
   if(u>=1){g.f=1;for(let i=0;i<3;i++){const a=R(-PI,0);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(50,150),vy:Math.sin(a)*R(60,170),gy:480,l:.5,c:i?'#a855f7':'#e879f9',s:R(2.5,5)})}
    const C=t&&!t.dead?cen(t):null;if(C&&Math.hypot(C.x-e.X,C.y-e.Y)<44){if(!e.ok){e.ok=1;e.T0=e.t;golpe(t,o,e.p,e.dm);shk=Math.max(shk,6)}else t.flash=.03}else if(!e.ok&&e.T0==null)e.T0=e.t}}
  e.bola=pri&&!e.ok?{x:pri.x,y:pri.y+34}:null;if(e.t>FIN+.1)e.deco=true;
  if(e.T0!=null&&e.life>.5&&Math.random()<.25)pt({x:e.sx+R(-34,34),y:e.sy+R(-6,10),vx:R(-8,8),vy:-R(25,55),l:R(.6,1),c:Math.random()<.5?'#d8b4fe':'#a3a3a3',s:R(4,7)})},
 esuelo(e){for(const g of e.G)if(g.x!=null&&!g.f){const u=(e.t-CARGA-g.d)/VUELO;sombra(g.x,lerp(e.o.y,e.sy,u)+4,6,.16)}
  if(e.T0==null)return;const k=suave((e.t-e.T0)/.4),a=clamp01(e.life/.6),w=46*k,h=18*k,x=e.sx,y=e.sy+6;if(k<=0)return;cx.save();
  const mancha=(q,c,al)=>{cx.globalAlpha=al*a;cx.fillStyle=c;cx.beginPath();for(let i=0;i<=48;i++){const an=i/48*PI*2,z=1+.07*Math.sin(an*3+1)+.05*Math.sin(an*7+T*2);cx.lineTo(x+Math.cos(an)*w*z*q,y+Math.sin(an)*h*z*q)}cx.closePath();cx.fill()};
  mancha(1.16,'#2e1065',.75);mancha(1,'#7e22ce',.95);mancha(.72,'#a855f7',.8);
  for(const b of e.bu){const q=(T*1.3+b.f)%1,r=b.r*Math.min(1,q*1.6)*k;cx.globalAlpha=a*(q>.9?(1-q)*10:1);cx.fillStyle='#e9d5ff';cx.strokeStyle='#581c87';cx.lineWidth=1.2;cx.beginPath();cx.arc(x+b.x*w*.85,y+b.y*h*.85-r*.4,r,0,7);cx.fill();cx.stroke()}cx.restore()},
 edraw(e){const o=e.o,t=e.tg;if(e.t<CARGA&&!o.dead){const k=e.t/CARGA,A=cen(o);gota(A.x+Math.cos(o.a)*20,A.y-6,10*k,o.a,k)}
  for(const g of e.G)if(g.x!=null&&!g.f)gota(g.x,g.y,g.r,g.an||0,1);
  if(e.ok&&t&&!t.dead&&e.t<e.T0+1.2){const C=cen(t),u=e.t-e.T0;cx.save();cx.lineCap='round';for(const c of e.ch){const q=clamp01((u-c.d)/.6),a=clamp01((1.2-u)/.3);if(q<=0)continue;cx.globalAlpha=a*.95;const x=C.x+c.x,y0=C.y+c.y+q*q*16,y1=C.y+c.y+c.l*suave(q*1.4)+q*q*16;for(const [lw,col] of [[7,'#581c87'],[4.6,'#a855f7']]){cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x,y0);cx.lineTo(x,y1);cx.stroke()}cx.fillStyle='#f5d0fe';cx.beginPath();cx.arc(x-.8,y1-.6,1.5,0,7);cx.fill()}cx.restore()}}
};
})();
