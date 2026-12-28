// Autosugestión (psych-up) — como en los juegos y el anime (Psyduck, Kecleon): el Pokémon cierra los ojos ante una espiral hipnótica que gira a su espalda y se repite «yo puedo… yo puedo…»; del rival se despega una silueta de luz que
// cruza el campo, se le mete dentro y le deja las mismas flechas de mejora (copia sus cambios de estadísticas: lo pone el motor entonces).
(()=>{
const SALE=.34,FIN=1.08,DUR=1.8;
function espiral(x,y,r,g,C,a,q){if(r<2||a<=0)return;cx.save();cx.translate(x,y);cx.scale(1,q||1);cx.rotate(g);cx.lineCap='round';C.forEach((c,j)=>{cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=r*[.2,.09][j];for(let b=0;b<2;b++){cx.beginPath();for(let i=0;i<=44;i++){const u=i/44,z=u*PI*3.2+b*PI;cx.lineTo(Math.cos(z)*u*r,Math.sin(z)*u*r)}cx.stroke()}});cx.restore()}
CUSTOM['psych-up']={
da:FIN,mv:{cu:'psych-up'},
 fallback:()=>({n:'Autosugestión',key:'psych-up',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:EFX['psych-up'],acc:0,cu:'psych-up'}),
 visual(m,tg){m.sc={id:'psych-up',t:0};nuevaFx('psych-up',m,tg,{life:DUR,x:m.x,y:m.y,tx:tg?tg.x:m.x,ty:tg?tg.y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.tilt=t<FIN?.09*Math.sin(t*7):0;m.sqz=t<FIN?.05*Math.sin(t*14):0;const f=t>=FIN+.12||m.dead;if(f)m.tilt=m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(t&&!t.dead&&e.t<SALE){e.tx=t.x;e.ty=t.y}for(let i=0;i<2;i++)if(e.t>.1+i*.42&&(e.n||0)<=i){e.n=i+1;txt.push({x:e.x+(i?24:-24),y:e.y-100-i*8,s:['yo puedo…','¡yo puedo!'][i],c:'#fef3c7',l:.6,sm:1})}if(e.t>SALE&&!e.sa){e.sa=1;onda(e.tx,e.ty-34,'#fde047',84);destello(e.tx,e.ty-34,'#fff',38)}
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);shk=Math.max(shk,6);destello(C.x,C.y,'#fff',72);onda(C.x,C.y,'#fbbf24',142);luz(o.x,o.y,'#fbbf24',180,.6);txt.push({x:e.x,y:e.y-112,s:'¡PUEDO!',c:'#fde047',l:.8});for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(70,220),vy:Math.sin(a)*R(60,190),l:R(.35,.65),c:['#fde047','#fff','#c084fc'][i%3],s:R(3,6),sh:'s',r:a,g:1})}}},
 esuelo(e){const k=clamp01(e.t/.22)*clamp01((DUR-e.t)/.4),o=e.o;espiral(e.x,e.y+7,74*k,-e.t*6,['#7e22ce','#fde047'],.85*k,.42);if(!o.dead){aura(e.x,e.y-38,62*k,58*k,'#4c1d95',.8);espiral(e.x,e.y-38,56*k*(1+.05*Math.sin(T*12)),e.t*(5+e.t*4),['#a855f7','#fef9c3'],.95*k)}},
 edraw(e){const o=e.o,t=e.tg;if(o.dead)return;if(t&&t!==o&&e.t>SALE&&!e.ok){const u=suave((e.t-SALE)/(FIN-SALE));for(let i=2;i>=0;i--){const v=clamp01(u-i*.075),X=lerp(e.tx,e.x,v),Y=lerp(e.ty,e.y,v)-Math.sin(v*PI)*26;copiaSprite(t,X,Y,[.85,.4,.2][i],'sepia(1) saturate(3) brightness(1.25) hue-rotate(5deg)')}const X=lerp(e.tx,e.x,u),Y=lerp(e.ty,e.y,u)-Math.sin(u*PI)*26-36;aura(X,Y,46,48,'#fde047',.22);if(Math.random()<.6)pt({x:X+R(-16,16),y:Y+R(-24,24),vx:R(-30,30),vy:R(-30,30),l:.4,c:'#fde047',s:R(3,5),sh:'s'})}
  if(e.ok){const d=e.t-FIN,a=clamp01((DUR-e.t)/.3),C=cen(o);copiaSprite(o,o.x,o.y,.5*a,'brightness(1.4) sepia(1) saturate(4)');if(d<.4)estrella4(C.x,C.y,86*(1-d),'#fffbeb',1-d/.4,.3);for(let i=0;i<4;i++){const u=(d*1.5+i/4)%1,X=o.x-33+i*22,Y=o.y-6-u*74;cx.save();cx.translate(X,Y);cx.globalAlpha=a*Math.sin(u*PI);cx.lineJoin='round';cx.fillStyle='#fde047';cx.strokeStyle='#713f12';cx.lineWidth=2.4;cx.beginPath();for(const p of [[0,-12],[10,0],[4,0],[4,11],[-4,11],[-4,0],[-10,0]])cx.lineTo(...p);cx.closePath();cx.fill();cx.stroke();cx.restore()}}}
};
})();
