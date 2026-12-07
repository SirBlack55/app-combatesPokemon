// Arenas Ardientes (scorching-sands) — como en los juegos: el Pokémon levanta de un golpe una ola de arena al rojo vivo
// (granos naranjas y amarillos que brillan) que barre hasta el rival y lo envuelve en una nube de arena caliente. Deja en
// el suelo una mancha de arena humeante que se enfría poco a poco.
(()=>{
const CARGA=.22,VIAJE=.4,DUR=1.6;
CUSTOM['scorching-sands']={
 mv:{cu:'scorching-sands'},
 fallback:()=>({n:'Arenas Ardientes',key:'scorching-sands',p:70,cd:3.6,c:1,r:260,u:0,t:'ground',cat:'spe',acc:100,sty:'orb',cu:'scorching-sands'}),
 start(m,tg,p){m.sc={id:'scorching-sands',t:0};nuevaFx('scorching-sands',m,tg,{life:DUR,p,x0:m.x,y0:m.y+4,x1:tg.x,y1:tg.y+4})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<CARGA?.35*s.t/CARGA:0;m.z=s.t>CARGA&&s.t<CARGA+.12?Math.sin((s.t-CARGA)/.12*PI)*8:0;return s.t>=CARGA+.3||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(t&&!t.dead&&e.t<CARGA+VIAJE){e.x1=t.x;e.y1=t.y+4}
  if(e.t>CARGA&&e.t<CARGA+VIAJE){const u=(e.t-CARGA)/VIAJE,x=lerp(e.x0,e.x1,u),y=lerp(e.y0,e.y1,u),an=Math.atan2(e.y1-e.y0,e.x1-e.x0);
   for(let i=0;i<6;i++){const b=an+R(-.7,.7);pt({x:x+R(-14,14),y:y+R(-6,6),vx:Math.cos(b)*R(120,260),vy:Math.sin(b)*R(60,120)-R(60,180),gy:600,l:R(.4,.7),c:['#fb923c','#fde047','#f59e0b','#d6a550'][i%4],s:R(2,4),g:i%2})}
   if(Math.random()<.5)humo(x,y,'#d6a550',1,14)}
  if(e.t>=CARGA+VIAJE&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1;const C=cen(t);imp(C.x,C.y,'ground',1.2);shk=Math.max(shk,8);humo(t.x,t.y,'#f59e0b',8,22)}
   nuevaFx('_arenaCaliente',o,null,{deco:true,life:5,x:e.x1,y:e.y1,sem:R(0,9)})}
  if(e.ok&&e.t<CARGA+VIAJE+.5&&t&&!t.dead){const C=cen(t),a=R(0,7);pt({x:C.x+Math.cos(a)*30,y:C.y+Math.sin(a)*34,vx:-Math.sin(a)*120,vy:Math.cos(a)*60-30,l:.4,c:Math.random()<.5?'#fb923c':'#fde047',s:R(2,3.5),g:1})}},
 esuelo(e){if(e.t<CARGA||e.t>CARGA+VIAJE+.3)return;const u=clamp01((e.t-CARGA)/VIAJE),f=e.t<CARGA+VIAJE?1:1-(e.t-CARGA-VIAJE)/.3,x=lerp(e.x0,e.x1,u),y=lerp(e.y0,e.y1,u);
  cx.save();cx.lineCap='round';cx.globalAlpha=.45*f;cx.strokeStyle='#c2410c';cx.lineWidth=26;cx.beginPath();cx.moveTo(e.x0,e.y0);cx.lineTo(x,y);cx.stroke();cx.restore();aura(x,y,40,18,'#f97316',.6*f)},
 edraw(e){if(e.t<CARGA||e.t>CARGA+VIAJE+.1)return;const u=clamp01((e.t-CARGA)/VIAJE),x=lerp(e.x0,e.x1,u),y=lerp(e.y0,e.y1,u),an=Math.atan2(e.y1-e.y0,e.x1-e.x0);
  // la ola de arena ardiente
  cx.save();cx.translate(x,y);cx.rotate(an);for(let i=0;i<3;i++){const h=50-i*10,w=34-i*6;const G=cx.createLinearGradient(0,-h,0,0);G.addColorStop(0,'rgba(253,224,71,.9)');G.addColorStop(1,'rgba(194,65,12,.85)');cx.fillStyle=G;cx.globalAlpha=1-i*.25;
   cx.beginPath();cx.moveTo(-w-10,0);cx.quadraticCurveTo(-w*.2,-h*1.2,w,-h*.2+Math.sin(T*30+i)*3);cx.quadraticCurveTo(w*.6,0,-w-10,0);cx.closePath();cx.fill()}cx.restore();glow(x,y-16,30,'#fdba74',.6)}
};
// Arena caliente en el suelo (decoración): mancha naranja con brasas que humea y se enfría
CUSTOM['_arenaCaliente']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;e.life=5-e.t;if(e.life>1.5&&Math.random()<.15)pt({x:e.x+R(-20,20),y:e.y+R(-6,6),vx:R(-8,8),vy:-R(20,50),l:.8,c:'rgba(168,162,158,.6)',s:R(4,7)})},
 esuelo(e){const a=Math.min(1,e.t/.2)*clamp01(e.life/1.5),cal=clamp01(1-e.t/3);if(a<=0)return;cx.save();cx.globalAlpha=a*.8;cx.fillStyle='#d6a550';cx.beginPath();cx.ellipse(e.x,e.y,34,14,0,0,7);cx.fill();cx.restore();
  aura(e.x,e.y,36,15,'#ea580c',.7*a*cal);for(let i=0;i<5;i++){const x=e.x+Math.sin(i*2.3+e.sem)*22,y=e.y+Math.cos(i*1.7+e.sem)*7;glow(x,y,4+Math.sin(T*6+i)*1.5,'#fdba74',.8*a*cal)}},edraw(){}};
})();
