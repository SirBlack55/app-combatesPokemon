// Gruñido (growl) — como en los juegos: el Pokémon sacude la cabeza y gruñe con cara de pocos amigos; de su boca salen
// ondas cortas de sonido (paréntesis rosados que vibran) hacia el rival (o los dos rivales en 2v2), que se estremece al
// recibirlas. La bajada de Ataque la ponen el motor y las flechas automáticas de _fx.js.
(()=>{
const DUR=1.2,N=5,SEP=.09,VIAJE=.34;
CUSTOM['growl']={
 mv:{cu:'growl'},
 fallback:()=>({n:'Gruñido',key:'growl',p:0,cd:9,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{o:{atk:-1},d:'Rival: −1 Ataque'},acc:100,cu:'growl'}),
 visual(m,tg){m.sc={id:'growl',t:0};const R2=(typeof dob==='function'&&dob()&&typeof rivalesDe==='function')?rivalesDe(m):[tg];
  for(const t of R2.filter(Boolean))nuevaFx('growl',m,t,{life:DUR})},
 start(){},
 run(m,dt,s){const t=s.t;m.tilt=t<.7?Math.sin(t*34)*.16:0;m.sqz=t<.7?.1+.08*Math.sin(t*50):0;if(m.tg&&t<.1)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*12);return t>=.75||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t||t.dead){e.life=0;return}
  // el rival se estremece cuando le llegan las ondas
  if(e.t>VIAJE&&e.t<VIAJE+N*SEP+.1){t.x+=Math.sin(e.t*110)*.7;if(!e.tiembla){e.tiembla=1;const C=cen(t);destello(C.x,C.y-30,'#fce7f3',24)}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const A=cen(o),C=cen(t),an=Math.atan2(C.y-A.y,C.x-A.x),bx=A.x+Math.cos(an)*20,by=A.y-6+Math.sin(an)*8;
  cx.save();cx.lineCap='round';
  // rayas del gruñido junto a la boca
  if(e.t<.7){const f=.6+.4*Math.sin(T*50);cx.strokeStyle='#fff';cx.lineWidth=3;for(let i=-2;i<=2;i++){const b=an+i*.34,r0=14,r1=24+Math.abs(Math.sin(T*30+i))*7;cx.globalAlpha=f;cx.beginPath();cx.moveTo(bx+Math.cos(b)*r0,by+Math.sin(b)*r0);cx.lineTo(bx+Math.cos(b)*r1,by+Math.sin(b)*r1);cx.stroke()}}
  // ondas de sonido: tres arcos ")))" que vibran y vuelan hasta el rival
  for(let k=0;k<N;k++){const q=(e.t-k*SEP)/VIAJE;if(q<0||q>1.15)continue;const u=Math.min(1,q),x=lerp(bx,C.x,u),y=lerp(by,C.y,u),a=q<1?1:1-(q-1)/.15,r=20+u*16;
   for(const s0 of [1,.7,.42]){const rr=r*s0;
    for(const [lw,c,al] of [[10,'rgba(190,24,93,.45)',.85],[5,'#f9a8d4',1],[1.8,'#fff',1]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=lw*(.6+.4*s0);cx.beginPath();
     for(let i=0;i<=14;i++){const b=an-.75+1.5*i/14,w=rr+Math.sin(i*.9+T*45)*1.3;cx.lineTo(x+Math.cos(b)*w,y+Math.sin(b)*w)}cx.stroke()}}}
  cx.restore();
  // marca de enfado (💢) sobre la cabeza del que gruñe
  if(e.t<.75){const p=1+.18*Math.sin(T*30);cx.save();cx.translate(A.x+16,A.y-38);cx.scale(p,p);cx.lineCap='round';
   for(const [lw,c] of [[5.5,'#fff'],[3,'#e11d48']]){cx.strokeStyle=c;cx.lineWidth=lw;for(let i=0;i<4;i++){cx.save();cx.rotate(i*PI/2);cx.beginPath();cx.moveTo(3,-9);cx.quadraticCurveTo(3,-3,9,-3);cx.stroke();cx.restore()}}cx.restore()}}
};
})();
