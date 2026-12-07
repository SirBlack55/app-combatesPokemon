// Surf (surf): una gran ola nace detrás del Pokémon (que se sube encima), cruza la arena con la cresta llena de espuma
// y rompe sobre el rival. Detrás deja el suelo mojado. En 2v2 el sistema de área reparte el golpe solo.
(()=>{
const DUR=1.75,SUBE=.22,VIAJE=.85,ANCHO=330,ALTO=74;
// Frente de la ola: punto central, dirección de avance (u) y lateral (n)
function frente(e){const k=clamp01((e.t-SUBE*.4)/VIAJE),d=-50+k*(e.D+190);return{x:e.x0+e.ux*d,y:e.y0+e.uy*d,d,k}}
function altura(e,s){const sube=suave(e.t/SUBE),cae=1-suave((e.t-SUBE*.4-VIAJE*.9)/.35);return ALTO*sube*Math.max(0,cae)*Math.pow(Math.max(0,1-s*s),.6)*(1+.08*Math.sin(s*9+T*7))}
CUSTOM['surf']={
 mv:{cu:'surf',est:'area'},
 fallback:()=>({n:'Surf',key:'surf',p:90,cd:4,c:1,r:260,u:0,t:'water',cat:'spe',acc:100,sty:'wave',cu:'surf'}),
 start(m,tg,p){m.sc={id:'surf',t:0};const dx=tg.x-m.x,dy=tg.y-m.y,D=Math.hypot(dx,dy)||1;
  nuevaFx('surf',m,tg,{life:DUR,p,x0:m.x,y0:m.y+6,ux:dx/D,uy:dy/D,nx:-dy/D,ny:dx/D,D})},
 run(m,dt,s){const t=s.t;m.z=t<.5?Math.sin(clamp01(t/.5)*PI)*38:0;m.tilt=t<.5?Math.sin(t*20)*.05:0;return t>=.6||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;const F=frente(e);
  // espuma y salpicaduras en la cresta
  if(F.k>0&&F.k<1)for(let i=0;i<5;i++){const s=R(-.9,.9),h=altura(e,s),x=F.x+e.nx*s*ANCHO/2,y=F.y+e.ny*s*ANCHO/2*.6;
   pt({x,y:y-h,vx:e.ux*R(120,260)+R(-30,30),vy:-R(60,160),gy:520,l:R(.4,.7),c:Math.random()<.6?'#fff':'#bae6fd',s:R(2,4.5),g:1})}
  if(!e.ok&&t&&!t.dead&&((t.x-e.x0)*e.ux+(t.y+6-e.y0)*e.uy)<=F.d){e.ok=1;golpe(t,o,e.p);
   shk=Math.max(shk,9);golpeFuerte(t.x,t.y-24,'water',1.3);
   for(let i=0;i<30;i++)pt({x:t.x+R(-20,20),y:t.y-R(0,40),vx:R(-180,180)+e.ux*80,vy:-R(200,460),gy:900,l:R(.6,1),c:i%3?'#e0f2fe':'#38bdf8',s:R(2.5,5.5),g:1});
   ring(t.x,t.y,'#7dd3fc',110,.6,6)}},
 esuelo(e){const F=frente(e),fin=clamp01((DUR-e.t)/.5);if(F.k<=0)return;
  // suelo mojado justo detrás de la ola (se va secando)
  const N=14,G=(s,b)=>({x:F.x+e.nx*s*ANCHO/2-e.ux*b,y:F.y+e.ny*s*ANCHO/2*.6-e.uy*b});
  for(const [b0,b1,a] of [[0,60,.28],[60,150,.16],[150,260,.07]]){cx.globalAlpha=a*fin;cx.fillStyle='#1e40af';cx.beginPath();
   for(let i=0;i<=N;i++){const s=-.95+1.9*i/N,p=G(s,Math.min(b0,F.d+50));cx.lineTo(p.x,p.y)}for(let i=N;i>=0;i--){const s=-.95+1.9*i/N,p=G(s,Math.min(b1,F.d+50)*(1-.3*s*s));cx.lineTo(p.x,p.y)}cx.closePath();cx.fill()}},
 edraw(e){const F=frente(e);if(F.k<=0&&e.t<SUBE*.4)return;const hm=altura(e,0);if(hm<2)return;const N=28,ux=e.ux,uy=e.uy;
  const P=[];for(let i=0;i<=N;i++){const s=-1+2*i/N,h=altura(e,s),bx=F.x+e.nx*s*ANCHO/2,by=F.y+e.ny*s*ANCHO/2*.6,fondo=34+h*1.5;
   P.push({bx,by,h,                                  // base delantera (donde la ola toca el suelo)
    kx:bx-ux*h*.15,ky:by-h,                          // cresta (arriba)
    lx:bx+ux*h*.42,ly:by-h*.78,                      // labio que se riza hacia delante
    tx:bx-ux*fondo,ty:by-uy*fondo})}                 // parte trasera de la ola
  const poly=(A,B,fill)=>{cx.fillStyle=fill;cx.beginPath();A.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=B.length-1;i>=0;i--)cx.lineTo(B[i][0],B[i][1]);cx.closePath();cx.fill()};
  cx.save();
  // espalda de la ola: de la parte trasera (agua más plana) a la cresta
  const G1=cx.createLinearGradient(F.x-ux*120,F.y-hm,F.x,F.y);G1.addColorStop(0,'rgba(30,64,175,.0)');G1.addColorStop(.35,'rgba(37,99,235,.75)');G1.addColorStop(1,'rgba(56,189,248,.95)');
  poly(P.map(p=>[p.tx,p.ty]),P.map(p=>[p.kx,p.ky]),G1);
  // cara delantera (la pared de agua que cae hacia el rival), más oscura abajo
  const G2=cx.createLinearGradient(0,F.y-hm,0,F.y);G2.addColorStop(0,'rgba(125,211,252,.97)');G2.addColorStop(.5,'rgba(14,116,184,.95)');G2.addColorStop(1,'rgba(23,37,84,.9)');
  poly(P.map(p=>[p.kx,p.ky]),P.map(p=>[p.bx,p.by]),G2);
  // vetas de la pared
  cx.strokeStyle='rgba(186,230,253,.5)';cx.lineWidth=2;for(let k=1;k<4;k++){cx.beginPath();P.forEach((p,i)=>{const q=k/4+.04*Math.sin(T*6+i*.7);cx.lineTo(lerp(p.kx,p.bx,q),lerp(p.ky,p.by,q))});cx.stroke()}
  // labio de espuma que se riza hacia delante
  cx.lineCap='round';cx.lineJoin='round';
  cx.fillStyle='rgba(240,249,255,.92)';cx.beginPath();P.forEach(p=>cx.lineTo(p.kx,p.ky-2));for(let i=N;i>=0;i--){const p=P[i];cx.lineTo(p.lx,p.ly+Math.sin(T*12+i)*2)}cx.closePath();cx.fill();
  cx.strokeStyle='#fff';cx.lineWidth=5;cx.beginPath();P.forEach(p=>cx.lineTo(p.kx,p.ky-2));cx.stroke();
  for(let i=1;i<N;i+=2){const p=P[i];if(p.h<12)continue;cx.fillStyle='#fff';cx.beginPath();cx.arc(p.lx+R(-2,2),p.ly+R(-2,2),2.5+Math.sin(T*14+i)*1.5,0,7);cx.fill()}
  // espuma al pie de la pared
  cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=5;cx.beginPath();P.forEach((p,i)=>cx.lineTo(p.bx+ux*4+Math.sin(T*11+i)*2,p.by+2));cx.stroke();
  cx.restore()}
};
})();
