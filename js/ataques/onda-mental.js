// Onda Mental (psystrike) — como en Blanco y Negro: el Pokémon concentra un poder psíquico inmenso (aura morada que
// palpita y deforma el aire) y lo libera en ondas psíquicas gigantes que cruzan el campo una tras otra y aplastan al
// rival en un estallido de luz rosa (calcula el daño con la Defensa del rival: lo pone el motor).
(()=>{
const CARGA=.5,VIAJE=.35,DUR=1.9;
CUSTOM['psystrike']={
 mv:{cu:'psystrike'},
 fallback:()=>({n:'Onda Mental',key:'psystrike',p:100,cd:4.5,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'psystrike'}),
 start(m,tg,p){m.sc={id:'psystrike',t:0};nuevaFx('psystrike',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.z=s.t<CARGA?Math.sin(s.t/CARGA*PI*.5)*16:Math.max(0,16-(s.t-CARGA)*60);m.flash=s.t<CARGA&&Math.floor(s.t*14)%2?.05:0;return s.t>=CARGA+.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t<CARGA&&Math.random()<.8){const a=R(0,7),r=R(50,80);pt({x:e.ox+Math.cos(a)*r,y:e.oy+Math.sin(a)*r,vx:-Math.cos(a)*r*2.5,vy:-Math.sin(a)*r*2.5,l:.3,c:Math.random()<.5?'#f0abfc':'#c084fc',s:R(2,3),g:1})}
  if(e.t>=CARGA&&!e.sal){e.sal=1;shk=Math.max(shk,8);destello(e.ox,e.oy,'#fae8ff',60)}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.15;shk=Math.max(shk,14);imp(e.cx,e.cy,'psychic',1.9);destello(e.cx,e.cy,'#fdf4ff',80);luz(t.x,t.y,'#d946ef',180,.5)}},
 edraw(e){if(e.ox==null||e.cx==null)return;
  if(e.t<CARGA+.1){const k=clamp01(e.t/CARGA),p=.8+.2*Math.sin(T*25);aura(e.ox,e.oy,(50+30*k)*p,(54+30*k)*p,'#a21caf',.5*k);for(let i=0;i<3;i++){const q=(T*1.6+i/3)%1;elipse(e.ox,e.oy,70-q*50,'#f0abfc',k*q,3,.9)}}
  if(e.t<CARGA)return;const an=Math.atan2(e.cy-e.oy,e.cx-e.ox);
  for(let i=0;i<4;i++){const q=(e.t-CARGA-i*.08)/VIAJE;if(q<0||q>1.25)continue;const u=Math.min(1,q),x=lerp(e.ox,e.cx,u),y=lerp(e.oy,e.cy,u),r=30+u*40;cx.save();cx.globalAlpha=(q<1?.9:1-(q-1)/.25);cx.strokeStyle=i%2?'#f0abfc':'#c026d3';cx.lineWidth=7;cx.beginPath();cx.ellipse(x,y,r*.4,r,an,-PI/2,PI/2);cx.stroke();cx.restore()}
  if(e.ok){const u=(e.t-CARGA-VIAJE)/.7;if(u<1){aura(e.cx,e.cy,70+u*50,70+u*50,'#d946ef',.6*(1-u));for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.15);elipse(e.cx,e.cy,16+q*100,i%2?'#fae8ff':'#c026d3',1-q,6*(1-q)+1,.8)}estrella4(e.cx,e.cy,80*(1-u*.4),'#fff',1-u,u)}}}
};
})();
