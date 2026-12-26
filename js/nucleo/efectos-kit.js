// KIT DE EFECTOS VISUALES. Va DESPUÉS de dibujo.js. Mejora todos los ataques (también los genéricos) y da herramientas para las animaciones nuevas.
// Mejoras automáticas: partículas con brillo suave, halo en los anillos, resplandor y estela en los proyectiles genéricos, luz y destello en cada impacto.
// HERRAMIENTAS para animaciones (todas en coordenadas de la arena; se mueven con el tiempo del combate y se paran con la pausa):
//   glowSpr(color)            → imagen de destello suave (para cx.drawImage). brillo(x,y,color,radio,alfa): dibújalo ya, en un edraw.
//   luz(x,y,color,radio,dur)  → luz en el suelo que se apaga sola (bajo los Pokémon).
//   chispas(x,y,color,n,vel)  → chispas con estela que salen disparadas.
//   humo(x,y,color,n,tam)     → humo/polvo que crece y se desvanece (color sin brillo, p. ej. '#57534e').
//   destello(x,y,color,radio) → estrella de 4 puntas muy breve (brillo de golpe).
//   onda(x,y,color,radio)     → onda de choque gruesa con borde blanco.
//   escombros(x,y,color,n,vel)→ trozos con gravedad que rebotan en el suelo y dejan sombra.
//   estela(e,x,y,color,ancho) → añade un punto a la cinta de estela de la entidad e (llámalo en eup); se dibuja sola.
//   golpeFuerte(x,y,t,k)      → impacto completo de tipo t: imp + luz + destello + onda (k = fuerza, 1 normal).
const FXK={luces:[],humos:[],dest:[],ondas:[],esc:[],cintas:new Set(),T:0};
const _glow=new Map();
function glowSpr(c){let g=_glow.get(c);if(g)return g;g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);
 try{r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,c);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64)}catch(e){}_glow.set(c,g);return g}
const _humo=new Map();
function humoSpr(c){let g=_humo.get(c);if(g)return g;g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);
 try{r.addColorStop(0,c);r.addColorStop(.5,c);r.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.8;x.fillStyle=r;x.fillRect(0,0,64,64)}catch(e){}_humo.set(c,g);return g}
