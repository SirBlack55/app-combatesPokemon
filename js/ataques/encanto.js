// Encanto (charm) — como en los juegos: el Pokémon pone su carita más mona (se balancea con destellos) y le lanza
// corazones rosas al rival, que se queda embobado: se sonroja (coloretes) y le rodean corazoncitos. La bajada de Ataque
// la enseñan las flechas automáticas de _fx.js.
(()=>{
const DUR=1.6,MONO=.35,VIAJE=.4;
function corazon(x,y,s,c,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#be185d';cx.lineWidth=1.5;cx.beginPath();
 cx.moveTo(0,s*.35);cx.bezierCurveTo(-s*1.1,-s*.3,-s*.5,-s*1.05,0,-s*.45);cx.bezierCurveTo(s*.5,-s*1.05,s*1.1,-s*.3,0,s*.35);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.ellipse(-s*.38,-s*.42,s*.16,s*.1,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['charm']={
 mv:{cu:'charm'},
 fallback:()=>({n:'Encanto',key:'charm',p:0,cd:9,c:1,r:320,u:0,t:'fairy',cat:'sta',ef:{o:{atk:-2},d:'Rival: −2 Ataque'},acc:100,cu:'charm'}),
 visual(m,tg){m.sc={id:'charm',t:0};nuevaFx('charm',m,tg,{life:DUR,co:Array.from({length:5},(_,i)=>({d:i*.07,w:R(-1,1)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.tilt=t<MONO+.3?Math.sin(t*10)*.18:0;m.z=t<MONO?Math.abs(Math.sin(t*14))*6:0;m.escFx=t<MONO?1+.06*Math.sin(t*20):1;return t>=MONO+.4||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t||t.dead){e.life=0;return}const C=cen(o);
  if(e.t<MONO&&Math.random()<.4){const a=R(0,7);pt({x:C.x+Math.cos(a)*30,y:C.y+Math.sin(a)*34,vx:0,vy:-20,l:.4,c:'#fbcfe8',s:R(3,5),sh:'s',r:a,g:1})}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),nx=-Math.sin(an),ny=Math.cos(an);
  // corazones que vuelan al rival
  for(const c of e.co){const q=(e.t-MONO-c.d)/VIAJE;if(q<0||q>1.1)continue;const u=Math.min(1,q),w=Math.sin(u*PI)*c.w*30;corazon(lerp(A.x,C.x,u)+nx*w,lerp(A.y,C.y,u)+ny*w-Math.sin(u*PI)*26,9+u*3,'#f472b6',q<1?1:1-(q-1)/.1,Math.sin(T*8+c.d*20)*.3)}
  // el rival embobado: coloretes y corazoncitos alrededor
  if(e.t>MONO+VIAJE*.8){const f=clamp01((e.t-MONO-VIAJE*.8)/.15)*clamp01((DUR-e.t)/.3);cx.save();cx.globalAlpha=.55*f;cx.fillStyle='#fb7185';for(const sg of[-1,1]){cx.beginPath();cx.ellipse(C.x+sg*12,C.y-8,6,3.5,0,0,7);cx.fill()}cx.restore();
   for(let i=0;i<3;i++){const b=T*3+i*2.1;corazon(C.x+Math.cos(b)*26,C.y-36+Math.sin(b)*7,6,'#f9a8d4',f,0)}}}
};
})();
