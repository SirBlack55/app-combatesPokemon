// Kinético (kinesis) — como en los juegos y el anime (el movimiento de Kadabra y Alakazam): el Pokémon levanta con la mente una cuchara enorme, la dobla con un «¡ñiiic!» delante de las narices del rival, y a este se le
// tuerce la vista en ondas (baja la Precisión: lo pone el motor al doblarse).
(()=>{
const SUBE=.24,DOBLA=.72,DUR=1.6;
function cuchara(x,y,s,dob,a){if(a<=0||s<.05)return;cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineCap='round';const bx=Math.sin(dob)*40,by=-12-Math.cos(dob)*40;for(const [w,c] of [[13,'#1e293b'],[8,'#cbd5e1'],[2.6,'#fff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(0,46);cx.lineTo(0,6);cx.quadraticCurveTo(0,-14,bx*.8,by*.8);cx.stroke()}cx.translate(bx,by);cx.rotate(dob);for(const [w,c] of [[3,'#1e293b'],[0,'#cbd5e1'],[-4,'#94a3b8']]){cx.fillStyle=c;cx.beginPath();cx.ellipse(0,-14,13+w,19+w,0,0,7);cx.fill()}cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-4,-20,3,7,.3,0,7);cx.fill();cx.restore()}
CUSTOM['kinesis']={
da:DOBLA,mv:{cu:'kinesis',r:320},
 fallback:()=>({n:'Kinético',key:'kinesis',p:0,cd:12.6,c:1,r:320,u:0,t:'psychic',cat:'sta',ef:{o:{acc:-1},d:'Rival: −1 Precisión'},acc:80,cu:'kinesis'}),
 visual(m,tg){m.sc={id:'kinesis',t:0};nuevaFx('kinesis',m,tg,{life:DUR,x:m.x,y:m.y,s:tg.x<m.x?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=6*suave(t/.2)*clamp01((DOBLA+.2-t)/.15);const f=t>=DOBLA+.2||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&!e.ok)){if(t&&e.ti)t.tilt=0;e.life=0;return}if(!o.dead){e.x=o.x;e.y=o.y}e.tx=t.x;e.ty=t.y;if(e.t>=DOBLA-.24&&!e.cr){e.cr=1;txt.push({x:(e.x+t.x)/2,y:(e.y+t.y)/2-126,s:'¡Ñiiic!',c:'#e9d5ff',l:.5,sm:1})}if(e.t>=DOBLA&&!e.ok){e.ok=1;shk=Math.max(shk,7);const X=(e.x+t.x)/2,Y=(e.y+t.y)/2-60;destello(X,Y,'#fff',46);onda(X,Y,'#c084fc',110);onda(t.x,t.y-36,'#c084fc',96);for(let i=0;i<14;i++){const a=R(0,7);pt({x:X,y:Y,vx:Math.cos(a)*R(70,210),vy:Math.sin(a)*R(60,180),l:R(.3,.5),c:i%2?'#e2e8f0':'#c084fc',s:R(3,5),sh:'s',r:a})}}const d=e.t-DOBLA;if(d>0&&d<.7&&!t.sc&&!t.lunge){e.ti=1;t.tilt=.17*Math.sin(d*18)*(1-d/.7)}else if(e.ti){e.ti=0;t.tilt=0}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,60*k,27*k,'#581c87',.7);if(e.tx!=null){sombra((e.x+e.tx)/2,(e.y+e.ty)/2+8,20*k,.35);if(e.ok)aura(e.tx,e.ty+6,54*k,24*k,'#6b21a8',.6)}},
 edraw(e){const o=e.o,t=e.tg;if(e.tx==null)return;const X=(e.x+e.tx)/2,Y=(e.y+e.ty)/2-56,k=suave(e.t/SUBE),C=cen(o),a=clamp01((DOBLA+.42-e.t)/.2),dob=e.t<DOBLA-.24?.05*Math.sin(T*50)*k:lerp(0,e.s*1.65,suave((e.t-DOBLA+.24)/.24));if(!o.dead&&e.t<DOBLA+.1)for(let i=0;i<4;i++){const u=(e.t*2.4+i/4)%1;elipse(lerp(C.x,X,u),lerp(C.y-8,Y,u),8+u*22,'#d8b4fe',Math.sin(u*PI)*k,3.4,1.25)}aura(X,Y-8,54*k,64*k,'#a855f7',.42*a);cuchara(X+Math.sin(T*3)*2,Y+(1-k)*60,1.12*k,dob,a);if(e.t<DOBLA)for(let i=0;i<5;i++){const b=T*3+i*1.257;estrella4(X+Math.cos(b)*34,Y+Math.sin(b)*44,9*k,'#e9d5ff',k,b)}
  if(e.ok&&!t.dead){const d=e.t-DOBLA,q=clamp01((DUR-e.t)/.35);for(const j of [-1,1])copiaSprite(t,t.x+j*(9+5*Math.sin(T*9))*q,t.y,.4*q,j<0?'sepia(1) saturate(5) hue-rotate(130deg)':'sepia(1) saturate(5) hue-rotate(250deg)');for(let i=0;i<3;i++){const u=(d*1.5+i/3)%1;elipse(t.x,t.y-40,12+u*44,'#e9d5ff',(1-u)*q,4,1)}}}
};
})();
