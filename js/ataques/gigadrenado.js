// Gigadrenado (giga-drain) — como en los juegos: el rival se ilumina de verde y de él salen orbes de energía verde
// brillante que viajan en curvas, siguiendo lianas de luz, hasta el Pokémon; el Pokémon los absorbe uno a uno y al final
// brilla en verde con destellos de curación (la vida que recupera la pone el motor).
(()=>{
const DUR=1.8,GOLPE=.28,TALLO=.3,CORTA=1.15,N=3;
function curva(e,j,u){const o=e.o,t=e.tg,A=cen(t),B=cen(o),dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w=Math.sin(u*PI)*(j-1)*44+Math.sin(u*PI*2+T*3+j)*10;
 return{x:A.x+dx*u+nx*w,y:A.y+dy*u+ny*w-Math.sin(u*PI)*30}}
CUSTOM['giga-drain']={
 mv:{cu:'giga-drain'},
 fallback:()=>({n:'Gigadrenado',key:'giga-drain',p:75,cd:3.8,c:1,r:260,u:0,t:'leaf',cat:'spe',acc:100,sty:'orb',cu:'giga-drain'}),
 start(m,tg,p){m.sc={id:'giga-drain',t:0};nuevaFx('giga-drain',m,tg,{life:DUR,p,orb:[]})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=.08+.06*Math.sin(s.t*10);return s.t>=CORTA||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}const A=cen(t);
  if(e.t<CORTA&&!t.dead&&Math.random()<.6)pt({x:A.x+R(-24,24),y:A.y+R(-20,30),vx:R(-15,15),vy:-R(40,90),l:R(.5,.8),c:Math.random()<.5?'#86efac':'#22c55e',s:R(2,3.5),g:1});
  if(e.t>=GOLPE&&!e.ok){e.ok=1;if(!t.dead){golpe(t,o,e.p);t.flash=.1;destello(A.x,A.y,'#dcfce7',40)}}
  if(e.t>TALLO&&e.t<CORTA-.1&&!t.dead&&Math.random()<.45)e.orb.push({j:Math.floor(R(0,N)),u:0,v:R(1.6,2.2),s:R(5,8)});
  for(const b of e.orb){b.u+=b.v*dt;if(b.u>=1&&!b.ok){b.ok=1;const B=cen(o);pt({x:B.x+R(-10,10),y:B.y+R(-10,10),vx:R(-60,60),vy:-R(30,90),l:.4,c:'#bbf7d0',s:R(2,4),sh:'s',g:1})}}e.orb=e.orb.filter(b=>b.u<1.05);
  if(e.t>=CORTA&&!e.cura){e.cura=1;const B=cen(o);luz(o.x,o.y,'#4ade80',110,.6);destello(B.x,B.y,'#f0fdf4',44);for(let i=0;i<16;i++)pt({x:o.x+R(-28,28),y:o.y-R(0,40),vy:-R(60,140),vx:R(-15,15),l:R(.6,1),c:i%2?'#bbf7d0':'#4ade80',s:R(3,5),sh:i%3?'s':'l',r:R(0,6),g:1})}},
 esuelo(e){const t=e.tg;if(!t)return;const a=Math.sin(clamp01(e.t/(CORTA+.2))*PI);aura(t.x,t.y+4,56,26,'#16a34a',.45*a)},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(t),B=cen(o);
  // el rival brilla en verde mientras le absorben
  if(e.t<CORTA)aura(A.x,A.y,42,50,'#22c55e',.35*Math.sin(clamp01(e.t/CORTA)*PI));
  // lianas de luz que crecen del rival al usuario
  const k=clamp01((e.t-GOLPE+.05)/(TALLO-GOLPE+.2)),f=e.t<CORTA?1:clamp01(1-(e.t-CORTA)/.3);
  if(k>0&&f>0){cx.save();cx.lineCap='round';cx.lineJoin='round';for(let j=0;j<N;j++){const P=[];for(let i=0;i<=24;i++){const u=i/24*k;P.push(curva(e,j,u))}
    for(const [lw,c,al,md] of [[9,'#15803d',.45,'source-over'],[4,'#4ade80',.85,'source-over'],[1.5,'#f0fdf4',1,'lighter']]){cx.globalCompositeOperation=md;cx.globalAlpha=al*f;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()}
    // hojitas a lo largo de la liana
    for(let i=1;i<4;i++){const p=P[Math.floor(i/4*P.length)];if(!p)continue;cx.globalCompositeOperation='source-over';cx.globalAlpha=f;cx.fillStyle='#22c55e';cx.beginPath();cx.ellipse(p.x+4,p.y-3,5,2.5,-.6+j,0,7);cx.fill()}}cx.restore()}
  // orbes de energía que viajan por las lianas
  for(const b of e.orb){const p=curva(e,b.j,Math.min(1,b.u));aura(p.x,p.y,b.s*2.4,b.s*2.4,'#16a34a',.5);glow(p.x,p.y,b.s*1.6,'#86efac',.85);cx.save();cx.fillStyle='#f0fdf4';cx.beginPath();cx.arc(p.x,p.y,b.s*.5,0,7);cx.fill();cx.restore()}
  // el usuario se ilumina al absorberlos y al final brilla de curación
  if(e.t>TALLO)aura(B.x,B.y,40,48,'#4ade80',.35*f);
  if(e.t>=CORTA){const u=(e.t-CORTA)/.6;if(u<1){elipse(o.x,o.y+4,24+u*60,'#86efac',1-u,4*(1-u)+1);for(let i=0;i<3;i++)estrella4(B.x+Math.sin(i*2.1+u*3)*24,B.y+10-u*40-i*8,10*(1-u),'#dcfce7',1-u,u*3)}}}
};
})();
