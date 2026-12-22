// Látigo Cepa (vine-whip) — como en los juegos: del cuerpo del Pokémon salen dos lianas verdes que se estiran hasta el
// rival y le dan dos latigazos cruzados con un chasquido, soltando hojas; luego se recogen. Golpe a distancia sin
// moverse del sitio.
(()=>{
const SALE=.22,LATIGO=.14,DUR=1.4;
function liana(x0,y0,x1,y1,curva,a){if(a<=0)return;const mx=(x0+x1)/2+curva.x,my=(y0+y1)/2+curva.y;cx.save();cx.globalAlpha=clamp01(a);cx.lineCap='round';
 for(const [lw,c] of [[8,'#14532d'],[5,'#16a34a'],[1.6,'#86efac']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(mx,my,x1,y1);cx.stroke()}
 for(let i=1;i<4;i++){const q=i/4,x=(1-q)*(1-q)*x0+2*(1-q)*q*mx+q*q*x1,y=(1-q)*(1-q)*y0+2*(1-q)*q*my+q*q*y1;cx.fillStyle='#22c55e';cx.beginPath();cx.ellipse(x,y-4,5,2.5,i,0,7);cx.fill()}cx.restore()}
CUSTOM['vine-whip']={
 mv:{cu:'vine-whip',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Látigo Cepa',key:'vine-whip',p:45,cd:2.6,c:1,r:260,u:0,tk:0,t:'leaf',cat:'phy',acc:100,sty:'slash',cu:'vine-whip',est:'distancia'}),
 start(m,tg,p){m.sc={id:'vine-whip',t:0};nuevaFx('vine-whip',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<SALE?.15:0;return s.t>=SALE+LATIGO*2+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  [0,1].forEach(i=>{const tt=SALE+LATIGO*(i+1);if(e.t>=tt&&!e['c'+i]){e['c'+i]=1;shk=Math.max(shk,6);imp(e.cx,e.cy,'leaf',.9);for(let j=0;j<5;j++){const a=R(0,7);pt({x:e.cx,y:e.cy,vx:Math.cos(a)*R(60,180),vy:Math.sin(a)*R(60,180)-40,gy:200,l:.7,c:'#4ade80',s:R(3,5),sh:'l',r:a,vr:R(-8,8)})}if(!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1}}})},
 edraw(e){if(e.ox==null||e.cx==null)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox),nx=-Math.sin(an),ny=Math.cos(an),D=Math.hypot(e.cx-e.ox,e.cy-e.oy);
  [0,1].forEach(i=>{const sg=i?1:-1,t0=SALE+LATIGO*i,ret=SALE+LATIGO*2+.15;let k,cu;
   if(e.t<SALE)k=e.t/SALE*.5;else if(e.t<ret)k=e.t<t0?.5+.5*clamp01((e.t-SALE)/LATIGO):1;else k=clamp01(1-(e.t-ret)/.3);if(k<=0)return;
   const sw=e.t<t0?1:e.t<t0+LATIGO?1-2*clamp01((e.t-t0)/LATIGO):-1;cu={x:nx*sg*60*sw,y:ny*sg*60*sw-30};
   const x0=e.ox+nx*sg*12,y0=e.oy+ny*sg*6,x1=lerp(x0,e.cx+nx*sg*10*sw,k),y1=lerp(y0,e.cy+ny*sg*10*sw,k);liana(x0,y0,x1,y1,{x:cu.x*k,y:cu.y*k},1);
   if(e['c'+i]){const u=(e.t-t0-LATIGO)/.3;if(u>=0&&u<1)estrella4(e.cx,e.cy,36*(1-u),'#dcfce7',1-u,u+i)}})}
};
})();
