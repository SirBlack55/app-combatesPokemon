// Paranormal (extrasensory) — como en los juegos: sobre el Pokémon se abre un ojo enorme de energía psíquica que mira
// fijamente al rival; el ojo brilla y lanza contra él unas ondas de colores raros (morado, cian y rosa) que lo
// distorsionan (puede hacer retroceder: lo pone el motor).
(()=>{
const ABRE=.4,VIAJE=.35,DUR=1.7;
function ojo(x,y,s,ab,mx,my,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);
 cx.beginPath();cx.moveTo(-s,0);cx.quadraticCurveTo(0,-s*ab,s,0);cx.quadraticCurveTo(0,s*ab,-s,0);cx.closePath();cx.fillStyle='#fdf4ff';cx.fill();cx.save();cx.clip();
 const g=cx.createRadialGradient(mx,my,0,mx,my,s*.45);g.addColorStop(0,'#1e1b4b');g.addColorStop(.35,'#7e22ce');g.addColorStop(.8,'#22d3ee');g.addColorStop(1,'#a21caf');cx.fillStyle=g;cx.beginPath();cx.arc(mx,my,s*.45,0,7);cx.fill();
 cx.fillStyle='#0f0a1e';cx.beginPath();cx.ellipse(mx,my,s*.08,s*.2,0,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(mx-s*.12,my-s*.12,s*.06,0,7);cx.fill();cx.restore();
 cx.strokeStyle='#c026d3';cx.lineWidth=3;cx.beginPath();cx.moveTo(-s,0);cx.quadraticCurveTo(0,-s*ab,s,0);cx.quadraticCurveTo(0,s*ab,-s,0);cx.closePath();cx.stroke();cx.restore()}
CUSTOM['extrasensory']={
 mv:{cu:'extrasensory'},
 fallback:()=>({n:'Paranormal',key:'extrasensory',p:80,cd:3.9,c:1,r:260,u:0,t:'psychic',cat:'spe',acc:100,sty:'orb',cu:'extrasensory'}),
 start(m,tg,p){m.sc={id:'extrasensory',t:0};nuevaFx('extrasensory',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);return s.t>=ABRE+.2||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&!e.ok)||(t.dead&&!e.ok)){e.life=0;return}if(!o.dead){const A=cen(o);e.ox=A.x;e.oy=A.y-62}if(!t.dead){const C=cen(t);e.cx=C.x;e.cy=C.y}
  if(e.t>=ABRE+VIAJE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,8);imp(e.cx,e.cy,'psychic',1.4);destello(e.cx,e.cy,'#f5d0fe',50)}
  if(e.ok&&!t.dead&&e.t<ABRE+VIAJE+.5){t.sqz=.15*Math.sin(e.t*40)}},
 edraw(e){if(e.ox==null||e.cx==null)return;const k=suave(clamp01(e.t/ABRE)),fin=clamp01((DUR-e.t)/.4),an=Math.atan2(e.cy-e.oy,e.cx-e.ox),s=30*(.5+.5*k);
  aura(e.ox,e.oy,70*k,50*k,'#a21caf',.35*fin);ojo(e.ox,e.oy,s,.9*k*(e.t>ABRE&&e.t<ABRE+.08?.3:1),Math.cos(an)*s*.3,Math.sin(an)*s*.3,fin);
  if(e.t>ABRE){const C=['#a855f7','#22d3ee','#f472b6'];for(let i=0;i<4;i++){const q=(e.t-ABRE-i*.08)/VIAJE;if(q<0||q>1.3)continue;const u=Math.min(1,q),x=lerp(e.ox,e.cx,u),y=lerp(e.oy,e.cy,u),r=14+u*22;
    cx.save();cx.globalAlpha=q<1?.9:1-(q-1)/.3;cx.strokeStyle=C[i%3];cx.lineWidth=4;cx.beginPath();cx.ellipse(x,y,r*.5,r,an,0,7);cx.stroke();cx.restore()}}
  if(e.ok){const u=(e.t-ABRE-VIAJE)/.6;if(u<1)for(let i=0;i<3;i++){const q=clamp01(u*1.3-i*.12);elipse(e.cx,e.cy,14+q*70,['#a855f7','#22d3ee','#f472b6'][i],1-q,4*(1-q)+1,.8)}}}
};
})();
