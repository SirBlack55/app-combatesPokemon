// Rayo Hielo (ice-beam): un copo de nieve se forma y gira delante del Pokémon, sale un rayo celeste con dos hélices de
// frío y cristales de hielo que se forman a lo largo; el rival queda atrapado entre pinchos de hielo que al final estallan.
// El rayo NO persigue: apunta a donde estaba el rival al disparar. Por donde pasa, el suelo se congela (franja de hielo con
// grietas y carámbanos que se derriten poco a poco). Solo es visual: el hielo del suelo no hace nada en el combate.
(()=>{
const DUR=1.55,CARGA=.25,LLEGA=.1,CORTA=.95,ROMPE=1.05,HIELO=7;     // HIELO: segundos que dura el suelo congelado
function origen(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*22,y:d.A.y+d.uy*11,d}}
function copo(x,y,r,rot,a){cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.strokeStyle='#e0f2fe';cx.lineCap='round';
 for(let i=0;i<6;i++){cx.rotate(PI/3);cx.lineWidth=2.4;cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,-r);cx.stroke();cx.lineWidth=1.5;for(const q of[.45,.72]){cx.beginPath();cx.moveTo(-r*.2,-r*q-r*.16);cx.lineTo(0,-r*q);cx.lineTo(r*.2,-r*q-r*.16);cx.stroke()}}
 cx.restore();glow(x,y,r*1.4,'#7dd3fc',a*.7)}
function cristal(x,y,s,ang,a){cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);
 cx.fillStyle='rgba(125,211,252,.85)';cx.strokeStyle='#f0f9ff';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-s);cx.lineTo(s*.38,-s*.2);cx.lineTo(0,s*.5);cx.lineTo(-s*.38,-s*.2);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.moveTo(0,-s);cx.lineTo(s*.38,-s*.2);cx.lineTo(0,-s*.1);cx.closePath();cx.fill();cx.restore()}
