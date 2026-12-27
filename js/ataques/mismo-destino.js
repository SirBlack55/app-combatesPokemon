// Mismo Destino (destiny-bond) — como en los juegos y el anime (Gengar, Wobbuffet): los ojos del Pokémon brillan, su sombra se alarga por el
// suelo hasta el rival y lo ata con una cadena fantasmal. Mientras dura, el lazo se ve en el suelo; si lo derrotan, la sombra tira del
// rival y se lo lleva (lo pone el motor).
(()=>{
const LLEGA=.8,DUR=1.35;
function cadena(x0,y0,x1,y1,k,a,vib){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,n=Math.max(3,Math.round(L/13)),an=Math.atan2(dy,dx);cx.save();cx.globalAlpha=clamp01(a);for(let i=0;i<n;i++){const u=(i+.5)/n;if(u>k)break;const q=Math.sin(u*PI)*Math.sin(u*9+T*vib)*5;cx.save();cx.translate(x0+dx*u-dy/L*q,y0+dy*u+dx/L*q);cx.rotate(an);for(const [w,c] of [[5.4,'#2e1065'],[2.4,i%2?'#c084fc':'#e9d5ff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();if(i%2)cx.ellipse(0,0,8,4.6,0,0,7);else{cx.moveTo(-7,0);cx.lineTo(7,0)}cx.stroke()}cx.restore()}cx.restore()}
CUSTOM['destiny-bond']={
 mv:{cu:'destiny-bond'},
 fallback:()=>({n:'Mismo Destino',key:'destiny-bond',p:0,cd:12.6,c:1,r:999,u:0,t:'ghost',cat:'sta',ef:{v:'dbond',yo:1,d:'Si le derrotan en 3 s, se lleva al rival'},acc:0,cu:'destiny-bond'}),
 visual(m,tg){const t=m.tg||tg;m.sc={id:'destiny-bond',t:0};nuevaFx('destiny-bond',m,t===m?null:t,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=t<LLEGA?7*suave(t/.3):7*clamp01(1-(t-LLEGA)/.15);const f=t>=LLEGA+.16||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.la){e.la=1;nuevaFx('_lazo',o,t,{deco:true,life:9,tr:0})}if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t<LLEGA){const a=R(0,7);pt({x:e.x+Math.cos(a)*30,y:e.y+4+Math.sin(a)*12,vx:0,vy:-R(40,130),l:.5,c:Math.random()<.5?'#a855f7':'#4c1d95',s:R(3,6)})}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;if(t&&!t.dead){const C=cen(t);shk=Math.max(shk,7);onda(C.x,C.y,'#a855f7',100);destello(C.x,C.y,'#e9d5ff',46);txt.push({x:t.x,y:t.y-70,s:'¡Atados!',c:'#d8b4fe',l:.8,sm:1})}}},
 esuelo(e){const k=clamp01(e.t/.25)*clamp01((DUR-e.t)/.3);cx.save();cx.globalAlpha=.42*k;cx.fillStyle='#12041f';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();aura(e.x,e.y+6,72*k,32*k,'#3b0764',.8)},
 edraw(e){const o=e.o;if(o.dead)return;const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.3),b=Math.sin(clamp01(e.t/LLEGA)*PI),y=e.y-52-(o.z||0);copiaSprite(o,o.x,o.y,.6*k,'brightness(.35) sepia(1) hue-rotate(220deg) saturate(3)');cx.save();cx.lineJoin='round';for(const s of [-1,1]){cx.save();cx.translate(e.x+s*12,y);cx.scale(s,1);cx.globalAlpha=k;cx.fillStyle='#f43f5e';cx.strokeStyle='#2e1065';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(-8,1);cx.quadraticCurveTo(0,-4,10,-9-3*b);cx.quadraticCurveTo(9,6,-1,6);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff1f2';cx.beginPath();cx.arc(1,1,2,0,7);cx.fill();cx.restore()}cx.restore();
  // fuegos fatuos que dan vueltas
  for(let i=0;i<4;i++){const q=i*PI/2+T*3,x=e.x+Math.cos(q)*50,yy=e.y-34+Math.sin(q)*20;aura(x,yy,15*k,18*k,'#7e22ce',.8);aura(x,yy-2,8*k,10*k,'#e9d5ff',.95)}}
};
// El lazo del suelo: dura lo que dure el estado (deco: no cuenta como ataque en curso)
CUSTOM['_lazo']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(e.fin!=null){e.fin-=dt;e.life=Math.max(0,e.fin);return}e.life=9;if(!e.tg||e.tg===o){e.life=e.t<3?9:0;return}if(!o.dead){e.x=o.x;e.y=o.y;if(o.tg&&!o.tg.dead)e.tg=o.tg}const t=e.tg;e.x1=t.x;e.y1=t.y;
  if(o.dead){e.fin=.75;e.tira=1;shk=Math.max(shk,14);destello(e.x1,e.y1-34,'#e9d5ff',72);onda(e.x1,e.y1-30,'#7e22ce',140);for(let i=0;i<30;i++){const a=R(0,7);pt({x:e.x1,y:e.y1-30,vx:Math.cos(a)*R(50,230),vy:Math.sin(a)*R(50,200)-40,l:R(.5,.9),c:['#a855f7','#4c1d95','#e9d5ff'][i%3],s:R(3,7)})}return}
  if(e.t>.3&&!(o.vol&&o.vol.dbond))e.fin=.3},
 esuelo(e){if(e.x1==null)return;const a=e.fin!=null?clamp01(e.fin/.3):1,k=suave((e.t-.15)/.6);cx.save();cx.lineCap='round';for(const [w,c,al] of [[24,'#12041f',.7],[13,'#4c1d95',.7]]){cx.globalAlpha=al*a;cx.strokeStyle=c;cx.lineWidth=w*(1+.12*Math.sin(T*6));cx.beginPath();for(let i=0;i<=14;i++){const u=i/14*k;cx.lineTo(lerp(e.x,e.x1,u)+Math.sin(u*9+T*4)*5*Math.sin(u*PI),lerp(e.y,e.y1,u)+6+Math.cos(u*8+T*3)*3*Math.sin(u*PI))}cx.stroke()}cx.restore();cadena(e.x,e.y+5,e.x1,e.y1+5,k,a,e.tira?60:3);if(k>=1)aura(e.x1,e.y1+6,48,21,'#3b0764',.75*a)},
 edraw(e){if(e.x1==null||e.t<.75)return;const a=(e.fin!=null?clamp01(e.fin/.3):1)*clamp01((e.t-.75)/.15),t=e.tg;cx.save();for(let i=0;i<2;i++)for(const [w,c] of [[5.4,'#2e1065'],[2.6,'#c084fc']]){cx.globalAlpha=a*.95;cx.strokeStyle=c;cx.lineWidth=w;cx.setLineDash([9,4]);cx.lineDashOffset=-T*24*(i?1:-1);cx.beginPath();cx.ellipse(e.x1,e.y1-20-i*24-(t.z||0),28,9,(i?.22:-.22),0,PI);cx.stroke()}cx.restore();if(e.tira){const u=1-e.fin/.75;cx.save();cx.translate(e.x1,e.y1+8);cx.globalAlpha=1-u*u;cx.lineJoin='round';cx.fillStyle='#4c1d95';cx.strokeStyle='#12041f';cx.lineWidth=3;for(const s of [-1,1]){cx.save();cx.scale(s,1);cx.beginPath();const h=100*Math.sin(clamp01(u*1.6)*PI*.6);cx.moveTo(8,0);cx.quadraticCurveTo(52,-h*.5,40,-h);cx.lineTo(27,-h*.86);cx.lineTo(20,-h*1.04);cx.lineTo(12,-h*.8);cx.quadraticCurveTo(30,-h*.4,-4,0);cx.closePath();cx.fill();cx.stroke();cx.restore()}cx.restore()}}};
})();
