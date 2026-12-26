// Ultrapuño (mach-punch) — como en los juegos y el anime (Hitmonchan, Infernape): un puñetazo más rápido que el sonido: el Pokémon
// desaparece, rompe la barrera del sonido (se ve el cono de aire) y aparece con el puño ya clavado; el estampido llega
// después del golpe. Choca como embestida.
(()=>{
const CARGA=.14,VIAJE=.09,TARDA=.13,DUR=1.1;
function puno(x,y,s,an,a){if(a<=0||s<=.05)return;const f=Math.cos(an)<0?-1:1;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(s,s*f);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#450a0a';cx.lineWidth=3;cx.fillStyle='#f97316';cx.beginPath();cx.roundRect(-30,-11,18,24,5);cx.fill();cx.stroke();cx.fillStyle='#fdba74';cx.beginPath();cx.roundRect(-15,-16,30,33,9);cx.fill();cx.stroke();for(let i=0;i<4;i++){cx.beginPath();cx.roundRect(8,-17+i*8.6,13,9.2,4);cx.fill();cx.stroke()}cx.beginPath();cx.roundRect(-7,-2,20,10,5);cx.fill();cx.stroke();cx.restore()}
CUSTOM['mach-punch']={
 mv:{cu:'mach-punch',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Ultrapuño',key:'mach-punch',p:40,cd:2.6,c:1,r:300,u:0,tk:1,pr:1,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'mach-punch',est:'contacto'}),
 start(m,tg,p){m.sc={id:'mach-punch',t:0,p};nuevaFx('mach-punch',m,tg,{life:DUR,p,sc:m.sc,x0:m.x,y0:m.y})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.42,rebote:0,sqz:.4,sep:42,alGolpe(tg){const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,an:Math.atan2(tg.y-s.y0,tg.x-s.x0)};golpe(tg,m,s.p);tg.flash=.1;hs=Math.max(hs,.06);shk=Math.max(shk,7)}});if(m.dead)return r;if(s.go&&T-s.go.T0>.26&&!s.at){s.at=1;m.kx=(m.kx||0)-Math.cos(s.go.an)*230;m.ky=(m.ky||0)-Math.sin(s.go.an)*100}return r},
 eup(e,dt){const o=e.o,g=e.go=e.sc.go;e.t+=dt;e.life=DUR-e.t;if(!g&&(o.dead||o.sc!==e.sc)){e.life=0;return}if(e.t<CARGA){e.x0=o.x;e.y0=o.y;return}if(!e.sa){e.sa=1;humo(e.x0,e.y0+6,'#e7e5e4',6,14)}if(!g)return;const d=T-g.T0;if(g.tg&&!g.tg.dead){g.tx=g.tg.x;g.ty=g.tg.y}
  // el estampido, tarde
  if(d>=TARDA&&!e.bo){e.bo=1;e.T1=T;shk=Math.max(shk,14);destello(g.x,g.y,'#fff7ed',60);onda(g.x,g.y,'#fdba74',130);luz(g.gx,g.gy,'#fb923c',150,.5);if(g.tg&&!g.tg.dead)g.tg.kx=(g.tg.kx||0)+Math.cos(g.an)*40;txt.push({x:g.x,y:g.y-66,s:'¡BAM!',c:'#fdba74',l:.7});for(let i=0;i<20;i++){const a=g.an+R(-.8,.8);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(160,460),vy:Math.sin(a)*R(140,400),l:R(.25,.5),c:['#fff','#fdba74','#ea580c'][i%3],s:R(3,5.5),sh:'v',g:1})}}},
 esuelo(e){const g=e.go;if(e.t<CARGA){aura(e.x0,e.y0+6,52,23,'#7c2d12',.7*e.t/CARGA);return}const u=(e.t-CARGA)/.4;if(u<1)for(let i=0;i<2;i++){const v=clamp01(u*1.2-i*.18);if(v>0&&v<1)elipse(e.x0,e.y0+6,14+suave(v)*60,i?'#fdba74':'#fff',1-v,5*(1-v)+1,.42)}if(e.bo){const v=(T-e.T1)/.4;if(v<1)elipse(g.gx,g.gy+5,18+suave(v)*88,'#fdba74',1-v,8*(1-v)+1,.42)}},
 edraw(e){const g=e.go,o=e.o;if(e.t<CARGA){const u=e.t/CARGA,C=cen(o);puno(C.x-Math.cos(o.a)*14*u,C.y+4,.75*u,o.a,1);estrella4(C.x-Math.cos(o.a)*14,C.y+4,30*u,'#fff7ed',u,T*8);return}if(!g)return;const d=T-g.T0,ux=Math.cos(g.an),uy=Math.sin(g.an),L=Math.hypot(g.gx-e.x0,g.gy-e.y0),v=clamp01(1-d/.42);
  if(v>0){cx.save();cx.lineCap='round';for(let i=0;i<7;i++){const q=(i-3)*8,w=(i===3?6:2.6)*v;cx.globalAlpha=v*(i===3?.95:.7);cx.strokeStyle=i===3?'#fff7ed':i%2?'#fdba74':'#fff';cx.lineWidth=w;cx.beginPath();cx.moveTo(e.x0-uy*q+ux*(L*.7*(1-v)),e.y0-32+ux*q*.7+uy*(L*.7*(1-v)));cx.lineTo(g.x-ux*36-uy*q*.5,g.y-uy*36+ux*q*.4);cx.stroke()}cx.restore();
   // cono de la barrera del sonido: anillos perpendiculares que se abren
   for(let i=0;i<4;i++){const u=.25+i*.18,r=(12+i*6)*(1+d*5);cx.save();cx.translate(lerp(e.x0,g.x,u),lerp(e.y0-34,g.y,u));cx.rotate(g.an);cx.globalAlpha=v*.9;for(const [w,c] of [[7,'rgba(148,163,184,.6)'],[3,'#fff']]){cx.strokeStyle=c;cx.lineWidth=w*v;cx.beginPath();cx.ellipse(0,0,r*.32,r,0,0,7);cx.stroke()}cx.restore()}}
  if(d<.36){const k=d<TARDA?1.35:1.35+.25*Math.exp(-(d-TARDA)*18),a=clamp01((.36-d)/.12),vi=d<TARDA?Math.sin(T*140)*1.6:0;puno(g.x-ux*2+vi,g.y+3-uy*2,k*1.12,g.an,a)}
  if(e.bo){const u=(T-e.T1)/.3;if(u<1){cx.save();cx.translate(g.x+ux*8,g.y+uy*8);cx.rotate(g.an);cx.globalAlpha=1-u;for(const [q,c] of [[1.2,'#ea580c'],[.95,'#fde047'],[.55,'#fff']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<20;i++){const b=i/20*PI*2,r=(i%2?20:44+(i%3)*7)*q*(.55+.6*suave(u*1.8));cx.lineTo(Math.cos(b)*r*(Math.cos(b)>0?1.5:.7),Math.sin(b)*r)}cx.closePath();cx.fill()}cx.restore()}}}
};
})();
