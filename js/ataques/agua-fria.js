// Agua Fría (chilling-water) — como en Escarlata y Púrpura: el Pokémon lanza sobre el rival un chorro de agua helada que
// cae como un cubo: el agua azul clara le cae por encima con salpicaduras, copos y vaho frío, y el rival tirita
// (baja su Ataque: las flechas salen solas). Deja un charco.
(()=>{
const CARGA=.22,VIAJE=.35,DUR=1.8;
CUSTOM['chilling-water']={
 mv:{cu:'chilling-water'},
 fallback:()=>({n:'Agua Fría',key:'chilling-water',p:50,cd:3,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'orb',cu:'chilling-water'}),
 start(m,tg,p){m.sc={id:'chilling-water',t:0};nuevaFx('chilling-water',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.2:0;return s.t>=CARGA+VIAJE||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y;e.gx=t.x;e.gy=t.y}
  if(e.cx==null){e.life=0;return}
  if(!e.ok&&e.t>CARGA){const A=cen(o),u=R(0,(e.t-CARGA)/VIAJE);pt({x:lerp(A.x,e.cx,u),y:lerp(A.y-8,e.cy-60,u)-Math.sin(u*PI)*50,vx:R(-20,20),vy:R(0,40),l:.3,c:Math.random()<.5?'#7dd3fc':'#e0f2fe',s:R(3,5)})}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.1;imp(e.cx,e.cy,'water',1.2)}
   for(let i=0;i<22;i++){const a=R(PI*1.05,PI*1.95),v=R(120,280);pt({x:e.cx+R(-20,20),y:e.cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:700,l:R(.4,.7),c:i%3?'#38bdf8':'#e0f2fe',s:R(3,5)})}
   CUSTOM['_charcoV']&&nuevaFx('_charcoV',o,null,{deco:true,life:6,x:e.gx,y:e.gy+6})}
  if(e.ok&&!t.dead){const k=e.t-CARGA-VIAJE;if(k<.8)t.x+=Math.sin(e.t*70)*.7*(1-k/.8)}},
 edraw(e){const o=e.o;if(e.t<CARGA||e.cx==null)return;
  if(!e.ok){const A=cen(o),u=(e.t-CARGA)/VIAJE;cx.save();cx.lineCap='round';for(const [lw,c] of [[18,'rgba(56,189,248,.4)'],[10,'#7dd3fc'],[4,'#f0f9ff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
    for(let i=0;i<=14;i++){const q=i/14*u,x=lerp(A.x,e.cx,q),y=lerp(A.y-8,e.cy-60,q)-Math.sin(q*PI)*50;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}cx.restore();glow(e.cx,e.cy-60,10*u,'#bae6fd',.8);return}
  const d=e.t-CARGA-VIAJE;
  if(d<.35){const u=d/.35;cx.save();cx.globalAlpha=1-u;const g=cx.createLinearGradient(0,e.cy-70,0,e.cy+30);g.addColorStop(0,'rgba(224,242,254,.9)');g.addColorStop(1,'rgba(56,189,248,.7)');cx.fillStyle=g;
   cx.beginPath();cx.moveTo(e.cx-18-u*20,e.cy-70+u*40);cx.quadraticCurveTo(e.cx,e.cy-80+u*40,e.cx+18+u*20,e.cy-70+u*40);cx.lineTo(e.cx+34+u*20,e.cy+26);cx.quadraticCurveTo(e.cx,e.cy+36,e.cx-34-u*20,e.cy+26);cx.closePath();cx.fill();cx.restore()}
  if(d<1.2){const u=d/1.2;aura(e.cx,e.cy,40,44,'#bae6fd',.4*(1-u));for(let i=0;i<5;i++){const q=(d*.9+i/5)%1;estrella4(e.cx+Math.sin(i*2.3)*28,e.cy-30+q*50,5,'#fff',(1-u)*(1-q),T*2+i)}
   for(let i=0;i<3;i++){const q=(d*1.2+i/3)%1;cx.save();cx.globalAlpha=.4*(1-u)*(1-q);cx.fillStyle='#f0f9ff';cx.beginPath();cx.ellipse(e.cx+(i-1)*16,e.cy-30-q*30,8+q*8,5+q*4,0,0,7);cx.fill();cx.restore()}}}
};
})();
