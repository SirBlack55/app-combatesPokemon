// Ayuda (assist) — como en el anime (el Skitty de May): al Pokémon le brilla la pata, la levanta, y a su espalda van apareciendo huellas de luz de todos los colores, una por cada compañero de equipo que le presta su fuerza, «pat, pat, pat»;
// se juntan todas en su zarpa y suelta el ataque de uno de ellos (lo elige el motor entre los del equipo).
(()=>{
const FIN=1.0,DUR=FIN+.45;
const CH=['#f87171','#fbbf24','#4ade80','#38bdf8','#c084fc'];
function huella(x,y,s,g,c,a){if(a<=0||s<.05)return;aura(x,y,30*s,30*s,c,.6*a);cx.save();cx.translate(x,y);cx.rotate(g);cx.scale(s,s);cx.globalAlpha=clamp01(a);for(const [w,q] of [[3,'#1e1b4b'],[0,c],[-3.4,'#fff']]){cx.fillStyle=q;cx.beginPath();cx.moveTo(-11-w,10);cx.quadraticCurveTo(-12-w,-3-w,0,-3-w);cx.quadraticCurveTo(12+w,-3-w,11+w,10);cx.quadraticCurveTo(7,16+w,0,12+w);cx.quadraticCurveTo(-7,16+w,-11-w,10);cx.fill();for(const [X,Y] of [[-14,-7],[-5,-15],[5,-15],[14,-7]]){cx.beginPath();cx.ellipse(X,Y,Math.max(.6,4.6+w),Math.max(.8,6+w),X*.03,0,7);cx.fill()}}cx.restore()}
CUSTOM['assist']={
fin:FIN,mv:{cu:'assist'},
 fallback:()=>({n:'Ayuda',key:'assist',p:0,cd:12.6,c:1,r:260,u:0,t:'normal',cat:'sta',ef:EFX['assist'],acc:0,cu:'assist'}),
 start(m,tg,p){m.sc={id:'assist',t:0,p};nuevaFx('assist',m,null,{life:DUR,x:m.x,y:m.y,sc:m.sc,s:Math.cos(m.a)<0?-1:1,te:campo.te&&campo.te.k})},
 run(m,dt,s){const t=s.t,sg=Math.cos(m.a)<0?-1:1;m.tilt=-sg*.16*suave(t/.2);m.z=7*Math.abs(Math.sin(t*10));if(m.dead||t>=FIN){m.tilt=m.z=m.sqz=0;m.escFx=1;if(!m.dead)llamaYa(m,s.p);return m.sc===s}return false},
 P(e,i){const b=-PI*.5+(i-2)*.62;return[e.x+Math.cos(b)*74,e.y-52+Math.sin(b)*62]},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<FIN&&(o.dead||o.sc!==e.sc)){e.life=Math.min(e.life,.1);e.t=Math.max(e.t,DUR-.1);return}if(e.t<FIN){e.x=o.x;e.y=o.y}for(let i=0;i<5;i++)if(e.t>=.18+i*.1&&(e.n||0)<=i){e.n=i+1;const p=this.P(e,i);destello(p[0],p[1],'#fff',24);onda(p[0],p[1],CH[i],44);txt.push({x:p[0],y:p[1]-24,s:'¡pat!',c:'#fff',l:.3,sm:1})}if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,9);const Y=e.y-84;destello(e.x,Y,'#fff',82);onda(e.x,Y,'#fde047',150);luz(e.x,e.y,'#fde68a',190,.6);txt.push({x:e.x,y:e.y-126,s:'¡Todos a una!',c:'#fef08a',l:.7,sm:1});for(let i=0;i<30;i++){const a=R(0,7);pt({x:e.x,y:Y,vx:Math.cos(a)*R(80,260),vy:Math.sin(a)*R(80,240),l:R(.35,.7),c:CH[i%5],s:R(3,6.5),sh:'s',r:a,g:1})}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,68*k,30*k,'#1e3a8a',.65);for(let i=0;i<5;i++){const u=clamp01((e.t-.18-i*.1)/.2);if(u>0){const b=i/5*PI*2+e.t*1.6;huella(e.x+Math.cos(b)*62,e.y+8+Math.sin(b)*25,.55*u,b+PI/2,CH[i],k*.85)}}},
 edraw(e){const o=e.o,q=suave((e.t-.74)/.24);if(!e.ok){if(o.dead)return;for(let i=0;i<5;i++){const t0=.18+i*.1;if(e.t<t0)continue;const p=this.P(e,i),d=e.t-t0,z=d<.12?lerp(2.1,1.15,d/.12):1.15;huella(lerp(p[0],e.x,q*q),lerp(p[1],e.y-84-(o.z||0),q*q),z*(1-q*.45),(i-2)*.24+Math.sin(T*4+i)*.08,CH[i],clamp01(d/.06));if(q>0&&q<1){cx.save();cx.lineCap='round';cx.globalAlpha=.6;cx.strokeStyle=CH[i];cx.lineWidth=7;cx.beginPath();cx.moveTo(...p);cx.lineTo(lerp(p[0],e.x,q*q),lerp(p[1],e.y-84,q*q));cx.stroke();cx.restore()}}huella(e.x,e.y-84-(o.z||0),(1.1+q*.8)*suave(e.t/.14)*(1+.06*Math.sin(T*24)),Math.sin(e.t*11)*.2,'#fde68a',1);return}const u=(e.t-FIN)/.4;if(u<1){huella(e.x,e.y-84,1.9+u*2.4,0,'#fde68a',1-u);estrella4(e.x,e.y-84,112*(1-u*.4),'#fff',1-u,.3)}}
};
})();
