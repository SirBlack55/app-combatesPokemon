// Deseo Cura (healing-wish) — como en los juegos y el anime (Gardevoir, Chansey, Blissey): el Pokémon da su vida: junta las manos, se
// vuelve luz rosa y su espíritu sube al cielo dejando plumas; allí se queda brillando un lucero que baja sobre el compañero
// que entra después y lo cura del todo (debilitarse y curar los pone el motor; no depende de que el que lo usa siga vivo).
(()=>{
const LUZ=.45,SUBE=1,DUR=LUZ+SUBE+.4,ALTO=165;
const PX=l=>l?AW-130*CAMPO_ESC:130*CAMPO_ESC,PY=()=>230*CAMPO_ESC;
function alas(x,y,s,ab,a){if(a<=0||s<=.03)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(const q of [-1,1]){cx.save();cx.scale(q*s,s);cx.rotate(-ab);for(let i=0;i<5;i++){cx.save();cx.rotate(-.75+i*.33);cx.fillStyle=i%2?'#fce7f3':'#fff1f2';cx.strokeStyle='#db2777';cx.lineWidth=1.6;const L=58-i*8;cx.beginPath();cx.moveTo(5,0);cx.quadraticCurveTo(L*.55,-11,L,1);cx.quadraticCurveTo(L*.5,10,5,6);cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}cx.restore()}
function lucero(x,y,r,a){if(a<=0||r<1)return;aura(x,y,r*2.4,r*2.4,'#db2777',.6*a);estrella5(x,y,r,'#f472b6',a,T*.8);estrella5(x,y,r*.62,'#fff1f2',a,T*.8);estrella4(x,y,r*1.5,'#fce7f3',a*.8,0)}
const pluma=(x,y)=>pt({x,y,vx:R(-40,40),vy:R(-30,20),gy:36,sw:60,l:R(.9,1.5),c:Math.random()<.5?'#fbcfe8':'#fff',s:R(4,6),sh:'l',r:R(0,7),vr:R(-3,3)});
CUSTOM['healing-wish']={
 mv:{cu:'healing-wish'},
 fallback:()=>({n:'Deseo Cura',key:'healing-wish',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{ex:'deseo',d:'Se debilita; el que entre sale con los PS al máximo y sin estados'},acc:0,cu:'healing-wish'}),
 visual(m){m.sc={id:'healing-wish',t:0};nuevaFx('healing-wish',m,null,{life:DUR,x:m.x,y:m.y,lado:m.side,v:new Set(mons)})},
 start(){},
 run(m,dt,s){if(!m.lab||m.dead)return true;m.escFx=s.t>LUZ?.03:1;const f=s.t>=DUR;if(f)m.escFx=1;return f},   // en el laboratorio no se debilita: se esconde y se ve entera
 eup(e,dt){e.t+=dt;e.life=DUR-e.t;if(e.va==null&&e.t>.05){e.va=typeof deseo!=='undefined'&&!!deseo[e.lado];if(!e.va&&!e.o.dead)e.fl=1}if(e.fl&&!e.o.dead&&!e.o.lab){e.x=e.o.x;e.y=e.o.y;if(e.t>LUZ)e.life=0;return}
  const u=clamp01((e.t-LUZ)/SUBE);if(e.t<LUZ){const a=R(0,7);pt({x:e.x+Math.cos(a)*60,y:e.y-34+Math.sin(a)*52,vx:-Math.cos(a)*150,vy:-Math.sin(a)*130,l:.36,c:Math.random()<.5?'#f9a8d4':'#fff',s:R(3,5),sh:'s',r:a})}else{if(!e.sa){e.sa=1;destello(e.x,e.y-34,'#fff1f2',70);onda(e.x,e.y-34,'#f472b6',120);luz(e.x,e.y,'#f472b6',200,.8);for(let i=0;i<14;i++)pluma(e.x+R(-30,30),e.y-R(10,60))}if(u<1&&Math.random()<.35)pluma(e.x+R(-20,20),e.y-34-u*ALTO)}
  if(u>=1&&!e.fi){e.fi=1;destello(e.x,e.y-34-ALTO,'#fff',44);if(e.va&&!ents.some(q=>q.cu==='_cura'&&q.lado===e.lado&&!q.fin))nuevaFx('_cura',e.o,null,{deco:true,life:9,lado:e.lado,v:e.v,x:e.x,y:e.y-34-ALTO})}},
 esuelo(e){const k=suave(e.t/.3)*clamp01((DUR-e.t)/.4);cx.save();cx.globalAlpha=.3*k;cx.fillStyle='#4a0d2e';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();aura(e.x,e.y+6,70*k,31*k,'#be185d',.6);for(let i=0;i<2;i++){const u=(e.t*1.1+i/2)%1;elipse(e.x,e.y+6,16+u*62,'#f9a8d4',(1-u)*k,3,.42)}},
 edraw(e){const o=e.o,u=clamp01((e.t-LUZ)/SUBE),k=suave(e.t/LUZ);if(e.t<LUZ){aura(e.x,e.y-34,60*k,64*k,'#ec4899',.6);copiaSprite(o,e.x,e.y,k,'brightness(2.2) sepia(.4) hue-rotate(290deg)');alas(e.x,e.y-40,k*.9,.2+.25*Math.sin(e.t*12),k);return}if(e.fl&&!e.o.lab)return;const a=clamp01((1-u)*2.2),y=e.y-suave(u)*ALTO;
  cx.save();const g=cx.createLinearGradient(0,e.y+8,0,e.y-250);g.addColorStop(0,'rgba(244,114,182,.6)');g.addColorStop(1,'rgba(253,242,248,0)');cx.globalAlpha=clamp01((DUR-e.t)/.5);cx.fillStyle=g;const w=30*(1-u*.6);cx.beginPath();cx.moveTo(e.x-w,e.y+8);cx.lineTo(e.x-w*.6,e.y-250);cx.lineTo(e.x+w*.6,e.y-250);cx.lineTo(e.x+w,e.y+8);cx.closePath();cx.fill();cx.restore();
  if(a>0){cx.save();cx.translate(e.x+Math.sin(u*9)*7,y);cx.scale(1-u*.45,1-u*.45);alas(0,-40,1.05,.2+.45*Math.sin(e.t*13),a);copiaSprite(o,0,0,a*.9,'brightness(2.2) sepia(.4) hue-rotate(290deg)');cx.restore()}lucero(e.x,e.y-34-suave(u)*ALTO,16*suave((u-.4)/.4),e.va&&u>=1?0:clamp01((DUR-e.t)/.3))}
};
// El lucero que espera al compañero (decoración)
CUSTOM['_cura']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=9;if(e.m){e.d+=dt;const m=e.m;if(m.dead){e.life=0;return}if(e.d>=.5&&!e.ok){e.ok=1;const C=cen(m);shk=Math.max(shk,5);destello(C.x,C.y,'#fff1f2',74);onda(C.x,C.y,'#f472b6',130);luz(m.x,m.y,'#f472b6',200,.8);for(let i=0;i<22;i++)pluma(C.x+R(-34,34),C.y+R(-40,30))}if(e.d>1.5)e.life=0;return}
  const X=PX(e.lado),Y=PY()-34-ALTO+20;e.x=lerp(e.x,X,Math.min(1,dt*3));e.y=lerp(e.y,Y+Math.sin(T*2.4)*5,Math.min(1,dt*3));if(Math.random()<.14)pt({x:e.x+R(-8,8),y:e.y+8,vx:R(-8,8),vy:R(14,40),l:.8,c:'#fbcfe8',s:3,sh:'s'});for(const m of mons)if(!e.v.has(m)){e.v.add(m);if(m.side===e.lado&&!m.dead){e.m=m;e.d=0;e.xa=e.x;e.ya=e.y;e.fin=1}}if(e.t>14)e.life=0},
 esuelo(e){if(!e.ok)return;const u=(e.d-.5)/1,m=e.m;aura(m.x,m.y+6,70,31,'#be185d',.6*(1-u));for(let i=0;i<2;i++){const v=clamp01(u*1.6-i*.25);if(v>0&&v<1)elipse(m.x,m.y+6,20+suave(v)*80,i?'#fbcfe8':'#f472b6',1-v,6*(1-v)+1,.42)}},
 edraw(e){if(!e.m){lucero(e.x,e.y,13*(1+.1*Math.sin(T*5)),clamp01(e.t/.2));return}const m=e.m,C=cen(m);if(!e.ok){const u=clamp01(e.d/.5);lucero(lerp(e.xa,C.x,u*u),lerp(e.ya,C.y,u*u),13+8*u,1);return}const u=(e.d-.5)/1;if(u<1){copiaSprite(m,m.x,m.y,.6*(1-u),'brightness(1.8) sepia(.5) hue-rotate(290deg)');alas(C.x,C.y-6,1.1*suave(u*5),.2+.4*Math.sin(T*10),(1-u)*.9)}}};
})();
