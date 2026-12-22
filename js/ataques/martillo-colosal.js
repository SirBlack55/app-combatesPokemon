// Martillo Colosal (gigaton-hammer) — como en Escarlata y Púrpura (Tinkaton): aparece un martillo de acero descomunal, el
// Pokémon lo hace girar sobre su cabeza cada vez más rápido (y el martillo cada vez más grande), salta con él y lo
// descarga con todo sobre el rival: el suelo se hunde, saltan losas de piedra y todo el campo tiembla.
// Choca como embestida.
(()=>{
const CARGA=.85,VIAJE=.34,DUR=CARGA+VIAJE+1.25;
function martillo(x,y,an,s,a,vol){if(a<=0||s<=.05)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(s,s*(vol==null?1:vol));cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#27272a';
 let g=cx.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#fbcfe8');g.addColorStop(.5,'#db2777');g.addColorStop(1,'#831843');cx.fillStyle=g;cx.lineWidth=2;cx.beginPath();cx.rect(-14,-4.5,82,9);cx.fill();cx.stroke();cx.fillStyle='#facc15';cx.beginPath();cx.arc(-15,0,6.5,0,7);cx.fill();cx.stroke();
 g=cx.createLinearGradient(56,0,104,0);g.addColorStop(0,'#f8fafc');g.addColorStop(.3,'#cbd5e1');g.addColorStop(.75,'#64748b');g.addColorStop(1,'#334155');cx.fillStyle=g;cx.lineWidth=3;cx.beginPath();cx.rect(56,-38,46,76);cx.fill();cx.stroke();
 for(const q of [-1,1]){cx.fillStyle='#94a3b8';cx.beginPath();cx.moveTo(52,q*38);cx.lineTo(106,q*38);cx.lineTo(110,q*53);cx.lineTo(48,q*53);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.fillRect(52,q>0?40:-45,50,4.5)}
 cx.fillStyle='#f472b6';cx.beginPath();cx.moveTo(79,-14);cx.lineTo(92,0);cx.lineTo(79,14);cx.lineTo(66,0);cx.closePath();cx.fill();cx.lineWidth=2;cx.stroke();cx.fillStyle='#475569';for(const qx of [62,96])for(const qy of [-31,31]){cx.beginPath();cx.arc(qx,qy,2.8,0,7);cx.fill()}cx.fillStyle='rgba(255,255,255,.6)';cx.fillRect(60,-33,5,62);cx.restore()}
CUSTOM['gigaton-hammer']={
 mv:{cu:'gigaton-hammer',r:310,tk:0,est:'distancia'},
 fallback:()=>({n:'Martillo Colosal',key:'gigaton-hammer',p:160,cd:6.4,c:1,r:310,u:0,tk:0,t:'steel',cat:'phy',acc:100,sty:'punch',cu:'gigaton-hammer',est:'distancia'}),
 start(m,tg,p){m.sc={id:'gigaton-hammer',t:0,p};nuevaFx('gigaton-hammer',m,tg,{life:DUR,p,sc:m.sc,sg:tg.x>=m.x?1:-1,gi:0,lo:Array.from({length:11},(_,i)=>({a:i/11*PI*2+R(-.15,.15),r:R(56,78),s:R(11,18),i:Math.floor(R(0,6)),h:R(26,60),v:R(-4,4)})),gr:Array.from({length:10},(_,i)=>({a:i/10*PI*2+R(-.2,.2),l:R(80,135),q:R(-.3,.3)}))})},
 run(m,dt,s){const sg=s.sg||(s.sg=m.tg&&m.tg.x<m.x?-1:1),r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.6,rebote:0,sqz:.25,sep:97,
   alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg};tg.flash=.16;tg.kx=tg.ky=0;shk=Math.max(shk,24);sfl=.18;sfc='#fff';imp(C.x,C.y,'steel',1.5);luz(tg.x,tg.y,'#f9a8d4',230,.5);escombros(tg.x,tg.y,'#57534e',26,430);humo(tg.x,tg.y,'#a8a29e',10,28);txt.push({x:tg.x,y:tg.y-92,s:'¡BOOOM!',c:'#f9a8d4',l:1})}});
  if(s.x0!=null&&!s.aj&&m.tg){s.aj=1;s.x1=Math.max(LIM.x0,Math.min(LIM.x1,m.tg.x-sg*97));s.y1=m.tg.y}
  if(s.t<CARGA&&!m.dead){m.x+=Math.sin(s.t*24)*.5*s.t;m.tilt=Math.sin(s.t*16)*.09}
  if(m.embiste){const u=clamp01((s.t-CARGA)/VIAJE);m.x=lerp(s.x0,s.x1,suave(u));m.y=lerp(s.y0,s.y1,suave(u));m.z=Math.sin(Math.min(1,u*1.08)*PI)*82;m.tilt=sg*lerp(-.3,.25,u*u)}
  else if(s.go){m.tilt=0;m.sqz=Math.max(0,.7-(T-s.go.T0)*2);m.a=sg>0?0:PI}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){if(g&&g.tg&&!e.fin)g.tg.sqz=0;e.life=0;return}
  if(e.t<CARGA){const k=e.t/CARGA;e.gi+=dt*lerp(5,27,k*k)*e.sg;if(k>.3){const C=cen(o),a=R(0,7);pt({x:C.x+Math.cos(a)*86*k,y:C.y-34+Math.sin(a)*30*k,vx:-Math.sin(a)*150*e.sg,vy:Math.cos(a)*50,l:.3,c:Math.random()<.5?'#fbcfe8':'#fff',s:R(2,4),sh:'v'})}if(k>.5&&Math.random()<.35)humo(o.x+R(-30,30),o.y+4,'#d6d3d1',1,10)}
  if(g&&g.tg){const d=T-g.T0;if(!g.tg.dead&&d<.55)g.tg.sqz=d<.35?2.8:2.8*(1-(d-.35)/.2);else if(!e.fin){e.fin=1;g.tg.sqz=0}}},
 esuelo(e){const g=e.go,o=e.o;if(!g){if(e.t<CARGA){const k=e.t/CARGA;cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=e.gi+i*2.1;cx.globalAlpha=.6*k;cx.strokeStyle=i%2?'#fbcfe8':'#fff';cx.lineWidth=3;cx.beginPath();cx.ellipse(o.x,o.y+5,40+k*36+i*9,17+k*14+i*4,0,an,an+1.4);cx.stroke()}cx.restore()}else if(e.sc.x1!=null)sombra(o.x+e.sg*50,o.y+5,46,.35);return}
  const d=T-g.T0,a=clamp01((DUR-e.t)/.5),k=suave(d/.09);cx.save();cx.globalAlpha=.85*a;cx.fillStyle='#1c1917';cx.beginPath();cx.ellipse(g.gx,g.gy+6,70*k,28*k,0,0,7);cx.fill();cx.globalAlpha=.7*a;cx.fillStyle='#44403c';cx.beginPath();cx.ellipse(g.gx,g.gy+9,54*k,19*k,0,0,7);cx.fill();cx.globalAlpha=a;cx.strokeStyle='#1c1917';cx.lineJoin='round';cx.lineCap='round';for(const q of e.gr){cx.lineWidth=4;cx.beginPath();cx.moveTo(g.gx+Math.cos(q.a)*56,g.gy+6+Math.sin(q.a)*22);cx.lineTo(g.gx+Math.cos(q.a+q.q*.4)*q.l*.75*Math.max(.75,k),g.gy+6+Math.sin(q.a+q.q*.4)*q.l*.32);cx.lineTo(g.gx+Math.cos(q.a)*q.l*k,g.gy+6+Math.sin(q.a)*q.l*.42*k);cx.stroke()}cx.restore();
  for(let i=0;i<3;i++){const u=clamp01(d/.75-i*.14);if(u>0&&u<1)elipse(g.gx,g.gy+6,50+suave(u)*200,['#fff','#f9a8d4','#94a3b8'][i],1-u,17*(1-u)+1,.42)}
  // losas de detrás
  this.losas(e,d,a,true)},
 losas(e,d,a,tras){const g=e.go;for(const q of e.lo){if((Math.sin(q.a)<0)!==tras)continue;const u=clamp01(d/.5),z=Math.sin(u*PI)*q.h,x=g.gx+Math.cos(q.a)*q.r*(.6+.4*suave(u*2)),y=g.gy+6+Math.sin(q.a)*q.r*.42*(.6+.4*suave(u*2));roca(x,y-z,q.s,q.a+(u<1?q.v*u:q.v),q.i,a)}},
 edraw(e){const o=e.o,g=e.go,sg=e.sg;if(o.dead)return;const C=cen(o);
  if(!g&&e.t<CARGA){const k=e.t/CARGA,s=lerp(.35,1.15,suave(k)),px=C.x,py=C.y-26-10*k;
   // giro en el plano del suelo: el martillo se ve achatado
   for(let i=3;i>=0;i--){const an=e.gi-i*.3*k*sg;cx.save();cx.translate(px,py);cx.scale(1,.45);martillo(0,0,an,s,i?.16*k*(4-i)/3:clamp01(e.t/.12));cx.restore()}
   if(k>.55){cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=e.gi-i*2.1;cx.globalAlpha=.65*(k-.55)/.45;cx.strokeStyle=i%2?'#f9a8d4':'#fff';cx.lineWidth=5-i;cx.beginPath();cx.ellipse(px,py,112*s,50*s,0,an-1.5,an);cx.stroke()}cx.restore()}return}
  if(!g){const u=clamp01((e.t-CARGA)/VIAJE),an0=-PI/2-sg*1.15,an1=sg>0?.42:-PI-.42,q=u<.55?0:Math.pow((u-.55)/.45,2),an=lerp(an0,an1,q),s=1.15+.1*u;if(q>0)for(let i=4;i>0;i--)martillo(C.x,C.y,lerp(an0,an1,Math.max(0,q-i*.09)),s,.18*(5-i)/4);martillo(C.x,C.y,an,s,1);if(u>.35&&u<.62)estrella4(C.x+Math.cos(an)*100*s,C.y+Math.sin(an)*100*s,38*Math.sin((u-.35)/.27*PI),'#fff',1,T*4);return}
  const d=T-g.T0,a=clamp01((DUR-e.t)/.5);this.losas(e,d,a,false);
  martillo(C.x,C.y-4,sg>0?.42:-PI-.42,1.25,clamp01((.75-d)/.2));
  const u=d/.5;if(u<1){cx.save();cx.translate(g.x,g.gy);cx.globalAlpha=clamp01(1.1-u*1.5);for(const [k,c] of [[1,'#db2777'],[.72,'#fbcfe8'],[.45,'#fff']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<24;i++){const b=i/24*PI*2,r=(i%2?56:112+(i%3)*12)*k*(.45+.55*suave(u*3));cx.lineTo(Math.cos(b)*r,Math.sin(b)*r*.62)}cx.closePath();cx.fill()}cx.restore()}}
};
})();
