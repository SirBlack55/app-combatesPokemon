// Asalto Estelar (meteor-assault) — como en Espada y Escudo (Sirfetch'd): el Pokémon alza una lanza enorme de luz, la
// clava apuntando al rival mientras la energía de las estrellas se junta en la punta, y carga como un meteoro: lo
// atraviesa de lado a lado, se frena a su espalda y, un instante después, el rival estalla en una estrella gigante.
// Choca como embestida.
(()=>{
const CARGA=.75,VIAJE=.17,PAUSA=.26,DUR=CARGA+VIAJE+PAUSA+1;
function lanza(x,y,an,L,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,-9,0,9);g.addColorStop(0,'#fef9c3');g.addColorStop(.5,'#fbbf24');g.addColorStop(1,'#b45309');cx.lineJoin='round';
 cx.fillStyle=g;cx.strokeStyle='#7c2d12';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(L,0);cx.lineTo(8,-9);cx.lineTo(0,-5);cx.lineTo(-22,-4);cx.lineTo(-22,4);cx.lineTo(0,5);cx.lineTo(8,9);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#fff';cx.globalAlpha*=.85;cx.beginPath();cx.moveTo(L-6,0);cx.lineTo(12,-5);cx.lineTo(12,-1);cx.closePath();cx.fill();cx.fillStyle='#ea580c';cx.globalAlpha=clamp01(a);cx.beginPath();cx.ellipse(6,0,5,13,0,0,7);cx.fill();cx.stroke();cx.restore()}
CUSTOM['meteor-assault']={
 mv:{cu:'meteor-assault',r:310,tk:0,est:'distancia'},
 fallback:()=>({n:'Asalto Estelar',key:'meteor-assault',p:150,cd:6,c:1,r:310,u:0,tk:0,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'meteor-assault',est:'distancia'}),
 start(m,tg,p){m.sc={id:'meteor-assault',t:0,p};nuevaFx('meteor-assault',m,tg,{life:DUR,p,sc:m.sc})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:PAUSA+.3,rebote:0,sqz:.3,sep:34,alGolpe(tg){const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,an:Math.atan2(s.y1-s.y0,s.x1-s.x0),T0:T,tg};tg.flash=.08}});
  if(s.x0!=null&&!s.aj){s.aj=1;const tg=m.tg,dx=tg.x-s.x0,dy=tg.y-s.y0,L=Math.hypot(dx,dy)||1;s.x1=Math.max(LIM.x0,Math.min(LIM.x1,tg.x+dx/L*84));s.y1=Math.max(LIM.y0,Math.min(LIM.y1,tg.y+dy/L*60));if(Math.hypot(s.x1-tg.x,s.y1-tg.y)<40){s.y1=tg.y+(tg.y>AH/2?-52:52)}}
  if(s.h&&s.go)m.a=s.go.an;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,9);const g=e.go=e.sc.go;
  if(e.t<CARGA){const C=cen(o),d=o.a,px=C.x+Math.cos(d)*78,py=C.y+Math.sin(d)*78;for(let i=0;i<2;i++){const a=R(0,7),r=R(40,80);pt({x:px+Math.cos(a)*r,y:py+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.3,c:i?'#fde68a':'#fb923c',s:R(2,4),sh:'s',r:a,g:1})}}
  else if(o.embiste){const C=cen(o);for(let i=0;i<4;i++)pt({x:C.x+R(-18,18),y:C.y+R(-20,20),vx:R(-30,30),vy:R(-30,30),l:R(.3,.6),c:['#fff','#fde047','#fb923c','#ef4444'][i],s:R(4,7),sh:i%2?'s':'c',g:1});shk=Math.max(shk,5)}
  else if(!g&&o.sc!==e.sc){e.life=0;return}
  if(g){const d=T-g.T0,t=g.tg;if(!e.fr){e.fr=1;humo(o.x,o.y,'#d6d3d1',5,16)}
   if(d>=PAUSA&&!e.ok){e.ok=1;if(t&&!t.dead){const C=cen(t);g.x=C.x;g.y=C.y;g.gx=t.x;g.gy=t.y;golpe(t,o,e.p);t.flash=.16}shk=Math.max(shk,19);luz(g.gx,g.gy,'#fbbf24',240,.8);destello(g.x,g.y,'#fff',50);escombros(g.gx,g.gy,'#78716c',14,340);
    for(let i=0;i<26;i++){const a=i/26*PI*2,v=R(180,460);pt({x:g.x,y:g.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,l:R(.5,.9),c:['#fff','#fde047','#fb923c','#ef4444'][i%4],s:R(4,8),sh:'s',r:a,vr:R(-6,6)})}}}},
 esuelo(e){const g=e.go;if(e.t<CARGA&&!e.o.dead){const k=e.t/CARGA;elipse(e.o.x,e.o.y+4,56-26*k,'#fbbf24',k,3,.4);aura(e.o.x,e.o.y+4,60,24,'#f97316',.45*k)}
  if(g&&e.ok){const u=(T-g.T0-PAUSA)/.9;if(u<1)for(let i=0;i<2;i++){const q=suave(u*1.7-i*.2);elipse(g.gx,g.gy+4,24+q*140,i?'#fb923c':'#fef3c7',1-q,11*(1-q)+1,.42)}}},
 edraw(e){const o=e.o,g=e.go;dibujaRastro(e,o,'sepia(1) saturate(6) brightness(1.5)');
  if(!g&&!o.dead){const C=cen(o),k=suave(e.t/.3),al=e.t<.4?lerp(-1.5*(Math.cos(o.a)<0?-1:1),0,suave(e.t/.4)):0,an=o.a+al,x=C.x+Math.cos(an)*14,y=C.y+4+Math.sin(an)*14;
   if(o.embiste){cx.save();cx.translate(C.x,C.y);cx.rotate(o.a);cx.globalAlpha=.8;for(const [l,w,c] of [[130,34,'#dc2626'],[104,25,'#f97316'],[76,16,'#fde047']]){cx.fillStyle=c;cx.beginPath();cx.moveTo(70,0);cx.quadraticCurveTo(24,-w*1.3,-l,Math.sin(T*50)*5);cx.quadraticCurveTo(24,w*1.3,70,0);cx.fill()}cx.restore()}
   lanza(x,y,an,74*k,k);if(e.t>.35){const q=clamp01((e.t-.35)/.4),px=x+Math.cos(an)*70,py=y+Math.sin(an)*70;aura(px,py,30*q,30*q,'#f97316',.55*q);estrella4(px,py,16+38*q,'#fde68a',1,T*5)}}
  if(g){const d=T-g.T0;
   if(d<PAUSA){const u=d/PAUSA,L=120;cx.save();cx.translate(g.x,g.y);cx.rotate(g.an);cx.fillStyle='#fff';cx.globalAlpha=1-u*.4;cx.beginPath();cx.moveTo(-L,0);cx.quadraticCurveTo(0,-7*(1-u),L,0);cx.quadraticCurveTo(0,7*(1-u),-L,0);cx.fill();cx.restore();aura(g.x,g.y,18+u*18,18+u*18,'#fbbf24',.7*u);estrella4(g.x,g.y,10+30*u*u,'#fff',u,-u*3)}
   else{const u=(d-PAUSA)/.9;if(u<1){const q=suave(u*3),al=1-u;estrella5(g.x,g.y,142*q,'#7f1d1d',.8*al,u*.5);estrella5(g.x,g.y,132*q,'#dc2626',.95*al,u*.5);estrella5(g.x,g.y,100*q,'#fb923c',.9*al,u*.5);estrella5(g.x,g.y,68*q,'#fef08a',al,u*.5);estrella4(g.x,g.y,70*(1-u*.5),'#fff',(1-u)*.6,-u)}}}}
};
})();
