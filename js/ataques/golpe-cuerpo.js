// Golpe Cuerpo (body-slam) — como en los juegos y el anime: el Pokémon salta altísimo, su sombra crece sobre el rival, se
// queda un instante suspendido en lo alto y cae en plancha con todo su peso: lo deja aplastado como una tortita,
// el suelo se cuartea, sale un anillo enorme de polvo y él rebota encima (puede paralizar: lo pone el motor).
// Choca como embestida.
(()=>{
const CARGA=.26,SALTO=.62,DUR=CARGA+SALTO+1.2,ALTO=140;
const altura=u=>u<.45?Math.sin(u/.45*PI/2):u<.66?1:1-Math.pow((u-.66)/.34,2.4);
CUSTOM['body-slam']={
 mv:{cu:'body-slam',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Golpe Cuerpo',key:'body-slam',p:85,cd:4,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'body-slam',est:'contacto'}),
 start(m,tg,p){m.sc={id:'body-slam',t:0,p};nuevaFx('body-slam',m,tg,{life:DUR,p,sc:m.sc,gr:Array.from({length:9},(_,i)=>({a:i/9*PI*2+R(-.2,.2),l:R(46,84),q:R(-.35,.35)}))})},
 run(m,dt,s){const tg0=m.tg,r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SALTO,tras:.5,rebote:0,sep:4,sqz:.6,
   alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg};tg.flash=.15;tg.kx=tg.ky=0;shk=Math.max(shk,20);escombros(tg.x,tg.y,'#78716c',18,360);humo(tg.x,tg.y+4,'#d6d3d1',9,24);luz(tg.x,tg.y,'#fef3c7',170,.4);const a=Math.atan2(s.y0-tg.y,s.x0-tg.x);s.ba=Math.abs(Math.cos(a))<.3?PI/2:a}});
  if(m.embiste&&s.x0!=null){const u=clamp01((s.t-CARGA)/SALTO);m.z=altura(u)*ALTO;const v=suave(u/.6);if(tg0&&!tg0.dead){s.x1=lerp(s.x1,tg0.x,.2);s.y1=lerp(s.y1,tg0.y+1,.2)}m.x=lerp(s.x0,s.x1,v);m.y=lerp(s.y0,s.y1,v);m.escFx=1+.22*altura(u);m.sqz=u<.45?-.25:u<.66?-.05:.45;m.tilt=u>.45?(Math.cos(m.a)<0?-1:1)*.22*suave((u-.45)/.2):0}
  if(s.go){m.escFx=1;const d=T-s.go.T0,u=clamp01((d-.1)/.36);m.tilt=0;m.sqz=d<.1?.95:u<1?-.1:.25*clamp01(1-(d-.46)/.1);if(d>.1){m.z=Math.sin(u*PI)*36;if(u<1){m.x+=Math.cos(s.ba)*135*dt;m.y+=Math.sin(s.ba)*60*dt}}}
  if(r)m.escFx=1;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){if(g&&g.tg&&!e.fin)g.tg.sqz=0;e.life=0;return}
  if(o.embiste&&e.t>CARGA+SALTO*.66){const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-26,26),y:C.y-20,vx:0,vy:-R(160,320),l:.22,c:'#fff',s:5,sh:'k',r:PI/2})}
  if(g&&g.tg){const d=T-g.T0,t=g.tg;if(!t.dead&&d<.75){t.sqz=d<.4?2.6:Math.max(-.5,2.6-(d-.4)*14)+(d>.6?.4*Math.sin((d-.6)*40)*(.75-d)*6:0)}else if(!e.fin){e.fin=1;t.sqz=0}}},
 esuelo(e){const o=e.o,s=e.sc;if(o.embiste&&s.x1!=null){const u=clamp01((e.t-CARGA)/SALTO);sombra(o.x,o.y+4,14+suave(u)*36,.15+u*.4)}
  const g=e.go;if(g){const d=T-g.T0,a=clamp01((DUR-e.t)/.5);cx.save();cx.globalAlpha=.55*a;cx.fillStyle='#292017';cx.beginPath();cx.ellipse(g.gx,g.gy+5,50,20,0,0,7);cx.fill();cx.globalAlpha=.9*a;cx.strokeStyle='#1c1917';cx.lineCap='round';cx.lineJoin='round';const k=suave(d/.1);for(const q of e.gr){cx.lineWidth=3.2;cx.beginPath();cx.moveTo(g.gx+Math.cos(q.a)*22,g.gy+5+Math.sin(q.a)*9);cx.lineTo(g.gx+Math.cos(q.a+q.q)*q.l*.62*k,g.gy+5+Math.sin(q.a+q.q)*q.l*.27*k);cx.lineWidth=2;cx.lineTo(g.gx+Math.cos(q.a)*q.l*k,g.gy+5+Math.sin(q.a)*q.l*.42*k);cx.stroke()}cx.restore();
   for(let i=0;i<2;i++){const u=clamp01(d/.6-i*.18);if(u>0&&u<1)elipse(g.gx,g.gy+5,30+suave(u)*140,i?'#a8a29e':'#fafaf9',1-u,14*(1-u)+1,.42)}}},
 edraw(e){const g=e.go;if(!g)return;const d=T-g.T0,u=d/.55;if(u<1){const q=suave(u*3);cx.save();for(let i=0;i<16;i++){const a=i/16*PI*2,r=40+q*92;aura(g.gx+Math.cos(a)*r,g.gy+4+Math.sin(a)*r*.42,24*(1-u*.4),19*(1-u*.4),i%2?'#e7e5e4':'#d6d3d1',.75*(1-u))}cx.restore();
   cx.save();cx.translate(g.x,g.y+18);cx.globalAlpha=clamp01(1.2-u*1.6);for(const [k,c] of [[1,'#ea580c'],[.76,'#fde047'],[.48,'#fff']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<22;i++){const a=i/22*PI*2,r=(i%2?46:84+(i%4)*7)*k*(.5+.5*q);cx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.72)}cx.closePath();cx.fill()}cx.restore()}
  if(d>.15&&d<1){const t=g.tg;if(t&&!t.dead)for(let i=0;i<4;i++){const an=T*6+i*PI/2;estrella5(t.x+Math.cos(an)*28,t.y-62+Math.sin(an)*8,6.5,'#fde047',clamp01((1-d)/.2),an)}}}
};
})();
