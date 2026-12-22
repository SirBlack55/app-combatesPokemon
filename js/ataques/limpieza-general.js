// Limpieza General (tidy-up) — como en Escarlata y Púrpura: el Pokémon se pone a ordenar a toda prisa: barre a su
// alrededor levantando polvo en remolinos y deja todo reluciente con destellos; quita las trampas del campo y los
// sustitutos (lo pone el motor) y sube su Ataque y su Velocidad.
(()=>{
const DUR=1.6,FIN=1;
CUSTOM['tidy-up']={
 mv:{cu:'tidy-up'},
 fallback:()=>({n:'Limpieza General',key:'tidy-up',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:1,spe:1},d:'+1 Ataque y Velocidad; quita las trampas'},acc:0,cu:'tidy-up'}),
 visual(m){m.sc={id:'tidy-up',t:0,a0:m.a};nuevaFx('tidy-up',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){if(s.t<FIN){m.a=s.a0+Math.sin(s.t*14)*.8;m.x+=Math.cos(s.t*14)*1.2;m.tilt=Math.sin(s.t*14)*.15}else{m.a=s.a0;m.tilt=0}return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<FIN&&Math.random()<.7){const a=R(0,7);pt({x:o.x+Math.cos(a)*R(20,60),y:o.y+Math.sin(a)*R(8,20),vx:-Math.sin(a)*140,vy:-R(20,60),l:.5,c:'#d6d3d1',s:R(3,6)})}
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['atk','spe']);const C=cen(o);destello(C.x,C.y,'#fff',40)}},
 esuelo(e){const o=e.o;if(o.dead||e.t>FIN+.4)return;const k=clamp01(e.t/.2),a=e.t<FIN?1:1-(e.t-FIN)/.4;cx.save();cx.globalAlpha=.6*k*a;cx.strokeStyle='#e7e5e4';cx.lineWidth=3;cx.lineCap='round';
  for(let i=0;i<4;i++){const an=-T*10+i*PI/2,r=40+i*8;cx.beginPath();cx.ellipse(o.x,o.y+2,r,r*.35,0,an,an+1.4);cx.stroke()}cx.restore()},
 edraw(e){const o=e.o,C=cen(o);if(e.t<FIN+.5){const k=clamp01((e.t-.3)/.5)*clamp01((FIN+.5-e.t)/.3);for(let i=0;i<5;i++){const an=i/5*PI*2+T*1.2,r=34+Math.sin(T*3+i)*6;estrella4(C.x+Math.cos(an)*r,C.y+Math.sin(an)*r*.8,9+3*Math.sin(T*10+i),'#fff',k,T*4+i)}}}
};
})();
