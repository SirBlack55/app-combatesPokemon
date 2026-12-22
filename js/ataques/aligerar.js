// Aligerar (autotomize) — como en Blanco y Negro: el Pokémon se desprende de partes pesadas de su cuerpo: trozos de
// metal salen volando, se vuelve más ligero (brilla en plateado, da unos saltitos) y deja rayas de velocidad: sube mucho
// su Velocidad.
(()=>{
const DUR=1.5,SUELTA=.35,FIN=.85;
CUSTOM['autotomize']={
 mv:{cu:'autotomize'},
 fallback:()=>({n:'Aligerar',key:'autotomize',p:0,cd:12,c:1,r:999,u:0,t:'steel',cat:'sta',ef:{s:{spe:2},d:'+2 Velocidad'},acc:0,cu:'autotomize'}),
 visual(m){m.sc={id:'autotomize',t:0};nuevaFx('autotomize',m,null,{life:DUR,tr:[]})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<SUELTA?.3*t/SUELTA:0;m.z=t>SUELTA&&t<FIN?Math.abs(Math.sin((t-SUELTA)*14))*12:0;if(t<SUELTA)m.x+=Math.sin(t*90)*.8;return t>=FIN+.1||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t>=SUELTA&&!e.suel){e.suel=1;shk=Math.max(shk,5);destello(C.x,C.y,'#f1f5f9',44);for(let i=0;i<8;i++){const a=R(0,7);e.tr.push({x:C.x,y:C.y,z:0,vx:Math.cos(a)*R(120,240),vy:Math.sin(a)*R(40,100),vz:-R(150,300),r:R(0,6),vr:R(-10,10),s:R(5,9),g:o.y+R(-4,10)})}}
  for(const q of e.tr){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz+=900*dt;q.z+=q.vz*dt;q.r+=q.vr*dt;if(q.y+q.z>q.g){q.z=q.g-q.y;q.vz*=-.3;q.vx*=.5;q.vy*=.5;q.vr*=.5}}
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['spe','spe'])}},
 edraw(e){const o=e.o,C=cen(o),a=clamp01(1-(e.t-1)/.4);
  for(const q of e.tr){cx.save();cx.translate(q.x,q.y+q.z);cx.rotate(q.r);cx.globalAlpha=a;cx.fillStyle='#94a3b8';cx.strokeStyle='#f1f5f9';cx.lineWidth=1.5;cx.fillRect(-q.s,-q.s*.5,q.s*2,q.s);cx.strokeRect(-q.s,-q.s*.5,q.s*2,q.s);cx.restore()}
  if(e.t>SUELTA&&e.t<FIN+.2){aura(C.x,C.y,36,44,'#cbd5e1',.35);cx.save();cx.strokeStyle='#fff';cx.lineWidth=2;cx.lineCap='round';cx.globalAlpha=.8;for(let i=0;i<4;i++){const y=C.y-20+i*12,x=C.x-30-((T*200+i*30)%40);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-24,y);cx.stroke()}cx.restore()}}
};
})();
