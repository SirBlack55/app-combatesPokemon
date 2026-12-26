// Giro Rápido (rapid-spin) — como en los juegos: el Pokémon empieza a girar sobre sí mismo hasta que solo se ve un trompo de
// viento, cruza el campo dejando una espiral en el suelo, barrena al rival entre chispas y sale rebotado sin dejar de
// girar. Barre las trampas de su lado y sube su Velocidad (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.4,VIAJE=.17,ROZA=.26,DUR=CARGA+VIAJE+ROZA+.75;
CUSTOM['rapid-spin']={
 mv:{cu:'rapid-spin',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Giro Rápido',key:'rapid-spin',p:50,cd:3,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'rapid-spin',est:'contacto'}),
 start(m,tg,p){m.sc={id:'rapid-spin',t:0,p};const h=campo.haz[m.side]||{};nuevaFx('rapid-spin',m,tg,{life:DUR,p,sc:m.sc,H:[],tr:Object.keys(h).length>0,fu:0})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ROZA+.42,rebote:0,sqz:.12,sep:24,alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,an:Math.atan2(tg.y-m.y,tg.x-m.x)};tg.flash=.1;shk=Math.max(shk,9);destello(C.x,C.y,'#fff',36)}});
  if(m.dead)return r;const d=s.go?T-s.go.T0:0,v=s.t<CARGA?lerp(8,34,s.t/CARGA):s.go&&d>ROZA?lerp(34,5,clamp01((d-ROZA)/.4)):34;s.w=(s.w||m.a)+v*dt;if(!r)m.a=s.w;
  if(s.go&&d>ROZA&&!s.re){s.re=1;m.kx=(m.kx||0)-Math.cos(s.go.an)*330;m.ky=(m.ky||0)-Math.sin(s.go.an)*150}m.z=s.go&&d>ROZA?Math.sin(clamp01((d-ROZA)/.34)*PI)*20:0;m.tilt=m.embiste?.12*Math.sin(s.w):0;if(r){m.z=0;m.tilt=0}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){e.life=0;return}const d=g?T-g.T0:0;e.fu=e.t<CARGA?suave(e.t/CARGA):g&&d>ROZA?clamp01(1-(d-ROZA)/.42):1;
  if(e.fu>.4){const b=R(0,7);pt({x:o.x+Math.cos(b)*28,y:o.y+4+Math.sin(b)*12,vx:-Math.sin(b)*190,vy:Math.cos(b)*80-R(10,60),l:.35,c:Math.random()<.5?'#e7e5e4':'#fff',s:R(3,5)})}
  if(o.embiste||(g&&d<ROZA+.3)){const L=e.H[e.H.length-1];const D=L?Math.hypot(L.x-o.x,L.y-6-o.y):0;if(!L)e.H.push({x:o.x,y:o.y+6,T0:T});else for(let i=1,n=Math.min(60,Math.floor(D/3));i<=n;i++)e.H.push({x:lerp(L.x,o.x,i/n),y:lerp(L.y,o.y+6,i/n),T0:T})}
  if(g&&d<ROZA){shk=Math.max(shk,5);const t=g.tg;if(t&&!t.dead){t.x+=Math.sin(T*95)*1.2;if(Math.floor(T*18)%2)t.flash=.03}for(let i=0;i<2;i++){const a=g.an+PI/2*(i?1:-1)+R(-.5,.5);pt({x:g.x-Math.cos(g.an)*10,y:g.y,vx:Math.cos(a)*R(180,380),vy:Math.sin(a)*R(180,380),l:.28,c:i?'#fde047':'#fff',s:3,sh:'v',g:1})}}
  if(g&&d>=ROZA&&!e.fi){e.fi=1;shk=Math.max(shk,11);onda(g.x,g.y,'#e2e8f0',95);humo(g.gx,g.gy+5,'#d6d3d1',4,15);if(e.tr)for(let i=0;i<22;i++){const a=R(0,7);pt({x:o.x,y:o.y,vx:Math.cos(a)*R(160,380),vy:Math.sin(a)*R(80,190)-60,gy:240,l:R(.5,.9),c:['#a8a29e','#78716c','#c084fc','#e5e7eb'][i%4],s:R(3,6),sh:'r',r:a,vr:R(-9,9)})}}},
 // cono de viento: mitades trasera y delantera
 trompo(e,tras){const o=e.o,k=e.fu;if(k<=.05||o.dead)return;const y0=o.y+6-(o.z||0);cx.save();cx.lineCap='round';for(let i=0;i<8;i++){const s=i/7,r=(13+30*Math.sin(clamp01(s*.8+.1)*PI*.86))*(.6+.4*k),y=y0-s*76,a0=tras?PI:0;cx.globalAlpha=.24*k;cx.fillStyle=tras?'#94a3b8':'#e2e8f0';cx.beginPath();cx.ellipse(o.x,y,r,r*.3+4,0,a0,a0+PI);cx.fill();for(let j=0;j<2;j++){const b=(T*25+i*.75+j*PI)%(PI*2),b0=Math.max(a0,b),b1=Math.min(a0+PI,b+2.1);if(b1-b0>.08){cx.globalAlpha=(tras?.55:.95)*k;cx.strokeStyle=j?'#cbd5e1':'#fff';cx.lineWidth=3-s;cx.beginPath();cx.ellipse(o.x,y,r,r*.3,0,b0,b1);cx.stroke()}}}cx.restore()},
 esuelo(e){const o=e.o,H=e.H;if(H.length>1){cx.save();cx.lineCap='round';cx.lineJoin='round';for(let j=0;j<2;j++){cx.strokeStyle=j?'#fff':'#78716c';cx.lineWidth=j?2:5;for(let i=1;i<H.length;i++){const a=clamp01(1-(T-H[i].T0)/.7);if(a<=0)continue;cx.globalAlpha=a*(j?.9:.5);const f=q=>[H[q].x+Math.cos(q*.55)*15,H[q].y+Math.sin(q*.55)*7],A=f(i-1),B=f(i);cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.stroke()}}cx.restore()}
  if(e.fu>0&&!o.dead){cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=T*(19-i*3)+i*2;cx.globalAlpha=.75*e.fu;cx.strokeStyle=i%2?'#d6d3d1':'#fff';cx.lineWidth=3;cx.beginPath();cx.ellipse(o.x,o.y+6,26+i*11,11+i*4.6,0,an,an+1.7);cx.stroke()}cx.restore()}this.trompo(e,true)},
 edraw(e){this.trompo(e,false);const g=e.go;if(!g)return;const d=T-g.T0;if(d<ROZA)estrella4(g.x-Math.cos(g.an)*12,g.y,30+9*Math.sin(T*70),'#fef9c3',.9,T*14);else{const u=(d-ROZA)/.4;if(u<1){cx.save();cx.translate(g.x,g.y);cx.lineCap='round';for(let i=0;i<4;i++){const b=i*PI/2+u*4;cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#fff':'#cbd5e1';cx.lineWidth=8*(1-u)+1;cx.beginPath();cx.arc(0,0,24+suave(u*1.6)*58,b,b+1);cx.stroke()}cx.restore()}}}
};
})();
