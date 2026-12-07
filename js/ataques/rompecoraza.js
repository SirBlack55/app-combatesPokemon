// Rompecoraza (shell-smash) — como en los juegos: al Pokémon lo envuelve un caparazón, el caparazón se va agrietando
// con crujidos y de golpe revienta en pedazos que salen volando, con un estallido de energía roja: sube mucho el Ataque,
// el At. Esp. y la Velocidad (flechas arriba) y baja la Defensa y la Def. Esp. (esas flechas las pone _fx.js solo).
(()=>{
const FORMA=.18,GRIETA=.58,DUR=1.6,NG=7;
CUSTOM['shell-smash']={
 mv:{cu:'shell-smash'},
 fallback:()=>({n:'Rompecoraza',key:'shell-smash',p:0,cd:14,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:2,spa:2,spe:2,def:-1,spd:-1},d:'+2 Ataque, At. Esp. y Velocidad; −1 Defensa y Def. Esp.'},acc:0,cu:'shell-smash'}),
 visual(m){m.sc={id:'shell-smash',t:0};const gr=Array.from({length:NG},()=>{const a=R(0,7),P=[[Math.cos(a)*.95,Math.sin(a)*.95]];let x=P[0][0],y=P[0][1];for(let i=0;i<4;i++){x*=R(.6,.8);y*=R(.6,.8);x+=R(-.15,.15);y+=R(-.15,.15);P.push([x,y])}return P});
  nuevaFx('shell-smash',m,null,{life:DUR,gr,tr:[]})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<GRIETA?.2+.1*Math.sin(t*40)*clamp01((t-FORMA)/.3):0;if(t>GRIETA-.25&&t<GRIETA)m.x+=Math.sin(t*120)*.8;m.z=t>GRIETA&&t<GRIETA+.2?Math.sin((t-GRIETA)/.2*PI)*14:0;return t>=GRIETA+.3||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t>=GRIETA&&!e.roto){e.roto=1;shk=Math.max(shk,10);destello(C.x,C.y,'#fff',70);luz(o.x,o.y,'#ef4444',160,.6);onda(C.x,C.y,'#fca5a5',140);
   for(let i=0;i<16;i++){const a=i/16*PI*2+R(-.2,.2),v=R(160,320);e.tr.push({x:C.x+Math.cos(a)*30,y:C.y+Math.sin(a)*36,z:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5,vz:-R(150,320),r:R(0,6),vr:R(-12,12),s:R(6,11),g:o.y+R(-6,10),P:Array.from({length:4},(_,k)=>[Math.cos(k*1.6+R(-.3,.3))*R(.6,1),Math.sin(k*1.6+R(-.3,.3))*R(.6,1)])})}
   for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,330),vy:Math.sin(a)*R(150,330)-60,l:R(.4,.7),c:i%2?'#ef4444':'#fdba74',s:R(3,5),g:i%2})}
   flechasStat(o,['atk','spa','spe'],.15)}
  for(const q of e.tr){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz+=900*dt;q.z+=q.vz*dt;q.r+=q.vr*dt;if(q.y+q.z>q.g){q.z=q.g-q.y;q.vz*=-.3;q.vx*=.6;q.vy*=.6;q.vr*=.5}}},
 esuelo(e){const o=e.o;if(e.roto){const u=clamp01((e.t-GRIETA)/.6);aura(o.x,o.y+2,60+u*20,26,'#dc2626',.5*(1-u))}},
 edraw(e){const o=e.o,C=cen(o);
  if(e.t<GRIETA){const k=suave(e.t/FORMA),rx=36,ry=44,cr=clamp01((e.t-FORMA)/(GRIETA-FORMA-.05));
   cx.save();cx.globalAlpha=k;const G=cx.createRadialGradient(C.x-10,C.y-14,4,C.x,C.y,ry);G.addColorStop(0,'rgba(255,255,255,.55)');G.addColorStop(.7,'rgba(203,213,225,.35)');G.addColorStop(1,'rgba(148,163,184,.6)');
   cx.fillStyle=G;cx.beginPath();cx.ellipse(C.x,C.y,rx,ry,0,0,7);cx.fill();cx.strokeStyle='#e2e8f0';cx.lineWidth=3;cx.stroke();
   cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2;cx.beginPath();cx.ellipse(C.x-8,C.y-10,rx*.6,ry*.6,0,-2.6,-1.6);cx.stroke();
   // grietas que se van abriendo
   cx.lineCap='round';cx.lineJoin='round';for(const P of e.gr){const n=Math.round(cr*(P.length-1));if(n<1)continue;for(const [lw,c] of [[3,'rgba(30,41,59,.7)'],[1.2,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();for(let i=0;i<=n;i++)cx.lineTo(C.x+P[i][0]*rx,C.y+P[i][1]*ry);cx.stroke()}}
   cx.restore();return}
  const u=(e.t-GRIETA)/.4;if(u<1){estrella4(C.x,C.y,80*(1-u*.4),'#fecaca',1-u,u);aura(C.x,C.y,50+u*40,56+u*40,'#ef4444',.5*(1-u))}
  // pedazos del caparazón volando
  const a=clamp01(1-(e.t-GRIETA-.6)/.5);for(const q of e.tr){cx.save();cx.translate(q.x,q.y+q.z);cx.rotate(q.r);cx.globalAlpha=a;cx.fillStyle='#cbd5e1';cx.strokeStyle='#f8fafc';cx.lineWidth=1.5;cx.beginPath();for(const p of q.P)cx.lineTo(p[0]*q.s,p[1]*q.s);cx.closePath();cx.fill();cx.stroke();cx.restore()}}
};
})();
