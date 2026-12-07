// Afilagarras (hone-claws): el Pokémon se afila las garras rasgando el aire dos veces; quedan tres zarpazos oscuros con
// borde brillante y saltan chispas como de piedra de afilar. Al final las garras centellean y suben el Ataque y la Precisión.
(()=>{
const DUR=1.35,TAJOS=[.1,.38];
function zarpazo(x,y,ang,len,u,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(ang);cx.lineCap='round';
 for(let i=-1;i<=1;i++){const o=i*15,l=len*(1-Math.abs(i)*.12),p=clamp01(u);
  cx.beginPath();cx.moveTo(-l/2,o);cx.quadraticCurveTo(0,o-10,-l/2+l*p,o+(p-.5)*4);
  for(const [lw,c,al] of [[15,'#2e1a47',.55],[8,'#7e57c2',.95],[3,'#fff',1]]){cx.globalAlpha=a*al;cx.strokeStyle=c;cx.lineWidth=lw;cx.stroke()}}
 cx.restore()}
CUSTOM['hone-claws']={
 mv:{cu:'hone-claws',est:'utilidad'},
 fallback:()=>({n:'Afilagarras',key:'hone-claws',p:0,cd:12.6,c:1,r:999,u:0,t:'dark',cat:'sta',ef:{s:{atk:1,acc:1},d:'+1 Ataque, +1 Precisión'},acc:0,cu:'hone-claws'}),
 visual(m){m.sc={id:'hone-claws',t:0};nuevaFx('hone-claws',m,null,{life:DUR,n:0,dir:Math.cos(m.a)>=0?1:-1})},
 start(){},run(m,dt,s){let q=0;for(const p of TAJOS){const d=s.t-p;if(d>-.08&&d<.12)q=.3}m.sqz=q;m.tilt=0;return s.t>=.85||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.n<TAJOS.length&&e.t>=TAJOS[e.n]+.08){const k=e.n++,x=C.x+e.dir*36,y=C.y-4+k*8;shk=Math.max(shk,3);
   for(let i=0;i<14;i++){const a=R(-.9,.9)+(e.dir>0?0:PI);pt({x:x+e.dir*18,y:y+R(-14,14),vx:Math.cos(a)*R(150,320),vy:Math.sin(a)*R(150,320)-80,gy:700,l:R(.3,.55),c:i%3?'#fde68a':'#fff',s:R(1.5,2.5),g:1,sh:'v'})}}
  if(e.t>=.72&&!e.fl){e.fl=1;flechasStat(o,['atk','acc'])}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.2)*PI);glow(o.x,o.y+2,54,'#7c3aed',a*.35);elipse(o.x,o.y+4,40,'#9a7ac0',a*.5,2)},
 edraw(e){const o=e.o,C=cen(o);
  TAJOS.forEach((p,k)=>{const u=(e.t-p)/.12,f=1-clamp01((e.t-p-.15)/.45);if(u>0&&f>0)zarpazo(C.x+e.dir*46,C.y-6+k*10,(k?-.55:.55)*e.dir+(e.dir<0?PI:0),84,u,f)});
  if(e.t>.62){const u=(e.t-.62)/.5;if(u<1)for(let i=0;i<3;i++)estrella4(C.x+e.dir*(16+i*6),C.y+8-i*7,16*(1-u)+4,'#e9d5ff',(1-u)*(u<.15?u/.15:1),u*2+i)}
  glow(C.x,C.y,44,'#6d28d9',.3*Math.sin(clamp01(e.t/1.2)*PI))}
};
})();
