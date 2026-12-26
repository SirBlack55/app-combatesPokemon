// Velocidad Extrema (extreme-speed) — como en los juegos y el anime (Arcanine, Lucario): el Pokémon tiembla un instante, deja
// su silueta atrás y desaparece: solo se ve una cuchillada de luz que cruza el campo. El rival recibe el golpe… y los demás
// tajos de luz le llegan después, desde todas partes, tan deprisa que el estampido suena al final. Choca como embestida.
(()=>{
const CARGA=.17,VIAJE=.075,NC=6,CAD=.045,LLUVIA=NC*CAD+.05,DUR=CARGA+VIAJE+LLUVIA+.75;
function tajo(x0,y0,x1,y1,w,a){if(a<=0)return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;cx.save();for(const [k,c,q] of [[1.9,'#1d4ed8',.4],[1.15,'#38bdf8',.8],[.75,'#fde68a',.9],[.4,'#fff',1]]){cx.globalAlpha=clamp01(q*a);cx.fillStyle=c;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(x0+dx*.72+nx*w*k,y0+dy*.72+ny*w*k,x1,y1);cx.quadraticCurveTo(x0+dx*.72-nx*w*k,y0+dy*.72-ny*w*k,x0,y0);cx.fill()}cx.restore()}
CUSTOM['extreme-speed']={
 mv:{cu:'extreme-speed',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Velocidad Extrema',key:'extreme-speed',p:80,cd:3.9,c:1,r:300,u:0,tk:1,pr:2,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'extreme-speed',est:'contacto'}),
 start(m,tg,p){m.sc={id:'extreme-speed',t:0,p};nuevaFx('extreme-speed',m,tg,{life:DUR,p,sc:m.sc,x0:m.x,y0:m.y,C:Array.from({length:NC},(_,i)=>({a:i*2.4+R(-.3,.3),l:R(84,128)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:LLUVIA+.26,rebote:0,sqz:.3,sep:32,alGolpe(tg){const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,an:Math.atan2(tg.y-s.y0,tg.x-s.x0)};golpe(tg,m,s.p);tg.flash=.1;shk=Math.max(shk,10);destello(C.x,C.y,'#fff',40)}});
  if(m.dead)return r;if(s.t<CARGA)m.x+=Math.sin(s.t*160)*1.5;m.tilt=m.embiste?(Math.cos(m.a)<0?-1:1)*.35:0;const d=s.go?T-s.go.T0:-1;m.invA=d>=0&&d<LLUVIA?.12:null;if(d>=LLUVIA&&!s.fi){s.fi=1;m.kx=(m.kx||0)-Math.cos(s.go.an)*190;m.ky=(m.ky||0)-Math.sin(s.go.an)*90}if(r){m.invA=null;m.tilt=0}return r},
 eup(e,dt){const o=e.o,g=e.go=e.sc.go;e.t+=dt;e.life=DUR-e.t;if(o.dead)o.invA=null;if(!g&&(o.dead||o.sc!==e.sc)){e.life=0;return}
  if(e.t<CARGA){e.x0=o.x;e.y0=o.y;pt({x:o.x+R(-26,26),y:o.y-R(0,66),vx:-Math.cos(o.a)*R(80,200),vy:R(-10,10),l:.18,c:'#e0f2fe',s:3,sh:'k',r:o.a});return}
  if(!e.sa){e.sa=1;e.x0=e.sc.x0==null?o.x:e.sc.x0;e.y0=e.sc.y0==null?o.y:e.sc.y0;shk=Math.max(shk,7);destello(e.x0,e.y0-34,'#f0f9ff',44);humo(e.x0,e.y0+5,'#d6d3d1',6,15)}
  if(o.embiste||!g){e.x1=o.x;e.y1=o.y}if(!g)return;const d=T-g.T0,t=g.tg;
  while((e.n||0)<NC&&d>=.05+(e.n||0)*CAD){const c=e.C[e.n||0];e.n=(e.n||0)+1;c.t=T;shk=Math.max(shk,6);if(t&&!t.dead){t.flash=.035;t.x+=Math.cos(c.a)*4;t.y+=Math.sin(c.a)*2}for(let i=0;i<4;i++){const a=c.a+R(-.5,.5);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(200,420),vy:Math.sin(a)*R(160,340),l:.22,c:i%2?'#fff':'#7dd3fc',s:3,sh:'v',g:1})}}
  if(d>=LLUVIA&&!e.ok){e.ok=1;shk=Math.max(shk,17);hs=Math.max(hs,.05);onda(g.x,g.y,'#e0f2fe',150);destello(g.x,g.y,'#fff',74);luz(g.gx,g.gy,'#7dd3fc',190,.6);chispas(g.x,g.y,'#fde68a',18,420);humo(g.gx,g.gy+5,'#d6d3d1',5,16)}},
 esuelo(e){const a=clamp01(e.life/.5);if(e.x1!=null){const dx=e.x1-e.x0,dy=e.y1-e.y0;cx.save();cx.lineCap='round';for(const [w,c,q] of [[9,'#57534e',.45],[3,'#e0f2fe',.9*clamp01(1-(e.t-CARGA)/.6)]]){cx.globalAlpha=q*a;cx.strokeStyle=c;cx.lineWidth=w;for(const s of [-7,7]){cx.beginPath();cx.moveTo(e.x0,e.y0+6+s*.4);cx.lineTo(e.x0+dx,e.y0+dy+6+s*.4);cx.stroke()}}cx.restore()}
  const u=(e.t-CARGA)/.35;if(u>0&&u<1)elipse(e.x0,e.y0+5,16+suave(u)*60,'#fff',1-u,5*(1-u)+1,.42);if(e.ok){const g=e.go,d=T-g.T0-LLUVIA;for(let i=0;i<3;i++){const v=clamp01((d-i*.06)/.42);if(v>0&&v<1)elipse(g.gx,g.gy+6,22+suave(v)*(140-i*24),['#fff','#7dd3fc','#fde68a'][i],1-v,10*(1-v)+1,.42)}}},
 edraw(e){const o=e.o,g=e.go;
  if(e.t<CARGA&&!o.dead){for(const q of [-1,1])copiaSprite(o,o.x+q*(5+9*Math.abs(Math.sin(e.t*70))),o.y,.4,'brightness(1.4) saturate(.6)');return}
  // silueta que se queda atrás
  const s=1-(e.t-CARGA)/.4;if(s>0&&!o.dead){for(let i=0;i<3;i++)copiaSprite(o,lerp(e.x0,e.x1==null?e.x0:e.x1,i*.17),lerp(e.y0,e.y1==null?e.y0:e.y1,i*.17),s*(.6-i*.14),'brightness(0) invert(.75) sepia(1) saturate(5) hue-rotate(165deg)')}
  if(e.x1!=null){const q=g?clamp01(1-(T-g.T0)/.22):1;if(q>0){tajo(e.x0,e.y0-34,g?g.x+Math.cos(g.an)*46:o.x,g?g.y+Math.sin(g.an)*30:o.y-34,19*q,q);const an=Math.atan2(e.y1-e.y0,e.x1-e.x0);for(let i=0;i<3;i++){const u=.3+i*.28,x=lerp(e.x0,e.x1,u),y=lerp(e.y0,e.y1,u)-34;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=q;cx.strokeStyle='#f0f9ff';cx.lineWidth=4*q+.5;cx.beginPath();cx.ellipse(0,0,7+(1-q)*9,22+(1-q)*34,0,0,7);cx.stroke();cx.restore()}}}
  if(!g)return;const d=T-g.T0;
  // los golpes que llegan tarde: tajos por todos lados con la silueta del atacante en la punta
  for(const c of e.C){if(c.t==null)continue;const u=(T-c.t)/.2;if(u>=1)continue;const X=Math.cos(c.a)*c.l,Y=Math.sin(c.a)*c.l*.75;tajo(g.x-X,g.y-Y,g.x+X,g.y+Y,13*(1-u),1-u);if(u<.5&&!o.dead)copiaSprite(o,g.gx+X*.8,g.gy+Y*.8,.7*(1-u*2),'brightness(1.3) saturate(.7)');estrella4(g.x+X*.1,g.y+Y*.1,26*(1-u),'#fff',1-u,c.a)}
  if(e.ok){const u=(d-LLUVIA)/.34;if(u<1){cx.save();cx.translate(g.x,g.y);cx.rotate(.2);for(let i=0;i<12;i++){const b=i/12*PI*2,l=(60+(i%3)*34)*(.45+suave(u*1.6)*.75),w=(i%2?.085:.055)*(1-u);cx.globalAlpha=1-u;cx.fillStyle=i%3?'#fff':'#7dd3fc';cx.beginPath();cx.moveTo(Math.cos(b-w)*22,Math.sin(b-w)*22);cx.lineTo(Math.cos(b)*l,Math.sin(b)*l);cx.lineTo(Math.cos(b+w)*22,Math.sin(b+w)*22);cx.closePath();cx.fill()}cx.restore();estrella4(g.x,g.y,96*(1-u),'#e0f2fe',1-u,u)}}}
};
})();
