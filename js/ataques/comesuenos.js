// Comesueños (dream-eater): sobre el rival dormido aparece una nube de sueños rosa; el Pokémon la absorbe en un río de
// burbujas y destellos que viaja en curva hasta él, y brilla en verde al recuperar vida (el drenaje lo hace el motor).
(()=>{
const DUR=1.6,GOLPE=.3;
CUSTOM['dream-eater']={
 mv:{cu:'dream-eater'},
 fallback:()=>({n:'Comesueños',key:'dream-eater',p:100,cd:4.5,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'dream-eater'}),
 start(m,tg,p){m.sc={id:'dream-eater',t:0};nuevaFx('dream-eater',m,tg,{life:DUR,p,b:[],sem:R(0,9)})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=.1*Math.sin(s.t*8);return s.t>=1.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;golpe(t,o,e.p);const C=cen(t);destello(C.x,C.y-30,'#fbcfe8',40)}
  // burbujas de sueño que salen del rival y viajan en curva hasta el usuario
  if(e.t>.15&&e.t<1.05)for(let i=0;i<2;i++)e.b.push({u:0,v:R(1.1,1.6),o:R(-1,1),s:R(3,7),c:['#f9a8d4','#c4b5fd','#fbcfe8','#e9d5ff'][Math.floor(R(0,4))]});
  for(const b of e.b)b.u+=b.v*dt;e.b=e.b.filter(b=>b.u<1);
  if(e.t>.9&&!e.cura){e.cura=1;luz(o.x,o.y,'#86efac',100,.6);for(let i=0;i<14;i++)pt({x:o.x+R(-26,26),y:o.y-R(0,30),vy:-R(60,130),l:R(.6,1),c:i%2?'#bbf7d0':'#4ade80',s:R(2,4),g:1,sh:i%3?'c':'s'})}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),B=cen(t),dx=A.x-B.x,dy=A.y-B.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  // nube de sueños sobre el rival
  const nu=Math.sin(clamp01(e.t/1.2)*PI);if(nu>0){for(let i=0;i<6;i++){const a=i/6*PI*2+T*.8,x=B.x+Math.cos(a)*20,y=B.y-40+Math.sin(a)*8;aura(x,y,22,16,i%2?'#f9a8d4':'#ddd6fe',nu*.75)}
   for(let i=0;i<3;i++){const q=(T*.7+i/3)%1;cx.save();cx.globalAlpha=nu*(1-q);cx.fillStyle='#fdf4ff';cx.font='bold '+(10+q*8)+'px system-ui';cx.fillText('z',B.x+14+q*16,B.y-50-q*26);cx.restore()}}
  // río de burbujas (curva que sube y baja)
  for(const b of e.b){const u=b.u,cur=Math.sin(u*PI)*(60+b.o*30),x=B.x+dx*u+nx*cur*.4,y=B.y-30*(1-u)+dy*u+ny*cur*.25-Math.sin(u*PI)*22;
   cx.save();cx.globalAlpha=Math.sin(u*PI)*.9;cx.fillStyle=b.c;cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.2;cx.beginPath();cx.arc(x,y,b.s,0,7);cx.fill();cx.stroke();
   cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.arc(x-b.s*.35,y-b.s*.35,b.s*.25,0,7);cx.fill();cx.restore();aura(x,y,b.s*2.4,b.s*2.4,b.c,.5*Math.sin(u*PI))}
  // el usuario se ilumina al absorber
  if(e.t>.5)aura(A.x,A.y,46,52,'#f0abfc',.35*Math.sin(clamp01((e.t-.5)/1)*PI))}
};
})();
