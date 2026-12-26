// Poder Reserva (stored-power) — como en los juegos (Espeon, Espathra): el Pokémon saca toda la energía que tenía guardada: le
// brotan esferas de luz que giran a su alrededor, UNA MÁS POR CADA MEJORA que lleve encima, se funden en una sola bola y la
// lanza. Cuantas más esferas, más grande la bola y la explosión (la potencia la calcula el motor). Proyectil: puede chocar.
(()=>{
const SACA=.42,FUNDE=.2,SALE=SACA+FUNDE,VEL=560,COL=['#a855f7','#ec4899','#6366f1','#06b6d4','#f59e0b'];
function esfera(x,y,r,c,a){if(a<=0||r<.6)return;aura(x,y,r*2.3,r*2.3,c,.75*a);cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.fillStyle='#fdf4ff';cx.beginPath();cx.arc(x-r*.2,y-r*.22,r*.5,0,7);cx.fill();cx.restore()}
CUSTOM['stored-power']={
 mv:{cu:'stored-power',r:280,est:'distancia'},
 fallback:()=>({n:'Poder Reserva',key:'stored-power',p:20,cd:2.6,c:1,r:280,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'stored-power',est:'distancia'}),
 start(m,tg,p){let b=0;for(const z in m.stg||{})b+=Math.max(0,m.stg[z]||0);const n=Math.min(14,3+b);m.sc={id:'stored-power',t:0};nuevaFx('stored-power',m,tg,{life:4,p,n,F:1+Math.min(1.1,b*.11),x:m.x,y:m.y-34})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<SALE?10*suave(t/SACA):10*clamp01(1-(t-SALE)/.15);const f=t>=SALE+.2||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.T1){e.life=.55-(T-e.T1);return}if((!t||t.dead)&&e.t<SALE||o.dead&&e.t<SALE){e.life=0;return}
  if(e.t<SALE){const C=cen(o);e.x=C.x;e.y=C.y;if(Math.random()<.7)pt({x:C.x+R(-40,40),y:C.y+R(20,44),vx:0,vy:-R(60,150),l:.45,c:COL[Math.floor(R(0,5))],s:R(2.5,4.5),sh:'d'});return}
  if(!e.sa){e.sa=1;const D=dirA(o,t);e.an=Math.atan2(D.uy,D.ux);e.x=D.A.x+D.ux*26;e.y=D.A.y+D.uy*26;shk=Math.max(shk,4+3*e.F);destello(e.x,e.y,'#f5d0fe',34*e.F);e.H=[]}
  const C=t&&!t.dead?cen(t):null;if(C)e.an=turn(e.an,Math.atan2(C.y-e.y,C.x-e.x),dt*8);e.x+=Math.cos(e.an)*VEL*dt;e.y+=Math.sin(e.an)*VEL*dt;e.H.push([e.x,e.y]);if(e.H.length>12)e.H.shift();e.bola={x:e.x,y:e.y+34};
  if(C&&Math.hypot(C.x-e.x,C.y-e.y)<24){e.T1=T;e.bola=null;e.x=C.x;e.y=C.y;golpe(t,o,e.p);t.flash=.1;shk=Math.max(shk,6+7*e.F);luz(t.x,t.y,'#a855f7',120+60*e.F,.6);onda(C.x,C.y,'#e879f9',80+45*e.F);for(let i=0;i<14+e.n*2;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(90,300)*e.F,vy:Math.sin(a)*R(80,260)*e.F,l:R(.3,.65),c:COL[i%5],s:R(3,5.5),sh:i%2?'d':'c',r:a})}return}
  if(e.x<-60||e.x>AW+60||e.y<-90||e.y>AH+60||e.t>3)e.life=0},
 esuelo(e){const o=e.o;if(e.t<SALE+.2&&!o.dead){const k=suave(e.t/.25)*clamp01((SALE+.2-e.t)/.2);aura(o.x,o.y+6,62*k,27*k,'#581c87',.75);elipse(o.x,o.y+6,50*k,'#e879f9',.8*k,2.5,.42)}if(e.sa&&!e.T1)sombra(e.x,e.y+38,11*e.F,.2);if(e.T1&&e.tg){const u=(T-e.T1)/.45;if(u<1)elipse(e.tg.x,e.tg.y+5,18+suave(u)*70*e.F,'#e879f9',1-u,7*(1-u)+1,.42)}},
 edraw(e){if(e.t<SALE){const f=suave((e.t-SACA)/FUNDE);for(const de of [0,1])for(let i=0;i<e.n;i++){const q=suave((e.t-i*.2/e.n)/.16);if(q<=0)continue;const b=i/e.n*PI*2+e.t*(5+f*9),r=54*q*(1-f);if((Math.sin(b)>0?1:0)!==de)continue;esfera(e.x+Math.cos(b)*r,e.y+Math.sin(b)*r*.42+Math.sin(b*2)*5,(6+1.6*de)*q,COL[i%5],1)}if(f>0)esfera(e.x,e.y,15*e.F*f,'#c026d3',f);return}
  if(!e.T1){cx.save();cx.lineCap='round';e.H.forEach((h,i)=>{if(!i)return;const u=i/e.H.length;cx.globalAlpha=.65*u;cx.strokeStyle='#c026d3';cx.lineWidth=20*u*e.F;cx.beginPath();cx.moveTo(e.H[i-1][0],e.H[i-1][1]);cx.lineTo(h[0],h[1]);cx.stroke()});cx.restore();esfera(e.x,e.y,15*e.F,'#c026d3',1);for(let i=0;i<Math.min(8,e.n);i++){const b=T*15+i*PI*2/Math.min(8,e.n),r=23*e.F;esfera(e.x+Math.cos(b)*r-Math.cos(e.an)*8,e.y+Math.sin(b)*r*.8-Math.sin(e.an)*8,3.8,COL[i%5],1)}return}
  const u=(T-e.T1)/.5;if(u>=1)return;for(let i=0;i<e.n;i++){const b=i/e.n*PI*2+u*1.4,r=(16+suave(u*1.3)*66)*e.F;cx.save();cx.lineCap='round';cx.globalAlpha=1-u;cx.strokeStyle=COL[i%5];cx.lineWidth=5*(1-u)+1;cx.beginPath();cx.moveTo(e.x+Math.cos(b)*r*.45,e.y+Math.sin(b)*r*.45);cx.lineTo(e.x+Math.cos(b)*r,e.y+Math.sin(b)*r);cx.stroke();cx.restore();esfera(e.x+Math.cos(b)*r,e.y+Math.sin(b)*r,6*(1-u)+1,COL[i%5],1-u*u)}aura(e.x,e.y,58*e.F,54*e.F,'#a21caf',.8*(1-u));estrella4(e.x,e.y,48*e.F*(1-u),'#f5d0fe',1-u,u*2)}
};
})();
