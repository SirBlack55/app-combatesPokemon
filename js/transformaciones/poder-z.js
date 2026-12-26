// PODER Z · la escena que sale antes de cada movimiento Z (los de daño, los exclusivos y los de estado). Va DESPUÉS de tera.js.
// Reglas en js/combate/movimientos-z*.js; la animación del ataque sigue en js/ataques/z/.
// 1) El cristal Z gira sobre el Pokémon y se funde con él.  2) Estalla su aura y tres cuchilladas de luz trazan una Z detrás.
// 3) Sale el nombre del movimiento, con joyas de su tipo volando, y el Pokémon se lanza hacia la cámara: ahí empieza el ataque.
(()=>{
const{tr,sale,entra,bote,pico,rgba,mez,cuadro,poke,rayos,sol,lineasVel,ondaC,part,dibujaPart,rotulo,frase,nombre,escena,tiembla,flash,ARCO7}=TRF,mx=TeraCorona.mx;
const DUR=3.4,CAMBIO=1.62,CY=-104,TRAZO=[1.12,1.27,1.42],Z=[[-172,-226],[164,-240],[-160,26],[176,10]];
// Cristal Z: seis caras en 3D que giran, con la luz arriba a la izquierda
function cristalZ(x,y,r,t,c,a){if(a<=0)return;glow(x,y,r*3.2,c,.65*a);cx.save();cx.translate(x,y);cx.globalAlpha=a;cx.lineJoin='round';const n=6,F=[];for(let i=0;i<n;i++){const b=t*3.1+i/n*PI*2,d=b+PI*2/n,m=(b+d)/2;if(Math.cos(m)<-.02)continue;F.push([Math.sin(b)*r*.58,Math.sin(d)*r*.58,.5+.5*Math.cos(m+.7)])}
 for(const[p,q,l]of F)for(const[P,k]of[[[[0,-r],[p,-r*.2],[q,-r*.2]],.25],[[[p,-r*.2],[q,-r*.2],[q,r*.2],[p,r*.2]],0],[[[p,r*.2],[q,r*.2],[0,r]],-.3]]){const v=l+k;cx.fillStyle=v>.5?mez(c,'#ffffff',(v-.5)*1.5):mez(c,'#0a0f2e',(.5-v)*1.1);cx.beginPath();P.forEach(s=>cx.lineTo(s[0],s[1]));cx.closePath();cx.fill();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.3;cx.stroke()}cx.restore()}
// Un trazo de la Z: cuchillada ancha en el centro y afilada en las puntas. u = cuánto se ha trazado
function trazo(a,b,u,w,c,al){if(u<=0||al<=0)return;const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,E=[a[0]+dx*u,a[1]+dy*u];cx.save();cx.globalCompositeOperation='lighter';
 for(const[k,q,o]of[[2.3,c,.28],[1,c,.95],[.42,'#ffffff',1]]){cx.globalAlpha=o*al;cx.fillStyle=q;cx.beginPath();cx.moveTo(a[0]-dx/L*14,a[1]-dy/L*14);cx.quadraticCurveTo((a[0]+E[0])/2+nx*w*k,(a[1]+E[1])/2+ny*w*k,E[0]+dx/L*14,E[1]+dy/L*14);cx.quadraticCurveTo((a[0]+E[0])/2-nx*w*k,(a[1]+E[1])/2-ny*w*k,a[0]-dx/L*14,a[1]-dy/L*14);cx.fill()}cx.restore();if(u<1)glow(E[0],E[1],60,'#ffffff',al)}
escena('z',{dur:DUR,cambio:CAMBIO,fondo:'#04030c',tono:A=>A.c,brillo:A=>A.t<CAMBIO?.85:.6,
 inicia(A){const t=A.temaObj.t;A.tt=t;A.c=TRF.colorTipo(t);A.c2=mx(A.c,'#ffffff',.55);A.os=mx(TRF.oscuroTipo(t),'#03040f',.78);A.ac=TRF.acentoTipo(t);A.P={c:[A.c,A.ac||mx(A.c,TRF.oscuroTipo(t),.35),A.c2]};A.est=Array.from({length:50},()=>[R(-430,430),R(-330,90),R(.8,2.4),R(0,7),R(.2,1)])},
 paso(A,dt){const t=A.t,C=A.cam,h=a=>t>=a&&t-dt<a,az=()=>A.P.c[Math.floor(R(0,3))];
  C.z=t<CAMBIO?1.02+.12*suave(tr(t,.4,1.5)):1.26-.16*sale(tr(t,CAMBIO,CAMBIO+.4))+.5*entra(tr(t,DUR-.85,DUR-.2));C.g=(A.m.side?1:-1)*(.03*suave(tr(t,.4,1.5))-.05*tr(t,CAMBIO,CAMBIO+.1)*(1-sale(tr(t,CAMBIO+.1,CAMBIO+.6))));
  if(t>.4&&t<.98)for(let i=0;i<2;i++){const a=R(0,7),r=R(110,240);part(A,{k:'r',x:Math.cos(a)*r,y:-226+Math.sin(a)*r*.6,vx:-Math.cos(a)*r*2.6,vy:-Math.sin(a)*r*1.6,l:R(.25,.38),c:az(),s:R(2,3.6)})}   // luz que entra en el cristal
  if(h(.98)){flash(A,.45,A.c2,5);tiembla(A,11);for(let i=0;i<34;i++){const a=R(0,7),v=R(140,560);part(A,{k:i%3?'r':'e',x:0,y:CY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fr:.2,l:R(.4,.9),c:az(),s:R(2.5,5)})}}
  TRAZO.forEach((q,i)=>{if(h(q)){tiembla(A,8+i*3);flash(A,.16,'#ffffff',4)}});
  if(t>1&&Math.random()<.9)part(A,{k:'p',x:R(-150,150),y:R(-6,14),vx:R(-20,20),vy:R(-330,-130),l:R(.5,1),c:az(),s:R(1.8,4.4)});
  if(h(CAMBIO)){flash(A,.8,A.c2,4.2);tiembla(A,20);A.jo=Array.from({length:15},(_,i)=>{const a=i/15*PI*2+R(-.2,.2),v=R(240,560);return{x:Math.cos(a)*70,y:CY+Math.sin(a)*60,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-30,s:R(26,50),r:R(-.5,.5),vr:R(-2.4,2.4)}});
   for(let i=0;i<46;i++){const a=R(0,7),v=R(200,800);part(A,{k:i%4?'r':'e',x:Math.cos(a)*60,y:CY+Math.sin(a)*60,vx:Math.cos(a)*v,vy:Math.sin(a)*v,fr:.18,l:R(.4,.9),c:i%3?az():'#ffffff',s:R(2.5,5.5)})}}
  if(A.jo)for(const j of A.jo){j.x+=j.vx*dt;j.y+=j.vy*dt;const f=Math.pow(.12,dt);j.vx*=f;j.vy*=f;j.r+=j.vr*dt;j.y+=Math.sin(t*3+j.s)*.25}
  if(h(DUR-.62)){flash(A,.35,'#ffffff',3);tiembla(A,9)}},
 dibuja(A,t){const c=A.c,P=A.P,des=t>=CAMBIO,u=t-CAMBIO,g=cx.createRadialGradient(0,CY,20,0,CY,540);g.addColorStop(0,mx(A.os,c,.3+.18*tr(t,.98,1.2)));g.addColorStop(.5,A.os);g.addColorStop(1,'#020208');cx.fillStyle=g;cx.fillRect(-640,-540,1280,940);
  cx.save();cx.globalCompositeOperation='lighter';for(const e of A.est){cx.globalAlpha=e[4]*(.3+.7*Math.abs(Math.sin(t*2.4+e[3])));cx.fillStyle='#fff';cx.fillRect(e[0],e[1],e[2],e[2])}cx.restore();
  const au=tr(t,.98,1.12);if(au>0){rayos(0,CY,sol(15,t*.5,.05,.4),580,c,(des?.5:.32)*au,0,80);rayos(0,CY,sol(9,-t*.36,A.ac?.034:.022,.4),580,A.ac||'#ffffff',(A.ac?.5:.3)*au,0,100)}
  // la Z, trazada a cuchilladas
  const la=1+.05*Math.sin(t*14),Zk=des?1+.12*pico(u,0,.08,.4):1;cx.save();cx.translate(0,CY);cx.scale(Zk,Zk);cx.translate(0,-CY);for(let i=0;i<3;i++)trazo(Z[i],Z[i+1],sale(tr(t,TRAZO[i],TRAZO[i]+.13)),(i===1?23:19)*la,c,1-.25*tr(u,.5,1));cx.restore();
  cx.save();cx.scale(1,.22);glow(0,0,170+110*au,c,.35+.5*au);cx.restore();ondaC(0,4,420,tr(t,.98,1.5),c,16,.22,30);if(des){ondaC(0,CY,620,tr(u,0,.55),'#ffffff',22,1,130);ondaC(0,CY,500,tr(u,.06,.7),c,18,1,110);ondaC(0,4,560,tr(u,.02,.7),c,15,.22,80)}
  TRF.dmx.llamas(0,14,230,300,t*1.3,P,.85*au,12);
  const D=cuadro(A.im0,202,300,3.2),lat=TRAZO.reduce((s,q)=>s+pico(t,q,q+.03,q+.16),0)+pico(t,CAMBIO,CAMBIO+.05,CAMBIO+.4),v=entra(tr(t,DUR-.75,DUR-.3));
  poke(A.im0,0,0,D*(1+.24*v),{luz:[A.c2,.75*pico(t,.94,1,1.24)+.22*Math.min(1,lat)+.1*au],borde:[c,3+3*au+3*Math.min(1,lat),.4+.35*au],ex:1+.04*Math.min(1.4,lat),ey:1+.05*Math.min(1.4,lat)});
  if(v>0)for(let i=1;i<4;i++)poke(A.im0,0,0,D*(1+.24*v+i*.14*v),{a:.16*v,soloLuz:1,luz:[A.c2,1]});   // estela al lanzarse
  // cristal Z
  if(t>.34&&t<1){const k=tr(t,.76,.98),y=lerp(-232,CY,entra(k)),r=30*bote(tr(t,.36,.6))*(1-.55*entra(k));rayos(0,y,sol(9,t*1.1,.04,.5),150+60*Math.sin(t*8),c,.5*tr(t,.4,.6),8);cristalZ(0,y,r,t,c,1);estrella4(-r*.3,y-r*.5,16+7*Math.sin(t*16),'#ffffff',tr(t,.45,.6),0)}
  if(A.jo)for(const j of A.jo){const S=TeraCorona.joya(A.tt),a=1-tr(u,1.1,1.6);if(a<=0)continue;cx.save();cx.globalAlpha=a;cx.translate(j.x,j.y);cx.rotate(j.r);cx.drawImage(S,-j.s/2,-j.s*.35,j.s,j.s*.7);cx.restore()}
  dibujaPart(A);if(des&&u<.26)lineasVel(0,CY,170,40,'rgba(255,255,255,.7)',1-u/.26);if(v>0)lineasVel(0,CY,230,34,rgba(A.c2,.7),v)},
 textos(A,t){const n=nombre(A.m);frase(`¡${n} libera todo su Poder Z!`,t,.42,CAMBIO-.02,A.c2);if(t>CAMBIO+.12)rotulo(t-CAMBIO-.12,{grande:A.temaObj.nombre.toUpperCase(),cols:[A.c,'#ffffff',A.c],claro:.1,fin:1-tr(t,DUR-.42,DUR-.22)})},
 fin(A){const m=A.m;if(m.dead)return;onda(m.x,m.y-34,A.c,170);luz(m.x,m.y+6,A.c,140,.7);destello(m.x,m.y-34,'#ffffff',70);shk=Math.max(shk,TRF.calma?2:7)}
});
// temaZ() lo llaman los tres archivos de movimientos Z: basta con marcar su resultado para que salga la escena nueva
{const f0=temaZ;temaZ=function(t,nombre){return Object.assign(f0(t,nombre),{esc:'z',t,nombre})}}
})();
