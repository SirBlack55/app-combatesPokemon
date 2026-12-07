// Excavar (dig) — el golpe (2º turno). El 1er turno (hundirse bajo tierra) lo hace dosturnos.js; al terminar coloca al
// Pokémon junto al rival y llama a esto: el suelo bajo el rival se agrieta y se abomba, y el Pokémon revienta desde abajo.
(()=>{
const DUR=1.3,SALE=.34;
CUSTOM['dig']={
 mv:{cu:'dig',tk:0,est:'contacto'},
 fallback:()=>({n:'Excavar',key:'dig',p:80,cd:5,c:1,r:55,u:0,tk:0,t:'ground',cat:'phy',acc:100,sty:'hit',dt:{k:'inv',v:'dig',c:'#d6a550'},cu:'dig',est:'contacto'}),
 start(m,tg,p){m.sc={id:'dig',t:0,p,x0:m.x,y0:m.y};m.hide=true;m.inv='dig';
  nuevaFx('dig',m,tg,{life:DUR,p,bx:tg.x,by:tg.y,gr:Array.from({length:7},(_,i)=>({a:i/7*PI*2+R(-.3,.3),l:R(22,44)}))})},
 run(m,dt,s){const t=s.t,tg=m.tg;
  if(t<SALE){m.hide=true;m.inv='dig';if(tg&&!tg.dead)m.x+=(tg.x-14-m.x)*Math.min(1,dt*8);return m.dead&&(m.hide=false,m.inv=null,true)}
  if(!s.sal){s.sal=1;m.hide=false;m.inv=null;m.a=tg?Math.atan2(tg.y-m.y,tg.x-m.x):m.a}
  const u=clamp01((t-SALE)/.5);m.z=Math.sin(u*PI)*95;m.tilt=u<.5?Math.sin(u*PI*2)*.35:0;m.sqz=u>.9?.3:0;
  if(u>=1){m.z=0;m.tilt=0;m.sqz=0}
  return t>=SALE+.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.hide=false;o.inv=null;e.life=0;return}
  if(e.t<SALE){shk=Math.max(shk,3+e.t*14);if(Math.random()<.8)pt({x:e.bx+R(-26,26),y:e.by+R(-4,10),vx:R(-30,30),vy:-R(40,120),gy:400,l:.4,c:['#a16207','#d6a550','#78350f'][Math.floor(R(0,3))],s:R(2,4)});return}
  if(!e.sal){e.sal=1;golpe(t,o,e.p);shk=Math.max(shk,14);imp(e.bx,e.by-20,'ground',1.6);luz(e.bx,e.by,'#fdba74',120,.5);destello(e.bx,e.by-20,'#fff7ed',50);
   escombros(e.bx,e.by+4,'#78350f',26,420);humo(e.bx,e.by+4,'#a8a29e',14,26);typeof marcaSuelo==="function"&&marcaSuelo(e.bx,e.by+6,'ground',1.6);
   for(let i=0;i<26;i++)pt({x:e.bx+R(-14,14),y:e.by,vx:R(-90,90),vy:-R(320,620),gy:1100,l:R(.6,1),c:['#a16207','#d6a550','#78350f','#57534e'][i%4],s:R(3,7),sh:i%3?'c':'r',r:R(0,6),vr:R(-9,9)})}},
 esuelo(e){const u=clamp01(e.t/SALE),f=e.t<SALE?1:clamp01(1-(e.t-SALE)/.8);
  // grietas en estrella y un bulto de tierra que se hincha bajo el rival
  cx.globalAlpha=f;cx.strokeStyle='rgba(41,24,10,.9)';cx.lineCap='round';
  for(const g of e.gr){cx.lineWidth=4;cx.beginPath();cx.moveTo(e.bx,e.by+6);cx.lineTo(e.bx+Math.cos(g.a)*g.l*u,e.by+6+Math.sin(g.a)*g.l*.5*u);cx.stroke()}
  const r=14+u*20;cx.fillStyle='#78350f';cx.beginPath();cx.ellipse(e.bx,e.by+6,r,r*.5,0,0,7);cx.fill();
  if(e.t<SALE){cx.fillStyle='#a16207';cx.beginPath();cx.ellipse(e.bx,e.by+4-u*6,r*.75,r*.32,0,0,7);cx.fill();cx.fillStyle='#d6a550';cx.beginPath();cx.ellipse(e.bx-3,e.by+1-u*7,r*.4,r*.16,0,0,7);cx.fill()}
  else{cx.fillStyle='#1c1008';cx.beginPath();cx.ellipse(e.bx,e.by+6,r*.7,r*.32,0,0,7);cx.fill()}},
 edraw(e){if(e.t<SALE)return;const u=clamp01((e.t-SALE)/.55);if(u>=1)return;
  // columna de tierra y rocas que salen disparadas
  cx.save();const h=150*Math.sin(Math.min(1,u*1.6)*PI*.5)*(1-u*.6);
  const G=cx.createLinearGradient(0,e.by-h,0,e.by);G.addColorStop(0,'rgba(214,165,80,0)');G.addColorStop(.4,'rgba(161,98,7,.75)');G.addColorStop(1,'rgba(120,53,15,.95)');
  cx.globalAlpha=1-u;cx.fillStyle=G;cx.beginPath();cx.moveTo(e.bx-26,e.by+4);cx.quadraticCurveTo(e.bx-10,e.by-h*.6,e.bx-4,e.by-h);cx.lineTo(e.bx+6,e.by-h);cx.quadraticCurveTo(e.bx+12,e.by-h*.6,e.bx+26,e.by+4);cx.closePath();cx.fill();
  for(let i=0;i<5;i++)roca(e.bx+Math.sin(i*2.1)*20,e.by-h*(.3+i*.15),5+i%2*3,u*8+i,i+2,1-u);cx.restore()}
};
})();
