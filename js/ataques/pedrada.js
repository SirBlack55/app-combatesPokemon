// Pedrada (rock-blast) — como en los juegos y el anime (Rhyperior, Cloyster): el Pokémon da un pisotón, arranca del suelo unos cuantos
// pedruscos que se quedan flotando a su alrededor y los va disparando uno tras otro como cañonazos; cada uno revienta en
// pedazos contra el rival (de 2 a 5 golpes: lo pone el motor). El primero es proyectil (puede chocar).
(()=>{
const PISA=.16,SALE=.46,N=5,CAD=.11,VEL=780;
CUSTOM['rock-blast']={
 mv:{cu:'rock-blast',r:260,tk:0,est:'distancia'},
 fallback:()=>({n:'Pedrada',key:'rock-blast',p:25,cd:3.2,c:1,r:260,u:0,tk:0,t:'rock',cat:'phy',acc:90,sty:'orb',hits:[2,5],cu:'rock-blast',est:'distancia'}),
 start(m,tg,p){m.sc={id:'rock-blast',t:0};nuevaFx('rock-blast',m,tg,{life:4,p,dm:p.p,x0:m.x,y0:m.y,K:Array.from({length:N},(_,i)=>({f:0,d:i*CAD,b:-PI/2+(i-2)*.72,s:R(15,20),i:i,r:R(0,7),vr:R(-9,9),o:R(-10,10)}))})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);m.z=t<PISA?16*Math.sin(t/PISA*PI):0;m.sqz=t>=PISA&&t<PISA+.14?.32*(1-(t-PISA)/.14):t>SALE&&t<SALE+N*CAD?-.12*Math.abs(Math.sin((t-SALE)/CAD*PI)):0;const f=t>=SALE+N*CAD+.08||m.dead;if(f){m.z=0;m.sqz=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;let v=0;if(e.t<SALE&&o.dead){e.life=0;return}if(!o.dead){e.x0=o.x;e.y0=o.y}if(e.t>=PISA&&!e.pi){e.pi=1;shk=Math.max(shk,10);humo(e.x0,e.y0+6,'#a8a29e',7,15);escombros(e.x0,e.y0+4,'#78716c',12,240)}
  for(const k of e.K){k.r+=k.vr*dt*(k.f?2:.35);if(k.f===0){v++;const q=suave((e.t-PISA-k.i*.03)/.2);k.x=lerp(e.x0+(k.i-2)*17,e.x0+Math.cos(k.b)*60,q);k.y=lerp(e.y0+8,e.y0-38+Math.sin(k.b)*50,q)+Math.sin(T*7+k.i)*2.4*q;k.q=q;if(e.t>=SALE+k.d){if(o.dead){k.f=3;continue}k.f=1;const C=t?cen(t):{x:k.x+200,y:k.y};k.an=Math.atan2(C.y+k.o-k.y,C.x-k.x);shk=Math.max(shk,5);destello(k.x,k.y,'#fde68a',22);k.H=[]}continue}
   if(k.f===1){v++;const C=t&&!t.dead?cen(t):null;if(C)k.an=turn(k.an,Math.atan2(C.y+k.o-k.y,C.x-k.x),dt*10);k.x+=Math.cos(k.an)*VEL*dt;k.y+=Math.sin(k.an)*VEL*dt;k.H.push([k.x,k.y]);if(k.H.length>7)k.H.shift();if(Math.random()<.7)pt({x:k.x,y:k.y,vx:R(-40,40),vy:R(-30,30),l:.35,c:Math.random()<.5?'#a8a29e':'#d6a550',s:R(3,5)});
    if(C&&Math.hypot(C.x-k.x,C.y+k.o-k.y)<26){k.f=2;k.T0=T;if(!e.ok){e.ok=1;golpe(t,o,e.p,e.dm);luz(t.x,t.y,'#d6a550',130,.5)}t.flash=Math.max(t.flash||0,.06);t.kx=(t.kx||0)+Math.cos(k.an)*18;shk=Math.max(shk,9);humo(k.x,k.y,'#a8a29e',3,13);for(let i=0;i<9;i++){const a=k.an+PI+R(-1.4,1.4);pt({x:k.x,y:k.y,vx:Math.cos(a)*R(70,260),vy:Math.sin(a)*R(60,220)-90,gy:620,l:R(.4,.8),c:['#78716c','#a8a29e','#d6a550'][i%3],s:R(4,8),sh:'r',r:a,vr:R(-10,10)})}}
    else if(k.x<-60||k.x>AW+60||k.y<-90||k.y>AH+60||e.t>2.6)k.f=3}
   if(k.f===2&&T-k.T0<.3)v++}const f=e.K.find(k=>k.f===1);e.bola=f&&!e.ok?{x:f.x,y:f.y+34}:null;e.life=v?4:0},
 esuelo(e){const u=(e.t-PISA)/.45;if(u>0&&u<1)for(let i=0;i<2;i++){const v=clamp01(u-i*.2);if(v>0)elipse(e.x0,e.y0+6,16+suave(v)*70,i?'#d6a550':'#fff',1-v,7*(1-v)+1,.42)}if(e.t>PISA&&e.t<SALE+N*CAD)aura(e.x0,e.y0+6,60,26,'#44403c',.7);for(const k of e.K)if(k.f===0&&k.q>0)sombra(k.x,e.y0+8,9,.2*k.q);else if(k.f===1)sombra(k.x,k.y+38,12,.25)},
 edraw(e){for(const k of e.K){if(k.f===0&&k.q>0){aura(k.x,k.y,k.s*1.5,k.s*1.5,'#a16207',.45*k.q);roca(k.x,k.y,k.s*(.5+.5*k.q),k.r,k.i,k.q)}else if(k.f===1){cx.save();cx.lineCap='round';for(let i=1;i<k.H.length;i++){const u=i/k.H.length;cx.globalAlpha=.55*u;cx.strokeStyle='#d6a550';cx.lineWidth=26*u;cx.beginPath();cx.moveTo(k.H[i-1][0],k.H[i-1][1]);cx.lineTo(k.H[i][0],k.H[i][1]);cx.stroke()}cx.restore();roca(k.x,k.y,k.s*1.15,k.r,k.i,1)}else if(k.f===2){const u=(T-k.T0)/.3;if(u<1){cx.save();cx.translate(k.x,k.y);cx.rotate(k.r);cx.globalAlpha=1-u;for(const [q,c] of [[1,'#f59e0b'],[.6,'#fef3c7']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<14;i++){const b=i/14*PI*2,r=(i%2?15:36)*q*(.7+.5*suave(u*2));cx.lineTo(Math.cos(b)*r,Math.sin(b)*r)}cx.closePath();cx.fill()}cx.restore()}}}}
};
})();
