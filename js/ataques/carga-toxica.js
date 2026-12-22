// Carga Tóxica (venoshock) — como en Blanco y Negro: el Pokémon escupe un chorro de líquido venenoso morado que cae sobre
// el rival y lo empapa: salpicaduras, burbujas y un charco tóxico. Si el rival ya estaba envenenado pega el doble (lo
// pone el motor) y entonces el veneno burbujea mucho más.
(()=>{
const CARGA=.22,VIAJE=.38,DUR=1.7;
CUSTOM['venoshock']={
 mv:{cu:'venoshock'},
 fallback:()=>({n:'Carga Tóxica',key:'venoshock',p:65,cd:3.4,c:1,r:260,u:0,t:'poison',cat:'spe',acc:100,sty:'orb',cu:'venoshock'}),
 start(m,tg,p){m.sc={id:'venoshock',t:0};nuevaFx('venoshock',m,tg,{life:DUR,p,env:!!(tg&&tg.ail&&(tg.ail.k=='psn'||tg.ail.k=='tox'))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25:0;m.tilt=s.t<CARGA?.2:0;return s.t>=CARGA+VIAJE||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)){e.life=0;return}const C=t.dead?{x:e.cx,y:e.cy}:cen(t);e.cx=C.x;e.cy=C.y;
  if(!e.ok&&e.t>CARGA){const A=cen(o),bx=A.x+Math.cos(o.a)*18,by=A.y-6;for(let i=0;i<3;i++){const u=R(0,1);pt({x:lerp(bx,C.x,u),y:lerp(by,C.y,u)-Math.sin(u*PI)*60+R(-6,6),vx:R(-20,20),vy:R(-10,30),l:.3,c:i%2?'#a855f7':'#7e22ce',s:R(3,6)})}}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.12;imp(C.x,C.y,'poison',e.env?1.6:1.2);if(e.env){shk=Math.max(shk,9);destello(C.x,C.y,'#e9d5ff',50)}}
   for(let i=0;i<(e.env?26:16);i++){const a=R(PI,PI*2),v=R(100,260);pt({x:C.x,y:C.y-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:600,l:R(.5,.8),c:i%2?'#c084fc':'#6b21a8',s:R(3,6)})}}},
 esuelo(e){if(!e.ok)return;const u=clamp01((e.t-CARGA-VIAJE)/1.1),k=suave(clamp01(u*4));cx.save();cx.globalAlpha=.7*(1-u);cx.fillStyle='#7e22ce';cx.beginPath();cx.ellipse(e.cx,e.cy+30,36*k,13*k,0,0,7);cx.fill();cx.fillStyle='#c084fc';cx.beginPath();cx.ellipse(e.cx-8,e.cy+28,14*k,4*k,0,0,7);cx.fill();cx.restore()},
 edraw(e){const o=e.o;if(e.t<CARGA||e.cx==null)return;
  if(!e.ok){const A=cen(o),bx=A.x+Math.cos(o.a)*18,by=A.y-6,u=(e.t-CARGA)/VIAJE;cx.save();cx.lineCap='round';for(const [lw,c] of [[16,'rgba(126,34,206,.5)'],[9,'#9333ea'],[3,'#e9d5ff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();
    for(let i=0;i<=12;i++){const q=i/12*u;const x=lerp(bx,e.cx,q),y=lerp(by,e.cy,q)-Math.sin(q*PI)*60+Math.sin(T*30+i)*2;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}cx.restore();return}
  const u=(e.t-CARGA-VIAJE)/1.1;if(u>=1)return;aura(e.cx,e.cy,40,44,'#7e22ce',.5*(1-u)*(e.env?1.4:1));
  const n=e.env?8:5;for(let i=0;i<n;i++){const q=(u*2+i/n)%1,x=e.cx+Math.sin(i*2.7)*24,y=e.cy+16-q*50;cx.save();cx.globalAlpha=(1-q)*(1-u);cx.strokeStyle='#e9d5ff';cx.fillStyle='rgba(168,85,247,.4)';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,3+q*5,0,7);cx.fill();cx.stroke();cx.restore()}}
};
})();
