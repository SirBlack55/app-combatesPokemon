// Rueda Aural (aura-wheel) — como en Espada y Escudo (Morpeko): el Pokémon crea a su alrededor una rueda de energía como
// la de un hámster, corre dentro cada vez más rápido echando chispas sin moverse del sitio y sale rodando: arrolla al
// rival, se queda patinando encima de él y rebota. Eléctrica y amarilla con Morpeko saciado; Siniestra y morada con
// Morpeko voraz (el tipo lo cambia el motor). Sube la Velocidad (lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.62,VIAJE=.22,ROZA=.38,DUR=CARGA+VIAJE+ROZA+.8,RR=43;
const PAL={elec:{o:'#a16207',m:'#facc15',c:'#fef9c3',s:'#fb923c',f:'#eab308'},dark:{o:'#1e0b36',m:'#7e22ce',c:'#f0abfc',s:'#c026d3',f:'#581c87'}};
function rueda(x,y,r,rot,P,a){if(a<=0||r<2)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a)*.22;cx.fillStyle=P.m;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.globalAlpha=clamp01(a);cx.rotate(rot);
 cx.lineCap='round';for(const [lw,c] of [[13,P.o],[9,P.m],[3,P.c]]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.arc(0,0,r,0,7);cx.stroke()}
 for(let i=0;i<10;i++){const an=i/10*PI*2;cx.save();cx.rotate(an);cx.fillStyle=P.o;cx.beginPath();cx.moveTo(r+3,-7);cx.lineTo(r+15,2);cx.lineTo(r+3,7);cx.fill();cx.fillStyle=P.c;cx.beginPath();cx.moveTo(r+3,-4);cx.lineTo(r+11,2);cx.lineTo(r+3,4);cx.fill();cx.restore()}
 cx.globalAlpha*=.75;cx.lineWidth=3;cx.strokeStyle=P.c;for(let i=0;i<4;i++){cx.beginPath();cx.arc(0,0,Math.max(.1,r-9),i*PI/2,i*PI/2+.7);cx.stroke()}cx.restore()}
CUSTOM['aura-wheel']={
 mv:{cu:'aura-wheel',r:300,tk:0,est:'distancia'},
 fallback:()=>({n:'Rueda Aural',key:'aura-wheel',p:110,cd:4.8,c:1,r:300,u:0,tk:0,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'aura-wheel',est:'distancia'}),
 start(m,tg,p){m.sc={id:'aura-wheel',t:0,p};nuevaFx('aura-wheel',m,tg,{life:DUR,p,sc:m.sc,rot:0,w:0,H:[],x:m.x,y:m.y-32,sg:tg.x>=m.x?1:-1})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:ROZA+.25,rebote:0,sqz:.1,sep:30,alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg};shk=Math.max(shk,12);tg.flash=.1}});
  m.ph+=dt*(s.t<CARGA+VIAJE+ROZA?22:0);if(s.go&&!s.re&&T-s.go.T0>ROZA){s.re=1;m.kx=(m.kx||0)-Math.cos(m.a)*260;m.ky=(m.ky||0)-Math.sin(m.a)*120}return r},
 eup(e,dt){const o=e.o,P=PAL[e.p.t]||PAL.elec;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const g=e.go=e.sc.go;if(!g&&o.sc!==e.sc){e.life=0;return}
  e.w=Math.min(30,e.w+dt*(e.t<CARGA?52:0));if(g&&T-g.T0>ROZA)e.w=Math.max(2,e.w-dt*70);e.rot+=e.w*dt*e.sg;const C=cen(o);e.x=C.x;e.y=C.y+2;
  const rueda_=!g||T-g.T0<ROZA;if(o.embiste){e.H.push({x:o.x,y:o.y+6,T0:T});shk=Math.max(shk,4)}
  if(rueda_&&e.t>.2)for(let i=0;i<3;i++)pt({x:e.x-e.sg*R(0,16),y:e.y+RR+R(-4,2),vx:-e.sg*R(120,340)*Math.min(1,e.w/26),vy:-R(20,190),gy:420,l:R(.25,.5),c:[P.c,P.m,P.s][i],s:R(2,3.6),sh:'v',g:1});
  if(g&&T-g.T0<ROZA){const t=g.tg;shk=Math.max(shk,7);if(t&&!t.dead){t.x+=Math.sin(T*95)*1.5;if(Math.floor(T*18)%2)t.flash=.03}const a=R(0,7);pt({x:g.x+R(-10,10),y:g.y+R(-10,10),vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:.3,c:P.c,s:3,sh:'v',g:1})}
  if(g&&T-g.T0>=ROZA&&!e.fin){e.fin=1;shk=Math.max(shk,14);destello(g.x,g.y,P.c,80);onda(g.x,g.y,P.m,110);luz(g.gx,g.gy,P.m,180,.5);chispas(g.x,g.y,P.m,18,380)}},
 esuelo(e){const P=PAL[e.p.t]||PAL.elec;if(e.H.length>1){cx.save();cx.lineCap='round';for(let i=1;i<e.H.length;i++){const a=clamp01(1-(T-e.H[i].T0)/.9);if(a<=0)continue;for(const [lw,c,al] of [[15,'#1c1917',.5],[8,P.f,.85],[2.5,P.c,1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*a;cx.beginPath();cx.moveTo(e.H[i-1].x,e.H[i-1].y);cx.lineTo(e.H[i].x,e.H[i].y);cx.stroke()}}cx.restore()}
  if(e.t<CARGA)aura(e.x,e.o.y+6,60*e.t/CARGA,22*e.t/CARGA,P.f,.6)},
 edraw(e){const o=e.o,P=PAL[e.p.t]||PAL.elec,g=e.go,d=g?T-g.T0:0,k=suave(e.t/.25),f=g?clamp01(1-(d-ROZA-.1)/.35):1;if(o.dead)return;
  rueda(e.x,e.y,RR*k*(1+(1-f)*.6),e.rot,P,f*.95);if(f>0&&e.t>.15)for(let i=0;i<3;i++){const an=R(0,7),b=an+R(.5,1.2),r=RR*k+6;relampago(e.x+Math.cos(an)*r,e.y+Math.sin(an)*r,e.x+Math.cos(b)*(r+12),e.y+Math.sin(b)*(r+12),{n:4,amp:9,w:2,c:P.m,a:f*Math.min(1,e.w/18)})}
  if(g&&d<ROZA){estrella4(g.x-Math.cos(o.a)*10,g.y,38+12*Math.sin(T*60),P.c,.9,T*9);aura(g.x,g.y,34,34,P.m,.4)}
  if(g&&d>=ROZA){const u=(d-ROZA)/.4;if(u<1){for(let i=0;i<7;i++){const an=i/7*PI*2+g.T0;relampago(g.x+Math.cos(an)*14,g.y+Math.sin(an)*14,g.x+Math.cos(an)*(50+u*66),g.y+Math.sin(an)*(42+u*50),{n:5,amp:12,w:2.6,c:i%2?P.m:P.s,a:1-u})}aura(g.x,g.y,54*(1-u),50*(1-u),P.m,.65*(1-u))}}}
};
})();
