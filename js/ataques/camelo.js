// Camelo (flatter) — como en los juegos: el Pokémon aplaude al rival como si fuera una estrella: se enciende un foco sobre
// él, llueve confeti y le cae una corona de oro en la cabeza; se lo cree tanto (sube su At. Esp.) que la corona se le
// ladea, la cabeza le da vueltas y acaba confuso.
(()=>{
const DUR=2.3,CAE=.45,POSA=.8,MAREO=1.35;
const CONF=['#f43f5e','#facc15','#22d3ee','#a3e635','#c084fc','#fb923c'];
function guante(x,y,s,sg,an){cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(sg*s,s);cx.fillStyle='#fff';cx.strokeStyle='#334155';cx.lineWidth=1.6;for(let i=0;i<4;i++){cx.beginPath();cx.ellipse(-4.5+i*3.4,-9.5-(i===1||i===2?1.8:0),2.3,6,(i-1.5)*.13,0,7);cx.fill();cx.stroke()}cx.beginPath();cx.ellipse(8,-1,2.4,5.6,.95,0,7);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(.4,0,7.6,7.4,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#fecdd3';cx.fillRect(-5.5,6,12,4);cx.strokeRect(-5.5,6,12,4);cx.restore()}
function corona(x,y,s,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,-16,0,8);g.addColorStop(0,'#fef08a');g.addColorStop(.6,'#facc15');g.addColorStop(1,'#a16207');cx.fillStyle=g;cx.strokeStyle='#713f12';cx.lineWidth=1.8;cx.lineJoin='round';
 cx.beginPath();cx.moveTo(-17,7);cx.lineTo(-20,-10);cx.lineTo(-10,-2);cx.lineTo(0,-16);cx.lineTo(10,-2);cx.lineTo(20,-10);cx.lineTo(17,7);cx.quadraticCurveTo(0,11,-17,7);cx.closePath();cx.fill();cx.stroke();for(const [q,w,c] of [[-20,-11,'#f43f5e'],[0,-17,'#22d3ee'],[20,-11,'#f43f5e']]){cx.fillStyle=c;cx.beginPath();cx.arc(q,w,3,0,7);cx.fill();cx.stroke()}cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(0,3,3.6,2.8,0,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['flatter']={
 mv:{cu:'flatter',r:320},
 fallback:()=>({n:'Camelo',key:'flatter',p:0,cd:12,c:1,r:320,u:0,t:'dark',cat:'sta',ef:{o:{spa:1},a:{k:'cnf',yo:0},d:'Rival: +1 At. Esp. · confunde'},acc:100,cu:'flatter'}),
 visual(m,tg){m.sc={id:'flatter',t:0};nuevaFx('flatter',m,tg,{life:DUR,C:Array.from({length:46},()=>({x:R(-62,62),d:R(0,1.1),v:R(95,160),f:R(0,7),w:R(3,8),c:CONF[Math.floor(R(0,6))],r:R(3,5.5)}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<.75?Math.abs(Math.sin(t*13))*8:0;m.tilt=t<.75?Math.sin(t*13)*.1:0;return t>=.85||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<.3)){e.life=0;return}
  for(let i=0;i<4;i++)if(e.t>=.09+i*.18&&!e['p'+i]){e['p'+i]=1;const C=cen(o),x=C.x+Math.cos(o.a)*26,y=C.y-2;for(let j=0;j<5;j++){const a=j/5*PI*2+i;pt({x,y,vx:Math.cos(a)*130,vy:Math.sin(a)*130,l:.25,c:'#fef9c3',s:3,sh:'k',r:a})}if(i%2===0)txt.push({x:x+R(-10,10),y:y-34,s:i?'¡Qué grande!':'¡Bravo!',c:'#fde047',l:.8,sm:1})}
  if(e.t>=POSA&&!e.co){e.co=1;const C=cen(t);destello(C.x,C.y-44,'#fef08a',42);for(let i=0;i<8;i++){const a=i/8*PI*2;pt({x:C.x,y:C.y-42,vx:Math.cos(a)*110,vy:Math.sin(a)*80,l:.45,c:'#fde047',s:4,sh:'s',g:1})}}
  if(e.t>MAREO&&e.t<DUR-.2)t.tilt=Math.sin((e.t-MAREO)*11)*.16;else if(e.t>=DUR-.2&&!e.fin){e.fin=1;t.tilt=0}},
 esuelo(e){const t=e.tg;if(!t)return;const k=suave((e.t-.1)/.2)*clamp01((DUR-e.t)/.3);if(k<=0)return;cx.save();cx.globalAlpha=.34*k;cx.fillStyle='#0b1020';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.globalAlpha=.75*k;cx.fillStyle='#fef9c3';cx.beginPath();cx.ellipse(t.x,t.y+5,58*k,24*k,0,0,7);cx.fill();cx.strokeStyle='#fde047';cx.lineWidth=3;cx.stroke();cx.restore();
  for(const c of e.C){const q=(e.t-.25-c.d)*c.v;if(q>120&&q<120+c.v*.9){cx.save();cx.globalAlpha=k;cx.fillStyle=c.c;cx.fillRect(t.x+c.x-3,t.y+6+Math.sin(c.f)*16,c.r*1.3,2.4);cx.restore()}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const C=cen(t),k=suave((e.t-.1)/.2)*clamp01((DUR-e.t)/.3);
  // el foco
  if(k>0){cx.save();cx.globalAlpha=.3*k;const g=cx.createLinearGradient(0,t.y-260,0,t.y+10);g.addColorStop(0,'rgba(254,249,195,1)');g.addColorStop(1,'rgba(254,249,195,.35)');cx.fillStyle=g;cx.beginPath();cx.moveTo(t.x-12,t.y-280);cx.lineTo(t.x+12,t.y-280);cx.lineTo(t.x+58,t.y+5);cx.lineTo(t.x-58,t.y+5);cx.closePath();cx.fill();cx.restore();
   for(const c of e.C){const q=(e.t-.25-c.d)*c.v;if(q<0||q>120)continue;cx.save();cx.translate(t.x+c.x+Math.sin(T*c.w+c.f)*7,t.y-116+q);cx.rotate(T*c.w+c.f);cx.globalAlpha=k*clamp01(q/15);cx.fillStyle=c.c;cx.fillRect(-c.r,-c.r*.5*Math.abs(Math.sin(T*c.w*1.3+c.f)),c.r*2,Math.max(1,c.r*Math.abs(Math.sin(T*c.w*1.3+c.f))));cx.restore()}}
  // aplausos
  if(e.t<.8&&!o.dead){const A=cen(o),d=Math.abs(Math.cos(e.t/.18*PI))*15,a=clamp01(e.t/.08)*clamp01((.8-e.t)/.1),x=A.x+Math.cos(o.a)*27,y=A.y+2+Math.sin(o.a)*8;cx.save();cx.globalAlpha=a;guante(x-3-d,y,1.15,1,.35);guante(x+3+d,y,1.15,-1,-.35);cx.restore()}
  // la corona cae, rebota, brilla y se ladea
  if(e.t>CAE){const u=(e.t-CAE)/(POSA-CAE),yb=C.y-43;let y=yb,r=0;if(u<1){y=lerp(C.y-175,yb,u*u);r=(1-u)*2.4}else{const q=e.t-POSA;y=yb-Math.abs(Math.sin(q*13))*13*Math.exp(-q*6)}const m=suave((e.t-MAREO)/.35);corona(C.x+m*10,y+m*5,1,r+m*.5+(m>0?Math.sin(T*9)*.08:0)+(t.tilt||0),clamp01((DUR-e.t)/.25));
   if(e.t>POSA&&e.t<MAREO+.1){const q=(e.t-POSA)%.3/.3;estrella4(C.x-12+q*26,y-8,13*Math.sin(q*PI),'#fff',1,q*2)}}
  // mareo
  if(e.t>MAREO){const a=clamp01((e.t-MAREO)/.2)*clamp01((DUR-e.t)/.25);for(let i=0;i<4;i++){const an=T*6+i*PI/2,x=C.x+Math.cos(an)*31,y=C.y-32+Math.sin(an)*9;if(i%2)estrella5(x,y,7.5,'#fde047',a,an);else{cx.save();cx.globalAlpha=a;cx.strokeStyle='#c084fc';cx.lineWidth=2.4;cx.lineCap='round';cx.beginPath();for(let j=0;j<=14;j++){const b=j/14*PI*3.4+T*7,rr=j/14*7.5;cx.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr)}cx.stroke();cx.restore()}}}}
};
})();
