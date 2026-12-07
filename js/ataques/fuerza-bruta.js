// Fuerza Bruta (superpower): el Pokémon carga toda su fuerza (aura naranja de lucha, el suelo se agrieta), embiste y
// descarga un golpe brutal con una onda de choque enorme y escombros; después se resiente (flechas de bajada de Ataque y Defensa).
(()=>{
const CARGA=.42,VIAJE=.16,DUR=1.6;
CUSTOM['superpower']={
 mv:{cu:'superpower',r:300,tk:0,est:'contacto'},
 fallback:()=>({n:'Fuerza Bruta',key:'superpower',p:120,cd:4.5,c:1,r:300,u:0,tk:0,t:'fighting',cat:'phy',acc:100,sty:'hit',cu:'superpower',est:'contacto'}),
 start(m,tg,p){m.sc={id:'superpower',t:0,p};nuevaFx('superpower',m,tg,{life:DUR,p,gr:Array.from({length:7},()=>({a:R(0,7),l:R(24,46)}))})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.6,sqz:.5,
  alCargar(u){if(Math.random()<.4)shk=Math.max(shk,2+u*3)},
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,15);imp(C.x,C.y,'fighting',1.8);destello(C.x,C.y,'#fff7ed',64);luz(C.x,C.y+20,'#f97316',140,.6);
   escombros(tg.x,tg.y+4,'#78716c',18,380);s.go={x:C.x,y:C.y,yb:tg.y,T0:T};
   for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(260,460),vy:Math.sin(a)*R(260,460),l:.25,c:'#fff',s:R(5,9),sh:'k',r:a})}
  }})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t<CARGA&&Math.random()<.7){const a=R(0,7);pt({x:o.x+Math.cos(a)*30,y:o.y+4+Math.sin(a)*12,vx:R(-20,20),vy:-R(40,140),gy:300,l:.5,c:'#78716c',s:R(2,4),sh:'r',r:a,vr:R(-6,6)})}},
 esuelo(e){const o=e.o,k=clamp01(e.t/CARGA),a=e.t<CARGA+VIAJE?1:clamp01(1-(e.t-CARGA-VIAJE)/.3),C=cen(o);
  aura(o.x,o.y+2,64,30,'#c2410c',.5*a);
  if(e.t<CARGA+VIAJE){cx.globalAlpha=a;cx.strokeStyle='rgba(41,24,10,.85)';cx.lineWidth=3.5;cx.lineCap='round';for(const g of e.gr){cx.beginPath();cx.moveTo(o.x,o.y+6);cx.lineTo(o.x+Math.cos(g.a)*g.l*k,o.y+6+Math.sin(g.a)*g.l*.5*k);cx.stroke()}}
  // aura de fuerza detrás del cuerpo
  for(let i=0;i<8;i++){const f=Math.sin(T*20+i*1.4)*5;aura(C.x+Math.sin(i*.8-2.8)*30,C.y-4-(i%3)*12+f,18,38,i%2?'#ea580c':'#fb923c',.7*a*k)}
  // onda de choque del golpe en el suelo
  const g=e.go;if(g){const u=(T-g.T0)/.6;if(u>0&&u<1){elipse(g.x,g.yb+4,30+u*150,'#fed7aa',1-u,8*(1-u)+1);elipse(g.x,g.yb+4,20+u*110,'#ea580c',(1-u)*.8,4*(1-u)+1)}}},
 edraw(e){const o=e.o,C=cen(o),g=e.go;
  if(e.t<CARGA){const k=e.t/CARGA;for(let i=0;i<3;i++){const q=(T*3+i/3)%1;elipse(C.x,C.y+10,46*(1-q)+10,'#fdba74',k*q,3)}}
  if(g){const u=(T-g.T0)/.45;if(u>0&&u<1){estrella4(g.x,g.y,80*(1-u*.3),'#fed7aa',1-u,u);
   cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*PI*2,r0=30+u*40,r1=r0+40*(1-u);cx.beginPath();cx.moveTo(g.x+Math.cos(a)*r0,g.y+Math.sin(a)*r0);cx.lineTo(g.x+Math.cos(a)*r1,g.y+Math.sin(a)*r1);cx.stroke()}cx.restore()}}}
};
})();
