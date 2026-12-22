// Electroderrape (electro-drift) — como en Escarlata y Púrpura (Miraidon): el Pokémon arranca los motores entre anillos de
// neón y sale disparado derrapando: da una vuelta completa alrededor del rival, cada vez más cerrada, dejando en el suelo
// dos estelas de luz cian y magenta, y lo embiste de costado con una descarga que las enciende enteras (pega más si es
// súper eficaz: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.42,VIAJE=.62,DUR=CARGA+VIAJE+1,KY=.55;
CUSTOM['electro-drift']={
 mv:{cu:'electro-drift',r:310,tk:1,est:'contacto'},
 fallback:()=>({n:'Electroderrape',key:'electro-drift',p:100,cd:4.6,c:1,r:310,u:0,tk:1,t:'elec',cat:'spe',acc:100,sty:'orb',fx:{k:'pot',f:'eficaz',b:100,p:100},cu:'electro-drift',est:'contacto'}),
 start(m,tg,p){m.sc={id:'electro-drift',t:0,p};nuevaFx('electro-drift',m,tg,{life:DUR,p,sc:m.sc,H:[]})},
 run(m,dt,s){const tg0=m.tg,r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:0,sqz:.35,sep:34,
   alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,an:Math.atan2(tg.y-m.y,tg.x-m.x)};tg.flash=.15;shk=Math.max(shk,16);imp(C.x,C.y,'elec',1.2);destello(C.x,C.y,'#a5f3fc',60);luz(tg.x,tg.y,'#22d3ee',210,.6);chispas(C.x,C.y,'#67e8f9',18,420);tg.kx=(tg.kx||0)+Math.cos(s.go.an)*200;m.kx=(m.kx||0)+Math.sin(s.go.an)*60}});
  if(s.t<CARGA&&!m.dead)m.x+=Math.sin(s.t*130)*.9*s.t/CARGA;
  if((m.embiste||(s.h&&!s.fj))&&s.x0!=null&&tg0){if(s.r0==null){const dx=s.x0-tg0.x,dy=(s.y0-tg0.y)/KY;s.r0=Math.hypot(dx,dy);s.b0=Math.atan2(dy,dx);s.sg=dx<0?1:-1}
   const u=clamp01((s.t-CARGA)/VIAJE),v=u*u*(2-u)+0,R1=lerp(s.r0,38,suave(u*1.15)),b=s.b0+s.sg*PI*2*lerp(u,v,.5),px=m.x,py=m.y;
   const X=tg0.x+Math.cos(b)*R1,Y=tg0.y+Math.sin(b)*R1*KY;m.x=Math.max(LIM.x0-20,Math.min(LIM.x1+20,X));m.y=Math.max(LIM.y0-20,Math.min(LIM.y1+20,Y));if(s.h)s.fj=1;
   const an=Math.atan2(Y-(s.py==null?Y:s.py),X-(s.px==null?X-1:s.px));s.px=X;s.py=Y;m.a=s.h?Math.atan2(tg0.y-m.y,tg0.x-m.x):an;m.tilt=s.h?0:(Math.cos(an)<0?-1:1)*.26;m.sqz=.18}
  if(s.h)m.tilt=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){e.life=0;return}rastro(e.ra||(e.ra={}),o,7);
  if(o.embiste){e.H.push({x:o.x,y:o.y+6,a:o.a});shk=Math.max(shk,3);for(let i=0;i<3;i++)pt({x:o.x-Math.cos(o.a)*20+R(-6,6),y:o.y+R(-2,8),vx:-Math.cos(o.a)*R(60,220)+R(-40,40),vy:-Math.sin(o.a)*R(40,120)-R(10,90),gy:260,l:R(.25,.45),c:['#67e8f9','#e879f9','#fff'][i],s:R(2,3.6),sh:'v',g:1})}
  else if(e.t<CARGA){for(let i=0;i<2;i++)pt({x:o.x-Math.cos(o.a)*18,y:o.y+4,vx:-Math.cos(o.a)*R(120,300),vy:-R(0,60),l:.3,c:i?'#e879f9':'#67e8f9',s:R(2,4),g:1})}},
 esuelo(e){const H=e.H,n=H.length,g=e.go,d=g?T-g.T0:0,a=clamp01((DUR-e.t)/.5);if(e.t<CARGA&&!e.o.dead){const k=e.t/CARGA;for(let i=0;i<3;i++){const q=(e.t*3+i/3)%1;elipse(e.o.x,e.o.y+6,14+q*52,i%2?'#e879f9':'#22d3ee',(1-q)*k,4*(1-q)+1,.42)}}
  if(n>1){cx.save();cx.lineCap='round';cx.lineJoin='round';const br=g?1+2.2*Math.exp(-d*5):1;for(const [sd,c] of [[-1,'#22d3ee'],[1,'#e879f9']]){const P=H.map(p=>[p.x-Math.sin(p.a)*8*sd,p.y+Math.cos(p.a)*5*sd]);for(const [w,col,al] of [[11,'#0f172a',.45],[7*Math.min(1.7,br),c,.75],[2.4,'#fff',.95]]){cx.globalAlpha=al*a;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()}}cx.restore();
   if(g&&d<.45)for(let i=0;i<5;i++){const j=Math.floor(R(0,n-1)),k=Math.min(n-1,j+Math.floor(R(4,10)));relampago(H[j].x,H[j].y-4,H[k].x,H[k].y-R(6,30),{n:5,amp:12,w:2,c:i%2?'#e879f9':'#22d3ee',a:1-d/.45})}}
  if(g){for(let i=0;i<2;i++){const q=clamp01(d/.55-i*.18);if(q>0&&q<1)elipse(g.gx,g.gy+5,24+suave(q)*120,i?'#e879f9':'#a5f3fc',1-q,9*(1-q)+1,.42)}}},
 edraw(e){const o=e.o,g=e.go;if(o.dead)return;const C=cen(o);if(e.ra)dibujaRastro(e.ra,o,'grayscale(1) sepia(1) saturate(7) hue-rotate(140deg) brightness(1.1)');
  if(!g){const k=clamp01(e.t/CARGA),ang=o.a;aura(C.x,C.y,48*k,44*k,'#0891b2',.4*k);
   // llantas de neón
   cx.save();cx.lineCap='round';for(const sd of [-1,1]){const x=C.x+sd*19*Math.abs(Math.cos(ang))+0,y=o.y-2;for(const [w,c] of [[6,'#0e7490'],[3.4,sd<0?'#67e8f9':'#f0abfc'],[1.2,'#fff']]){cx.globalAlpha=k;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(x,y,12,12,0,T*26,T*26+4.8);cx.stroke()}}cx.restore();
   if(Math.random()<.6){const an=R(0,7);relampago(C.x,C.y,C.x+Math.cos(an)*44,C.y+Math.sin(an)*38,{n:4,amp:9,w:1.8,c:Math.random()<.5?'#22d3ee':'#e879f9',a:k})}return}
  const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,48+u*50,44+u*44,'#0891b2',.65*(1-u));for(let i=0;i<7;i++){const an=i/7*PI*2+g.an,L=70+u*60;relampago(g.x,g.y,g.x+Math.cos(an)*L,g.y+Math.sin(an)*L*.8,{n:6,amp:14,w:3,c:i%2?'#e879f9':'#22d3ee',a:1-u})}
   cx.save();cx.translate(g.x,g.y);for(let i=0;i<2;i++){const r=(26+suave(u*2)*66)*(i?.68:1);cx.rotate(i?-u*1.6:u);cx.globalAlpha=1-u;cx.strokeStyle=i?'#f0abfc':'#a5f3fc';cx.lineWidth=6*(1-u)+1;cx.beginPath();for(let j=0;j<=6;j++)cx.lineTo(Math.cos(j*PI/3)*r,Math.sin(j*PI/3)*r);cx.stroke()}cx.restore();estrella4(g.x,g.y,58*(1-u*.4),'#ecfeff',1-u,u)}}
};
})();
