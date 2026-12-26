// Estruendo (boomburst) — como en los juegos (Exploud, Noivern): el ataque de sonido más bestia. Se hace el silencio: el campo se
// apaga y el aire se encoge hacia el Pokémon; y entonces revienta una cúpula de sonido, con su espectro de barras
// girando en el borde, que arrasa toda la arena (también al aliado en 2v2: dobles-area.js).
(()=>{
const CALLA=.5,VEL=620,RMAX=640,DUR=1.75;
CUSTOM['boomburst']={
 mv:{cu:'boomburst',est:'area',c:1},
 fallback:()=>({n:'Estruendo',key:'boomburst',p:140,cd:5.6,c:1,r:260,u:0,t:'normal',cat:'spe',acc:100,sty:'wave',cu:'boomburst',est:'area'}),
 start(m,tg,p){m.sc={id:'boomburst',t:0};nuevaFx('boomburst',m,tg,{life:DUR,p,x:m.x,y:m.y-34,gy:m.y+6,V:Array.from({length:72},(_,i)=>.35+.65*Math.abs(Math.sin(i*1.9)*Math.cos(i*.37+1)))})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<CALLA?.42*suave(t/CALLA):t<CALLA+.55?-.3+.07*Math.sin(t*90):0;m.escFx=t>CALLA&&t<CALLA+.55?1.12:1;if(t>CALLA&&t<CALLA+.55)m.x+=Math.sin(t*110)*1.2;const f=t>=CALLA+.6||m.dead;if(f){m.sqz=0;m.escFx=1}return f},
 radio(e,i){return(e.t-CALLA-(i||0)*.12)*VEL},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CALLA){e.life=0;return}if(!o.dead&&e.t<CALLA+.55){const C=cen(o);e.x=C.x;e.y=C.y;e.gy=o.y+6}
  if(e.t<CALLA){for(let i=0;i<2;i++){const a=R(0,7),r=R(90,170);pt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*3.4,vy:-Math.sin(a)*r*2.4,l:.28,c:i?'#e2e8f0':'#a5b4fc',s:3,sh:'k',r:a})}return}
  if(!e.bo){e.bo=1;shk=Math.max(shk,24);hs=Math.max(hs,.05);destello(e.x,e.y,'#fff',110);luz(e.x,e.y,'#c7d2fe',260,.8);escombros(e.x,e.gy,'#78716c',14,320);txt.push({x:e.x,y:e.y-74,s:'¡¡¡BOOOM!!!',c:'#e0e7ff',l:1.1})}
  if(e.t<CALLA+.6)shk=Math.max(shk,13);const r=this.radio(e);if(r<RMAX)for(let i=0;i<5;i++){const a=R(0,7);pt({x:e.x+Math.cos(a)*r,y:e.gy+Math.sin(a)*r*.5,vx:Math.cos(a)*R(90,240),vy:-R(40,190),gy:360,l:R(.35,.7),c:['#a8a29e','#84cc16','#e7e5e4'][i%3],s:R(3,6.5),sh:i%2?'r':'c',vr:9})}
  if(!e.ok&&t&&!t.dead){const C=cen(t);if(r>=Math.hypot(C.x-e.x,C.y-e.y)-26){e.ok=1;golpe(t,o,e.p);t.flash=.14;shk=Math.max(shk,18);imp(C.x,C.y,'normal',2);if(o.dead)e.ok=1}}
  if(e.ok&&t&&!t.dead&&e.t<CALLA+1)t.x+=Math.sin(T*120)*1.5},
 esuelo(e){const n=suave(e.t/.3)*clamp01((CALLA+.12-e.t)/.12);if(n>0){cx.save();cx.globalAlpha=.55*n;cx.fillStyle='#0b1020';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();for(let i=0;i<3;i++){const u=(e.t*2.2+i/3)%1;elipse(e.x,e.gy,150*(1-u)+10,'#a5b4fc',u*n,3,.5)}return}
  for(let i=0;i<4;i++){const r=this.radio(e,i),a=1-r/RMAX;if(r>4&&a>0){elipse(e.x,e.gy,r,i%2?'#6366f1':'#f1f5f9',a*.75,13*a+2,.5)}}},
 edraw(e){if(e.t<CALLA){const k=suave(e.t/CALLA);aura(e.x,e.y,(90-50*k),(84-46*k),'#312e81',.6*k);cx.save();cx.strokeStyle='#e0e7ff';cx.lineWidth=2.6;for(let i=0;i<3;i++){const u=(e.t*2.6+i/3)%1;cx.globalAlpha=u*k*.9;cx.beginPath();cx.arc(e.x,e.y,96*(1-u)+16,0,7);cx.stroke()}cx.restore();return}
  const r=this.radio(e),a=clamp01(1-r/RMAX);if(a<=0)return;
  // cúpula
  cx.save();const g=cx.createRadialGradient(e.x,e.y,r*.55,e.x,e.y,Math.max(1,r));g.addColorStop(0,'rgba(99,102,241,0)');g.addColorStop(.8,'rgba(99,102,241,.2)');g.addColorStop(1,'rgba(224,231,255,.62)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.ellipse(e.x,e.y+r*.08,r,r*.72,0,0,7);cx.fill();
  // espectro de barras en el borde
  const n=e.V.length;cx.lineCap='round';for(let i=0;i<n;i++){const b=i/n*PI*2+T*.7,h=e.V[i]*(.55+.45*Math.sin(T*34+i*2.3))*46*(.35+.65*a)*clamp01(r/60),c=Math.cos(b),s=Math.sin(b)*.72;for(const [w,q,al] of [[6.5,'#3730a3',.75],[3,i%3?'#a5b4fc':'#f472b6',1]]){cx.globalAlpha=a*al;cx.strokeStyle=q;cx.lineWidth=w;cx.beginPath();cx.moveTo(e.x+c*(r-h*.35),e.y+r*.08+s*(r-h*.35));cx.lineTo(e.x+c*(r+h),e.y+r*.08+s*(r+h));cx.stroke()}}
  for(let j=1;j<4;j++){const q=this.radio(e,j);if(q<8)continue;const z=clamp01(1-q/RMAX);cx.globalAlpha=z*.8;cx.strokeStyle=j%2?'#e0e7ff':'#818cf8';cx.lineWidth=7*z;cx.beginPath();for(let i=0;i<=60;i++){const b=i/60*PI*2,w=q+Math.sin(b*12+T*40)*5*z;cx.lineTo(e.x+Math.cos(b)*w,e.y+q*.08+Math.sin(b)*w*.72)}cx.closePath();cx.stroke()}cx.restore();
  const u=(e.t-CALLA)/.18;if(u<1)estrella4(e.x,e.y,130*(1-u),'#e0e7ff',1-u,.4)}
};
})();
