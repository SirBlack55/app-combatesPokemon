// Onda Tóxica (sludge-wave): el Pokémon levanta una ola de lodo venenoso morado (burbujeante, espesa, con calaveras de
// burbujas que revientan en la cresta) que cruza la arena, rompe sobre el rival y deja el suelo cubierto de charcos tóxicos.
// En 2v2 el sistema de área reparte el golpe solo (dobles-area.js).
(()=>{
const DUR=1.8,SUBE=.25,VIAJE=.9,ANCHO=300,ALTO=62;
function frente(e){const k=clamp01((e.t-SUBE*.4)/VIAJE),d=-50+k*(e.D+180);return{x:e.x0+e.ux*d,y:e.y0+e.uy*d,d,k}}
function altura(e,s){const sube=suave(e.t/SUBE),cae=1-suave((e.t-SUBE*.4-VIAJE*.9)/.35);return ALTO*sube*Math.max(0,cae)*Math.pow(Math.max(0,1-s*s),.6)*(1+.1*Math.sin(s*7+T*5))}
CUSTOM['sludge-wave']={
 mv:{cu:'sludge-wave',est:'area'},
 fallback:()=>({n:'Onda Tóxica',key:'sludge-wave',p:95,cd:4.2,c:1,r:260,u:0,t:'poison',cat:'spe',acc:100,sty:'wave',cu:'sludge-wave'}),
 start(m,tg,p){m.sc={id:'sludge-wave',t:0};const dx=tg.x-m.x,dy=tg.y-m.y,D=Math.hypot(dx,dy)||1;nuevaFx('sludge-wave',m,tg,{life:DUR,p,x0:m.x,y0:m.y+6,ux:dx/D,uy:dy/D,nx:-dy/D,ny:dx/D,D,ch:[]})},
 run(m,dt,s){m.sqz=s.t<.3?.3*s.t/.3:Math.max(0,.3-(s.t-.3)*2);return s.t>=.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;const F=frente(e);
  if(F.k>0&&F.k<1){for(let i=0;i<3;i++){const s=R(-.9,.9),h=altura(e,s),x=F.x+e.nx*s*ANCHO/2,y=F.y+e.ny*s*ANCHO/2*.6;pt({x,y:y-h,vx:e.ux*R(80,180)+R(-30,30),vy:-R(40,120),gy:500,l:R(.4,.7),c:Math.random()<.5?'#a21caf':'#d946ef',s:R(3,6)})}
   if(e.ch.length<7&&Math.random()<.12)e.ch.push({x:F.x+e.nx*R(-.8,.8)*ANCHO/2,y:F.y+R(-10,10),r:R(14,24)})}
  if(!e.ok&&t&&!t.dead&&((t.x-e.x0)*e.ux+(t.y+6-e.y0)*e.uy)<=F.d){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,9);imp(C.x,C.y,'poison',1.4);
   for(let i=0;i<24;i++)pt({x:t.x+R(-20,20),y:t.y-R(0,40),vx:R(-160,160)+e.ux*80,vy:-R(180,420),gy:900,l:R(.6,1),c:i%3?'#a21caf':'#f0abfc',s:R(3,6)})}
  if(e.t>DUR-.1&&!e.dej){e.dej=1;for(const c of e.ch)nuevaFx('_charcoT',o,null,{deco:true,life:6,x:c.x,y:c.y,r:c.r,sem:R(0,9)})}},
 esuelo(e){const F=frente(e),fin=clamp01((DUR-e.t)/.5);if(F.k<=0)return;
  const N=14,G=(s,b)=>({x:F.x+e.nx*s*ANCHO/2-e.ux*b,y:F.y+e.ny*s*ANCHO/2*.6-e.uy*b});
  for(const [b0,b1,a] of [[0,70,.35],[70,170,.2]]){cx.globalAlpha=a*fin;cx.fillStyle='#581c87';cx.beginPath();
   for(let i=0;i<=N;i++){const s=-.95+1.9*i/N,p=G(s,Math.min(b0,F.d+50));cx.lineTo(p.x,p.y)}for(let i=N;i>=0;i--){const s=-.95+1.9*i/N,p=G(s,Math.min(b1,F.d+50)*(1-.3*s*s));cx.lineTo(p.x,p.y)}cx.closePath();cx.fill()}},
 edraw(e){const F=frente(e);const hm=altura(e,0);if(hm<2)return;const N=26,ux=e.ux;
  const P=[];for(let i=0;i<=N;i++){const s=-1+2*i/N,h=altura(e,s),bx=F.x+e.nx*s*ANCHO/2,by=F.y+e.ny*s*ANCHO/2*.6,fondo=30+h*1.4;P.push({bx,by,h,kx:bx-ux*h*.1,ky:by-h,tx:bx-ux*fondo,ty:by-e.uy*fondo})}
  const poly=(A,B,fill)=>{cx.fillStyle=fill;cx.beginPath();A.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=B.length-1;i>=0;i--)cx.lineTo(B[i][0],B[i][1]);cx.closePath();cx.fill()};
  cx.save();
  const G1=cx.createLinearGradient(F.x-ux*120,F.y-hm,F.x,F.y);G1.addColorStop(0,'rgba(59,7,100,0)');G1.addColorStop(.4,'rgba(88,28,135,.85)');G1.addColorStop(1,'rgba(147,51,234,.95)');
  poly(P.map(p=>[p.tx,p.ty]),P.map(p=>[p.kx,p.ky]),G1);
  const G2=cx.createLinearGradient(0,F.y-hm,0,F.y);G2.addColorStop(0,'rgba(192,38,211,.97)');G2.addColorStop(.5,'rgba(126,34,206,.97)');G2.addColorStop(1,'rgba(59,7,100,.95)');
  poly(P.map(p=>[p.kx,p.ky]),P.map(p=>[p.bx,p.by]),G2);
  // burbujas en la pared que crecen y revientan
  for(let i=1;i<N;i+=2){const p=P[i];if(p.h<10)continue;const q=(T*1.6+i*.37)%1,x=lerp(p.kx,p.bx,.3+.5*((i*.61)%1)),y=lerp(p.ky,p.by,.3+.5*((i*.61)%1)),r=2+q*6;cx.globalAlpha=1-q*q;cx.strokeStyle='#f5d0fe';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke()}
  cx.globalAlpha=1;cx.lineCap='round';cx.strokeStyle='#e879f9';cx.lineWidth=6;cx.beginPath();P.forEach((p,i)=>cx.lineTo(p.kx,p.ky+Math.sin(T*9+i)*2));cx.stroke();
  cx.strokeStyle='rgba(250,232,255,.8)';cx.lineWidth=2;cx.beginPath();P.forEach((p,i)=>cx.lineTo(p.kx,p.ky-3+Math.sin(T*9+i)*2));cx.stroke();
  cx.strokeStyle='rgba(192,38,211,.9)';cx.lineWidth=5;cx.beginPath();P.forEach((p,i)=>cx.lineTo(p.bx+ux*4,p.by+2+Math.sin(T*11+i)*2));cx.stroke();
  cx.restore()}
};
// Charco tóxico (decoración): burbujea y se va secando
CUSTOM['_charcoT']={mv:{},fallback:()=>null,start(){},run(){return true},eup(e,dt){e.t+=dt;e.life=6-e.t},
 esuelo(e){const a=Math.min(1,e.t/.2)*clamp01(e.life/1.5);cx.save();cx.translate(e.x,e.y+4);cx.scale(1,.5);cx.globalAlpha=.7*a;cx.fillStyle='#6b21a8';cx.beginPath();for(let i=0;i<12;i++){const an=i/12*PI*2,q=e.r*(.8+.3*Math.sin(i*2.3+e.sem));cx.lineTo(Math.cos(an)*q,Math.sin(an)*q)}cx.closePath();cx.fill();
  cx.globalAlpha=.6*a;cx.fillStyle='#c026d3';cx.beginPath();cx.ellipse(-e.r*.2,-e.r*.2,e.r*.5,e.r*.35,0,0,7);cx.fill();cx.restore();
  for(let i=0;i<2;i++){const q=(T*.9+i*.5+e.sem)%1;cx.save();cx.globalAlpha=a*(1-q);cx.strokeStyle='#f5d0fe';cx.lineWidth=1.3;cx.beginPath();cx.arc(e.x+Math.sin(e.sem+i*3)*e.r*.5,e.y+2-q*6,2+q*4,0,7);cx.stroke();cx.restore()}},edraw(){}};
})();
