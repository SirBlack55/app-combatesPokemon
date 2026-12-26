// Lluevehojas (leaf-storm) — como en los juegos y el anime (Sceptile): el Pokémon se envuelve en un remolino de hojas cada
// vez más rápido y lo suelta todo hacia delante: un torrente en espiral de hojas como cuchillas que cruza el campo, se
// traga al rival y lo tritura dentro de un ciclón verde antes de reventar (le baja mucho el At. Esp.: lo pone el motor).
// Proyectil (puede chocar).
(()=>{
const CARGA=.62,VEL=640,TRAGA=.62,TRAS=TRAGA+.65,N=120;
const COL=[['#14532d','#22c55e'],['#166534','#4ade80'],['#3f6212','#84cc16'],['#14532d','#16a34a']];
// Hojas pintadas una vez (con contorno y nervio) para poder dibujar muchísimas
let HO=null;function haz(){HO=COL.map(([a,b])=>{const c=document.createElement('canvas');c.width=48;c.height=24;const g=c.getContext('2d');g.translate(3,12);g.lineJoin='round';g.fillStyle=b;g.strokeStyle=a;g.lineWidth=2.6;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(10,-13,30,-11,42,0);g.bezierCurveTo(30,11,10,13,0,0);g.fill();g.stroke();g.fillStyle='rgba(236,252,203,.45)';g.beginPath();g.moveTo(3,0);g.bezierCurveTo(12,-9,28,-8,39,0);g.closePath();g.fill();g.strokeStyle=a;g.lineWidth=1.6;g.beginPath();g.moveTo(2,0);g.lineTo(36,0);g.stroke();return c})}
function hoja(i,x,y,L,an,a,pl){if(a<=0||L<1)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(1,pl);cx.globalAlpha=clamp01(a);cx.drawImage(HO[i%4],-L*.5,-L*.25,L,L*.5);cx.restore()}
CUSTOM['leaf-storm']={
 mv:{cu:'leaf-storm',r:300,c:1},
 fallback:()=>({n:'Lluevehojas',key:'leaf-storm',p:130,cd:8.4,c:1,r:300,u:0,t:'leaf',cat:'spe',acc:90,sty:'orb',cu:'leaf-storm',sec:{ss:{spa:-2},ps:100}}),
 start(m,tg,p){if(!HO)haz();m.sc={id:'leaf-storm',t:0};nuevaFx('leaf-storm',m,tg,{life:5,p,dm:p.p,x:m.x,y:m.y-34,a:Math.atan2(tg.y-m.y,tg.x-m.x),W:[],V:Array.from({length:N},(_,i)=>({s:R(0,1),f:R(0,7),r:R(.45,1.1),v:R(13,20),l:R(17,30),q:R(0,7),i}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<CARGA?.3*t/CARGA:t<CARGA+.3?-.3:0;m.z=t<CARGA?14*suave(t/.45):Math.max(0,14-(t-CARGA)*50);if(t>=CARGA&&t<CARGA+.35){m.x+=Math.sin(t*110)*1.1}const f=t>=CARGA+.5||m.dead;if(f){m.z=0;m.sqz=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;
  if(e.go){const g=e.go,d=e.t-g.t;e.life=TRAS-d;if(t&&!t.dead&&d<TRAGA){g.x=t.x;g.y=t.y;t.kx*=.75;t.ky*=.75;t.x+=Math.sin(T*90)*1.3;if(!t.dmx)t.a+=dt*17;if(Math.floor(T*15)%2)t.flash=.03}
   if(d<TRAGA){shk=Math.max(shk,6);if((g.ta=(g.ta||0)-dt)<=0){g.ta=.055;(g.C=g.C||[]).push({a:R(0,7),x:R(-16,16),y:R(-28,20),t:e.t})}for(let i=0;i<2;i++){const a=R(0,7);pt({x:g.x+Math.cos(a)*34,y:g.y-R(0,72),vx:Math.cos(a)*R(100,260),vy:-R(10,120),gy:160,l:R(.35,.7),c:i?'#4ade80':'#bef264',s:R(3,5),sh:'l',r:a,vr:R(-9,9)})}}
   else if(!g.b){g.b=1;shk=Math.max(shk,17);destello(g.x,g.y-34,'#ecfccb',72);onda(g.x,g.y-34,'#4ade80',150);g.E=Array.from({length:46},(_,i)=>({a:R(0,7),v:R(130,420),r:R(-9,9),l:R(15,27),i,y:R(-50,10)}))}return}
  if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x;e.y=C.y;e.ox=C.x;e.oy=C.y;shk=Math.max(shk,4*e.t/CARGA);const a=R(0,7);pt({x:o.x+Math.cos(a)*78,y:o.y+Math.sin(a)*32,vx:-Math.cos(a)*110-Math.sin(a)*190,vy:-Math.sin(a)*50-R(20,90),l:.45,c:Math.random()<.5?'#4ade80':'#a3e635',s:R(3,5),sh:'l',r:a,vr:R(-8,8)});return}
  if(!e.sa){e.sa=1;shk=Math.max(shk,13);destello(e.x,e.y,'#ecfccb',64);onda(e.x,e.y,'#4ade80',120);e.x0=e.x;e.y0=e.y;if(t)e.a=Math.atan2(cen(t).y-e.y,cen(t).x-e.x)}
  if(t&&!t.dead){const C=cen(t);e.a=turn(e.a,Math.atan2(C.y-e.y,C.x-e.x),dt*4)}e.x+=Math.cos(e.a)*VEL*dt;e.y+=Math.sin(e.a)*VEL*dt;e.bola={x:e.x,y:e.y+34};shk=Math.max(shk,5);
  if(t&&!t.dead){const C=cen(t);if(Math.hypot(C.x-e.x,C.y-e.y)<34){e.bola=null;e.go={t:e.t,x:t.x,y:t.y};golpe(t,o,e.p,e.dm);t.flash=.13;shk=Math.max(shk,14);luz(t.x,t.y,'#4ade80',200,.8);return}}
  if(e.t>3.4||e.x<-90||e.x>AW+90||e.y<-110||e.y>AH+90)e.life=0},
 // Remolino vertical de hojas alrededor de un punto del suelo
 giro(e,x,y,k,alto,rad,del,a){for(const v of e.V){if(v.i>=N*.85)continue;const b=T*v.v+v.f,s=Math.sin(b);if((s>=0)!==del)continue;const h=(v.s+T*.55)%1,r=rad*(.5+.62*h)*v.r*k;hoja(v.i,x+Math.cos(b)*r,y-h*alto*k+s*r*.32,v.l*(.75+.35*k),Math.atan2(Math.cos(b)*.35-.25,-s),a*Math.sin(clamp01(h*1.1+.06)*PI)**.5,.55+.45*Math.abs(Math.sin(b*1.7+v.q)))}},
 aros(x,y,alto,rad,k,del,a){cx.save();cx.lineCap='round';for(let i=0;i<7;i++){const h=i/6,r=Math.max(.1,rad*(.5+.62*h)*k),a0=del?0:PI,b=(T*(19-i)+i)%(PI*2),b0=Math.max(a0,b),b1=Math.min(a0+PI,b+2.3);cx.globalAlpha=.22*a;cx.fillStyle='#166534';cx.beginPath();cx.ellipse(x,y-h*alto*k,r,r*.32+4,0,a0,a0+PI);cx.fill();if(b1-b0>.1){cx.globalAlpha=.85*a;cx.strokeStyle=i%2?'#ecfccb':'#86efac';cx.lineWidth=3.4;cx.beginPath();cx.ellipse(x,y-h*alto*k,r,r*.32,0,b0,b1);cx.stroke()}}cx.restore()},
 esuelo(e){const o=e.o;if(e.t<CARGA&&!o.dead){const k=suave(e.t/CARGA);aura(o.x,o.y+6,84*k,36*k,'#14532d',.75*k);this.aros(o.x,o.y+4,84,52,k,false,k);this.giro(e,o.x,o.y+4,k,88,56,false,1)}if(e.go){const g=e.go,d=e.t-g.t,a=clamp01(e.life/.4);aura(g.x,g.y+6,98*suave(d/.15),42*suave(d/.15),'#14532d',.8*a);if(d<TRAGA){const k=suave(d/.14);this.aros(g.x,g.y+4,104,60,k,false,1);this.giro(e,g.x,g.y+4,k,112,64,false,1)}else for(let i=0;i<3;i++){const u=clamp01((d-TRAGA-i*.08)/.5);if(u>0&&u<1)elipse(g.x,g.y+6,28+suave(u)*(150-i*20),['#ecfccb','#4ade80','#15803d'][i],1-u,10*(1-u)+1,.42)}}},
 edraw(e){const o=e.o;if(e.t<CARGA){if(!o.dead){const k=suave(e.t/CARGA);this.aros(o.x,o.y+4,84,52,k,true,k);this.giro(e,o.x,o.y+4,k,88,56,true,1)}return}
  const g=e.go,d=g?e.t-g.t:0,X=g?g.x:e.x,Y=g?g.y-34:e.y;
  // torrente en espiral desde el punto de salida
  if(e.x0!=null&&d<.3){const ini=clamp01((e.t-CARGA-.22)/.45)*.9,fi=clamp01(1-d/.3),dx=X-e.x0,dy=Y-e.y0,L=Math.hypot(dx,dy)||1,an=Math.atan2(dy,dx),nx=-dy/L,ny=dx/L;if(L>8){cx.save();cx.lineCap='round';for(const [w,c,q] of [[62,'#14532d',.4],[42,'#16a34a',.45],[18,'#bbf7d0',.6]]){cx.fillStyle=c;cx.globalAlpha=q*fi;cx.beginPath();for(const s of [1,-1])for(let j=0;j<=12;j++){const i=s>0?j:12-j,u=lerp(ini,1,i/12),r=w*(.3+.7*u)*(.85+.15*Math.sin(u*15-T*40));cx.lineTo(e.x0+dx*u+nx*r*s*.72,e.y0+dy*u+ny*r*s*.72)}cx.closePath();cx.fill()}
    for(let h=0;h<3;h++){cx.globalAlpha=.9*fi;cx.strokeStyle=['#ecfccb','#86efac','#fff'][h];cx.lineWidth=3;cx.beginPath();for(let i=0;i<=30;i++){const u=lerp(ini,1,i/30),r=(16+32*u)*Math.sin(u*L/30-T*34+h*2.1);cx.lineTo(e.x0+dx*u+nx*r,e.y0+dy*u+ny*r)}cx.stroke()}cx.restore();
    for(const v of e.V){const u=lerp(ini,1.04,(v.s+T*2.1*(.7+v.r*.4))%1),b=T*v.v*1.5+v.f+u*L/30,r=(17+35*u)*v.r*Math.sin(b);hoja(v.i,e.x0+dx*u+nx*r,e.y0+dy*u+ny*r,v.l*(1.05+.3*Math.cos(b)),an+Math.cos(b)*.7,fi,.45+.55*Math.abs(Math.cos(b*.8)))}}
   if(!g)for(let i=0;i<3;i++)mediaLuna(X-Math.cos(an)*(6+i*12),Y-Math.sin(an)*(6+i*12),an,46-i*6,17,['#ecfccb','#4ade80','#16a34a'][i],.85-.2*i)}
  if(!g)return;if(d<TRAGA){const k=suave(d/.14);this.aros(g.x,g.y+4,104,60,k,true,1);this.giro(e,g.x,g.y+4,k,112,64,true,1);
   for(const c of g.C||[]){const u=(e.t-c.t)/.16;if(u<0||u>1)continue;const l=74*Math.sin(clamp01(u*1.3)*PI*.5);cx.save();cx.translate(g.x+c.x,g.y-34+c.y);cx.rotate(c.a);cx.globalAlpha=1-u;for(const [w,q] of [[8,'#4ade80'],[3.4,'#fff']]){cx.fillStyle=q;cx.beginPath();cx.moveTo(-l,0);cx.quadraticCurveTo(0,-w,l,0);cx.quadraticCurveTo(0,w,-l,0);cx.fill()}cx.restore()}}
  else if(g.E){const v=d-TRAGA;for(const q of g.E){const f=1-Math.exp(-v*3.2),x=g.x+Math.cos(q.a)*q.v*f/2.4,y=g.y-34+q.y+Math.sin(q.a)*q.v*f/3+60*v*v+Math.sin(v*7+q.i)*5*v;hoja(q.i,x,y,q.l,q.a+q.r*v,clamp01((.65-v)/.3),.45+.55*Math.abs(Math.sin(v*8+q.i)))}}}
};
})();
