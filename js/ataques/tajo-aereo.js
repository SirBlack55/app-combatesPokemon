// Tajo Aéreo (air-slash): el Pokémon agita el aire y lanza tres cuchillas de viento en forma de media luna, rápidas y
// translúcidas, que se clavan en el rival dejando cortes en cruz y ráfagas. Cada cuchilla puede chocar como proyectil.
(()=>{
const N=3,VEL=640,SEP=.11,CARGA=.16;
CUSTOM['air-slash']={
 mv:{cu:'air-slash',est:'distancia'},
 fallback:()=>({n:'Tajo Aéreo',key:'air-slash',p:75,cd:3.7,c:1,r:260,u:0,t:'flying',cat:'spe',acc:95,sty:'orb',cu:'air-slash'}),
 start(m,tg,p){m.sc={id:'air-slash',t:0};const d=dirA(m,tg),a0=Math.atan2(d.uy,d.ux);
  for(let i=0;i<N;i++)nuevaFx('air-slash',m,tg,{life:3,p,dm:p.p/N,f:i==0,i,x:d.A.x+d.ux*24,y:d.A.y+d.uy*12,a:a0+(i-1)*.16,t:-(CARGA+i*SEP),gir:(i%2?1:-1)*.35})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);const q=(s.t%SEP)/SEP;m.sqz=s.t<CARGA+N*SEP?.25*Math.sin(q*PI):0;
  if(s.t<CARGA&&Math.random()<.6)wind(m.x+R(-20,20),m.y-40);return s.t>=CARGA+N*SEP+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.hit!=null){e.hit+=dt;e.life=.45-e.hit;return}
  if(e.t<0){if(o.dead)e.life=0;else{const d=dirA(o,t);e.x=d.A.x+d.ux*24;e.y=d.A.y+d.uy*12}return}
  if(!e.sal){e.sal=1;ring(e.x,e.y,'#e0f2fe',34,.25,3)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*3)}
  e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};
  pt({x:e.x-Math.cos(e.a)*10+R(-8,8),y:e.y-Math.sin(e.a)*10+R(-8,8),vx:-Math.cos(e.a)*80,vy:-Math.sin(e.a)*80,l:.2,c:'#e0f2fe',s:R(3,5),sh:'k',r:e.a});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<22){e.bola=null;e.hit=0;e.cx=C.x;e.cy=C.y;golpe(t,o,e.p,e.dm,e.f);
   imp(C.x,C.y,'flying',.9);shk=Math.max(shk,4+e.i*2);for(let i=0;i<8;i++){const a=e.a+R(-.8,.8);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(200,380),vy:Math.sin(a)*R(200,380),l:.25,c:'#fff',s:R(4,7),sh:'k',r:a})}}}
  if(e.x<-40||e.x>AW+40||e.y<-60||e.y>AH+40)e.life=0},
 edraw(e){if(e.t<0)return;
  if(e.hit!=null){const u=e.hit/.45,L=26+u*24;cx.save();cx.translate(e.cx,e.cy);cx.rotate(e.a+(e.i-1)*.6);cx.globalCompositeOperation='lighter';cx.lineCap='round';
   for(const s of[-1,1]){cx.save();cx.rotate(s*.7);for(const [lw,c] of [[9,'rgba(125,211,252,.5)'],[3,'#fff']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw*(1-u*.5);cx.beginPath();cx.moveTo(-L*clamp01(u*4),0);cx.lineTo(L*clamp01(u*4),0);cx.stroke()}cx.restore()}cx.restore();return}
  const a=clamp01(e.t/.06),r=31;glow(e.x,e.y,32,'#bae6fd',.55*a);
  cx.save();cx.globalCompositeOperation='lighter';mediaLuna(e.x,e.y,e.a+e.gir*Math.sin(T*20),r,9,'rgba(186,230,253,.55)',a);mediaLuna(e.x,e.y,e.a,r*.92,4,'rgba(255,255,255,.95)',a);cx.restore();
  cx.save();cx.globalAlpha=.55*a;cx.strokeStyle='#e0f2fe';cx.lineWidth=1.5;for(let k=-1;k<=1;k++){const ox=Math.cos(e.a),oy=Math.sin(e.a),nx=-oy,ny=ox,b=k*12;cx.beginPath();cx.moveTo(e.x-ox*14+nx*b,e.y-oy*14+ny*b);cx.lineTo(e.x-ox*(40+Math.abs(k)*-8)+nx*b,e.y-oy*(40+Math.abs(k)*-8)+ny*b);cx.stroke()}cx.restore()}
};
})();
