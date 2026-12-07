// Terremoto (earthquake): pisotón, todo el campo tiembla, ondas de choque por el suelo, una grieta corre hasta el rival
// y la tierra revienta bajo sus pies. En 2v2 el sistema de área reparte el golpe solo (dobles-area.js).
(()=>{
const DUR=1.7,PISA=.24,VEL=720;
// Grieta en zigzag con ramas, del usuario al rival (se genera al lanzar)
function grieta(x0,y0,x1,y1){const L=[],n=16,dx=x1-x0,dy=y1-y0,D=Math.hypot(dx,dy)||1,nx=-dy/D,ny=dx/D;let off=0;
 for(let i=0;i<=n;i++){const u=i/n;off=i==0||i==n?0:Math.max(-14,Math.min(14,off+R(-9,9)));L.push({x:x0+dx*u+nx*off,y:y0+dy*u+ny*off*.6,d:D*u})}
 const ramas=[];for(let i=2;i<n-1;i++)if(Math.random()<.5){const p=L[i],a=Math.atan2(dy,dx)+(Math.random()<.5?1:-1)*R(.6,1.2),l=R(18,40);ramas.push({x:p.x,y:p.y,x2:p.x+Math.cos(a)*l,y2:p.y+Math.sin(a)*l*.6,d:p.d})}
 return{L,ramas,D}}
CUSTOM['earthquake']={
 mv:{cu:'earthquake',est:'area'},
 fallback:()=>({n:'Terremoto',key:'earthquake',p:100,cd:4.5,c:1,r:260,u:0,t:'ground',cat:'phy',acc:100,sty:'quake',cu:'earthquake'}),
 start(m,tg,p){m.sc={id:'earthquake',t:0};nuevaFx('earthquake',m,tg,{life:DUR,p,gr:grieta(m.x,m.y+4,tg.x,tg.y+4),rad:[]})},
 run(m,dt,s){const t=s.t;
  if(t<PISA){const u=t/PISA;m.z=Math.sin(u*PI)*26;m.sqz=u<.5?0:.2}else{m.z=0;m.sqz=Math.max(0,.5-(t-PISA)*2.2)}
  return t>=.75||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  if(e.t<PISA)return;
  if(!e.pisa){e.pisa=1;shk=Math.max(shk,16);destello(o.x,o.y,'#fde68a',44);humo(o.x,o.y+10,'#a8a29e',5,14);escombros(o.x,o.y+4,'#78716c',14,300);
   for(let i=0;i<5;i++){const a=R(0,7),l=R(26,48);e.rad.push({a,l})}}
  const r=(e.t-PISA)*VEL;
  if(r<700&&Math.random()<.9){const an=R(0,7);pt({x:o.x+Math.cos(an)*r,y:o.y+4+Math.sin(an)*r*.5,vx:R(-20,20),vy:-R(30,90),gy:200,l:.5,c:'#a8a29e',s:R(2,4)})}
  if(e.t<1.15)shk=Math.max(shk,7*(1-(e.t-PISA)/.95)+2);
  // polvo y piedrecitas por donde pasa la grieta
  for(const p of e.gr.L)if(!p.vis&&p.d<=r){p.vis=1;if(Math.random()<.7)pt({x:p.x,y:p.y,vx:R(-40,40),vy:-R(60,160),gy:420,l:.6,c:['#78716c','#a8a29e','#57534e'][Math.floor(R(0,3))],s:R(2.5,5),sh:'r',r:R(0,6),vr:R(-6,6)});if(Math.random()<.4)humo(p.x,p.y,'#a8a29e',1,14)}
  if(!e.ok&&t&&r>=e.gr.D){e.ok=1;golpe(t,o,e.p);
   shk=Math.max(shk,14);imp(t.x,t.y-10,'ground',1.5);luz(t.x,t.y,'#fdba74',110,.5);destello(t.x,t.y-14,'#fff7ed',46);escombros(t.x,t.y+4,'#78716c',22,380);humo(t.x,t.y+4,'#a8a29e',9,20);
   for(let i=0;i<10;i++)pt({x:t.x+R(-30,30),y:t.y+R(-6,10),vx:R(-60,60),vy:-R(250,420),gy:900,l:.8,c:'#57534e',s:R(4,8),sh:'r',r:R(0,6),vr:R(-8,8)});
   e.bx=t.x;e.by=t.y}},
 esuelo(e){const o=e.o;if(e.t<PISA)return;const r=(e.t-PISA)*VEL,fin=clamp01((DUR-e.t)/.5);
  // ondas de choque por el suelo
  for(let k=0;k<3;k++){const rr=r-k*70;if(rr<=0)continue;const a=clamp01(1-rr/700)*fin;elipse(o.x,o.y+4,rr,'rgba(92,60,30,.95)',a*.7,7-k*2);elipse(o.x,o.y+1,rr-3,'rgba(214,165,80,.95)',a*.55,2.5)}
  // grieta principal (se abre a medida que llega la onda) y grietas alrededor del pisotón
  cx.lineCap='round';cx.lineJoin='round';const G=e.gr;
  for(const [lw,c] of [[7,'rgba(41,24,10,.85)'],[3,'rgba(10,6,2,.95)']]){cx.globalAlpha=fin;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();let ini=0;
   for(const p of G.L){if(p.d>r)break;ini++?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)}cx.stroke();
   for(const b of G.ramas)if(b.d<r){cx.lineWidth=lw*.55;cx.beginPath();cx.moveTo(b.x,b.y);const u=clamp01((r-b.d)/80);cx.lineTo(lerp(b.x,b.x2,u),lerp(b.y,b.y2,u));cx.stroke()}
   for(const q of e.rad){cx.lineWidth=lw*.7;cx.beginPath();cx.moveTo(o.x,o.y+4);const u=clamp01(r/120);cx.lineTo(o.x+Math.cos(q.a)*q.l*u,o.y+4+Math.sin(q.a)*q.l*.55*u);cx.stroke()}}
  cx.globalAlpha=fin*.6;cx.strokeStyle='rgba(253,186,116,.7)';cx.lineWidth=1;cx.beginPath();let i=0;for(const p of G.L){if(p.d>r)break;i++?cx.lineTo(p.x,p.y-2):cx.moveTo(p.x,p.y-2)}cx.stroke();
  // la tierra se levanta bajo el rival
  if(e.bx!=null){const u=clamp01((e.t-PISA-G.D/VEL)/.35);cx.globalAlpha=(1-u)*.9;cx.fillStyle='#78350f';cx.beginPath();cx.ellipse(e.bx,e.by+6,30+u*30,(30+u*30)*.45,0,0,7);cx.fill();
   cx.globalAlpha=(1-u)*.7;glow(e.bx,e.by,70,'#fdba74',(1-u)*.5)}},
 edraw(e){if(e.bx==null)return;const u=clamp01((e.t-PISA-e.gr.D/VEL)/.5);if(u>=1)return;
  // columna de tierra que revienta bajo el rival
  cx.save();for(let i=0;i<7;i++){const a=i/7*PI*2,x=e.bx+Math.cos(a)*18*(1+u),h=(40+i%3*14)*Math.sin(Math.min(1,u*2.2)*PI*.5)*(1-u);
   roca(x,e.by+4-h,6+i%3*2,u*6+i,i,1-u)}cx.restore()}
};
})();
