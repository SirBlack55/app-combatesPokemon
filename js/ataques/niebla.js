// Niebla (haze) — como en los juegos: el Pokémon exhala una bruma negra y helada que rueda por el suelo hasta tapar el campo;
// dentro se ven las flechas de las características de los dos, que se apagan y se hacen añicos, y la bruma se disuelve
// dejándolo todo a cero (lo pone el motor).
(()=>{
const SOPLA=.3,TAPA=.8,ROMPE=1.05,DUR=2.1;
function fle(x,y,s,up,c,a,gi){if(a<=0)return;cx.save();cx.translate(x,y);cx.scale(s,up?s:-s);cx.rotate(gi||0);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle=c;cx.strokeStyle='#0f172a';cx.lineWidth=2.6;cx.beginPath();for(const [X,Y] of [[0,-14],[12,0],[5,0],[5,13],[-5,13],[-5,0],[-12,0]])cx.lineTo(X,Y);cx.closePath();cx.fill();cx.stroke();cx.restore()}
CUSTOM['haze']={
 mv:{cu:'haze'},
 fallback:()=>({n:'Niebla',key:'haze',p:0,cd:12.6,c:1,r:999,u:0,t:'ice',cat:'sta',ef:{hz:1,d:'Reinicia las estadísticas de los dos'},acc:0,cu:'haze'}),
 visual(m){m.sc={id:'haze',t:0};nuevaFx('haze',m,null,{life:DUR,x0:m.x,y0:m.y,N:Array.from({length:52},(_,i)=>{const a=i*2.399,r=Math.sqrt((i+.5)/52);return{x:Math.cos(a)*r*430,y:Math.sin(a)*r*230,r:R(58,104),f:R(0,7),c:['#1e293b','#0f172a','#334155','#312e81'][i%4],d:r*.42}}),F:mons.filter(q=>!q.dead).flatMap(q=>[0,1,2,3].map(i=>({q,i,up:i%2===0})))})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<SOPLA?.3*suave(t/SOPLA):t<SOPLA+.4?-.2:0;const f=t>=SOPLA+.45||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<SOPLA){e.life=0;return}if(e.t>SOPLA&&e.t<TAPA&&!o.dead){const C=cen(o);for(let i=0;i<3;i++){const a=R(0,7);pt({x:C.x,y:C.y+16,vx:Math.cos(a)*R(140,330),vy:Math.sin(a)*R(70,160),l:R(.4,.7),c:['#64748b','#a5b4fc','#e0f2fe'][i],s:R(3,6)})}}
  if(e.t>=ROMPE&&!e.ro){e.ro=1;shk=Math.max(shk,6);for(const f of e.F){if(f.q.dead)continue;const P=this.sit(e,f);for(let i=0;i<5;i++){const a=R(0,7);pt({x:P.x,y:P.y,vx:Math.cos(a)*R(50,170),vy:Math.sin(a)*R(50,150),gy:260,l:R(.35,.7),c:i%2?'#cbd5e1':f.up?'#f87171':'#60a5fa',s:R(3,5),sh:'d',r:a,vr:R(-9,9)})}}for(const q of mons)if(!q.dead)onda(q.x,q.y-34,'#475569',80)}},
 sit(e,f){const b=f.i*PI/2+T*1.2,q=f.q;return{x:q.x+Math.cos(b)*44,y:q.y-40+Math.sin(b)*12}},
 k(e,n){return suave((e.t-SOPLA-n.d)/.35)*clamp01((DUR-.1-e.t-n.d*.4)/.45)},
 esuelo(e){for(const n of e.N){const k=this.k(e,n),v=suave((e.t-SOPLA)/.6);if(k>0)aura(e.x0+n.x*v+Math.sin(T+n.f)*8,e.y0+n.y*v+10,n.r*1.2,n.r*.6,n.c,.6*k)}},
 edraw(e){const v=suave((e.t-SOPLA)/.6);for(const n of e.N){const k=this.k(e,n);if(k>0)aura(e.x0+n.x*v+Math.sin(T*1.3+n.f)*12,e.y0+n.y*v-14+Math.cos(T+n.f)*6,n.r,n.r*.62,n.c,.42*k)}
  if(e.t<SOPLA+.3&&!e.o.dead){const C=cen(e.o),u=e.t/(SOPLA+.3);aura(C.x,C.y,60*u,50*u,'#1e293b',.7*Math.sin(u*PI))}
  const a=suave((e.t-SOPLA-.2)/.2);if(a>0&&!e.ro)for(const f of e.F){if(f.q.dead)continue;const P=this.sit(e,f),g=clamp01((e.t-.8)/.25);fle(P.x+(g>0?Math.sin(T*90+f.i)*2*g:0),P.y,.95,f.up,g>.55?'#94a3b8':f.up?'#ef4444':'#3b82f6',a)}
  if(e.ro){const u=(e.t-ROMPE)/.75;if(u<1)for(const q of mons)if(!q.dead){cx.save();cx.globalAlpha=1-u*u;cx.font='900 24px system-ui';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#0f172a';cx.fillStyle='#e2e8f0';const y=q.y-84-u*14;cx.strokeText('0',q.x,y);cx.fillText('0',q.x,y);cx.restore()}}}
};
})();
