// Sonámbulo (sleep-talk) — como en los juegos: dormido y todo, al Pokémon le sale una nube de sueño en la que se ve a sí mismo
// peleando; murmura, la nube estalla y el ataque que soñaba le sale de verdad. El motor elige el otro ataque y lo lanza con
// su propia animación: esto es solo el sueño, que se dibuja por encima (decoración).
(()=>{
const DUR=1.55,CREC=.3,POP=1.15;
function nube(x,y,s,a){if(s<=.02||a<=0)return;const B=[[0,0,27],[-25,3,18],[25,3,19],[-13,-15,18],[13,-16,20],[-13,14,16],[12,15,17]];cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=clamp01(a);for(const [w,c] of [[3,'#1e1b4b'],[0,'#6d7bd6'],[-4,'#94a3e8']]){cx.fillStyle=c;for(const [X,Y,r] of B){cx.beginPath();cx.arc(X,Y+(w<0?-1.5:0),r+w,0,7);cx.fill()}}cx.restore()}
CUSTOM['sleep-talk']={
 mv:{cu:'sleep-talk'},
 fallback:()=>({n:'Sonámbulo',key:'sleep-talk',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{ll:'sonambulo',d:'Mientras duerme, usa otro de sus ataques al azar'},acc:0,cu:'sleep-talk'}),
 visual(){},start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x+e.sg*44;e.y=C.y-72+Math.sin(T*2.2)*3;e.cx=C.x;e.cy=C.y;
  if(e.t>.35&&e.t<POP&&(e.mu=(e.mu||0)-dt)<=0){e.mu=.32;txt.push({x:C.x-e.sg*26,y:C.y-34-R(0,10),s:['zzz…','ñam…','¡toma!…'][(e.n=(e.n||0)+1)%3],c:'#c7d2fe',l:.6,sm:1})}
  if(e.t>=POP&&!e.pop){e.pop=1;shk=Math.max(shk,4);destello(e.x,e.y,'#eef2ff',46);for(let i=0;i<20;i++){const a=i/20*PI*2;pt({x:e.x+Math.cos(a)*22,y:e.y+Math.sin(a)*18,vx:Math.cos(a)*R(60,190),vy:Math.sin(a)*R(50,150),l:R(.35,.65),c:['#e0e7ff','#fde047',e.col][i%3],s:R(3,6),sh:i%3===1?'s':'c',r:a})}}},
 esuelo(e){const k=suave(e.t/CREC)*clamp01((DUR-e.t)/.3),o=e.o;aura(o.x,o.y+5,52*k,22*k,'#3730a3',.6*k)},
 edraw(e){const o=e.o;if(e.x==null||o.dead)return;if(!e.pop){const s=suave((e.t-.1)/CREC)*(1+.05*Math.sin(T*7))*(e.t>POP-.14?1+(e.t-POP+.14)*2.2:1);for(let i=0;i<3;i++){const u=(i+1)/4,q=suave((e.t-i*.05)/.14),r=(3.4+i*2.3)*q;if(r<.3)continue;const x=lerp(e.cx+e.sg*12,e.x-e.sg*14,u),y=lerp(e.cy-24,e.y+26,u);cx.save();cx.fillStyle='#94a3e8';cx.strokeStyle='#1e1b4b';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.stroke();cx.restore()}
   aura(e.x,e.y,62*s,50*s,'#3730a3',.45);nube(e.x,e.y,s,1);
   // lo que sueña: él mismo dando un golpe
   if(s>.6){const g=(e.t*2.4)%1,av=g<.35?g/.35*11:11*(1-(g-.35)/.65);cx.save();cx.translate(e.x-e.sg*(11-av),e.y+20);cx.scale(.52,.52);copiaSprite(o,0,0,1);cx.restore();if(g>.25&&g<.7){const u=(g-.25)/.45,X=e.x+e.sg*19,Y=e.y-1;cx.save();cx.translate(X,Y);cx.rotate(.3);cx.globalAlpha=1-u*u;for(const [r,c] of [[21,'#1e1b4b'],[18,e.col],[10,'#fef9c3']]){cx.fillStyle=c;cx.beginPath();for(let i=0;i<16;i++){const b=i/16*PI*2,q=r*(.6+u*.6)*(i%2?.5:1);cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill()}cx.restore()}}}
  cx.save();cx.textAlign='center';cx.lineJoin='round';for(let i=0;i<3;i++){const v=e.t*.95-i*.28;if(v<=0||v>=1)continue;cx.font=`900 ${(12+v*14).toFixed(0)}px system-ui`;cx.globalAlpha=Math.sin(v*PI);cx.lineWidth=4;cx.strokeStyle='#312e81';cx.fillStyle='#e0e7ff';const x=e.cx-e.sg*(16+v*22)+Math.sin(v*8)*5,y=e.cy-32-v*50;cx.strokeText('Z',x,y);cx.fillText('Z',x,y)}cx.restore()}
};
// El motor cambia Sonámbulo por el ataque elegido antes de lanzarlo: aquí se añade el sueño por encima (en el laboratorio, siempre)
{const a0=atk;atk=function(m){const p=m&&m.plan,s=p&&p.ef&&p.ef.ll==='sonambulo'&&((m.ail&&m.ail.k==='slp')||(typeof lab!=='undefined'&&lab)),r=a0.apply(this,arguments);
 if(s&&!m.dead){const q=m.last;nuevaFx('sleep-talk',m,null,{deco:true,life:DUR,sg:Math.cos(m.a)<0?-1:1,col:(q&&q.key!=='sleep-talk'&&TCOL[q.t])||'#818cf8'})}return r}}
})();