CUSTOM['ice-beam']={
 mv:{cu:'ice-beam',est:'distancia'},
 choque:{fija:CARGA+LLEGA+.01},                // en un pulso el rayo sale entero desde el principio
 fallback:()=>({n:'Rayo Hielo',key:'ice-beam',p:90,cd:4,c:1,r:260,u:0,t:'ice',cat:'spe',acc:100,sty:'beam',cu:'ice-beam'}),
 start(m,tg,p){m.sc={id:'ice-beam',t:0};nuevaFx('ice-beam',m,tg,{life:DUR,p,cr:[],pin:Array.from({length:8},(_,i)=>({a:-PI/2+(i-3.5)*.36+R(-.1,.1),l:R(30,52),x:R(-22,22)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.2*s.t/CARGA:0;return s.t>=CORTA||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(t.dead&&e.t<CORTA)e.t=CORTA;
  if(e.t>=CARGA&&!e.ap){fijaRayo(e,70);e.campo=nuevaFx('_hielo',o,null,{deco:true,life:HIELO,x0:o.x,y0:o.y,x1:e.ap.x,y1:e.ap.y,rev:0,
   pz:Array.from({length:8},(_,i)=>({s:.14+i*.11+R(-.03,.03),o:R(-14,14),n:2+Math.floor(R(0,2)),h:R(14,30),sem:R(0,9)}))})}
  const O=origen(e),d=O.d;e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){const a=R(0,7),r=R(30,55);pt({x:O.x+Math.cos(a)*r,y:O.y+Math.sin(a)*r,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*4,l:.25,c:'#e0f2fe',s:R(2,3.5),g:1,sh:'d'});return}
  if(e.t<CORTA){const k=clamp01((e.t-CARGA)/LLEGA);
   if(Math.random()<.55)e.cr.push({s:R(.08,.92)*k,o:R(-9,9),z:R(5,10),a:R(-.6,.6),b:e.t});
   pt({x:lerp(O.x,d.B.x,R(0,k)),y:lerp(O.y,d.B.y,R(0,k)),vx:R(-30,30),vy:R(-30,30),l:.35,c:'#fff',s:R(1.5,2.5),g:1,sh:'d',r:R(0,6)});
   if(e.campo&&!e.cho)e.campo.rev=Math.max(e.campo.rev,k);
   if(!e.ok&&rayoToca(e,O,k,t,34)){e.ok=1;golpe(t,o,e.p);shk=Math.max(shk,5);const C=cen(t);destello(C.x,C.y,'#e0f2fe',40)}}
  if(e.t>=ROMPE&&!e.rot&&e.ok&&!t.dead){e.rot=1;const C=cen(t);imp(C.x,C.y,'ice',1.5);humo(C.x,C.y,'#e0f2fe',10,22);shk=Math.max(shk,6);
   for(let i=0;i<22;i++){const a=R(0,7),v=R(120,330);pt({x:C.x+R(-12,12),y:C.y+R(-12,20),vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,gy:600,l:R(.5,.9),c:i%3?'#e0f2fe':'#7dd3fc',s:R(3,6),sh:'d',r:a,vr:R(-10,10),g:1})}}},
 edraw(e){const t=e.tg;if(!t)return;const O=origen(e),d=O.d;
  if(e.t<CARGA+.15)copo(O.x,O.y,6+clamp01(e.t/CARGA)*16,e.t*6,e.t<CARGA?1:1-(e.t-CARGA)/.15);
  if(e.t>CARGA&&e.t<CORTA+.15){const k=clamp01((e.t-CARGA)/LLEGA),fin=e.t<CORTA?1:1-(e.t-CORTA)/.15,X=lerp(O.x,d.B.x,k),Y=lerp(O.y,d.B.y,k);
   cx.save();cx.lineCap='round';
   for(const [lw,c,a,md] of [[30,'#0ea5e9',.35,'source-over'],[18,'#38bdf8',.75,'source-over'],[10,'#bae6fd',.9,'source-over'],[4,'#fff',1,'lighter']]){cx.globalCompositeOperation=md;cx.globalAlpha=a*fin;cx.strokeStyle=c;cx.lineWidth=lw*(1+.08*Math.sin(T*50));cx.beginPath();cx.moveTo(O.x,O.y);cx.lineTo(X,Y);cx.stroke()}
   cx.globalCompositeOperation='lighter';
   for(const f of[0,PI]){cx.globalAlpha=.85*fin;cx.strokeStyle=f?'#e0f2fe':'#7dd3fc';cx.lineWidth=2;cx.beginPath();for(let i=0;i<=40;i++){const s=i/40*k,w=Math.sin(s*d.L/14-T*26+f)*11;cx.lineTo(lerp(O.x,d.B.x,s)+d.nx*w,lerp(O.y,d.B.y,s)+d.ny*w)}cx.stroke()}
   cx.restore();glow(O.x,O.y,24,'#e0f2fe',fin);glow(X,Y,30,'#7dd3fc',fin*.9)}
  // cristales que se forman a lo largo del rayo
  for(const c of e.cr){const u=(e.t-c.b)/.5;if(u>=1)continue;const x=lerp(O.x,d.B.x,c.s)+d.nx*c.o,y=lerp(O.y,d.B.y,c.s)+d.ny*c.o;cristal(x,y,c.z*Math.min(1,u*4),c.a,(1-u))}
  // el rival atrapado entre pinchos de hielo
  if(e.ok&&!t.dead&&e.t<ROMPE){const C=cen(t),g=clamp01((e.t-CARGA-LLEGA)/.35);aura(C.x,C.y+6,46,40,'#bae6fd',.6*g);
   const L=[...e.pin].sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));for(const q of L)cristal(C.x+q.x,C.y+26-q.l*g*.3,q.l*g,q.a+PI/2,.95)}}
};
// Suelo congelado por donde pasó el rayo: franja de hielo con brillo y grietas + grupos de carámbanos que se derriten
function caramb(x,y,h,ang,a){cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);const w=h*.28;
 const G=cx.createLinearGradient(-w,0,w,0);G.addColorStop(0,'rgba(224,242,254,.95)');G.addColorStop(.5,'rgba(125,211,252,.9)');G.addColorStop(1,'rgba(56,189,248,.85)');
 cx.fillStyle=G;cx.strokeStyle='rgba(240,249,255,.95)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(-w,0);cx.lineTo(-w*.5,-h*.7);cx.lineTo(0,-h);cx.lineTo(w*.5,-h*.65);cx.lineTo(w,0);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.moveTo(-w*.5,-h*.7);cx.lineTo(0,-h);cx.lineTo(-w*.1,-h*.2);cx.closePath();cx.fill();cx.restore()}
CUSTOM['_hielo']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=HIELO-e.t;
  if(e.life<.4&&!e.roto){e.roto=1;for(const p of e.pz){if(p.s>e.rev)continue;const P=this.punto(e,p.s,p.o);for(let i=0;i<4;i++)pt({x:P.x,y:P.y-R(4,16),vx:R(-60,60),vy:-R(40,120),gy:500,l:R(.3,.6),c:'#e0f2fe',s:R(2,3.5),sh:'d',r:R(0,6),g:1})}}},
 punto(e,s,o){const dx=e.x1-e.x0,dy=e.y1-e.y0,L=Math.hypot(dx,dy)||1;return{x:e.x0+dx*s-dy/L*o,y:e.y0+dy*s+dx/L*o*.55}},
 alfa(e){return Math.min(1,e.t/.12)*clamp01(e.life/1.5)},
 esuelo(e){const a=this.alfa(e);if(a<=0||e.rev<=0)return;const N=16,dx=e.x1-e.x0,dy=e.y1-e.y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L*.55,ex=dx/L*30,ey=dy/L*30;
  const P=[],Q=[];for(let i=0;i<=N;i++){const s=i/N*e.rev,w=(i==0?10:20+8*Math.sin(i*1.7+e.x0))*(i==N&&e.rev>=1?.6:1),x=e.x0+ex+(dx-ex)*s,y=e.y0+4+ey+(dy-ey)*s;P.push([x+nx*w,y+ny*w]);Q.push([x-nx*w,y-ny*w])}
  cx.globalAlpha=.62*a;const G=cx.createLinearGradient(e.x0,e.y0,e.x1,e.y1);G.addColorStop(0,'#bae6fd');G.addColorStop(1,'#e0f2fe');cx.fillStyle=G;
  cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=N;i>=0;i--)cx.lineTo(Q[i][0],Q[i][1]);cx.closePath();cx.fill();
  cx.globalAlpha=.85*a;cx.strokeStyle='#f0f9ff';cx.lineWidth=2;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();cx.beginPath();Q.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke();
  // grietas y reflejo del hielo
  cx.globalAlpha=.55*a;cx.strokeStyle='#7dd3fc';cx.lineWidth=1.2;for(let i=1;i<N;i+=2){const p=P[i],q=Q[i+1]||Q[i];cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo((p[0]+q[0])/2+4,(p[1]+q[1])/2);cx.lineTo(q[0],q[1]);cx.stroke()}
  const b=(T*.35)%1;cx.globalAlpha=.5*a;cx.strokeStyle='#fff';cx.lineWidth=3;cx.lineCap='round';const i0=Math.floor(b*N),i1=Math.min(N,i0+2);if(i1<=Math.floor(e.rev*N)){const m0=P[i0],m1=Q[i1];cx.beginPath();cx.moveTo(lerp(m0[0],m1[0],.3),lerp(m0[1],m1[1],.3));cx.lineTo(lerp(m0[0],m1[0],.6),lerp(m0[1],m1[1],.6));cx.stroke()}},
 edraw(e){const a=this.alfa(e);if(a<=0)return;
  // carámbanos: aparecen cuando el rayo pasa por su sitio y al final encogen (se derriten)
  const L=e.pz.filter(p=>p.s<=e.rev).map(p=>({p,P:this.punto(e,p.s,p.o)})).sort((u,v)=>u.P.y-v.P.y);
  for(const {p,P} of L){const nace=clamp01((e.t-p.s*.12)/.15),der=clamp01(e.life/1.5),h=p.h*nace*(.4+.6*der);
   for(let i=0;i<p.n;i++){const ang=(i-(p.n-1)/2)*.38+Math.sin(p.sem+i)*.08;caramb(P.x+(i-(p.n-1)/2)*7,P.y+4,h*(i==Math.floor(p.n/2)?1:.72),ang,a)}}}};
})();
