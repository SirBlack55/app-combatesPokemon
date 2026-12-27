// Cañón Floral (fleur-cannon) — como en los juegos (Magearna): una flor de metal se abre delante del Pokémon, sus pétalos giran cargando luz y
// dispara un rayo rosa y dorado por el que van subiendo pétalos en espiral; al acabar se marchita (la bajada de At. Esp. la pone el motor).
// No persigue al rival. Choca como rayo.
(()=>{
const CARGA=.62,LLEGA=.09,CORTA=1.2,DUR=1.75;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*34,y:d.A.y+d.uy*16,d}}
function flor(x,y,r,ab,rot,ux,a){if(r<2||a<=0)return;cx.save();cx.translate(x,y);cx.scale(.55+.45*(1-Math.abs(ux)),1);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(const [n,k,c,b] of [[8,1,'#ec4899','#831843'],[8,.68,'#f9a8d4','#be185d']])for(let i=0;i<n;i++){cx.save();cx.rotate(i/n*PI*2+(k<1?.39:0));cx.scale(1,.35+.65*ab);cx.fillStyle=c;cx.strokeStyle=b;cx.lineWidth=2;const L=r*k;cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(L*.3,-L*.42,L*.85,-L*.36,L,0);cx.bezierCurveTo(L*.85,L*.36,L*.3,L*.42,0,0);cx.fill();cx.stroke();cx.restore()}cx.fillStyle='#fde047';cx.strokeStyle='#a16207';cx.beginPath();cx.arc(0,0,r*.27,0,7);cx.fill();cx.stroke();cx.restore()}
const petalo=(x,y,vx,vy)=>pt({x,y,vx,vy,gy:60,sw:90,l:R(.6,1.1),c:['#f472b6','#fbcfe8','#fde68a'][Math.floor(R(0,3))],s:R(4,6),sh:'l',r:R(0,7),vr:R(-5,5)});
CUSTOM['fleur-cannon']={
 mv:{cu:'fleur-cannon',c:1},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Cañón Floral',key:'fleur-cannon',p:130,cd:5.6,c:1,r:270,u:0,t:'fairy',cat:'spe',acc:90,sty:'beam',cu:'fleur-cannon'}),
 start(m,tg,p){m.sc={id:'fleur-cannon',t:0};nuevaFx('fleur-cannon',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.25*s.t/CARGA:.06;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*12*dt;const f=s.t>=CORTA+.1||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){const a=R(0,7);pt({x:B.x+Math.cos(a)*64,y:B.y+Math.sin(a)*52,vx:-Math.cos(a)*190,vy:-Math.sin(a)*155,l:.32,c:['#fde047','#f9a8d4','#fff'][Math.floor(R(0,3))],s:R(2.5,4),g:1});return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,11);destello(B.x,B.y,'#fdf2f8',84);onda(B.x,B.y,'#f472b6',100);for(let i=0;i<10;i++)petalo(B.x,B.y,R(-160,160),R(-150,60))}
  if(e.t<CORTA){shk=Math.max(shk,5);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,38)){e.ok=1;golpe(t,o,e.p);t.flash=.14;const C=cen(t);destello(C.x,C.y,'#fff',90);onda(C.x,C.y,'#f472b6',150);luz(t.x,t.y,'#ec4899',210,.7);shk=Math.max(shk,16)}if(e.ok&&!t.dead){const C=cen(t);petalo(C.x,C.y,B.d.ux*R(60,260)+R(-90,90),R(-190,40))}}
  else if(Math.random()<.35)petalo(B.x+R(-14,14),B.y,R(-20,20),R(0,30))},
 esuelo(e){const o=e.o;if(o.dead)return;const k=suave(e.t/.25)*clamp01((DUR-e.t)/.4);aura(o.x,o.y+6,66*k,29*k,'#831843',.65);if(e.t<CARGA)for(let i=0;i<2;i++){const u=1-((e.t*1.6+i/2)%1);elipse(o.x,o.y+6,16+u*66,'#f9a8d4',(1-u)*k,3,.42)}if(e.ap&&e.t<CORTA+.15){const f=clamp01((CORTA+.15-e.t)/.15);cx.save();cx.lineCap='round';cx.globalAlpha=.45*f;cx.strokeStyle='#db2777';cx.lineWidth=26;cx.beginPath();cx.moveTo(o.x,o.y+8);cx.lineTo(e.ap.x,e.ap.y+8);cx.stroke();cx.restore()}},
 edraw(e){const o=e.o;if(!e.tg||o.dead)return;const B=boca(e),d=B.d,k0=suave(e.t/.4),mar=clamp01((e.t-CORTA)/.45);
  if(e.t>=CARGA&&e.t<CORTA+.18){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.18,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);rayoCapas(B.x,B.y,X,Y,[[58*f,'rgba(190,24,93,.5)',1],[43*f,'#ec4899',.9],[29*f,'#f9a8d4',.95],[16*f,'#fde68a',1],[7*f,'#ffffff',1]],1,.07);
   cx.save();for(let i=0;i<16;i++){const s=((i/16)+T*2.2)%1;if(s>k)continue;const b=s*15-T*9+(i%2)*PI,z=Math.cos(b),x=lerp(B.x,d.B.x,s)+d.nx*Math.sin(b)*25*f,y=lerp(B.y,d.B.y,s)+d.ny*Math.sin(b)*25*f;cx.globalAlpha=f*(z>0?1:.35);cx.fillStyle=i%3?'#fbcfe8':'#fff7cc';cx.strokeStyle='#be185d';cx.lineWidth=1.2;cx.save();cx.translate(x,y);cx.rotate(b);cx.beginPath();cx.ellipse(0,0,7.5,3.8,0,0,7);cx.fill();cx.stroke();cx.restore()}cx.restore();if(k>=1){flor(X,Y,(e.ok?46:28)*(1+.08*Math.sin(T*40))*f,1,T*3,0,.85);estrella4(X,Y,62*f,'#fff',f,T*3)}}
  const r=30*k0*(1-.5*mar);aura(B.x,B.y,r*1.7,r*1.7,'#9d174d',.4*(1-mar));flor(B.x,B.y+mar*16,r,lerp(.1,1,suave(e.t/CARGA))*(1-.8*mar),e.t<CARGA?e.t*e.t*22:T*7,d.ux,clamp01((DUR-e.t)/.3));if(e.t<CARGA)estrella4(B.x,B.y,48*suave((e.t-.2)/.4),'#fff7cc',1,-T*4)}
};
})();
