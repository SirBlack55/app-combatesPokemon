// Lanzamiento (fling) — como en los juegos: el Pokémon echa el brazo atrás y lanza con todas sus fuerzas el objeto que
// lleva (una bolsita dibujada); sale girando en arco con un brillo, deja rayas de velocidad y se estrella contra el
// rival con un golpe seco. Proyectil (puede chocar).
(()=>{
const CARGA=.3,VEL=520;
function bolsa(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);
{cx.fillStyle='#a16207';cx.strokeStyle='#422006';cx.lineWidth=2;cx.beginPath();cx.moveTo(-s*.8,-s*.3);cx.quadraticCurveTo(-s,s,0,s);cx.quadraticCurveTo(s,s,s*.8,-s*.3);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='#ca8a04';cx.beginPath();cx.ellipse(0,-s*.45,s*.5,s*.25,0,0,7);cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.ellipse(-s*.35,s*.2,s*.15,s*.35,.3,0,7);cx.fill()}
 cx.restore()}
CUSTOM['fling']={
 mv:{cu:'fling',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Lanzamiento',key:'fling',p:50,cd:3.5,c:1,r:260,u:0,t:'dark',cat:'phy',acc:100,sty:'orb',cu:'fling'}),
 start(m,tg,p){m.sc={id:'fling',t:0};nuevaFx('fling',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y,z:40})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.tilt=s.t<CARGA?-.35*s.t/CARGA:s.t<CARGA+.1?.35:0;m.sqz=s.t>CARGA&&s.t<CARGA+.1?.25:0;return s.t>=CARGA+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.boom!=null){e.boom+=dt;e.life=.5-e.boom;return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}e.x=o.x-Math.cos(o.a)*14;e.y=o.y;e.z=52;return}
  if(e.D==null){const tx=t?t.x:e.x+100,ty=t?t.y:e.y;e.D=Math.hypot(tx-e.x,ty-e.y)||1;e.vx=(tx-e.x)/e.D*VEL;e.vy=(ty-e.y)/e.D*VEL;e.rec=0;shk=Math.max(shk,3)}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.rec+=VEL*dt;const u=clamp01(e.rec/e.D);e.z=40+Math.sin(u*PI)*50;e.bola={x:e.x,y:e.y};
  if(t&&!t.dead&&(u>=1||Math.hypot(t.x-e.x,t.y-e.y)<18)){e.bola=null;e.boom=0;golpe(t,o,e.p,e.dm);t.flash=.1;const C=cen(t);imp(C.x,C.y,'dark',1.2);shk=Math.max(shk,9);destello(C.x,C.y,'#fff',44);e.bx=C.x;e.by=C.y;
   for(let i=0;i<10;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(120,260),vy:Math.sin(a)*R(120,260),l:.3,c:'#fff',s:R(3,5),sh:'k',r:a})}}
  else if(u>=1)e.life=0},
 esuelo(e){if(e.t>=CARGA&&e.boom==null)sombra(e.x,e.y+4,10,.3)},
 edraw(e){if(e.t<CARGA)return;
  if(e.boom!=null){const u=e.boom/.5;estrella4(e.bx,e.by,50*(1-u*.4),'#fff',1-u,u);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fde047';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<8;i++){const b=i/8*PI*2,r0=18+u*14,r1=r0+14;cx.beginPath();cx.moveTo(e.bx+Math.cos(b)*r0,e.by+Math.sin(b)*r0);cx.lineTo(e.bx+Math.cos(b)*r1,e.by+Math.sin(b)*r1);cx.stroke()}cx.restore();return}
  const y=e.y-e.z,an=Math.atan2(e.vy,e.vx);cx.save();cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2;cx.lineCap='round';for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(e.x-Math.cos(an)*14-Math.sin(an)*i*7,y-Math.sin(an)*14+Math.cos(an)*i*7);cx.lineTo(e.x-Math.cos(an)*40-Math.sin(an)*i*7,y-Math.sin(an)*40+Math.cos(an)*i*7);cx.stroke()}cx.restore();
  glow(e.x,y,18,'#fef9c3',.5);bolsa(e.x,y,15,T*14,1)}
};
})();
