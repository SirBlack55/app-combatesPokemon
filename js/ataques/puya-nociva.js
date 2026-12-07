// Puya Nociva (poison-jab): el Pokémon carga veneno en un aguijón morado brillante que gotea, se lanza y clava una
// estocada rapidísima; la toxina salpica en gotas moradas y burbujas que revientan.
(()=>{
const CARGA=.3,VIAJE=.12,DUR=1.3;
function aguijon(x,y,ang,L,a){cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);aura(L*.4,0,L*.8,L*.4,'#a21caf',.5);
 const G=cx.createLinearGradient(0,0,L,0);G.addColorStop(0,'#6b21a8');G.addColorStop(.7,'#c026d3');G.addColorStop(1,'#f5d0fe');
 cx.fillStyle=G;cx.strokeStyle='#3b0764';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-L*.13);cx.lineTo(L,0);cx.lineTo(0,L*.13);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.moveTo(L*.1,-L*.06);cx.lineTo(L*.9,-L*.01);cx.lineTo(L*.1,0);cx.closePath();cx.fill();cx.restore()}
CUSTOM['poison-jab']={
 mv:{cu:'poison-jab',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Puya Nociva',key:'poison-jab',p:80,cd:3.8,c:1,r:300,u:0,tk:0,t:'poison',cat:'phy',acc:100,sty:'hit',cu:'poison-jab',est:'contacto'}),
 start(m,tg,p){m.sc={id:'poison-jab',t:0,p};nuevaFx('poison-jab',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.3,rebote:.8,sqz:.3,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,10);imp(C.x,C.y,'poison',1.4);s.go={x:C.x,y:C.y,yb:tg.y,a:m.a,T0:T};
   for(let i=0;i<22;i++){const a=m.a+R(-1.2,1.2),v=R(150,380);pt({x:C.x,y:C.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,gy:700,l:R(.5,.9),c:i%3?'#a21caf':'#e879f9',s:R(3,6),g:i%3==0?1:0})}
   typeof marcaSuelo==='function'&&marcaSuelo(tg.x,tg.y+6,'poison',1)}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA+VIAJE&&Math.random()<.5){const C=cen(o),x=C.x+Math.cos(o.a)*40,y=C.y+6;pt({x,y,vx:R(-10,10),vy:R(20,60),gy:400,l:.5,c:'#c026d3',s:R(2,3.5)})}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/CARGA);
  if(e.t<CARGA+VIAJE+.05)aguijon(C.x+Math.cos(o.a)*14,C.y+6,o.a,(34+(o.embiste?26:0))*k,1);
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u>0&&u<1){aura(g.x,g.y,30+u*40,30+u*40,'#86198f',(1-u)*.6);for(let i=0;i<6;i++){const a=i*1.05+u,r=16+u*40;cx.save();cx.globalAlpha=(1-u);cx.strokeStyle='#f0abfc';cx.lineWidth=2;cx.beginPath();cx.arc(g.x+Math.cos(a)*r,g.y+Math.sin(a)*r,4+u*5,0,7);cx.stroke();cx.restore()}
   cx.save();cx.translate(g.x,g.y);cx.rotate(g.a);cx.globalAlpha=1-u;cx.strokeStyle='#fdf4ff';cx.lineWidth=4*(1-u);cx.lineCap='round';cx.beginPath();cx.moveTo(-40,0);cx.lineTo(50*clamp01(u*5),0);cx.stroke();cx.restore()}}}
};
})();
