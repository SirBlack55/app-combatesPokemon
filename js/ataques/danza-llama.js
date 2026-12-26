// Danza Llama (fiery-dance) — como en los juegos y el anime (Volcarona): el Pokémon se envuelve en alas de fuego y gira en el aire batiéndolas;
// cada vuelta suelta un aro de llamas que persigue al rival, y los aros se cierran sobre él en un remolino ardiente. A veces
// sube el At. Esp. (lo pone el motor).
(()=>{
const BAILA=.6,VUELO=.4,N=4,GOLPE=BAILA*.55+VUELO+.18,DUR=GOLPE+1;
function llama(x,y,h,w,an,a,f){if(a<=0||h<2)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const z=Math.sin(T*24+f)*w*.4;for(const [q,c] of [[1,'#dc2626'],[.74,'#fb923c'],[.44,'#fef08a']]){cx.fillStyle=c;cx.beginPath();cx.moveTo(-w*q,0);cx.quadraticCurveTo(-w*q*1.15,-h*q*.5,z*q,-h*q);cx.quadraticCurveTo(w*q*1.15,-h*q*.5,w*q,0);cx.quadraticCurveTo(0,w*q*.7,-w*q,0);cx.fill()}cx.restore()}
function aro(x,y,r,k,rot,a,h,n){for(let i=0;i<n;i++){const b=i/n*PI*2+rot;llama(x+Math.cos(b)*r,y+Math.sin(b)*r*k,h*(.8+.3*Math.sin(i*2.6)),h*.3,Math.cos(b)*.5,a,i)}}
function ala(x,y,s,q,ab,a){cx.save();cx.translate(x,y);cx.scale(q*s,s);cx.rotate(-ab);cx.globalAlpha=clamp01(a);for(const [z,c] of [[1,'#b91c1c'],[.82,'#ea580c'],[.62,'#fbbf24'],[.36,'#fef9c3']]){cx.fillStyle=c;cx.beginPath();cx.moveTo(2,0);cx.bezierCurveTo(18*z,-58*z,70*z,-66*z,84*z,-34*z);for(let i=0;i<4;i++)cx.quadraticCurveTo((76-i*13)*z,(-20+i*13)*z,(88-i*21+Math.sin(T*22+i)*4)*z,(-10+i*14)*z);cx.quadraticCurveTo(16*z,26*z,2,0);cx.fill()}cx.restore()}
CUSTOM['fiery-dance']={
 mv:{cu:'fiery-dance',r:280,c:1},
 fallback:()=>({n:'Danza Llama',key:'fiery-dance',p:80,cd:3.8,c:1,r:280,u:0,t:'fire',cat:'spe',acc:100,sty:'orb',cu:'fiery-dance',sec:{ss:{spa:1},ps:50}}),
 start(m,tg,p){m.sc={id:'fiery-dance',t:0};nuevaFx('fiery-dance',m,tg,{life:DUR,p,x0:m.x,y0:m.y,x:tg.x,y:tg.y})},
 run(m,dt,s){const t=s.t,tg=m.tg,b=tg?Math.atan2(tg.y-m.y,tg.x-m.x):m.a;if(t<BAILA){m.a=b+suave(t/BAILA)*PI*4;m.z=20*Math.sin(clamp01(t/(BAILA+.1))*PI*.9)}else{m.a=turn(m.a,b,dt*18);m.z=Math.max(0,m.z-dt*90)}const f=t>=BAILA+.2||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.ok&&((o.dead&&e.t<BAILA)||!t||t.dead)){e.life=0;return}if(!o.dead&&e.t<BAILA){e.x0=o.x;e.y0=o.y;for(let i=0;i<2;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*50,y:o.y-30-(o.z||0)+Math.sin(a)*24,vx:-Math.sin(a)*130,vy:Math.cos(a)*50-60,l:R(.3,.6),c:['#fde047','#fb923c','#ef4444'][Math.floor(R(0,3))],s:R(3,6),g:1})}}if(t&&!t.dead){e.x=t.x;e.y=t.y}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.12;shk=Math.max(shk,13);destello(e.x,e.y-34,'#fef3c7',66);onda(e.x,e.y-30,'#fb923c',130);luz(e.x,e.y,'#f97316',210,.8);rastroFuego(o,e.x,e.y+4,e.x,e.y+4,{w:26,dura:4});for(let i=0;i<34;i++){const a=R(0,7);pt({x:e.x+Math.cos(a)*26,y:e.y-R(0,50),vx:-Math.sin(a)*R(80,240),vy:Math.cos(a)*50-R(60,220),l:R(.4,.85),c:['#fde047','#fb923c','#ef4444'][i%3],s:R(4,7.5),g:1})}}},
 esuelo(e){const o=e.o;if(!o.dead&&e.t<BAILA+.2){const k=suave(e.t/.2)*clamp01((BAILA+.2-e.t)/.2);aura(o.x,o.y+6,82*k,36*k,'#7c2d12',.8);elipse(o.x,o.y+6,(46+8*Math.sin(T*14))*k,'#fb923c',.9*k,3.5,.42)}if(e.ok){const d=e.t-GOLPE,a=clamp01((DUR-e.t)/.4);aura(e.x,e.y+7,82,36,'#7c2d12',.8*a);for(let i=0;i<2;i++){const v=clamp01(d/.5-i*.2);if(v>0&&v<1)elipse(e.x,e.y+6,22+suave(v)*100,i?'#fb923c':'#fef3c7',1-v,8*(1-v)+1,.42)}}
  if(!o.dead&&e.t<BAILA+.1){const k=suave(e.t/.15)*clamp01((BAILA+.1-e.t)/.12),y=o.y-(o.z||0)-36,f=.45+.55*Math.abs(Math.cos(e.t/BAILA*PI*4));for(const q of [-1,1])ala(o.x+q*6,y,1*k,q*f,.35*Math.sin(e.t*20)+.1,.95*k)}},
 edraw(e){const o=e.o;for(let i=0;i<N;i++){const t0=.12+i*BAILA*.18,u=(e.t-t0)/VUELO;if(u<0||e.ok)continue;if(u<1){const v=suave(u),x=lerp(e.x0,e.x,v),y=lerp(e.y0-30,e.y-8-i*18,v)-Math.sin(u*PI)*22;aura(x,y,54,30,'#ea580c',.45);aro(x,y,lerp(20,42,Math.sin(clamp01(u*1.1)*PI*.6)),.36,T*9+i,clamp01(u*7),21,9)}else{const c=clamp01((e.t-t0-VUELO)/Math.max(.05,GOLPE-t0-VUELO));aro(e.x,e.y-8-i*18,lerp(42,27,c),.36,T*(9+c*9)+i,1,21,9)}}
  if(!e.ok)return;const d=e.t-GOLPE,u=d/.75;if(u<1){const f=1-u*u;for(let i=0;i<6;i++){const q=i/5,r=(24+q*24)*(1+suave(u)*.7);aro(e.x+Math.sin(T*8+q*4)*5*q,e.y+4-q*112*suave(d/.14)-u*18,r,.34,T*(13-q*4)+i,f*.95,26*(1-u*.4),8)}aura(e.x,e.y-40,66,74,'#ea580c',.5*f)}}
};
})();