function brillo(x,y,c,r,a){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=a==null?1:a;cx.drawImage(glowSpr(c),x-r,y-r,r*2,r*2);cx.restore()}
var luzSpr=c=>glowSpr(c);   // dibujo de esas luces (estilo-pixel.js lo cambia)
function luz(x,y,c,r,d){FXK.luces.push({x,y,c,r:r||90,l:d||.45,m:d||.45})}
function chispas(x,y,c,n,v){for(let i=0;i<(n||12)&&ps.length<900;i++){const a=R(0,7),s=R(.4,1)*(v||320);ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(.25,.5),m:.5,c,s:R(1.5,3),g:1,sh:'v'})}}
function humo(x,y,c,n,t){for(let i=0;i<(n||6);i++)FXK.humos.push({x:x+R(-10,10),y:y+R(-6,6),vx:R(-30,30),vy:R(-40,-10),r:(t||16)*R(.7,1.2),c:c||'#78716c',l:R(.7,1.2),m:1.2})}
function destello(x,y,c,r){FXK.dest.push({x,y,c:c||'#fff',r:r||40,l:.22,m:.22,a:R(0,1)})}
function onda(x,y,c,r){FXK.ondas.push({x,y,c:c||'#fff',r:r||120,l:.4,m:.4})}
function escombros(x,y,c,n,v){for(let i=0;i<(n||10);i++){const a=R(-PI,0),s=R(.4,1)*(v||260);FXK.esc.push({x,y,z:0,vx:Math.cos(a)*s,vy:R(-20,20),vz:-Math.sin(a)*s*1.4,c:c||'#78716c',s:R(3,7),r:R(0,6),vr:R(-8,8),l:R(1,1.6)})}}
function estela(e,x,y,c,w){(e._est=e._est||[]).push({x,y,t:FXK.T});e._estC=c;e._estW=w||10;FXK.cintas.add(e)}
function golpeFuerte(x,y,t,k){k=k||1;const c=(typeof TCOL!=='undefined'&&TCOL[t])||'#fff';imp(x,y,t,k);luz(x,y+20,c,70+50*k,.5);destello(x,y,'#fff',30+20*k);onda(x,y,c,80+60*k)}
// ---- Actualizar (con el tiempo del combate) y dibujar ----
function fxPaso(dt){FXK.T+=dt;
 for(const L of[FXK.luces,FXK.dest,FXK.ondas])for(let i=L.length-1;i>=0;i--)if((L[i].l-=dt)<=0)L.splice(i,1);
 for(let i=FXK.humos.length-1;i>=0;i--){const h=FXK.humos[i];h.x+=h.vx*dt;h.y+=h.vy*dt;h.r+=dt*22;if((h.l-=dt)<=0)FXK.humos.splice(i,1)}
 for(let i=FXK.esc.length-1;i>=0;i--){const q=FXK.esc[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz-=900*dt;q.z+=q.vz*dt;   // gravedad en la altura (z) y rebote
  if(q.z<0){q.z=0;q.vz=Math.abs(q.vz)>60?-q.vz*.35:0;q.vx*=.6;q.vy*=.6}q.r+=q.vr*dt;if((q.l-=dt)<=0)FXK.esc.splice(i,1)}
 for(const e of FXK.cintas){if(e._est){while(e._est.length&&FXK.T-e._est[0].t>.28)e._est.shift();if(!e._est.length||!ents.includes(e))FXK.cintas.delete(e)}}}
let _fxT=null;
{const c0=fxCapa;fxCapa=function(capa){c0(capa);
 if(capa==='suelo'){if(typeof T==='number'){if(_fxT!=null&&T>=_fxT)fxPaso(Math.min(.1,T-_fxT));_fxT=T}
  cx.save();cx.globalCompositeOperation='lighter';
  for(const L of FXK.luces){const u=L.l/L.m;cx.globalAlpha=u*.55;cx.save();cx.translate(L.x,L.y);cx.scale(1,.45);cx.imageSmoothingEnabled=!(typeof ESTILO!=='undefined'&&ESTILO.pixel);cx.drawImage(luzSpr(L.c),-L.r,-L.r,L.r*2,L.r*2);cx.restore()}
  cx.restore();pxIni();   // desde aquí, capa del suelo (se cierra en espectaculo.js)
  cx.save();for(const q of FXK.esc){cx.globalAlpha=.3*Math.min(1,q.l);cx.fillStyle='#000';cx.beginPath();cx.ellipse(q.x,q.y+4,q.s,q.s*.4,0,0,7);cx.fill()}cx.restore()}
 if(capa==='aire'){cx.save();
  for(const h of FXK.humos){cx.globalAlpha=.5*(h.l/h.m);cx.drawImage(humoSpr(h.c),h.x-h.r*1.3,h.y-h.r*1.3,h.r*2.6,h.r*2.6)}   // humo de bordes suaves
  for(const q of FXK.esc){cx.globalAlpha=Math.min(1,q.l*2);cx.fillStyle=q.c;cx.save();cx.translate(q.x,q.y-q.z);cx.rotate(q.r);cx.beginPath();cx.moveTo(-q.s,-q.s*.6);cx.lineTo(q.s*.8,-q.s*.8);cx.lineTo(q.s,q.s*.5);cx.lineTo(-q.s*.6,q.s*.8);cx.closePath();cx.fill();cx.restore()}
  cx.globalCompositeOperation='lighter';
  for(const e of FXK.cintas){const P=e._est;if(!P||P.length<2)continue;for(let i=1;i<P.length;i++){const u=i/P.length;cx.globalAlpha=u*.8;cx.strokeStyle=e._estC;cx.lineWidth=e._estW*u;cx.lineCap='round';cx.beginPath();cx.moveTo(P[i-1].x,P[i-1].y);cx.lineTo(P[i].x,P[i].y);cx.stroke()}}
  for(const o of FXK.ondas){const u=1-o.l/o.m,r=o.r*(.25+.75*Math.sqrt(u));cx.globalAlpha=(1-u)*.6;cx.strokeStyle=o.c;cx.lineWidth=18*(1-u)+2;cx.beginPath();cx.arc(o.x,o.y,r,0,7);cx.stroke();cx.globalAlpha=(1-u);cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}
  for(const d of FXK.dest){const u=d.l/d.m,r=d.r*(1.4-u*.4);cx.globalAlpha=u;cx.drawImage(glowSpr(d.c),d.x-r*.6,d.y-r*.6,r*1.2,r*1.2);cx.fillStyle='#fff';cx.save();cx.translate(d.x,d.y);cx.rotate(d.a);
   for(let i=0;i<4;i++){cx.rotate(PI/2);cx.beginPath();cx.moveTo(0,-2.5*u);cx.lineTo(r,0);cx.lineTo(0,2.5*u);cx.fill()}cx.restore()}
  cx.restore()}}}
// Chispa con estela (partícula sh:'v'): una raya en la dirección en que se mueve
{const d0=draw;draw=function(){for(const p of ps)if(p.sh==='v'){p.r=Math.atan2(p.vy,p.vx);p.sh='k'}d0()}}
// ---- Mejoras automáticas ----
// Cada impacto: luz en el suelo y un destello
{const i0=imp;imp=function(x,y,t,k){i0(x,y,t,k);k=k==null?1:k;const c=(typeof TCOL!=='undefined'&&TCOL[t])||'#fff';luz(x,y+24,c,50+35*k,.4);if(k>=1)destello(x,y,'#fff',22+12*k)}}
// Proyectiles genéricos: resplandor de su tipo y estela
{const p0=drawProj;drawProj=function(e){const c=(typeof TCOL!=='undefined'&&TCOL[e.t])||'#fff';
 if(e.lx!=null){const dx=e.x-e.lx,dy=e.y-e.ly;if(dx*dx+dy*dy>1)estela(e,e.x,e.y,c,9)}e.lx=e.x;e.ly=e.y;
 brillo(e.x,e.y,c,26,.55);p0(e)}}
