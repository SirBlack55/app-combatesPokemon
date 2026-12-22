// Géiser Fotónico (photon-geyser) — como en Ultrasol y Ultraluna: el Pokémon concentra luz en su cuerpo hasta brillar
// entero y bajo el rival estalla un géiser de luz blanca y dorada que sube como una columna enorme hacia el cielo, con
// destellos en espiral (usa el Ataque o el At. Esp., el más alto: lo pone el motor).
(()=>{
const CARGA=.55,DUR=2;
CUSTOM['photon-geyser']={
 mv:{cu:'photon-geyser'},
 fallback:()=>({n:'Géiser Fotónico',key:'photon-geyser',p:100,cd:4.5,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'photon-geyser'}),
 start(m,tg,p){m.sc={id:'photon-geyser',t:0};nuevaFx('photon-geyser',m,tg,{life:DUR,p,x:tg.x,y:tg.y})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.flash=s.t<CARGA&&Math.floor(s.t*16)%2?.05:0;m.sqz=s.t<CARGA?.2:0;return s.t>=CARGA+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<CARGA){e.x=t.x;e.y=t.y}
  if(e.t<CARGA&&!o.dead&&Math.random()<.8){const C=cen(o),a=R(0,7),r=R(40,70);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r,vx:-Math.cos(a)*r*2.5,vy:-Math.sin(a)*r*2.5,l:.3,c:'#fef9c3',s:R(2,3),sh:'s',g:1})}
  if(e.t>=CARGA&&!e.ok){e.ok=1;shk=Math.max(shk,15);destello(e.x,e.y-60,'#fff',100);luz(e.x,e.y,'#fde047',240,.8);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'psychic',1.9)}}
  if(e.ok&&e.t<CARGA+.7)for(let i=0;i<3;i++)pt({x:e.x+R(-24,24),y:e.y-R(0,30),vx:R(-20,20),vy:-R(260,460),l:R(.4,.7),c:i?'#fef9c3':'#fff',s:R(3,6),sh:'s',r:R(0,7),g:1})},
 esuelo(e){const k=e.t<CARGA?suave(e.t/CARGA):clamp01(1-(e.t-CARGA)/1);if(k<=0)return;aura(e.x,e.y+2,70,28,'#eab308',.5*k);elipse(e.x,e.y+2,46*Math.min(1,e.t/CARGA+.2),'#fef08a',k,4,.4)},
 edraw(e){const o=e.o;if(e.t<CARGA&&!o.dead){const C=cen(o),k=e.t/CARGA;glow(C.x,C.y,30+k*20,'#fef9c3',.5*k)}if(e.t<CARGA)return;const u=(e.t-CARGA)/1.2;if(u>=1)return;
  const h=300*Math.sin(Math.min(1,u*3)*PI*.5),w=44*(1-u*.5);cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=1-u*u;
  for(let i=0;i<3;i++){const ww=w*(1-i*.3),G=cx.createLinearGradient(0,e.y-h,0,e.y);G.addColorStop(0,'rgba(254,249,195,0)');G.addColorStop(.3,i==2?'#fff':'#fde047');G.addColorStop(1,i==0?'#ca8a04':'#fef9c3');cx.fillStyle=G;cx.fillRect(e.x-ww,e.y-h,ww*2,h)}cx.restore();
  for(let i=0;i<8;i++){const q=(u*2+i/8)%1,an=T*8+i;estrella4(e.x+Math.cos(an)*w*1.2,e.y-q*h,9,'#fff',(1-u)*(1-q),T*5+i)}glow(e.x,e.y-h*.5,80*(1-u),'#fef08a',.6*(1-u))}
};
})();
