// Levitón (magnet-rise) — como en los juegos (Magnezone, Klang): dos imanes de herradura giran bajo el Pokémon, sus líneas de fuerza lo levantan del suelo
// entre chispas y se queda flotando. Mientras dure se ven los anillos magnéticos a sus pies (la inmunidad a Tierra la pone el motor).
(()=>{
const DUR=1.55;
function iman(x,y,s,rot,a){if(a<=0||s<.05)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineCap='butt';for(const [w,c] of [[15,'#1e293b'],[10.5,'#dc2626']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-11,-15-(w>12?2:0));cx.lineTo(-11,0);cx.arc(0,0,11,PI,0,true);cx.lineTo(11,-15-(w>12?2:0));cx.stroke()}cx.strokeStyle='#e2e8f0';cx.lineWidth=10.5;for(const q of [-11,11]){cx.beginPath();cx.moveTo(q,-15);cx.lineTo(q,-8);cx.stroke()}cx.restore()}
CUSTOM['magnet-rise']={
 mv:{cu:'magnet-rise'},
 fallback:()=>({n:'Levitón',key:'magnet-rise',p:0,cd:12.6,c:1,r:999,u:0,t:'elec',cat:'sta',ef:{v:'levit',yo:1,d:'Levita 5 s: inmune a Tierra'},acc:0,cu:'magnet-rise'}),
 visual(m){m.sc={id:'magnet-rise',t:0};nuevaFx('magnet-rise',m,null,{life:DUR,x:m.x,y:m.y});if(!ents.some(q=>q.cu==='_leviton'&&q.o===m&&q.life>0))nuevaFx('_leviton',m,null,{deco:true,life:9})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=24*suave(t/.5)*clamp01((1.05-t)/.25)+(t>.4&&t<.8?Math.sin(t*20)*2:0);const f=t>=1.05||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.12);return}e.x=o.x;e.y=o.y;if(Math.random()<.5){const a=R(0,7);pt({x:e.x+Math.cos(a)*44,y:e.y+6+Math.sin(a)*18,vx:0,vy:-R(50,150),l:.4,c:Math.random()<.5?'#fde047':'#93c5fd',s:R(3,4.5),sh:'v',g:1})}if(e.t>=.4&&!e.ok){e.ok=1;shk=Math.max(shk,5);onda(e.x,e.y-10,'#facc15',100);destello(e.x,e.y,'#fefce8',48);luz(e.x,e.y,'#facc15',160,.6)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.35),z=(e.o.z||0);aura(e.x,e.y+6,60*k,27*k,'#1e3a8a',.6);for(let i=0;i<4;i++){const u=(e.t*1.5+i/4)%1;elipse(e.x,e.y+6-u*z*1.2,30+12*Math.sin(u*PI),i%2?'#fde047':'#93c5fd',Math.sin(u*PI)*k,4,.4)}for(const i of [0,1]){const b=T*5+i*PI;if(Math.sin(b)<0)iman(e.x+Math.cos(b)*50,e.y+Math.sin(b)*18,1.05*k,Math.cos(b)*.5,k)}},
 edraw(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.35),o=e.o;for(const i of [0,1]){const b=T*5+i*PI,x=e.x+Math.cos(b)*50,y=e.y+Math.sin(b)*18;if(Math.sin(b)>=0)iman(x,y,1.05*k,Math.cos(b)*.5,k);if(!o.dead&&k>.5&&Math.random()<.6)relampago(x,y-14,o.x+Math.cos(b)*18,o.y-8-(o.z||0),{n:5,amp:8,w:2.2,c:i?'#facc15':'#60a5fa',a:k})}cx.save();for(let i=0;i<3;i++){cx.globalAlpha=.75*k;cx.strokeStyle=i%2?'#fde047':'#93c5fd';cx.lineWidth=2.6;cx.setLineDash([8,6]);cx.lineDashOffset=-T*40;for(const s of [-1,1]){cx.beginPath();cx.ellipse(e.x+s*(20+i*9),e.y-34,17+i*9,44+i*7,0,0,7);cx.stroke()}}cx.restore()}
};
// Los anillos que lo mantienen en el aire mientras dure (decoración)
CUSTOM['_leviton']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(o.dead||(e.t>.3&&!(o.vol&&o.vol.levit)))e.life=0;else e.life=9},
 esuelo(e){const o=e.o,a=clamp01((e.t-1)/.4)*(o.vol&&o.vol.levit?clamp01(o.vol.levit.l/.6):0);if(a<=0||o.hide)return;for(let i=0;i<3;i++){const u=(T*1.1+i/3)%1;elipse(o.x,o.y+10-u*11,24+8*Math.sin(u*PI),i%2?'#fde047':'#93c5fd',Math.sin(u*PI)*a,3.4,.4)}},
 edraw(){}};
})();
