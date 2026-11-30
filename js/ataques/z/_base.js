// MOVIMIENTOS Z · ayudas compartidas. Cada movimiento Z tiene su propio archivo en esta carpeta (z-*.js) y se registra con zRegistra(tipo).
// Las reglas (cristales, potencia, cinemática del Poder Z) están en js/combate/movimientos-z.js.
// Exclusivos: zRegistraX(clave) (archivos zx-*.js; reglas en js/combate/movimientos-z-exclusivos.js).
// Cada escena: dur (s que dura), golpe (s del impacto), y opcionales init/run (mueve al atacante)/up (partículas)/draw (dibujo)/impacto.
// Coordenadas: e.X, e.Y = centro del sprite del rival (se actualiza solo). e.o = atacante. s = estado del guion (s.t = tiempo).
const zMez=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
const zSuave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
function zP(x,y,vx,vy,l,c,s,o){if(ps.length<880)ps.push({x,y,vx,vy,l,m:l,c,s,...(o||{})})}
function zEstrella(x,y,r,rot){cx.beginPath();for(let i=0;i<10;i++){const a=rot+i*PI/5-PI/2,q=i%2?r*.45:r;i?cx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):cx.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}cx.closePath()}
function zCorazon(x,y,r){cx.beginPath();cx.moveTo(x,y+r*.9);cx.bezierCurveTo(x-r*1.4,y-r*.2,x-r*.6,y-r*1.2,x,y-r*.45);cx.bezierCurveTo(x+r*.6,y-r*1.2,x+r*1.4,y-r*.2,x,y+r*.9);cx.fill()}
function zRayo(x1,y1,x2,y2,n,amp){cx.beginPath();cx.moveTo(x1,y1);for(let i=1;i<n;i++){const u=i/n;cx.lineTo(zMez(x1,x2,u)+R(-amp,amp),zMez(y1,y2,u)+R(-amp,amp))}cx.lineTo(x2,y2);cx.stroke()}
// Embestida en línea recta hacia el rival entre t0 y t1 (se queda a 'q' px)
function zEmbiste(m,s,t0,t1,q){const tg=s.tg;if(s.t<t0){if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),.2);return}
 if(!s.d0){s.d0=1;s.x0=m.x;s.y0=m.y;const dx=tg.x-m.x,dy=tg.y-m.y,d=Math.hypot(dx,dy)||1,k=Math.max(0,d-q)/d;s.ex=m.x+dx*k;s.ey=m.y+dy*k;s.ux=dx/d;s.uy=dy/d;m.a=Math.atan2(dy,dx)}
 const u=Math.min(1,((s.t-t0)/(t1-t0))**2);m.x=zMez(s.x0,s.ex,u);m.y=zMez(s.y0,s.ey,u)}
const ZA={};
// Monta la escena k en CUSTOM. fb = ataque de reserva. Los exclusivos pueden traer en el ataque: fx (daño especial), zSt (sin golpe: de estado) y zEf(atacante,rival) (efecto extra al golpear)
function zMonta(k,D,fb){
 CUSTOM[k]={mv:{cu:k,r:999,tk:0},fallback:fb,
  start(m,tg,p){m.sc={id:k,t:0,p,tg};bn={s:p.n,c:TCOL[p.t]||'#fff',l:2.6};dim=Math.max(dim||0,.45);cz=.05;
   const e={k:'u',cu:k,o:m,tg,t:0,life:D.dur+.5,p,X:tg.x,Y:tg.y-34};ents.push(e);m.zE=e;if(D.init)D.init(e,m,tg)},
  run(m,dt,s){const e=m.zE;if(D.run&&s.tg)D.run(m,dt,s,e);
   if(!s.h&&s.t>=D.golpe){s.h=1;const g=s.tg,P=s.p;
    if(g&&!g.dead&&!P.zSt){g.z=0;hit(g,P.p,P.t,m,{cat:P.cat,f:true,fx:P.fx});shk=Math.max(shk,18)}
    sfl=.45;sfc=D.flash||'#fff';if(D.impacto)D.impacto(e,g,m);if(P.zEf&&!m.dead)P.zEf(m,g)}
   if(s.t>=D.dur||(m.dead)){m.z=0;m.tilt=0;m.sqz=0;if(s.tg)s.tg.z=0;return true}return false},
  eup(e,dt){e.t+=dt;e.life=D.dur+.5-e.t;const g=e.tg;if(g&&!g.dead){e.X=g.x;e.Y=g.y-34-(g.z||0)}if(D.up)D.up(e,dt)},
  edraw(e){if(!D.draw)return;cx.save();D.draw(e);cx.restore();cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}}
function zRegistra(t){zMonta('z-'+t,ZA[t],()=>({n:typeof ZT!=='undefined'?ZT[t][3]:'Movimiento Z',key:typeof ZT!=='undefined'?ZT[t][2]:'z-'+t,p:175,cd:8,c:1,r:999,u:0,t,cat:'spe',acc:0,cu:'z-'+t,z:1}))}
// Movimientos Z exclusivos (archivos zx-*.js): la clave es la del movimiento Z en la PokéAPI
function zRegistraX(k){zMonta('zx-'+k,ZA[k],()=>({n:k,key:k,p:180,cd:8,c:1,r:999,u:0,t:ZA[k].t||'normal',cat:'spe',acc:0,cu:'zx-'+k,z:1}))}
