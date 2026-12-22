// Bálsamo Osado (take-heart) — como en Leyendas: Arceus (Manaphy): el Pokémon cierra los ojos, un latido de agua brota de
// su pecho y lo envuelve un gran corazón de luz y mar que late con él; cada latido barre sus males en una onda, y al
// tercero el corazón estalla en gotas brillantes y sale con más At. Esp. y Def. Esp.
(()=>{
const L=[.38,.72,1.06],FIN=1.2,DUR=1.85;
function corazon(x,y,s,rot){cx.beginPath();cx.moveTo(x,y+s*.95);cx.bezierCurveTo(x-s*1.75,y-s*.15,x-s*.95,y-s*1.35,x,y-s*.48);cx.bezierCurveTo(x+s*.95,y-s*1.35,x+s*1.75,y-s*.15,x,y+s*.95);cx.closePath()}
// pulso del latido: 0-1
const lat=t=>{let k=0;for(const q of L){const d=t-q;if(d>=0)k=Math.max(k,Math.exp(-d*9)*Math.min(1,d/.03+.2))}return k};
CUSTOM['take-heart']={
 mv:{cu:'take-heart'},
 fallback:()=>({n:'Bálsamo Osado',key:'take-heart',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{cur:1,s:{spa:1,spd:1},d:'Cura estados y +1 At. Esp. y Def. Esp.'},acc:0,cu:'take-heart'}),
 visual(m){m.sc={id:'take-heart',t:0};nuevaFx('take-heart',m,null,{life:DUR,b:Array.from({length:12},()=>({x:R(-.8,.8),f:R(0,1),r:R(1.6,3.6)}))})},
 start(){},
 run(m,dt,s){const k=lat(s.t);m.z=6*suave(s.t/.3)*clamp01((FIN+.2-s.t)/.2)+k*3;m.escFx=1+.07*k;const f=s.t>=FIN+.22||m.dead;if(f)m.escFx=1;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  L.forEach((q,i)=>{if(e.t>=q&&!e['l'+i]){e['l'+i]=1;onda(C.x,C.y,i%2?'#f9a8d4':'#38bdf8',70+i*24);luz(o.x,o.y,'#38bdf8',90+i*30,.4);for(let j=0;j<10;j++){const a=j/10*PI*2+i;pt({x:C.x+Math.cos(a)*34,y:C.y+Math.sin(a)*34,vx:Math.cos(a)*120,vy:Math.sin(a)*120-20,l:.5,c:j%2?'#bae6fd':'#fbcfe8',s:R(2.5,4.5),sh:'o'})}if(i<2)for(let j=0;j<5;j++)pt({x:C.x+R(-16,16),y:C.y+R(-16,16),vx:R(-90,90),vy:-R(50,130),l:.6,c:'#475569',s:R(3,5)})}});
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['spa','spd']);shk=Math.max(shk,5);destello(C.x,C.y,'#e0f2fe',56);for(let i=0;i<34;i++){const a=i/34*PI*2,x=16*Math.pow(Math.sin(a),3)/16,y=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;pt({x:C.x+x*48,y:C.y+y*48,vx:x*210,vy:y*210,gy:160,l:R(.55,.95),c:['#38bdf8','#f9a8d4','#fff'][i%3],s:R(3,5.5)})}}},
 esuelo(e){const o=e.o,k=clamp01(e.t/.25)*clamp01((DUR-e.t)/.4);if(k<=0)return;aura(o.x,o.y+6,66*k,27*k,'#0284c8',.55*k);for(let i=0;i<3;i++){const q=(e.t*1.4+i/3)%1;elipse(o.x,o.y+6,12+q*62,'#bae6fd',(1-q)*k,3*(1-q)+1,.42)}},
 edraw(e){const o=e.o;if(o.dead)return;const C=cen(o),k=lat(e.t);if(e.t<FIN){const s=lerp(9,41,suave((e.t-.05)/.4))*(1+.17*k),a=clamp01(e.t/.12),x=C.x,y=C.y+2;
   aura(x,y,s*2,s*1.9,'#0ea5e9',.38*a);cx.save();cx.globalAlpha=.42*a;const g=cx.createLinearGradient(x,y-s*1.2,x,y+s);g.addColorStop(0,'#fbcfe8');g.addColorStop(.45,'#7dd3fc');g.addColorStop(1,'#1d4ed8');corazon(x,y,s);cx.fillStyle=g;cx.fill();
   // el mar de dentro
   corazon(x,y,s);cx.clip();cx.globalAlpha=.55*a;cx.fillStyle='#2563eb';const h=y+s*.95-suave(e.t/FIN)*s*1.75;cx.beginPath();cx.moveTo(x-s*1.4,y+s*1.2);for(let i=0;i<=14;i++)cx.lineTo(x-s*1.4+i/14*s*2.8,h+Math.sin(i*.9+T*8)*3.4);cx.lineTo(x+s*1.4,y+s*1.2);cx.closePath();cx.fill();cx.fillStyle='#fff';for(const b of e.b){const q=(T*.8+b.f)%1,by=y+s-q*s*1.8;if(by<h)continue;cx.globalAlpha=.8*a;cx.beginPath();cx.arc(x+b.x*s*.9,by,b.r,0,7);cx.fill()}cx.restore();
   cx.save();cx.globalAlpha=a;corazon(x,y,s);cx.lineJoin='round';cx.strokeStyle='#1e3a8a';cx.lineWidth=4.4;cx.stroke();cx.strokeStyle='#e0f2fe';cx.lineWidth=2;cx.stroke();cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(x-s*.62,y-s*.55,s*.2,s*.11,-.7,0,7);cx.fill();cx.restore();
   if(k>.1){cx.save();cx.globalAlpha=k*.9;corazon(x,y,s*(1.1+(1-k)*.75));cx.strokeStyle='#f9a8d4';cx.lineWidth=5*k;cx.stroke();cx.restore()}}
  else{const u=(e.t-FIN)/(DUR-FIN);if(u<1){for(let i=0;i<2;i++){cx.save();cx.globalAlpha=(1-u)*.9;corazon(C.x,C.y+2,41*(1+suave(u*1.6)*(.9+i*.5)));cx.strokeStyle=i?'#f9a8d4':'#e0f2fe';cx.lineWidth=7*(1-u)+1;cx.stroke();cx.restore()}for(let i=0;i<5;i++){const an=i/5*PI*2+T;estrella4(C.x+Math.cos(an)*(36+u*26),C.y+Math.sin(an)*(36+u*22),11*(1-u),'#fff',1-u,T*3)}}}}
};
})();
