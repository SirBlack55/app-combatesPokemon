// Psicorrayo (psybeam) — como en los juegos y el anime (Butterfree, Kadabra): un ojo de luz se abre en la frente del Pokémon y suelta un rayo hecho de
// anillos de colores que se retuercen; el rival ve doble (la posible confusión la pone el motor). No persigue al rival. Choca como rayo.
(()=>{
const CARGA=.42,LLEGA=.09,CORTA=1.02,DUR=1.5,IR=['#f472b6','#c084fc','#60a5fa','#34d399','#fde047'];
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*26,y:d.A.y-6+d.uy*12,d}}
CUSTOM['psybeam']={
 mv:{cu:'psybeam',c:1},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Psicorrayo',key:'psybeam',p:65,cd:3.4,c:1,r:280,u:0,t:'psychic',cat:'spe',acc:100,sty:'beam',cu:'psybeam',sec:{a:'cnf',pa:10}}),
 start(m,tg,p){m.sc={id:'psybeam',t:0};nuevaFx('psybeam',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg&&t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=t<CARGA?.18*t/CARGA:.05;const f=t>=CORTA+.08||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;if(e.t<CARGA){const a=R(0,7);pt({x:B.x+Math.cos(a)*50,y:B.y+Math.sin(a)*42,vx:-Math.cos(a)*150,vy:-Math.sin(a)*125,l:.32,c:IR[Math.floor(R(0,5))],s:R(2.5,4),g:1});return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,6);destello(B.x,B.y,'#fdf4ff',58);onda(B.x,B.y,'#c084fc',80)}if(e.t<CORTA){shk=Math.max(shk,2.5);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,34)){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);destello(C.x,C.y,'#fdf4ff',70);onda(C.x,C.y,'#f472b6',115);luz(t.x,t.y,'#c084fc',160,.6);shk=Math.max(shk,10)}if(e.ok){const C=cen(t),a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(70,240),vy:Math.sin(a)*R(70,210),l:R(.3,.55),c:IR[Math.floor(R(0,5))],s:R(3,5),sh:'s',r:a,g:1})}}},
 esuelo(e){const o=e.o;if(o.dead)return;const k=suave(e.t/.2)*clamp01((DUR-e.t)/.3);aura(o.x,o.y+6,56*k,25*k,'#6b21a8',.6);if(e.ap&&e.t<CORTA+.12){cx.save();cx.lineCap='round';cx.globalAlpha=.4*clamp01((CORTA+.12-e.t)/.12);cx.strokeStyle='#a21caf';cx.lineWidth=20;cx.beginPath();cx.moveTo(o.x,o.y+8);cx.lineTo(e.ap.x,e.ap.y+8);cx.stroke();cx.restore()}},
 edraw(e){const o=e.o,t=e.tg;if(!t||o.dead)return;const B=boca(e),d=B.d,an=Math.atan2(d.uy,d.ux),ab=suave(e.t/.25)*clamp01((CORTA+.2-e.t)/.15);if(ab>0){cx.save();cx.translate(B.x,B.y);cx.lineJoin='round';cx.fillStyle='#fdf4ff';cx.strokeStyle='#581c87';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(-17,0);cx.quadraticCurveTo(0,-19*ab,17,0);cx.quadraticCurveTo(0,19*ab,-17,0);cx.fill();cx.stroke();cx.fillStyle='#c026d3';cx.beginPath();cx.arc(0,0,6.5*ab,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(-2,-2,2.2*ab,0,7);cx.fill();cx.restore()}
  if(e.t<CARGA){const u=e.t/CARGA;for(let i=0;i<3;i++){const v=1-((u*1.7+i/3)%1);elipse(B.x,B.y,12+v*42,IR[(i+Math.floor(T*8))%5],(1-v)*.95,3.4,1)}return}if(e.t>=CORTA+.16)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.16,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);rayoCapas(B.x,B.y,X,Y,[[34*f,'#7e22ce',.45],[19*f,'#e879f9',.6],[8*f,'#fdf4ff',.95]],1,.1);
  const n=15;for(let i=0;i<n;i++){const s=((i/n)+T*1.5)%1;if(s>k)continue;const r=(13+4*Math.sin(s*14-T*16))*f,q=Math.sin(s*10-T*12)*7*f;cx.save();cx.translate(lerp(B.x,d.B.x,s)+d.nx*q,lerp(B.y,d.B.y,s)+d.ny*q);cx.rotate(an);cx.scale(.42,1);for(const [lw,c] of [[7,'#3b0764'],[4.2,IR[i%5]]]){cx.strokeStyle=c;cx.lineWidth=lw;cx.globalAlpha=f;cx.beginPath();cx.arc(0,0,Math.max(.1,r),0,7);cx.stroke()}cx.restore()}
  if(e.ok&&!t.dead){const q=4+3*Math.sin(T*22);copiaSprite(t,t.x-q,t.y,.45*f,'hue-rotate(120deg) saturate(2)');copiaSprite(t,t.x+q,t.y,.45*f,'hue-rotate(240deg) saturate(2)');const C=cen(t);for(let i=0;i<3;i++){const v=(T*2+i/3)%1;elipse(C.x,C.y,10+v*44,IR[i],(1-v)*f,4,1)}}}
};
})();
