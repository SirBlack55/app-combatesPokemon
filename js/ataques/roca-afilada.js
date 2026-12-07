// Roca Afilada (stone-edge) — como en los juegos (Espada/Escudo, Escarlata/Púrpura): alrededor del rival se dibujan en el
// suelo anillos de luz azulada (el aviso, como en el anime), el suelo se agrieta y, una tras otra, revientan desde abajo
// agujas de piedra afiladas que se cierran sobre él; la última, la más grande, sale justo debajo y se le clava. Después
// las agujas se resquebrajan y se hunden dejando cascotes. Las de detrás del rival se dibujan detrás de su sprite.
(()=>{
const DUR=1.75,AVISO=.3,ESPACIO=.06,N=6,CLAVA=AVISO+N*ESPACIO+.04,ROMPE=1.15;
// Aguja de piedra con dos caras (luz a la izquierda), contorno y grietas; crece desde el suelo (k: 0-1)
function aguja(x,y,h,w,lean,k,a,sem){if(k<=0||a<=0)return;const H=h*k,tx=x+lean*H,ty=y-H;cx.save();cx.globalAlpha=clamp01(a);cx.lineJoin='round';
 const mx=x+w*.12;
 let G=cx.createLinearGradient(x-w,y,tx,ty);G.addColorStop(0,'#a8a29e');G.addColorStop(1,'#f5f5f4');cx.fillStyle=G;cx.beginPath();cx.moveTo(x-w,y);cx.lineTo(tx,ty);cx.lineTo(mx,y+2);cx.closePath();cx.fill();
 G=cx.createLinearGradient(mx,y,tx,ty);G.addColorStop(0,'#44403c');G.addColorStop(1,'#a8a29e');cx.fillStyle=G;cx.beginPath();cx.moveTo(mx,y+2);cx.lineTo(tx,ty);cx.lineTo(x+w,y);cx.closePath();cx.fill();
 cx.strokeStyle='#1c1917';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(x-w,y);cx.lineTo(tx,ty);cx.lineTo(x+w,y);cx.stroke();
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(x-w*.7,y-2);cx.lineTo(lerp(x-w*.7,tx,.85),lerp(y-2,ty,.85));cx.stroke();
 cx.strokeStyle='rgba(28,25,23,.55)';cx.lineWidth=1.2;for(let i=0;i<2;i++){const q=.3+i*.3+((sem*7+i*3)%1)*.1,px=lerp(mx,tx,q),py=lerp(y,ty,q);cx.beginPath();cx.moveTo(px,py);cx.lineTo(px+w*.35,py+4);cx.lineTo(px+w*.2,py+9);cx.stroke()}
 cx.restore();if(k>.9)glow(tx,ty,7,'#bae6fd',a*.7)}
CUSTOM['stone-edge']={
 mv:{cu:'stone-edge',r:260,tk:0,est:'distancia'},          // no es de contacto: se lanza desde lejos
 fallback:()=>({n:'Roca Afilada',key:'stone-edge',p:100,cd:4.5,c:1,r:260,u:0,t:'rock',cat:'phy',acc:80,sty:'orb',cu:'stone-edge',est:'distancia'}),
 start(m,tg,p){m.sc={id:'stone-edge',t:0};const L=[];for(let i=0;i<N;i++){const an=i/N*PI*2+R(-.25,.25),d=R(34,46);L.push({dx:Math.cos(an)*d,dy:Math.sin(an)*d*.5,h:R(58,86),w:R(9,12),lean:-Math.cos(an)*R(.25,.4),t0:AVISO+i*ESPACIO,sem:R(0,9)})}
  nuevaFx('stone-edge',m,tg,{life:DUR,p,bx:tg.x,by:tg.y,L,gr:Array.from({length:9},(_,i)=>({a:i/9*PI*2+R(-.2,.2),l:R(30,62)}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<AVISO?.35*s.t/AVISO:Math.max(0,.35-(s.t-AVISO)*1.5);m.tilt=s.t<AVISO?-.1:0;return s.t>=CLAVA+.1||m.dead},
 crece(e,t0){const u=(e.t-t0)/.11;return u<=0?0:u>=1?1:1.12*Math.sin(u*PI*.62)/Math.sin(PI*.62)},           // crece con un pequeño rebote
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(t&&!t.dead&&e.t<AVISO){e.bx=t.x;e.by=t.y}
  for(const q of e.L)if(!q.ok&&e.t>=q.t0){q.ok=1;const x=e.bx+q.dx,y=e.by+q.dy;shk=Math.max(shk,4);humo(x,y+6,'#a8a29e',2,10);escombros(x,y,'#78716c',7,240)}
  if(!e.ok&&e.t>=CLAVA){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,12);imp(C.x,C.y,'rock',1.5);destello(C.x,C.y,'#f8fafc',50);t.flash=.1}
   escombros(e.bx,e.by+4,'#57534e',16,360);humo(e.bx,e.by+8,'#a8a29e',3,14)}
  if(e.t>=ROMPE&&!e.rot){e.rot=1;for(const q of [...e.L,{dx:0,dy:2}]){const x=e.bx+q.dx,y=e.by+q.dy;for(let i=0;i<4;i++)pt({x:x+R(-8,8),y:y-R(10,50),vx:R(-80,80),vy:-R(40,160),gy:900,l:R(.4,.7),c:['#78716c','#a8a29e','#57534e'][i%3],s:R(3,6),sh:'r',r:R(0,6),vr:R(-8,8)})}}},
 alfa(e){return e.t<ROMPE?1:clamp01(1-(e.t-ROMPE)/.45)},
 dibuja(e,detras){const a=this.alfa(e),hund=e.t<ROMPE?1:1-.5*clamp01((e.t-ROMPE)/.45);
  const L=e.L.filter(q=>(q.dy<0)===detras).sort((u,v)=>u.dy-v.dy);for(const q of L)aguja(e.bx+q.dx,e.by+q.dy+6,q.h*hund,q.w,q.lean,this.crece(e,q.t0),a,q.sem);
  if(!detras)aguja(e.bx+3,e.by+10,112*hund,15,.05,this.crece(e,CLAVA-.06),a,3.3)},
 esuelo(e){const f=this.alfa(e),u=clamp01(e.t/AVISO);
  // aviso: anillos de luz azulada que giran y se cierran sobre el rival
  if(e.t<CLAVA+.1){const a=(e.t<AVISO?u:1)*(e.t>CLAVA?1-(e.t-CLAVA)/.1:1);cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<2;i++){const r=lerp(90,52,u)-i*14;cx.globalAlpha=.8*a;cx.strokeStyle=i?'#e0f2fe':'#7dd3fc';cx.lineWidth=3-i;cx.beginPath();cx.ellipse(e.bx,e.by+6,r,r*.5,0,0,7);cx.stroke();
    cx.lineWidth=4;cx.beginPath();cx.ellipse(e.bx,e.by+6,r,r*.5,0,T*(i?-5:4),T*(i?-5:4)+.9);cx.stroke()}cx.restore()}
  // grietas
  cx.globalAlpha=f;cx.strokeStyle='rgba(28,20,12,.85)';cx.lineCap='round';for(const g of e.gr){cx.lineWidth=3.5;cx.beginPath();cx.moveTo(e.bx,e.by+6);cx.lineTo(e.bx+Math.cos(g.a)*g.l*u,e.by+6+Math.sin(g.a)*g.l*.5*u);cx.stroke()}
  this.dibuja(e,true)},
 edraw(e){this.dibuja(e,false)}
};
})();
