// Giro Bola (gyro-ball) — como en los juegos: el Pokémon gira sobre sí mismo cada vez más deprisa (anillos de acero que
// giran a su alrededor como un giroscopio, con destellos metálicos), se lanza girando contra el rival sacando chispas y le
// golpea con un estallido de chispas (más fuerte cuanto más lento es el usuario: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.4,VIAJE=.16,DUR=1.4;
CUSTOM['gyro-ball']={
 mv:{cu:'gyro-ball',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Giro Bola',key:'gyro-ball',p:80,cd:4,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',cu:'gyro-ball',est:'contacto'}),
 start(m,tg,p){m.sc={id:'gyro-ball',t:0,p,ang:m.a};nuevaFx('gyro-ball',m,tg,{life:DUR,p})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.9,sep:30,sqz:.1,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'steel',1.5);
   for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(200,420),vy:Math.sin(a)*R(200,420),l:R(.25,.5),c:i%2?'#fde047':'#fff',s:R(2,3.5),sh:'v',g:1})}}});
  if(!s.h||T-(s.go?s.go.T0:T)<.2){s.ang+=dt*(10+Math.min(1,s.t/CARGA)*25);m.a=s.ang}else if(m.tg)m.a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x);
  return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(o.embiste)for(let i=0;i<2;i++){const b=R(0,7);pt({x:o.x+Math.cos(b)*20,y:o.y+2,vx:Math.cos(b)*R(100,240),vy:-R(40,140),gy:700,l:.3,c:i?'#fde047':'#fff',s:R(1.5,3),sh:'v',g:1})}},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.1){const k=clamp01(e.t/CARGA),C=cen(o),a=e.t<CARGA+VIAJE?1:1-(e.t-CARGA-VIAJE)/.1;
   cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const tilt=[0,.9,-.9][i],an=T*(14+k*20)+i*2;for(const [lw,c] of [[6,'rgba(71,85,105,.6)'],[3,'#e2e8f0'],[1.2,'#fff']]){cx.globalAlpha=a*k;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(C.x,C.y+4,38,14,tilt,an,an+4.4);cx.stroke()}}cx.restore();
   const q=(T*4)%1;estrella4(C.x+Math.cos(T*20)*34,C.y+4+Math.sin(T*20)*12,10,'#fff',a*k,q*4)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,70*(1-u*.4),'#f1f5f9',1-u,u);elipse(g.x,g.y,16+u*60,'#cbd5e1',1-u,5*(1-u)+1,1)}}}
};
})();
