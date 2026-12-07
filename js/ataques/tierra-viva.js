// Tierra Viva (earth-power): el suelo bajo el rival se agrieta con grietas que brillan como magma, tiembla y revienta en
// una columna de energía de la tierra (naranja y dorada) con rocas y polvo.
(()=>{
const DUR=1.5,SALE=.42;
CUSTOM['earth-power']={
 mv:{cu:'earth-power'},
 fallback:()=>({n:'Tierra Viva',key:'earth-power',p:90,cd:4,c:1,r:260,u:0,t:'ground',cat:'spe',acc:100,sty:'orb',cu:'earth-power'}),
 start(m,tg,p){m.sc={id:'earth-power',t:0};nuevaFx('earth-power',m,tg,{life:DUR,p,bx:tg.x,by:tg.y,gr:Array.from({length:9},(_,i)=>{const a=i/9*PI*2+R(-.25,.25),L=R(30,58),k=R(.3,.7);return{a,L,qx:Math.cos(a+.4)*L*k,qy:Math.sin(a+.4)*L*k*.5}})})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<SALE?.3*s.t/SALE:Math.max(0,.3-(s.t-SALE)*2);return s.t>=SALE+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(t&&!t.dead&&e.t<SALE){e.bx=t.x;e.by=t.y}
  if(e.t<SALE){shk=Math.max(shk,2+e.t*10);if(Math.random()<.6)pt({x:e.bx+R(-30,30),y:e.by+R(-6,12),vx:R(-20,20),vy:-R(20,80),gy:300,l:.4,c:'#a16207',s:R(2,3.5)});return}
  if(!e.sal){e.sal=1;golpe(t,o,e.p);shk=Math.max(shk,13);imp(e.bx,e.by-30,'ground',1.4);destello(e.bx,e.by-30,'#fef3c7',56);luz(e.bx,e.by,'#fb923c',140,.7);
   typeof marcaSuelo==='function'&&marcaSuelo(e.bx,e.by+6,'fire',1.3);
   for(let i=0;i<24;i++)pt({x:e.bx+R(-16,16),y:e.by,vx:R(-120,120),vy:-R(300,640),gy:1000,l:R(.6,1.1),c:['#78350f','#a16207','#57534e','#fb923c'][i%4],s:R(3,7),sh:i%4==3?'c':'r',r:R(0,6),vr:R(-9,9),g:i%4==3?1:0})}
  if(e.t<SALE+.5)for(let i=0;i<2;i++)pt({x:e.bx+R(-18,18),y:e.by-R(0,20),vx:R(-20,20),vy:-R(200,380),l:R(.3,.5),c:i?'#fde68a':'#fb923c',s:R(3,6),g:1})},
 esuelo(e){const u=clamp01(e.t/SALE),f=e.t<SALE?1:clamp01(1-(e.t-SALE)/.9);if(f<=0)return;
  // grietas que brillan como magma
  cx.lineCap='round';cx.lineJoin='round';
  for(const [lw,c,md] of [[9,'rgba(41,20,5,.9)','source-over'],[4,'#f97316','source-over'],[1.6,'#fde68a','lighter']]){cx.globalCompositeOperation=md;cx.globalAlpha=f;cx.strokeStyle=c;cx.lineWidth=lw;
   for(const g of e.gr){cx.beginPath();cx.moveTo(e.bx,e.by+6);cx.quadraticCurveTo(e.bx+g.qx*u,e.by+6+g.qy*u,e.bx+Math.cos(g.a)*g.L*u,e.by+6+Math.sin(g.a)*g.L*.5*u);cx.stroke()}}
  cx.globalCompositeOperation='source-over';aura(e.bx,e.by+6,70*u,32*u,'#ea580c',.45*f*(e.t<SALE?.5+.5*Math.sin(T*30):1))},
 edraw(e){if(e.t<SALE)return;const u=clamp01((e.t-SALE)/.75);if(u>=1)return;
  // columna de energía de la tierra
  const h=220*Math.sin(Math.min(1,u*2.5)*PI*.5),w=34*(1-u*.6),a=1-u;cx.save();
  const G=cx.createLinearGradient(0,e.by-h,0,e.by);G.addColorStop(0,'rgba(253,230,138,0)');G.addColorStop(.25,'rgba(251,146,60,.8)');G.addColorStop(1,'rgba(194,65,12,.95)');
  cx.globalAlpha=a;cx.fillStyle=G;cx.beginPath();cx.moveTo(e.bx-w*1.3,e.by+6);cx.bezierCurveTo(e.bx-w,e.by-h*.4,e.bx-w*.5,e.by-h*.8,e.bx,e.by-h);cx.bezierCurveTo(e.bx+w*.5,e.by-h*.8,e.bx+w,e.by-h*.4,e.bx+w*1.3,e.by+6);cx.closePath();cx.fill();
  cx.globalCompositeOperation='lighter';const G2=cx.createLinearGradient(0,e.by-h,0,e.by);G2.addColorStop(0,'rgba(255,255,255,0)');G2.addColorStop(.4,'rgba(254,243,199,.8)');G2.addColorStop(1,'rgba(253,230,138,.9)');
  cx.fillStyle=G2;cx.beginPath();cx.moveTo(e.bx-w*.45,e.by+4);cx.lineTo(e.bx,e.by-h*.92);cx.lineTo(e.bx+w*.45,e.by+4);cx.closePath();cx.fill();cx.restore();
  for(let i=0;i<4;i++)roca(e.bx+Math.sin(i*2.3+e.t*3)*w,e.by-h*(.25+i*.18),5+i%2*3,e.t*9+i,i,a)}
};
})();
