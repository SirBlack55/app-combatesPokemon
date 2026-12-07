// Fuerza Equina (high-horsepower): el Pokémon se encabrita y sale al galope levantando una nube de polvo, deja huellas
// de cascos en el suelo y arrolla al rival con un pisotón que agrieta la tierra.
(()=>{
const CARGA=.34,VIAJE=.32,DUR=1.6;
CUSTOM['high-horsepower']={
 mv:{cu:'high-horsepower',r:320,tk:0,est:'contacto'},
 fallback:()=>({n:'Fuerza Equina',key:'high-horsepower',p:95,cd:4,c:1,r:320,u:0,tk:0,t:'ground',cat:'phy',acc:95,sty:'hit',cu:'high-horsepower',est:'contacto'}),
 start(m,tg,p){m.sc={id:'high-horsepower',t:0,p};nuevaFx('high-horsepower',m,tg,{life:DUR,p,hu:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.5,sqz:.2,
  alCargar(u){m.tilt=-.35*Math.sin(u*PI);m.z=Math.sin(u*PI)*14},
  alGolpe(tg){golpe(tg,m,s.p);shk=Math.max(shk,13);imp(tg.x,tg.y-20,'ground',1.5);destello(tg.x,tg.y-20,'#fef3c7',50);escombros(tg.x,tg.y+4,'#78350f',20,360);humo(tg.x,tg.y+8,'#a8a29e',4,16);
   typeof marcaSuelo==='function'&&marcaSuelo(tg.x,tg.y+6,'ground',1.3);s.go={x:tg.x,y:tg.y,T0:T}}});
  if(m.embiste){const q=(s.t*14)%1;m.z=Math.abs(Math.sin(q*PI))*10;m.tilt=Math.sin(s.t*28)*.08}else if(s.t>=CARGA){m.z=0}
  return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(o.embiste){for(let i=0;i<3;i++)pt({x:o.x+R(-14,14),y:o.y+R(-2,8),vx:-Math.cos(o.a)*R(60,160)+R(-30,30),vy:-R(30,90),gy:120,l:R(.5,.9),c:['#d6d3d1','#a8a29e','#c2a878'][i],s:R(4,8)});
   if(!e.ul||Math.hypot(o.x-e.ul.x,o.y-e.ul.y)>34){e.ul={x:o.x,y:o.y};e.hu.push({x:o.x+R(-6,6),y:o.y+6,a:o.a,l:e.hu.length%2?1:-1})}}},
 esuelo(e){const f=clamp01((DUR-e.t)/.5);
  // huellas de cascos (herraduras)
  for(const h of e.hu){cx.save();cx.translate(h.x-Math.sin(h.a)*h.l*7,h.y+Math.cos(h.a)*h.l*3);cx.rotate(h.a+PI/2);cx.scale(1,.55);cx.globalAlpha=.6*f;cx.strokeStyle='#3f2a14';cx.lineWidth=3.5;cx.lineCap='round';cx.beginPath();cx.arc(0,0,6,.5,PI*2-.5+PI*0);cx.stroke();cx.restore()}
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u>0&&u<1){elipse(g.x,g.y+4,24+u*120,'#a16207',1-u,7*(1-u)+1)}}},
 edraw(e){const g=e.go;if(g){const u=(T-g.T0)/.5;if(u>0&&u<1)for(let i=0;i<6;i++)roca(g.x+Math.cos(i*1.05)*26*(1+u),g.y-40*Math.sin(Math.min(1,u*2)*PI*.5)*(1-u)-i%2*10,5+i%3*2,u*8+i,i,1-u)}}
};
})();
