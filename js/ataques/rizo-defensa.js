// Rizo Defensa (defense-curl) — como en los juegos y el anime (Sandshrew, Geodude, Miltank): el Pokémon se hace un ovillo de un brinco, le salen placas redondas como a un armadillo que se cierran con un «¡clac, clac!», y
// la bola gira en el sitio sacando chispas antes de abrirse (sube la Defensa; y como en los juegos, después Rodar y Bola Hielo pegan el doble).
(()=>{
const CIERRA=.44,FIN=.86,DUR=1.4;
CUSTOM['defense-curl']={
 da:FIN,mv:{cu:'defense-curl'},
 fallback:()=>({n:'Rizo Defensa',key:'defense-curl',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{def:1},d:'+1 Defensa'},acc:0,cu:'defense-curl'}),
 visual(m){m.sc={id:'defense-curl',t:0};nuevaFx('defense-curl',m,null,{life:DUR,x:m.x,y:m.y,s:Math.cos(m.a)<0?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<.24?26*Math.sin(t/.24*PI):t<CIERRA?0:t<FIN?4*Math.abs(Math.sin(t*30)):0;m.sqz=t<.24?-.1:t<FIN?.5*suave((t-.2)/.15):.5*clamp01(1-(t-FIN)/.1);const f=t>=FIN+.14||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;for(let i=0;i<4;i++)if(e.t>=.24+i*.05&&(e.n||0)<=i){e.n=i+1;shk=Math.max(shk,4+i);if(!i)humo(e.x,e.y+5,'#d6d3d1',5,14);if(i%2)txt.push({x:e.x+(i>1?24:-24),y:e.y-78,s:'¡Clac!',c:'#fde68a',l:.45,sm:1})}
  if(e.t>CIERRA&&e.t<FIN){for(let i=0;i<2;i++)pt({x:e.x-e.s*R(10,24),y:e.y+R(0,8),vx:-e.s*R(80,220),vy:-R(30,150),gy:420,l:R(.25,.45),c:i?'#fde047':'#fff',s:R(3,4.5),sh:'v'})}if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);flechasStat(o,['def']);destello(C.x,C.y,'#fffbeb',62);onda(C.x,C.y,'#fbbf24',116);luz(o.x,o.y,'#fbbf24',150,.45)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,60*k,27*k,'#78350f',.7);if(e.t>.24){const u=(e.t-.24)/.4;if(u<1)elipse(e.x,e.y+6,18+suave(u)*64,'#fde68a',1-u,7*(1-u)+1,.42)}if(e.ok){const u=(e.t-FIN)/.45;if(u<1)elipse(e.x,e.y+6,20+suave(u)*88,'#fff',1-u,8*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(o.dead)return;const a=e.t<FIN?1:1-(e.t-FIN)/.3,X=e.x,Y=e.y-27-(o.z||0),ex=e.t>FIN?1+suave((e.t-FIN)/.3)*.6:1;if(e.t>.22&&a>0){const g=e.t>CIERRA?(e.t-CIERRA)*24*e.s:0,r=35*ex;cx.save();cx.translate(X,Y);cx.rotate(g);cx.globalAlpha=a;cx.lineJoin='round';for(let i=0;i<7;i++){const k=clamp01((e.t-.22-i*.03)/.06);if(k<=0)continue;const b=-PI/2+(i-3)*.9*k;cx.save();cx.rotate(b);cx.fillStyle=i%2?'#f59e0b':'#fbbf24';cx.strokeStyle='#451a03';cx.lineWidth=2.8;cx.beginPath();cx.arc(0,0,r,-.52,.52);cx.lineTo(r*.3,r*.16);cx.lineTo(r*.3,-r*.16);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#fef3c7';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r-6,-.36,.1);cx.stroke();cx.restore()}cx.fillStyle='#b45309';cx.strokeStyle='#451a03';cx.lineWidth=2.6;cx.beginPath();cx.arc(0,0,r*.3,0,7);cx.fill();cx.stroke();cx.restore();cx.save();cx.globalAlpha=.55*a;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(X-12,Y-19,9,4.4,-.6,0,7);cx.fill();cx.restore();if(e.t>CIERRA&&e.t<FIN){cx.save();cx.lineCap='round';cx.strokeStyle='#fff';for(let i=0;i<3;i++){cx.globalAlpha=.8;cx.lineWidth=3;const b=g+i*2.1;cx.beginPath();cx.arc(X,Y,r+7+i*3,b,b+1);cx.stroke()}cx.restore()}}
  if(e.ok){const u=(e.t-FIN)/.35;if(u<1)estrella4(X,Y-8,74*(1-u*.4),'#fffbeb',1-u,.3)}}
};
})();
