// Llamarada (fire-blast) — como en los juegos y el anime: el Pokémon junta el fuego en una bola blanca de puro calor y la
// escupe; al tocar al rival se despliega en la figura de cinco brazos de fuego de siempre (el carácter 大), que arde de
// pie sobre él, late y revienta, dejando el suelo en llamas (puede quemar: lo pone el motor). Proyectil (puede chocar).
(()=>{
const CARGA=.62,VEL=600,ABRE=.16,ARDE=.62,TRAS=ABRE+ARDE+.45;
// Trazos de la figura: cabeza, dos brazos, dos piernas (ángulo, longitud)
const BR=[[-PI/2,1.02],[-.06,1.04],[PI+.06,1.04],[PI/2-.62,1.3],[PI/2+.62,1.3]];
function brazo(x,y,an,L,w,c,a,f){if(L<3||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.fillStyle=c;const n=9;cx.beginPath();cx.moveTo(-w*.6,-w*.7);for(let i=0;i<=n;i++){const u=i/n,h=w*(1-u*u*.92)*(1+.24*Math.sin(u*13-T*24+f));cx.lineTo(L*u,-h)}cx.lineTo(L*1.12,Math.sin(T*22+f)*w*.25);for(let i=n;i>=0;i--){const u=i/n,h=w*(1-u*u*.92)*(1+.24*Math.sin(u*13-T*24+f+2));cx.lineTo(L*u,h)}cx.lineTo(-w*.6,w*.7);cx.closePath();cx.fill();cx.restore()}
function figura(x,y,L,a){for(const [kl,kw,c] of [[1.16,1.35,'#7f1d1d'],[1,1,'#dc2626'],[.84,.72,'#f97316'],[.64,.44,'#fde047'],[.4,.2,'#fffbeb']])BR.forEach((b,i)=>brazo(x,y,b[0]+Math.sin(T*7+i*2)*.035,L*b[1]*kl,L*.235*kw,c,a,i*1.9))}
CUSTOM['fire-blast']={
 mv:{cu:'fire-blast',r:300,c:1},
 fallback:()=>({n:'Llamarada',key:'fire-blast',p:110,cd:8.4,c:1,r:300,u:0,t:'fire',cat:'spe',acc:85,sty:'orb',cu:'fire-blast'}),
 start(m,tg,p){m.sc={id:'fire-blast',t:0};nuevaFx('fire-blast',m,tg,{life:4,p,dm:p.p,x:m.x,y:m.y-34,a:m.a})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*9);m.sqz=t<CARGA?.3*t/CARGA:t<CARGA+.16?-.32:0;m.tilt=t<CARGA?-.14*(t/CARGA)*(Math.cos(m.a)<0?-1:1):0;if(t>=CARGA&&t<CARGA+.1)m.x-=Math.cos(m.a)*90*dt;return t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;if(e.go){const g=e.go,d=e.t-g.t;e.life=TRAS-d;if(t&&!t.dead&&d<ABRE+ARDE){g.x=t.x;g.y=t.y;t.kx*=.75;t.ky*=.75;t.x+=Math.sin(T*85)*.9;if(d>ABRE&&Math.floor(T*14)%2)t.flash=.03}
   if(d<ABRE+ARDE){shk=Math.max(shk,4);for(let i=0;i<3;i++){const b=BR[Math.floor(R(0,5))],q=R(.2,1)*82*b[1];pt({x:g.x+Math.cos(b[0])*q,y:g.y-36+Math.sin(b[0])*q,vx:R(-30,30),vy:-R(60,190),l:R(.35,.7),c:['#fde047','#f97316','#dc2626'][i],s:R(3,6)})}}
   else if(!g.b){g.b=1;shk=Math.max(shk,17);onda(g.x,g.y-34,'#f97316',150);humo(g.x,g.y-24,'#44403c',7,22);for(let i=0;i<30;i++){const a=R(0,7),v=R(140,440);pt({x:g.x,y:g.y-34,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,gy:160,l:R(.4,.85),c:['#fff7ed','#fde047','#f97316','#dc2626'][i%4],s:R(4,7)})}}return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x+Math.cos(o.a)*30;e.y=C.y-6+Math.sin(o.a)*14;e.a=o.a;for(let i=0;i<2;i++){const a=R(0,7),r=R(46,84);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3.2,vy:-Math.sin(a)*r*3.2,l:.27,c:i?'#fde047':'#f97316',s:R(3,5),g:i})}shk=Math.max(shk,2.5*e.t/CARGA);return}
  if(!e.sa){e.sa=1;shk=Math.max(shk,9);destello(e.x,e.y,'#fef3c7',56);if(t)e.a=Math.atan2(cen(t).y-e.y,cen(t).x-e.x)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};for(let i=0;i<3;i++)pt({x:e.x+R(-12,12),y:e.y+R(-12,12),vx:-Math.cos(e.a)*R(60,180),vy:-Math.sin(e.a)*R(60,180)-R(0,50),l:R(.25,.5),c:['#fde047','#f97316','#b91c1c'][i],s:R(5,9)});
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<30){e.bola=null;e.go={t:e.t,x:t.x,y:t.y};golpe(t,o,e.p,e.dm);t.flash=.13;shk=Math.max(shk,16);sfl=.15;sfc='#fed7aa';luz(t.x,t.y,'#f97316',240,.9);rastroFuego(o,t.x,t.y+4,t.x,t.y+4,{w:34,dura:5.5});return}}
  if(e.t>3.2||e.x<-60||e.x>AW+60||e.y<-90||e.y>AH+60)e.life=0},
 esuelo(e){if(!e.go){if(e.t>=CARGA)sombra(e.x,e.y+38,14,.25);else if(!e.o.dead)aura(e.o.x,e.o.y+5,60*e.t/CARGA,25*e.t/CARGA,'#ea580c',.55);return}const g=e.go,d=e.t-g.t,f=clamp01(e.life/.45);aura(g.x,g.y+6,104*suave(d/.2),44*suave(d/.2),'#ea580c',.65*f);if(d>ABRE+ARDE){const u=(d-ABRE-ARDE)/.45;for(let i=0;i<2;i++){const q=clamp01(u*1.2-i*.2);if(q>0&&q<1)elipse(g.x,g.y+5,34+suave(q)*130,i?'#f97316':'#fef3c7',1-q,11*(1-q)+1,.42)}}},
 edraw(e){if(!e.go){const k=e.t<CARGA?suave(e.t/CARGA):1,r=19*k*(1+.08*Math.sin(T*40));aura(e.x,e.y,r*2.5,r*2.5,'#dc2626',.55);if(e.t>=CARGA)for(const [l,w,c] of [[78,20,'#b91c1c'],[60,15,'#f97316'],[40,10,'#fde047']])brazo(e.x,e.y,e.a+PI+Math.sin(T*28)*.07,l,w,c,.9,l);aura(e.x,e.y,r*1.6,r*1.6,'#f97316',.95);cx.save();cx.fillStyle='#fde047';cx.beginPath();cx.arc(e.x,e.y,Math.max(.1,r),0,7);cx.fill();cx.fillStyle='#fffbeb';cx.beginPath();cx.arc(e.x,e.y,Math.max(.1,r*.62),0,7);cx.fill();cx.strokeStyle='#ea580c';cx.lineWidth=2.4;cx.lineCap='round';for(let i=0;i<3;i++){cx.beginPath();cx.arc(e.x,e.y,Math.max(.1,r*(1.15+i*.22)),T*(9+i*2)+i*2,T*(9+i*2)+i*2+1.4);cx.stroke()}cx.restore();return}
  const g=e.go,d=e.t-g.t,x=g.x,y=g.y-38;if(d<ABRE+ARDE){const k=d<ABRE?suave(d/ABRE)*1.18:1.18-.18*suave((d-ABRE)/.1),fi=clamp01((d-ABRE-ARDE+.14)/.14),L=80*k*(1+.045*Math.sin(T*26))*(1+fi*.28);aura(x,y,L*1.5,L*1.4,'#dc2626',.45);figura(x,y,L,1);if(fi>0)glow(x,y,70*fi,'#fde68a',.8*fi)}
  else{const u=(d-ABRE-ARDE)/.45;if(u<1){figura(x,y,96*(1+u*.6),(1-u)*(1-u));for(let i=0;i<12;i++){const b=i/12*PI*2,r=30+suave(u*2)*80;aura(x+Math.cos(b)*r,y+Math.sin(b)*r*.8,28*(1-u*.4),26*(1-u*.4),i%2?'#f97316':'#7f1d1d',.7*(1-u))}}}}
};
})();
