// Última Palabra (parting-shot) — como en los juegos (Pangoro, Incineroar): el Pokémon se gira, le suelta una fresca al rival en
// un bocadillo lleno de símbolos que sale volando y le estalla en la cara, y se marcha tan ancho dejando polvo (la bajada de
// Ataque y At. Esp. y el cambio de Pokémon los pone el motor cuando le llega).
(()=>{
const HABLA=.45,VUELA=.35,DA=HABLA+VUELA,DUR=DA+.9;
function boca(x,y,s,sg,rot,a){if(s<=.03||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle='#1f1235';cx.strokeStyle='#e879f9';cx.lineWidth=3;cx.beginPath();const n=13;for(let i=0;i<n*2;i++){const b=i/(n*2)*PI*2,q=i%2?1:1.22;cx.lineTo(Math.cos(b)*39*q,Math.sin(b)*24*q)}cx.closePath();cx.fill();cx.stroke();cx.font='900 21px system-ui';cx.textAlign='center';cx.fillStyle='#fde047';cx.fillText('#@!*',0,8);cx.restore()}
CUSTOM['parting-shot']={
 da:DA,mv:{cu:'parting-shot',r:320},
 fallback:()=>({n:'Última Palabra',key:'parting-shot',p:0,cd:12.6,c:1,r:320,u:0,t:'dark',cat:'sta',ef:{o:{atk:-1,spa:-1},sw:'yo',of:1,d:'Rival −1 Ataque y −1 At. Esp. y cambia de Pokémon'},acc:100,cu:'parting-shot'}),
 visual(m,tg){m.sc={id:'parting-shot',t:0};nuevaFx('parting-shot',m,tg,{life:DUR,sg:tg.x>=m.x?1:-1,x:tg.x,y:tg.y,x0:m.x,y0:m.y})},
 start(){},
 run(m,dt,s){const t=s.t,tg=m.tg;if(tg){const b=Math.atan2(tg.y-m.y,tg.x-m.x);m.a=turn(m.a,t<HABLA+.1?b:b+PI,dt*(t<HABLA+.1?12:16))}m.sqz=t<HABLA?.12*Math.abs(Math.sin(t*20)):0;m.tilt=t<HABLA?Math.sin(t*20)*.07:0;const f=t>=DA||m.dead;if(f){m.sqz=0;m.tilt=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.ok&&(o.dead||!t||t.dead)){e.life=0;return}if(t&&!t.dead){e.x=t.x;e.y=t.y-(t.z||0)}if(!o.dead){e.x0=o.x;e.y0=o.y}
  if(e.t>.1&&!e.h1){e.h1=1;txt.push({x:e.x0-e.sg*24,y:e.y0-74,s:'¡Bah!',c:'#e9d5ff',l:.6,sm:1})}const u=(e.t-HABLA)/VUELA;if(u>0&&u<1){const P=this.pos(e);pt({x:P.x+R(-16,16),y:P.y+R(-10,10),vx:-e.sg*R(20,90),vy:R(-30,30),l:.35,c:Math.random()<.5?'#e879f9':'#4a044e',s:R(3,6)})}
  if(e.t>=DA&&!e.ok){e.ok=1;shk=Math.max(shk,11);if(t&&!t.dead)t.flash=.08;destello(e.x,e.y-42,'#f5d0fe',52);onda(e.x,e.y-40,'#c026d3',105);luz(e.x,e.y,'#c026d3',150,.6);humo(e.x0,e.y0+5,'#a8a29e',8,15);for(let i=0;i<16;i++){const a=R(0,7);pt({x:e.x,y:e.y-42,vx:Math.cos(a)*R(90,260),vy:Math.sin(a)*R(90,230),gy:160,l:R(.35,.7),c:['#fde047','#e879f9','#1f1235'][i%3],s:R(3,6),sh:'c',r:a,vr:R(-8,8)})}}
  if(e.ok&&t&&!t.dead&&e.t<DA+.4)t.x+=Math.sin(T*90)*1.3},
 pos(e){const u=clamp01((e.t-HABLA)/VUELA),A={x:e.x0+e.sg*44,y:e.y0-78};return{x:lerp(A.x,e.x,u*u),y:lerp(A.y,e.y-42,u*u)-Math.sin(u*PI)*22,u}},
 esuelo(e){const o=e.o;if(!o.dead&&e.t<DA)aura(o.x,o.y+5,54,23,'#3b0764',.65*suave(e.t/.2));if(e.ok){const u=(e.t-DA)/.4,a=clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,56,24,'#4a044e',.6*a);if(u<1)elipse(e.x,e.y+5,18+suave(u)*78,'#e879f9',1-u,6*(1-u)+1,.42)}},
 edraw(e){if(!e.ok){const P=this.pos(e),s=suave((e.t-.06)/.14)*(1+.25*Math.sin(clamp01((e.t-.06)/.2)*PI)+.06*Math.sin(T*26));aura(P.x,P.y,56*s,42*s,'#701a75',.5);if(P.u>0){cx.save();cx.lineCap='round';for(let i=0;i<5;i++){cx.globalAlpha=.7*(1-P.u*.5);cx.strokeStyle=i%2?'#e879f9':'#fff';cx.lineWidth=3;const y=P.y+(i-2)*9;cx.beginPath();cx.moveTo(P.x-e.sg*40,y);cx.lineTo(P.x-e.sg*(66+(i%3)*18),y);cx.stroke()}cx.restore()}else if(e.t>.1){cx.save();cx.fillStyle='#1f1235';cx.strokeStyle='#e879f9';cx.lineWidth=3;cx.lineJoin='round';cx.beginPath();cx.moveTo(P.x-e.sg*20,P.y+17);cx.lineTo(e.x0+e.sg*12,e.y0-48);cx.lineTo(P.x-e.sg*4,P.y+22);cx.fill();cx.stroke();cx.restore()}boca(P.x,P.y,s,e.sg,P.u*e.sg*.25+Math.sin(T*22)*.03,1);return}
  const d=e.t-DA,t=e.tg;if(d<.7){cx.save();cx.font='900 20px system-ui';cx.textAlign='center';cx.lineJoin='round';['#','@','!','*','?'].forEach((c,i)=>{const b=-PI/2+(i-2)*.62,r=22+suave(d/.5)*50;cx.globalAlpha=clamp01((.7-d)/.3);cx.lineWidth=4;cx.strokeStyle='#1f1235';cx.fillStyle=i%2?'#e879f9':'#fde047';const X=e.x+Math.cos(b)*r,Y=e.y-44+Math.sin(b)*r+d*d*50;cx.strokeText(c,X,Y);cx.fillText(c,X,Y)});cx.restore()}if(t&&!t.dead&&d<.8){copiaSprite(t,t.x,t.y,.4*clamp01((.8-d)/.3),'grayscale(1) brightness(.6)');cx.save();cx.globalAlpha=clamp01((.8-d)/.3);cx.lineCap='round';cx.lineWidth=3;cx.strokeStyle='#a5b4fc';for(let i=0;i<4;i++){const X=e.x-24+i*16;cx.beginPath();cx.moveTo(X,e.y-92);cx.lineTo(X,e.y-92+13+(i%2)*7);cx.stroke()}cx.restore()}}
};
})();
