// Rayo Infinito (eternabeam) — como en Espada y Escudo (Eternatus): el cielo se tiñe de rojo oscuro, la energía del campo
// entero se arrastra hasta el Pokémon y se comprime en un núcleo negro que late; tras un instante de silencio lo suelta
// todo en un rayo monstruoso, magenta con el corazón negro, envuelto en anillos y descargas, que revienta detrás del
// rival. No persigue al rival. Choca como rayo.
(()=>{
const CARGA=1,LLEGA=.07,CORTA=2,DUR=2.75;
function boca(e){const d=dirA(e.o,refRayo(e));return{x:d.A.x+d.ux*34,y:d.A.y+d.uy*20-4,d}}
CUSTOM['eternabeam']={
 mv:{cu:'eternabeam',r:320,p:160,c:1},
 choque:{fija:CARGA+LLEGA+.01},
 fallback:()=>({n:'Rayo Infinito',key:'eternabeam',p:160,cd:8.4,c:1,r:320,u:0,t:'dragon',cat:'spe',acc:90,sty:'beam',cu:'eternabeam'}),
 start(m,tg,p){m.sc={id:'eternabeam',t:0};nuevaFx('eternabeam',m,tg,{life:DUR,p,an:Array.from({length:10},(_,i)=>i/10)})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg&&t<CARGA)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<CARGA?-.12*t/CARGA:t<CORTA?.14+.04*Math.sin(t*70):0;if(t<CARGA)m.x+=Math.sin(t*80)*.6*t;else if(t<CORTA)m.x-=Math.cos(m.a)*16*dt;return t>=CORTA+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(e.t>=CARGA)fijaRayo(e,80);const B=boca(e);e.rayo=e.t>CARGA&&e.t<CORTA;
  if(e.t<CARGA){const k=e.t/CARGA;if(k<.88)for(let i=0;i<3;i++){const a=R(0,7),r=R(80,190);pt({x:B.x+Math.cos(a)*r,y:B.y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*2.6-Math.sin(a)*90,vy:(-Math.sin(a)*r*2.6+Math.cos(a)*90)*.7,l:.38,c:['#f0abfc','#e11d48','#7e22ce'][i],s:R(3,5),g:i<2?1:0})}shk=Math.max(shk,k*3);return}
  if(!e.sal){e.sal=1;shk=Math.max(shk,16);destello(B.x,B.y,'#fdf4ff',120);onda(B.x,B.y,'#e11d48',150)}
  if(e.t<CORTA){shk=Math.max(shk,8);const k=clamp01((e.t-CARGA)/LLEGA);if(!e.ok&&rayoToca(e,B,k,t,52)){e.ok=1;golpe(t,o,e.p);t.flash=.18;const C=cen(t);imp(C.x,C.y,'dragon',2);shk=Math.max(shk,20)}
   if(e.ok&&!t.dead){const C=cen(t);if(rayoToca(e,B,k,t,60)){t.x+=Math.sin(T*100)*1.6;if(Math.floor(T*16)%2)t.flash=.03}for(let i=0;i<2;i++){const a=Math.atan2(B.d.uy,B.d.ux)+R(-1.3,1.3);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(200,480),vy:Math.sin(a)*R(200,480),l:.4,c:i?'#f0abfc':'#fb7185',s:R(3,5),sh:'v',g:1})}}
   if(e.t>CORTA-.12&&!e.bo){e.bo=1;const F=cen(e.ap);e.F={x:F.x,y:F.y,T0:T};shk=Math.max(shk,18);luz(F.x,F.y+34,'#e11d48',260,.8);escombros(F.x,F.y+34,'#3b0764',14,360)}}},
 esuelo(e){if(e.t<CARGA||!e.ap)return;const f=clamp01((e.t-CARGA)/.2)*clamp01((DUR-e.t)/.7),A=e.o,b=refRayo(e),dx=b.x-A.x,dy=b.y-A.y,L=Math.hypot(dx,dy)||1;cx.save();cx.lineCap='round';cx.globalAlpha=.6*f;cx.strokeStyle='#1a0412';cx.lineWidth=40;cx.beginPath();cx.moveTo(A.x+dx/L*30,A.y+6+dy/L*14);cx.lineTo(b.x,b.y+6);cx.stroke();cx.globalAlpha=.55*f;cx.strokeStyle='#be123c';cx.lineWidth=20;cx.stroke();cx.restore()},
 edraw(e){const o=e.o,t=e.tg;if(!t||o.dead)return;const B=boca(e),d=B.d;
  const v=e.t<CARGA?suave(e.t/.5)*.66:clamp01((DUR-e.t)/.6)*.66;cx.save();cx.globalAlpha=v;const G=cx.createLinearGradient(0,0,0,AH);G.addColorStop(0,'#4a0418');G.addColorStop(1,'#1a0320');cx.fillStyle=G;cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();
  copiaSprite(o,o.x,o.y,1);if(!t.dead&&t.t&&!t.hide)copiaSprite(t,t.x,t.y,t.invA==null?1:t.invA);
  if(e.t<CARGA){const k=e.t/CARGA,c=k>.88?1-(k-.88)/.12*.55:1,r=30*suave(k)*c;aura(B.x,B.y,r*2.6,r*2.6,'#be123c',.6);aura(B.x,B.y,r*1.7,r*1.7,'#e879f9',.7);
   cx.save();cx.lineCap='round';for(let i=0;i<4;i++){cx.save();cx.translate(B.x,B.y);cx.rotate(T*(2+i)*(i%2?1:-1));cx.scale(1,.42);cx.globalAlpha=.9*k;cx.strokeStyle=i%2?'#fda4af':'#f0abfc';cx.lineWidth=2.6;cx.beginPath();cx.arc(0,0,r*(1.5+i*.35),0,4.2);cx.stroke();cx.restore()}
   cx.fillStyle='#0b0209';cx.strokeStyle='#fdf4ff';cx.lineWidth=2.5;cx.beginPath();cx.arc(B.x,B.y,r*(.78+.07*Math.sin(T*26)),0,7);cx.fill();cx.stroke();cx.restore();
   if(k>.35)for(let i=0;i<2;i++){const an=R(0,7);relampago(B.x,B.y,B.x+Math.cos(an)*r*2.8,B.y+Math.sin(an)*r*2.2,{n:5,amp:10,w:1.8,c:'#fb7185'})}if(k>.88)estrella4(B.x,B.y,90*(k-.88)/.12,'#fff',1,T*3);return}
  if(e.t<CORTA+.3){const k=clamp01((e.t-CARGA)/LLEGA),f=e.t<CORTA?1:1-(e.t-CORTA)/.3,X=lerp(B.x,d.B.x,k),Y=lerp(B.y,d.B.y,k),w=f*(1+.5*clamp01(1-(e.t-CARGA)/.18));
   rayoCapas(B.x,B.y,X,Y,[[104*w,'#4c0519',.5],[80*w,'#be123c',.85],[60*w,'#d946ef',.9],[42*w,'#fdf4ff',1],[24*w,'#0b0209',1]],f,.05);
   // hélices y descargas
   cx.save();cx.lineCap='round';for(let j=0;j<2;j++){cx.globalAlpha=.95*f;cx.strokeStyle=j?'#fb7185':'#f5d0fe';cx.lineWidth=3.4;cx.beginPath();const n=34;for(let i=0;i<=n;i++){const s=i/n,q=Math.sin(s*15-T*34+j*PI)*44*w*Math.min(1,s*6);cx.lineTo(lerp(B.x,X,s)+d.nx*q,lerp(B.y,Y,s)+d.ny*q)}cx.stroke()}
   for(const q of e.an){const s=(q+T*1.7)%1;if(s>k)continue;cx.save();cx.translate(lerp(B.x,d.B.x,s),lerp(B.y,d.B.y,s));cx.rotate(Math.atan2(d.uy,d.ux));cx.globalAlpha=.75*f*(1-s*.4);cx.strokeStyle='#fecdd3';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(0,0,13,(50+s*16)*w,0,0,7);cx.stroke();cx.restore()}cx.restore();
   relampago(B.x,B.y,X,Y,{n:12,amp:50,w:2,c:'#f43f5e',a:.9*f,ramas:2});aura(B.x,B.y,60*w,60*w,'#e11d48',.7*f);glow(B.x,B.y,48*w,'#f5d0fe',.95*f)}
  if(e.F){const u=(T-e.F.T0)/.7;if(u<1){const r=150*suave(u*2.4);aura(e.F.x,e.F.y,r*1.15,r,'#9f1239',.8*(1-u));aura(e.F.x,e.F.y,r*.8,r*.7,'#e879f9',.8*(1-u));cx.save();cx.globalAlpha=1-u;cx.fillStyle='#0b0209';cx.beginPath();cx.arc(e.F.x,e.F.y,r*.34*(1-u),0,7);cx.fill();cx.restore();elipse(e.F.x,e.F.y,r,'#fecdd3',1-u,9*(1-u)+1,.75);estrella4(e.F.x,e.F.y,130*(1-u*.4),'#fdf4ff',1-u,u)}}}
};
})();
