// Campo de Niebla (misty-terrain) — como en los juegos y el anime (Tapu Fini, Galar Weezing, Florges): el Pokémon sopla con suavidad y le sale una niebla rosada y lila que rueda por el suelo como una marea, «fuuuuu…», rodeando a todos hasta los tobillos; encima
// flotan burbujas con arcoíris y lucecitas. Mientras dure, jirones de niebla dan vueltas por el campo (debilita lo de Dragón e impide los estados: lo pone el motor cuando lo cubre todo). La niebla que se queda sale también con Nebulogénesis.
(()=>{
const CXX=()=>(LIM.x0+LIM.x1)/2,CYY=()=>(LIM.y0+LIM.y1)/2+8,WW=()=>(LIM.x1-LIM.x0)/2+46,HH=()=>(LIM.y1-LIM.y0)/2+26;
const FIN=1.05,DUR=1.95,CN=['#fbcfe8','#e9d5ff','#f5d0fe','#ddd6fe'];
function nube(x,y,r,i,a){if(a<=0||r<2)return;cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle=CN[i%4];for(const [dx,dy,q] of [[-.8,.1,.62],[0,-.14,.86],[.82,.08,.66],[.3,.2,.6]]){cx.beginPath();cx.ellipse(x+dx*r,y+dy*r*.6,r*q,r*q*.52,0,0,7);cx.fill()}cx.restore()}
function burb(x,y,r,a){if(a<=0)return;cx.save();cx.globalAlpha=.9*clamp01(a);cx.fillStyle='rgba(255,255,255,.25)';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.lineWidth=2.4;['#f472b6','#fde047','#7dd3fc','#c084fc'].forEach((c,i)=>{cx.strokeStyle=c;cx.beginPath();cx.arc(x,y,r,i*PI/2+T,i*PI/2+T+PI/2);cx.stroke()});cx.fillStyle='#fff';cx.beginPath();cx.ellipse(x-r*.35,y-r*.4,r*.28,r*.16,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['misty-terrain']={
da:FIN,mv:{cu:'misty-terrain'},
 fallback:()=>({n:'Campo de Niebla',key:'misty-terrain',p:0,cd:12.6,c:1,r:999,u:0,t:'fairy',cat:'sta',ef:EFX['misty-terrain'],acc:0,cu:'misty-terrain'}),
 visual(m){m.sc={id:'misty-terrain',t:0};nuevaFx('misty-terrain',m,null,{life:DUR,x:m.x,y:m.y,G:Array.from({length:46},(_,i)=>({x:R(LIM.x0-80,LIM.x1+80),y:R(LIM.y0-10,LIM.y1+50),r:R(38,64),i,f:R(0,7)})),B:Array.from({length:12},()=>({x:R(LIM.x0,LIM.x1),y:R(LIM.y0,LIM.y1),r:R(7,14),d:R(.4,1),v:R(24,54)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<.2?-.14*suave(t/.2):t<.7?.1:0;m.a+=t>.2&&t<.75?dt*11.4:0;const f=t>=FIN||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<FIN){e.life=Math.min(e.life,.15);return}if(!o.dead&&e.t<.25){e.x=o.x;e.y=o.y}if(e.t>=.22&&!e.a1){e.a1=1;onda(e.x,e.y+4,'#f9a8d4',330);txt.push({x:e.x,y:e.y-104,s:'fuuuuu…',c:'#fce7f3',l:.8,sm:1})}if(e.a1&&Math.random()<.6)pt({x:R(LIM.x0,LIM.x1),y:R(LIM.y0,LIM.y1),vx:R(-12,12),vy:-R(12,46),l:R(.7,1.1),c:Math.random()<.5?'#fff':'#f9a8d4',s:R(3,6),sh:'s'});if(e.t>=FIN&&!e.ok){e.ok=1;for(const m of mons)if(!m.dead)onda(m.x,m.y-20,'#f9a8d4',90)}},
 esuelo(e){const k=clamp01((DUR-e.t)/.6),v=clamp01((e.t-.22)/.7),r=720*suave(v);if(v<=0)return;cx.save();cx.beginPath();cx.ellipse(e.x,e.y+6,r,r*.62,0,0,7);cx.clip();cx.globalAlpha=.3*k;cx.fillStyle='#f5d0fe';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();for(const g of e.G){const d=Math.hypot(g.x-e.x,(g.y-e.y)/.62),q=clamp01((r-d)/150);if(q>0)nube(g.x+Math.sin(T*.9+g.f)*16,g.y,g.r*q,g.i,.34*k)}},
 edraw(e){const k=clamp01((DUR-e.t)/.5),v=clamp01((e.t-.22)/.7),r=720*suave(v);for(let i=0;i<mons.length;i++){const m=mons[i];if(m.dead)continue;const q=clamp01((r-Math.hypot(m.x-e.x,(m.y-e.y)/.62))/90);for(let j=0;j<3;j++)nube(m.x+(j-1)*30+Math.sin(T*1.3+j*2)*7,m.y+11+(j%2)*4,25*q,j+i,.55*k)}for(const b of e.B){const u=e.t-b.d;if(u>0)burb(b.x+Math.sin(u*4+b.x)*7,b.y-u*b.v,b.r*clamp01(u*6),k)}}
};
// Los jirones que se quedan dando vueltas (decoración). Mira campo.te. Los crea efectos-ataques.js, venga de donde venga el campo.
CUSTOM['_te_mist']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;if(!(campo.te&&campo.te.k==='mist')&&!e.adios)e.adios=.6;if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9;if(Math.random()<.05)pt({x:R(LIM.x0,LIM.x1),y:R(LIM.y0,LIM.y1),vx:R(-8,8),vy:-R(10,30),l:1.1,c:'#fbcfe8',s:4,sh:'s'})},
 esuelo(e){const a=(e.adios?clamp01(e.adios/.6):1)*clamp01(e.t/.5);cx.save();cx.globalAlpha=.12*a;cx.fillStyle='#f5d0fe';cx.beginPath();cx.ellipse(CXX(),CYY(),WW()+20,HH()+20,0,0,7);cx.fill();cx.restore();for(let i=0;i<18;i++){const b=i/18*PI*2+T*.11*(i%2?1:-1)*.8,q=i%3?1:.6;nube(CXX()+Math.cos(b)*WW()*q,CYY()+Math.sin(b)*HH()*q+6,(40+i%4*7)*a,i,(q<1?.22:.34)*a)}},
 edraw(){}
};
})();
