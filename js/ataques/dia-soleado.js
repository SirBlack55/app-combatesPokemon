// Día Soleado (sunny-day) — como en los juegos y el anime (Charizard, Vulpix): el Pokémon junta una chispa de sol entre sus manos y la
// lanza al cielo; allí arriba se abre en un sol enorme que lo tiñe todo de oro y deja caer haces de luz sobre la arena entera
// (el clima lo pone el motor).
(()=>{
const JUNTA=.45,SUBE=.35,ABRE=JUNTA+SUBE,DUR=ABRE+1.15;
function sol(x,y,r,a,rot){if(r<1||a<=0)return;aura(x,y,r*2.6,r*2.6,'#ea580c',.5*a);cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);for(const [n,l,c,q] of [[12,1.75,'#f97316',1],[12,1.45,'#fbbf24',-1.4]]){cx.save();cx.rotate(rot*q);cx.fillStyle=c;for(let i=0;i<n;i++){const b=i/n*PI*2,z=l*(1+.07*Math.sin(T*9+i*2));cx.beginPath();cx.moveTo(Math.cos(b-.17)*r*.9,Math.sin(b-.17)*r*.9);cx.quadraticCurveTo(Math.cos(b+.05)*r*1.2,Math.sin(b+.05)*r*1.2,Math.cos(b+.1)*r*z,Math.sin(b+.1)*r*z);cx.lineTo(Math.cos(b+.17)*r*.9,Math.sin(b+.17)*r*.9);cx.fill()}cx.restore()}for(const [q,c] of [[1,'#f59e0b'],[.84,'#fcd34d'],[.6,'#fef3c7']]){cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*q,0,7);cx.fill()}cx.restore()}
CUSTOM['sunny-day']={
 mv:{cu:'sunny-day'},
 fallback:()=>({n:'Día Soleado',key:'sunny-day',p:0,cd:12.6,c:1,r:999,u:0,t:'fire',cat:'sta',ef:{cl:'sun',d:'Sol 15 s: potencia el fuego y debilita el agua'},acc:0,cu:'sunny-day'}),
 visual(m){m.sc={id:'sunny-day',t:0};nuevaFx('sunny-day',m,null,{life:DUR,x0:m.x,y0:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<JUNTA?.28*suave(t/JUNTA):t<ABRE?-.24:0;m.z=t>JUNTA&&t<ABRE?14*Math.sin((t-JUNTA)/SUBE*PI):0;const f=t>=ABRE+.05||m.dead;if(f){m.sqz=0;m.z=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<JUNTA){e.life=0;return}if(!o.dead&&e.t<JUNTA){e.x0=o.x;e.y0=o.y;const a=R(0,7);pt({x:o.x+Math.cos(a)*70,y:o.y-74+Math.sin(a)*54,vx:-Math.cos(a)*210,vy:-Math.sin(a)*160,l:.3,c:['#fde047','#fb923c','#fff'][Math.floor(R(0,3))],s:R(3,5),g:1})}
  if(e.t>=JUNTA&&!e.sa){e.sa=1;shk=Math.max(shk,4);destello(e.x0,e.y0-74,'#fef3c7',40)}if(e.t>JUNTA&&e.t<ABRE){const P=this.pos(e);pt({x:P.x+R(-6,6),y:P.y+8,vx:R(-30,30),vy:R(50,150),l:.45,c:Math.random()<.5?'#fde047':'#fb923c',s:R(3,6),g:1})}
  if(e.t>=ABRE&&!e.ab){e.ab=1;shk=Math.max(shk,8);const P=this.pos(e);destello(P.x,P.y,'#fffbeb',110);onda(P.x,P.y,'#fbbf24',220);luz(e.x0,e.y0,'#fbbf24',320,1)}if(e.ab&&Math.random()<.8)pt({x:e.x0+R(-300,300),y:e.y0+R(-130,110),vx:R(-8,8),vy:-R(20,70),l:R(.5,1),c:Math.random()<.5?'#fde68a':'#fdba74',s:R(2.4,4.4),g:1})},
 pos(e){const u=suave((e.t-JUNTA)/SUBE);return{x:e.x0,y:lerp(e.y0-74,e.y0-178,u)}},
 esuelo(e){const k=suave((e.t-ABRE+.05)/.25)*clamp01((DUR-e.t)/.6);if(k>0){cx.save();cx.globalAlpha=.36*k;cx.fillStyle='#f59e0b';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}const o=e.o;if(!o.dead&&e.t<ABRE)aura(e.x0,e.y0+6,58,25,'#9a3412',.65*suave(e.t/.2));if(e.ab){const u=(e.t-ABRE)/.8;for(let i=0;i<3;i++){const v=clamp01(u-i*.14);if(v>0&&v<1)elipse(e.x0,e.y0+6,30+suave(v)*330,i%2?'#fbbf24':'#fff7ed',(1-v)*.8,12*(1-v)+1,.5)}}},
 edraw(e){const P=this.pos(e),a=clamp01((DUR-e.t)/.45);if(e.t<JUNTA)sol(P.x,P.y,15*suave(e.t/JUNTA),1,e.t*5);else if(!e.ab)sol(P.x,P.y,17,1,e.t*5);else{const d=e.t-ABRE,k=suave(d/.22);
   // haces de luz
   cx.save();for(let i=0;i<9;i++){const b=PI/2+(i-4)*.27+Math.sin(T*.8+i)*.04,L=470*k,w=.05+.025*(i%3),g=cx.createRadialGradient(P.x,P.y,30,P.x,P.y,Math.max(31,L));g.addColorStop(0,'rgba(254,243,199,.85)');g.addColorStop(1,'rgba(251,191,36,0)');cx.globalAlpha=a*(.45+.15*Math.sin(T*4+i*2));cx.fillStyle=g;cx.beginPath();cx.moveTo(P.x,P.y);cx.lineTo(P.x+Math.cos(b-w)*L,P.y+Math.sin(b-w)*L);cx.lineTo(P.x+Math.cos(b+w)*L,P.y+Math.sin(b+w)*L);cx.closePath();cx.fill()}cx.restore();sol(P.x,P.y,(17+37*k)*(1+.2*Math.sin(clamp01(d/.3)*PI)),a,e.t*1.4)}}
};
})();
