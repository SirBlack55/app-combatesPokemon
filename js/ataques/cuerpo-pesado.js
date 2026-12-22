// Cuerpo Pesado (heavy-slam) — como en los juegos: el cuerpo del Pokémon se vuelve de acero macizo (un brillo metálico lo
// recorre), salta fuera de la vista y, mientras su sombra crece sobre el rival, cae a plomo convertido en una mole: se
// clava en el suelo con un estruendo de metal, chispas y anillos de acero (cuanto más pesa respecto al rival, más pega: lo
// pone el motor). Choca como embestida.
(()=>{
const CARGA=.42,VIAJE=.72,DUR=CARGA+VIAJE+1.15,ALTO=300;
const ACERO='grayscale(1) contrast(1.35) brightness(1.15)';
function alt(u){return u<.38?ALTO*(1-Math.pow(1-u/.38,2)):u<.7?ALTO:ALTO*(1-Math.pow((u-.7)/.3,2))}
CUSTOM['heavy-slam']={
 mv:{cu:'heavy-slam',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Cuerpo Pesado',key:'heavy-slam',p:80,cd:4,c:1,r:300,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',fx:{k:'pot',f:'pesoRel',p:80},cu:'heavy-slam',est:'contacto'}),
 start(m,tg,p){m.sc={id:'heavy-slam',t:0,p};nuevaFx('heavy-slam',m,tg,{life:DUR,p,sc:m.sc,pl:Array.from({length:9},(_,i)=>({a:i/9*PI*2+R(-.15,.15),l:R(48,74),h:R(14,26)}))})},
 run(m,dt,s){const tg0=m.tg,r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.6,rebote:0,sqz:.5,sep:6,
   alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,sg:s.x0<=tg.x?1:-1};tg.flash=.15;shk=Math.max(shk,22);imp(C.x,C.y,'steel',1.3);luz(tg.x,tg.y,'#cbd5e1',190,.45);escombros(tg.x,tg.y,'#475569',18,380);humo(tg.x,tg.y,'#a8a29e',7,24);chispas(tg.x,tg.y-10,'#fbbf24',22,460);txt.push({x:tg.x,y:tg.y-90,s:'¡CLANC!',c:'#e2e8f0',l:.9});tg.kx=(tg.kx||0)+s.go.sg*90}});
  if(s.t<CARGA)m.escFx=1+.12*s.t/CARGA;
  if(m.embiste&&s.x0!=null){const u=clamp01((s.t-CARGA)/VIAJE);if(tg0&&!tg0.dead&&u<.7){s.x1=tg0.x;s.y1=tg0.y+1}const v=suave((u-.2)/.45);m.x=lerp(s.x0,s.x1,v);m.y=lerp(s.y0,s.y1,v);m.z=alt(u);m.escFx=u<.38?1.12:1.5;m.sqz=u<.38?-.3:-.12}
  if(s.go){const d=T-s.go.T0;m.escFx=d<.4?1.5:lerp(1.5,1,suave((d-.4)/.2));m.sqz=d<.12?.7:Math.max(0,.3-(d-.12));if(d<.3)m.x+=Math.sin(d*120)*1.2*(1-d/.3)}
  if(r)m.escFx=1;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){if(g&&g.tg&&!e.fin)g.tg.sqz=0;e.life=0;return}
  const u=(e.t-CARGA)/VIAJE;if(!g&&u>.7){const C=cen(o);for(let i=0;i<3;i++)pt({x:C.x+R(-34,34),y:C.y-R(20,60),vx:0,vy:-R(200,420),l:.2,c:i?'#e2e8f0':'#fff',s:6,sh:'k',r:PI/2})}
  if(!g&&u>0&&!e.sa){e.sa=1;humo(o.x,o.y+4,'#d6d3d1',6,16);shk=Math.max(shk,6)}
  if(g&&g.tg){const d=T-g.T0;if(!g.tg.dead&&d<.6)g.tg.sqz=d<.4?2.4:2.4*(1-(d-.4)/.2);else if(!e.fin){e.fin=1;g.tg.sqz=0}}},
 esuelo(e){const o=e.o,g=e.go,u=(e.t-CARGA)/VIAJE;if(!g){if(u>.2){const k=suave((u-.2)/.8);sombra(o.x,o.y+5,20+k*46,.2+k*.45);if(u>.5){cx.save();cx.setLineDash([9,7]);cx.lineDashOffset=-T*60;cx.globalAlpha=.8;cx.strokeStyle='#e2e8f0';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(o.x,o.y+5,72-k*8,31-k*3,0,0,7);cx.stroke();cx.restore()}}return}
  const d=T-g.T0,a=clamp01((DUR-e.t)/.45),k=suave(d/.08);cx.save();cx.globalAlpha=.85*a;cx.fillStyle='#1e293b';cx.beginPath();cx.ellipse(g.gx,g.gy+6,58*k,24*k,0,0,7);cx.fill();cx.restore();
  for(let i=0;i<3;i++){const q=clamp01(d/.6-i*.17);if(q>0&&q<1){elipse(g.gx,g.gy+6,36+suave(q)*140,'#334155',(1-q)*.8,15*(1-q)+2,.42);elipse(g.gx,g.gy+4,36+suave(q)*140,i?'#cbd5e1':'#fff',1-q,8*(1-q)+1,.42)}}
  // placas de suelo levantadas alrededor
  cx.save();cx.globalAlpha=a;cx.lineJoin='round';for(const p of e.pl){const x=g.gx+Math.cos(p.a)*p.l*k,y=g.gy+6+Math.sin(p.a)*p.l*.42*k,h=p.h*k,w=13,ux=Math.cos(p.a)*7;cx.fillStyle='#78716c';cx.strokeStyle='#292524';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-w,y);cx.lineTo(x-w*.7+ux,y-h);cx.lineTo(x+w*.6+ux,y-h*.8);cx.lineTo(x+w,y+2);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.25)';cx.beginPath();cx.moveTo(x-w*.7+ux,y-h);cx.lineTo(x+w*.6+ux,y-h*.8);cx.lineTo(x+w*.4,y-h*.5);cx.closePath();cx.fill()}cx.restore()},
 edraw(e){const o=e.o,g=e.go;if(o.dead)return;const d=g?T-g.T0:0,k=clamp01(e.t/.25)*(g?clamp01(1-(d-.35)/.3):1);
  if(k>0&&!(o.z>220)){const s=o.escFx||1;cx.save();cx.translate(o.x,o.y);cx.scale(s,s);copiaSprite(o,0,0,k,ACERO);cx.restore()}
  if(e.t<CARGA){const C=cen(o),q=e.t/CARGA,y=C.y+44-q*92;cx.save();cx.globalCompositeOperation='lighter';const G=cx.createLinearGradient(0,y-9,0,y+9);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(226,232,240,.8)');G.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=G;cx.beginPath();cx.ellipse(C.x,y,38,9,0,0,7);cx.fill();cx.restore();for(let i=0;i<4;i++){const an=i/4*PI*2+.8;estrella4(C.x+Math.cos(an)*36,C.y+Math.sin(an)*38,12*Math.sin(clamp01(q*1.6-i*.15)*PI),'#e2e8f0',1,T*3)}}
  if(g){const u=d/.4;if(u<1){for(let i=0;i<10;i++){const b=i/10*PI*2+.2,r0=40+u*30,r1=70+u*90;cx.save();cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#fde68a':'#fff';cx.lineWidth=5*(1-u)+1;cx.lineCap='round';cx.beginPath();cx.moveTo(g.gx+Math.cos(b)*r0,g.gy-8+Math.sin(b)*r0*.5);cx.lineTo(g.gx+Math.cos(b)*r1,g.gy-8+Math.sin(b)*r1*.5);cx.stroke();cx.restore()}}}}
};
})();
