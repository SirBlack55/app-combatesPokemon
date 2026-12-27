// Cañón Dinamax (dynamax-cannon) — como en los juegos y el anime (Eternatus): un núcleo rojo late en su pecho, se cierran sobre él hexágonos de
// energía y suelta un rayo carmesí con alma negra rodeado de anillos (hace el doble a los dinamaxizados: lo pone el motor). No persigue
// al rival. Choca como rayo.
(()=>{
const CARGA=.6,LLEGA=.08,CORTA=1.2,DUR=1.8;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*30,y:d.A.y+d.uy*14,d}}
function hexa(x,y,r,rot,c,w,a,k){if(r<1||a<=0)return;cx.save();cx.translate(x,y);cx.scale(k||1,1);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.beginPath();for(let i=0;i<=6;i++)cx.lineTo(Math.cos(i*PI/3)*r,Math.sin(i*PI/3)*r);cx.closePath();cx.strokeStyle='#4c0519';cx.lineWidth=w+3;cx.stroke();cx.strokeStyle=c;cx.lineWidth=w;cx.stroke();cx.restore()}
CUSTOM['dynamax-cannon']={
 mv:{cu:'dynamax-cannon',c:1},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Cañón Dinamax',key:'dynamax-cannon',p:100,cd:4.6,c:1,r:270,u:0,t:'dragon',cat:'spe',acc:100,sty:'beam',cu:'dynamax-cannon'}),
 start(m,tg,p){m.sc={id:'dynamax-cannon',t:0};nuevaFx('dynamax-cannon',m,tg,{life:DUR,p})},
 run(m,dt,s){const tg=m.tg;if(tg&&s.t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.3*s.t/CARGA:.07;if(s.t>CARGA&&s.t<CORTA)m.x-=Math.cos(m.a)*16*dt;const f=s.t>=CORTA+.1||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){shk=Math.max(shk,e.t*4);const a=R(0,7);pt({x:B.x+Math.cos(a)*80,y:B.y+Math.sin(a)*64,vx:-Math.cos(a)*240,vy:-Math.sin(a)*190,l:.32,c:['#f43f5e','#a21caf','#fecdd3'][Math.floor(R(0,3))],s:R(3,5),sh:'k',r:a,g:1});return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,14);destello(B.x,B.y,'#ffe4e6',96);onda(B.x,B.y,'#e11d48',130);luz(o.x,o.y,'#e11d48',220,.8)}
  if(e.t<CORTA){shk=Math.max(shk,7);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,40)){e.ok=1;golpe(t,o,e.p);t.flash=.15;const C=cen(t);destello(C.x,C.y,'#fff',100);onda(C.x,C.y,'#e11d48',170);luz(t.x,t.y,'#e11d48',240,.85);escombros(t.x,t.y,'#3b0a1e',10,300);shk=Math.max(shk,18)}if(e.ok){const C=cen(t),a=Math.atan2(B.d.uy,B.d.ux)+R(-1.3,1.3);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(140,380),vy:Math.sin(a)*R(130,330),l:R(.25,.5),c:Math.random()<.5?'#fb7185':'#fff',s:R(3,5),sh:'v',r:a,g:1})}}},
 esuelo(e){const o=e.o;if(o.dead)return;const k=suave(e.t/.3)*clamp01((CORTA+.2-e.t)/.25);if(k>0){cx.save();cx.globalAlpha=.36*k;cx.fillStyle='#1a0414';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();aura(o.x,o.y+6,78*k,34*k,'#9f1239',.75);for(let i=0;i<2;i++)hexaS(o.x,o.y+6,(34+i*22)*k,T*(i?-1.4:1.8),'#fb7185',k)}if(e.ap&&e.t<CORTA+.15){cx.save();cx.lineCap='round';cx.globalAlpha=.5*clamp01((CORTA+.15-e.t)/.15);cx.strokeStyle='#881337';cx.lineWidth=30;cx.beginPath();cx.moveTo(o.x,o.y+8);cx.lineTo(e.ap.x,e.ap.y+8);cx.stroke();cx.restore()}},
 edraw(e){const o=e.o;if(!e.tg||o.dead)return;const B=boca(e),d=B.d,an=Math.atan2(d.uy,d.ux);
  if(e.t<CARGA){const k=e.t/CARGA;for(let i=0;i<4;i++){const u=clamp01(k*1.5-i*.16);if(u>0&&u<1)hexa(B.x,B.y,lerp(86,14,suave(u)),(i%2?1:-1)*(1-u)*2,i%2?'#f0abfc':'#fb7185',4,Math.sin(u*PI)*1.2)}const r=(6+20*suave(k))*(1+.12*Math.sin(T*34));aura(B.x,B.y,r*2.4,r*2.4,'#be123c',.8);cx.save();cx.fillStyle='#e11d48';cx.strokeStyle='#4c0519';cx.lineWidth=2.5;cx.beginPath();cx.arc(B.x,B.y,r,0,7);cx.fill();cx.stroke();cx.fillStyle='#ffe4e6';cx.beginPath();cx.arc(B.x,B.y,r*.5,0,7);cx.fill();cx.restore();estrella4(B.x,B.y,26+50*k,'#fecdd3',k,T*5);return}
  if(e.t>=CORTA+.2)return;const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.2,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k);rayoCapas(B.x,B.y,X,Y,[[68*f,'rgba(136,19,55,.55)',1],[50*f,'#e11d48',.95],[36*f,'#fda4af',1],[24*f,'#fff1f2',1],[13*f,'#3b0418',1]],1,.08);
  for(let i=0;i<5;i++){const s=(i/5+T*1.9)%1;if(s<k)hexa(lerp(B.x,d.B.x,s),lerp(B.y,d.B.y,s),(28+9*Math.sin(s*PI))*f,an+T*3,i%2?'#f0abfc':'#fecdd3',3.5,f*Math.sin(s*PI)*1.4,.42)}cx.save();cx.strokeStyle='#fecdd3';cx.lineWidth=2.4;cx.lineCap='round';for(let i=0;i<3;i++){cx.globalAlpha=.8*f;cx.beginPath();for(let j=0;j<=18;j++){const s=j/18*k,q=Math.sin(s*16-T*30+i*2.1)*20*f;cx.lineTo(lerp(B.x,d.B.x,s)+d.nx*q,lerp(B.y,d.B.y,s)+d.ny*q)}cx.stroke()}cx.restore();
  aura(B.x,B.y,40*f,40*f,'#e11d48',.7);if(k>=1){hexa(X,Y,(e.ok?54:30)*f*(1+.08*Math.sin(T*50)),T*5,'#fb7185',6,f);estrella4(X,Y,84*f,'#ffe4e6',f,-T*4)}}
};
function hexaS(x,y,r,rot,c,a){cx.save();cx.translate(x,y);cx.scale(1,.42);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=5;cx.lineJoin='round';cx.beginPath();for(let i=0;i<=6;i++)cx.lineTo(Math.cos(i*PI/3)*r,Math.sin(i*PI/3)*r);cx.closePath();cx.stroke();cx.restore()}
})();
