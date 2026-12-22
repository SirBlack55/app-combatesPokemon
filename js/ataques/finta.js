// Finta (feint-attack) — como en los juegos: el Pokémon se acerca silbando como si nada… pero lo que ve el rival es un
// señuelo: el de verdad se ha fundido en su sombra, se desliza por el suelo hasta su espalda y le salta por detrás con un
// zarpazo oscuro mientras el señuelo se deshace en humo (nunca falla: lo pone el motor). Choca como embestida solo al
// saltar.
(()=>{
const SILBA=.45,DESLIZA=.34,SALTA=.12,DUR=SILBA+DESLIZA+SALTA+1,GOLPE=SILBA+DESLIZA+SALTA;
const LX=x=>Math.max(LIM.x0,Math.min(LIM.x1,x)),LY=y=>Math.max(LIM.y0,Math.min(LIM.y1,y));
CUSTOM['feint-attack']={
 mv:{cu:'feint-attack',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Finta',key:'feint-attack',p:60,cd:3.3,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:0,sty:'hit',cu:'feint-attack',est:'contacto'}),
 start(m,tg,p){const s={id:'feint-attack',t:0,p,x0:m.x,y0:m.y};m.sc=s;nuevaFx('feint-attack',m,tg,{life:DUR,p,sc:s,x0:m.x,y0:m.y,a0:m.a,H:[]})},
 run(m,dt,s){const tg=m.tg,t=s.t,fin=()=>{m.invA=null;m.embiste=false;m.tilt=0;m.z=0};if(m.dead||((!tg||tg.dead)&&!s.h)){fin();return true}
  if(t<SILBA){const d=Math.atan2(tg.y-m.y,tg.x-m.x);m.a=turn(m.a,d,dt*10);m.z=Math.abs(Math.sin(t*14))*5;m.tilt=Math.sin(t*14)*.1;m.x+=Math.cos(d)*34*dt;m.y+=Math.sin(d)*20*dt;s.x0=m.x;s.y0=m.y;return false}
  if(!s.h){if(t<SILBA+DESLIZA){const u=(t-SILBA)/DESLIZA;m.invA=0;m.z=0;m.tilt=0;const an=Math.atan2(tg.y-s.y0,tg.x-s.x0);let ex=tg.x+Math.cos(an)*48,ey=tg.y+Math.sin(an)*30;if(LX(ex)!==ex||LY(ey)!==ey){ex=LX(tg.x-Math.sin(an)*50);ey=LY(tg.y+Math.cos(an)*34)}s.ex=ex;s.ey=ey;const v=suave(u),lado=Math.sin(v*PI)*46*(tg.y>AH/2?-1:1);m.x=lerp(s.x0,ex,v);m.y=LY(lerp(s.y0,ey,v)+lado);m.a=Math.atan2(tg.y-m.y,tg.x-m.x);return false}
   if(t<GOLPE){const u=(t-SILBA-DESLIZA)/SALTA;m.embiste=u>.4;m.invA=u>.4?null:clamp01(u/.4);m.a=Math.atan2(tg.y-m.y,tg.x-m.x);m.z=Math.sin(u*PI)*26;m.tilt=(Math.cos(m.a)<0?-1:1)*.25;return false}
   s.h=1;fin();m.a=Math.atan2(tg.y-m.y,tg.x-m.x);golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,an:m.a,T0:T};tg.flash=.13;shk=Math.max(shk,12);imp(C.x,C.y,'dark',1.4);tg.kx=(tg.kx||0)+Math.cos(m.a)*150;tg.ky=(tg.ky||0)+Math.sin(m.a)*60;txt.push({x:tg.x,y:tg.y-88,s:'¡!',c:'#f87171',l:.8});return false}
  m.sqz=Math.max(0,.3-(t-GOLPE));const r=t>=GOLPE+.35;if(r)m.sqz=0;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){o.invA=null;e.life=0;return}
  if(e.t<SILBA){e.x0=o.x;e.y0=o.y;e.a0=o.a;for(const q of [.08,.26])if(e.t>=q&&!e['n'+q]){e['n'+q]=1;const C=cen(o);txt.push({x:C.x+R(-6,22),y:C.y-32,s:q<.1?'♪':'♫',c:'#fde68a',l:.75})}}
  else if(!e.fu){e.fu=1;for(let i=0;i<10;i++)pt({x:o.x+R(-20,20),y:o.y+R(-8,8),vx:R(-60,60),vy:-R(10,60),l:.5,c:i%2?'#1e1b4b':'#111827',s:R(4,8)})}
  if(e.t>=SILBA&&!g){e.H.push([o.x,o.y+5]);if(e.H.length>16)e.H.shift();if(Math.random()<.7)pt({x:o.x+R(-14,14),y:o.y+R(-4,6),vx:R(-12,12),vy:-R(20,70),l:.45,c:'#312e81',s:R(3,6)})}else if(e.H.length)e.H.shift();
  if(g&&!e.po){e.po=1;humo(e.x0,e.y0-26,'#d1d5db',9,20);for(let i=0;i<8;i++){const a=i/8*PI*2;pt({x:e.x0,y:e.y0-28,vx:Math.cos(a)*130,vy:Math.sin(a)*110,l:.4,c:'#e5e7eb',s:R(4,7)})}}},
 esuelo(e){const n=e.t>SILBA?suave((e.t-SILBA)/.15)*clamp01((GOLPE+.35-e.t)/.3):0;if(n>0){cx.save();cx.globalAlpha=.4*n;cx.fillStyle='#0b0f1e';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}
  const H=e.H,m=H.length;if(m>1){cx.save();cx.lineCap='round';for(let i=1;i<m;i++){const u=i/m;cx.globalAlpha=.85*u;cx.strokeStyle='#070512';cx.lineWidth=30*u;cx.beginPath();cx.moveTo(H[i-1][0],H[i-1][1]);cx.lineTo(H[i][0],H[i][1]);cx.stroke()}cx.restore()}
  if(e.t>SILBA&&!e.go){const o=e.o;cx.save();cx.globalAlpha=.95;cx.fillStyle='#070512';cx.beginPath();for(let i=0;i<=24;i++){const b=i/24*PI*2,r=1+.12*Math.sin(b*5+T*20);cx.lineTo(o.x+Math.cos(b)*32*r,o.y+5+Math.sin(b)*14*r)}cx.closePath();cx.fill();cx.strokeStyle='#6d28d9';cx.lineWidth=2;cx.stroke();cx.fillStyle='#f87171';const c=Math.cos(o.a)*7;for(const q of [-1,1]){cx.beginPath();cx.ellipse(o.x+c+q*7.5,o.y+3,4.4,2.1,q*.45,0,7);cx.fill()}cx.restore()}
  // el señuelo se queda silbando en su sitio
  if(e.t>=SILBA&&(!e.go||T-e.go.T0<.1)&&!e.o.dead){const o=e.o,z=o.z,ti=o.tilt,a=o.a,sq=o.sqz,fl=o.flash;o.z=Math.abs(Math.sin(e.t*14))*5;o.tilt=Math.sin(e.t*14)*.1;o.a=e.a0;o.sqz=0;o.flash=0;sombra(e.x0+3,e.y0+7,20,.25);copiaSprite(o,e.x0,e.y0,.94);o.z=z;o.tilt=ti;o.a=a;o.sqz=sq;o.flash=fl}},
 edraw(e){const g=e.go;if(!g)return;const u=(T-g.T0)/.45;if(u>=1)return;const q=suave(u*3.5);aura(g.x,g.y,40+q*40,36+q*36,'#1e1b4b',.75*(1-u));cx.save();cx.translate(g.x,g.y);cx.rotate(g.an+PI/2-.5);
  for(let i=-1;i<=1;i++){const L=66-Math.abs(i)*12,k=clamp01(q*1.5-Math.abs(i)*.2),w=9*(1-u);if(k<=0)continue;for(const [m,c] of [[2,'#4c1d95'],[1.25,'#0b0616'],[.5,'#fca5a5']]){cx.globalAlpha=1-u*u;cx.fillStyle=c;cx.beginPath();cx.moveTo(-L,i*19-8);cx.quadraticCurveTo(0,i*19+8-w*m,-L+L*2*k,i*19-8);cx.quadraticCurveTo(0,i*19+8+w*m,-L,i*19-8);cx.fill()}}cx.restore();
  elipse(g.x,g.y,20+q*70,'#a78bfa',1-u,6*(1-u)+1,.85);estrella4(g.x,g.y,44*(1-u*.4),'#fecaca',1-u,u)}
};
})();
