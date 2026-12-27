// Velo Aurora (aurora-veil) — como en los juegos (Ninetales de Alola): una aurora boreal baja del cielo y rodea al Pokémon con cortinas de luz
// verde, azul y violeta que ondean; al cerrarse deja un brillo helado (la defensa la pone el motor, solo con granizo).
(()=>{
const DUR=1.9,C=['#34d399','#22d3ee','#818cf8','#c084fc','#5eead4'];
function cortina(x,y,rx,ry,h,t,lado,a){if(a<=0||h<3)return;const n=26;cx.save();for(let i=0;i<n;i++){const b=(lado<0?PI:0)+(i+.5)/n*PI,X=x+Math.cos(b)*rx,Y=y+Math.sin(b)*ry,H=h*(.72+.2*Math.sin(b*5+t*5)+.12*Math.sin(b*11-t*7)),c=C[Math.floor(i*.45+t*3)%C.length],w=Math.abs(Math.sin(b))*rx*PI/n+2.4,ox=Math.sin(b*4+t*4)*6;
  for(const [k,al] of [[1,.28],[.72,.42],[.4,.62]]){cx.globalAlpha=a*al*(lado<0?.8:1);cx.fillStyle=c;cx.beginPath();cx.moveTo(X-w/2,Y);cx.lineTo(X+w/2,Y);cx.lineTo(X+w/2+ox*k,Y-H*k);cx.lineTo(X-w/2+ox*k,Y-H*k);cx.closePath();cx.fill()}cx.globalAlpha=a*.9;cx.fillStyle='#ecfeff';cx.fillRect(X-w/2,Y-3,w,3)}cx.restore()}
CUSTOM['aurora-veil']={
 mv:{cu:'aurora-veil'},
 fallback:()=>({n:'Velo Aurora',key:'aurora-veil',p:0,cd:12.6,c:1,r:999,u:0,t:'ice',cat:'sta',ef:{v:'aveil',yo:1,req:'hail',d:'Reduce todo el daño 10 s (solo con granizo)'},acc:0,cu:'aurora-veil'}),
 visual(m){m.sc={id:'aurora-veil',t:0};nuevaFx('aurora-veil',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){m.sqz=s.t<.5?-.12*Math.sin(s.t/.5*PI):0;const f=s.t>=.95||m.dead;if(f)m.sqz=0;return f},
 med(e){const u=e.t;return{h:128*suave((u-.12)/.45)*(1-.25*suave((u-1.05)/.3)),r:lerp(96,46,suave((u-.2)/.75)),a:clamp01(u/.2)*clamp01((DUR-u)/.45)}},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.2);return}e.x=o.x;e.y=o.y;const M=this.med(e);if(Math.random()<.7){const b=R(0,7);pt({x:e.x+Math.cos(b)*M.r,y:e.y+Math.sin(b)*M.r*.42-R(0,M.h),vx:R(-12,12),vy:R(14,46),l:R(.5,.9),c:C[Math.floor(R(0,5))],s:R(2.5,4),sh:'d',r:b,vr:3,g:1})}
  if(e.t>=.95&&!e.ok){e.ok=1;const c=cen(o);destello(c.x,c.y,'#cffafe',64);onda(c.x,c.y,'#5eead4',120);luz(o.x,o.y,'#22d3ee',190,.6);for(let i=0;i<18;i++){const a=R(0,7);pt({x:c.x+Math.cos(a)*40,y:c.y+Math.sin(a)*34,vx:Math.cos(a)*R(30,130),vy:Math.sin(a)*R(30,110),l:R(.4,.8),c:i%2?'#fff':C[i%5],s:R(3,5),sh:'d',r:a,vr:5,g:1})}}},
 esuelo(e){const M=this.med(e),k=clamp01(e.t/.3)*clamp01((1.15-e.t)/.3);if(k>0){cx.save();cx.globalAlpha=.34*k;cx.fillStyle='#0a1a3a';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}aura(e.x,e.y+6,M.r*1.3,M.r*.58,'#0e7490',.6*M.a);cortina(e.x,e.y+4,M.r,M.r*.42,M.h,e.t,-1,M.a);if(e.ok){const u=(e.t-.95)/.5;for(let i=0;i<2;i++){const v=clamp01(u-i*.2);if(v>0&&v<1)elipse(e.x,e.y+6,30+suave(v)*96,i?'#c084fc':'#5eead4',1-v,7*(1-v)+1,.42)}}},
 edraw(e){const M=this.med(e),o=e.o;cortina(e.x,e.y+4,M.r,M.r*.42,M.h*.92,e.t+.7,1,M.a*.82);if(e.ok&&!o.dead){const u=clamp01((e.t-.95)/.7);copiaSprite(o,o.x,o.y,.6*(1-u),'brightness(1.7) hue-rotate(110deg)');for(let i=0;i<4;i++){const b=i*PI/2+T*1.6;estrella4(o.x+Math.cos(b)*42,o.y-38+Math.sin(b)*34,20*Math.sin(u*PI),'#ecfeff',1,0)}}}
};
})();
