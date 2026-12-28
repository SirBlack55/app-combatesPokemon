// Rizo Algodón (cotton-guard) — como en los juegos y el anime (Altaria, Whimsicott, Wooloo): el Pokémon se sacude y le brotan bolas de algodón por todas partes, «¡puf!, ¡puf!, ¡puf!», cada vez más grandes, hasta quedar hecho una nube con patas; unas
// piedras le caen encima y rebotan, «¡boing!» (sube muchísimo la Defensa: lo pone el motor cuando está bien mullido).
(()=>{
const FIN=1.0,DUR=1.95;
const N=17;
function mota(x,y,r,a){if(r<1||a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);for(const [q,c] of [[1.12,'#64748b'],[1,'#fff']]){cx.fillStyle=c;for(let i=0;i<7;i++){const b=i/7*PI*2;cx.beginPath();cx.arc(Math.cos(b)*r*.55,Math.sin(b)*r*.5,r*(.55+(q-1)),0,7);cx.fill()}}cx.beginPath();cx.arc(0,0,r*.7,0,7);cx.fill();cx.fillStyle='#e0e7ff';cx.beginPath();cx.arc(r*.25,r*.35,r*.36,0,7);cx.fill();cx.restore()}
CUSTOM['cotton-guard']={
da:FIN,mv:{cu:'cotton-guard'},
 fallback:()=>({n:'Rizo Algodón',key:'cotton-guard',p:0,cd:12.6,c:1,r:999,u:0,t:'leaf',cat:'sta',ef:{s:{def:3},d:'+3 Defensa'},acc:0,cu:'cotton-guard'}),
 visual(m){m.sc={id:'cotton-guard',t:0};nuevaFx('cotton-guard',m,null,{life:DUR,x:m.x,y:m.y,s:m.x>AW*.6?-1:1,B:Array.from({length:N},(_,i)=>{const b=i*2.4,q=Math.sqrt((i+.5)/N);return{x:Math.cos(b)*46*q,y:-32+Math.sin(b)*42*q,r:R(15,21),i}}).sort((p,q)=>p.y-q.y)})},
 start(){},
 run(m,dt,s){const t=s.t;m.tilt=t<FIN?.13*Math.sin(t*34)*clamp01((FIN-t)*4):0;m.sqz=t<FIN?.07*Math.sin(t*26):0;const f=t>=FIN+.12||m.dead;if(f)m.tilt=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;for(let i=0;i<4;i++)if(e.t>.14+i*.2&&(e.n||0)<=i){e.n=i+1;const X=e.x+[-40,42,-20,28][i],Y=e.y-[50,62,86,30][i];destello(X,Y,'#fff',30+i*5);txt.push({x:X,y:Y-26,s:'¡puf!',c:'#fff',l:.35,sm:1});for(let j=0;j<6;j++){const a=R(0,7);pt({x:X,y:Y,vx:Math.cos(a)*R(40,130),vy:Math.sin(a)*R(40,110),l:R(.4,.7),c:j%2?'#fff':'#e0e7ff',s:R(5,9)})}}if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);flechasStat(o,['def','def','def']);shk=Math.max(shk,5);destello(C.x,C.y,'#fff',70);onda(C.x,C.y,'#c7d2fe',160);luz(o.x,o.y,'#e0e7ff',180,.5)}for(let i=0;i<3;i++)if(e.t>FIN+.16+i*.13&&(e.b||0)<=i){e.b=i+1;txt.push({x:e.x+[-34,30,0][i],y:e.y-104,s:'¡boing!',c:'#e0e7ff',l:.35,sm:1});e.gb=e.t}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,78*k,34*k,'#475569',.6);if(e.ok){const u=(e.t-FIN)/.5;if(u<1)elipse(e.x,e.y+6,24+suave(u)*92,'#fff',1-u,9*(1-u)+1,.42)}},
 edraw(e){const o=e.o,a=clamp01((DUR-e.t)/.4),Z=(o.z||0),gb=e.gb?.16*Math.exp(-(e.t-e.gb)*9)*Math.cos((e.t-e.gb)*40):0;cx.save();cx.translate(e.x,e.y-Z);cx.rotate(o.tilt||0);cx.scale(1+gb,1-gb);for(const b of e.B){const t0=.12+b.i*.045,k=clamp01((e.t-t0)/.16);if(k<=0)continue;const cara=Math.abs(b.x)<20&&b.y<-30&&b.y>-58;if(cara)continue;const z=k*(1+.5*Math.sin(k*PI))*(e.ok?1+.25*Math.exp(-(e.t-FIN)*8):1);mota(b.x*(.6+.4*k)*1.08,b.y*1.02,b.r*z,a)}cx.restore();if(e.ok)for(let i=0;i<3;i++){const q=(e.t-FIN-.02-i*.13)/.14;if(q<=0||q>3.4)continue;const X=e.x+[-34,30,0][i],y1=e.y-84-Z;if(q<1)roca(X+(1-q)*30,lerp(y1-170,y1,q*q),13,q*6,i,1);else roca(X+(q-1)*[-46,46,20][i],y1-Math.sin(Math.min(1,(q-1)/2.4)*PI)*58+(q-1)*(q-1)*12,13,q*6,i,clamp01((3.4-q)))}for(let i=0;i<5;i++){const u=(e.t*.6+i/5)%1;mota(e.x+Math.sin(i*2.3+u*4)*62,e.y-110+u*100,5,a*Math.sin(u*PI))}}
};
})();
