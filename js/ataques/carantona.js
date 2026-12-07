// Carantoña (play-rough) — como en los juegos: el Pokémon se lanza sobre el rival y los dos desaparecen en una nube de
// pelea rosa de dibujos animados que bota y se sacude, con estrellas, corazones y destellos de golpes saltando por todas
// partes. La nube se deshace de un "puf" y el Pokémon sale rebotado. Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.15,NUBE=.85,DUR=1.8;
function corazon(x,y,s,c,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#9d174d';cx.lineWidth=1.5;cx.beginPath();
 cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.ellipse(-s*.38,-s*.42,s*.16,s*.1,-.6,0,7);cx.fill();cx.restore()}
// Nube de pelea: bolas de algodón con contorno de dibujo animado y sombra, que botan
function nube(x,y,k,a,sem){if(a<=0)return;const P=[];for(let i=0;i<11;i++){const an=i/11*PI*2+sem,rx=58,ry=34,b=Math.sin(T*22+i*1.7)*5;P.push({x:x+Math.cos(an)*rx*k+R(-1.5,1.5),y:y+Math.sin(an)*ry*k+b,r:(24+Math.sin(i*2.3+sem)*6)*k*(1+.08*Math.sin(T*30+i))})}
 P.push({x,y:y-4,r:40*k});cx.save();cx.globalAlpha=clamp01(a);
 cx.fillStyle='#9d174d';for(const p of P){cx.beginPath();cx.arc(p.x,p.y,p.r+3,0,7);cx.fill()}                // contorno
 cx.fillStyle='#f472b6';for(const p of P){cx.beginPath();cx.arc(p.x,p.y+2,p.r,0,7);cx.fill()}                // sombra
 cx.fillStyle='#fbcfe8';for(const p of P){cx.beginPath();cx.arc(p.x-2,p.y-2,p.r*.88,0,7);cx.fill()}          // cuerpo
 cx.fillStyle='rgba(255,255,255,.75)';for(const p of P.slice(0,6)){cx.beginPath();cx.arc(p.x-p.r*.3,p.y-p.r*.35,p.r*.28,0,7);cx.fill()}
 cx.restore()}
CUSTOM['play-rough']={
 mv:{cu:'play-rough',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Carantoña',key:'play-rough',p:90,cd:4,c:1,r:300,u:0,tk:1,t:'fairy',cat:'phy',acc:90,sty:'hit',cu:'play-rough',est:'contacto'}),
 start(m,tg,p){m.sc={id:'play-rough',t:0,p};nuevaFx('play-rough',m,tg,{life:DUR,p,sem:R(0,7),co:[],pow:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:NUBE+.3,rebote:0,sep:30,
  alGolpe(tg){golpe(tg,m,s.p);s.nube={T0:T,tg}}});
  if(s.nube){const d=T-s.nube.T0;if(d<NUBE){m.x+=R(-1.5,1.5)}else if(!s.fuera){s.fuera=1;const tg=s.nube.tg,dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;m.kx=(m.kx||0)-dx/L*190;m.ky=(m.ky||0)-dy/L*90;m.z=0}}
  return r},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  const s=o.sc;if(s&&s.nube&&!e.T0)e.T0=s.nube.T0;
  if(e.T0&&T-e.T0<NUBE&&t){e.nx=(o.x+t.x)/2;e.ny=(o.y+t.y)/2-28}     // la nube sigue a los dos
  if(e.T0){const d=T-e.T0;
   if(d<NUBE){shk=Math.max(shk,3);
    // golpes, estrellas y corazones que salen despedidos de la nube
    if(Math.random()<.35)pt({x:e.nx+R(-40,40),y:e.ny+R(-20,20),vx:R(-160,160),vy:-R(120,260),gy:500,l:R(.5,.8),c:['#fde047','#fff','#f9a8d4'][Math.floor(R(0,3))],s:R(4,7),sh:'s',r:R(0,6),vr:R(-8,8),g:1});
    if(Math.random()<.12&&e.co.length<12)e.co.push({x:e.nx+R(-30,30),y:e.ny+R(-10,10),vx:R(-140,140),vy:-R(160,260),r:R(-.5,.5),T0:T});
    if(Math.random()<.25)e.pow.push({x:e.nx+R(-46,46),y:e.ny+R(-26,20),T0:T,s:R(14,26)});
    if(t&&!t.dead&&Math.random()<.08)t.flash=.06}
   else if(!e.puf){e.puf=1;for(let i=0;i<16;i++){const a=R(0,7);pt({x:e.nx+Math.cos(a)*30,y:e.ny+Math.sin(a)*18,vx:Math.cos(a)*R(80,180),vy:Math.sin(a)*R(40,100)-40,l:R(.4,.7),c:'#fbcfe8',s:R(6,10)})}destello(e.nx,e.ny,'#fff',40)}}
  for(const c of e.co){const d=T-c.T0;c.x+=c.vx*dt;c.y+=(c.vy+900*d)*dt}e.co=e.co.filter(c=>T-c.T0<.8);e.pow=e.pow.filter(p=>T-p.T0<.18)},
 edraw(e){if(!e.T0)return;const d=T-e.T0;
  if(d<NUBE+.15){const k=d<.08?d/.08:d>NUBE?1+(d-NUBE)/.15*.4:1,a=d>NUBE?1-(d-NUBE)/.15:1;nube(e.nx,e.ny,k,a,e.sem);
   if(d<NUBE)for(const p of e.pow){const u=(T-p.T0)/.18;estrella4(p.x,p.y,p.s*(1+u),'#fff',1-u,u*2);cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#be185d';cx.lineWidth=2;for(let i=0;i<6;i++){const an=i/6*PI*2;cx.beginPath();cx.moveTo(p.x+Math.cos(an)*p.s*.7,p.y+Math.sin(an)*p.s*.7);cx.lineTo(p.x+Math.cos(an)*p.s*1.2,p.y+Math.sin(an)*p.s*1.2);cx.stroke()}cx.restore()}}
  for(const c of e.co){const u=(T-c.T0)/.8;corazon(c.x,c.y,9,'#f43f5e',1-u*u,c.r+u)}}
};
})();
