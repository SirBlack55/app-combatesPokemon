// Octopresa (octolock) — como en los juegos y el anime (Grapploct): el Pokémon hace crujir los nudillos, «crac, crac»; alrededor del rival salen del suelo ocho tentáculos rosas con ventosas que bailan un momento, «blop, blop», y se cierran sobre él uno a uno hasta hacerle
// una llave de lucha con nudo y todo, «¡¡ÑIIIC!!» (no lo sueltan: cada segundo le bajan la Defensa y la Def. Esp.; lo pone el motor. Mientras dure, dos tentáculos se le quedan enroscados).
(()=>{
const DA=0.98,DUR=2.0;
const SALE=.24,CT=['#500724','#db2777','#f9a8d4'];
// tentáculo por una curva de puntos, con ventosas
function tent(P,W,a){if(a<=0||P.length<2)return;cx.save();cx.lineCap=cx.lineJoin='round';cx.globalAlpha=clamp01(a);const n=P.length-1;for(const [q,c,o] of [[1.4,CT[0],0],[1,CT[1],0],[.35,CT[2],-.22]]){cx.strokeStyle=c;for(let i=0;i<n;i++){const w=W*(1-i/n*.72);cx.lineWidth=w*q;cx.beginPath();cx.moveTo(P[i][0]+w*o,P[i][1]+w*o);cx.lineTo(P[i+1][0]+w*o,P[i+1][1]+w*o);cx.stroke()}}cx.fillStyle='#fce7f3';cx.strokeStyle=CT[0];cx.lineWidth=1.6;for(let i=1;i<n;i+=2){const w=W*(1-i/n*.72)*.26;cx.beginPath();cx.arc(P[i][0]+w,P[i][1]+w,Math.max(1.4,w),0,7);cx.fill();cx.stroke()}cx.restore()}
function aros(t,k,a){const Z=t.z||0;for(let j=0;j<2;j++){const P=[];for(let i=0;i<=14;i++){const b=(j?PI:0)+i/14*PI*1.15;P.push([t.x+Math.cos(b)*(27+Math.sin(T*5+j)*1.5)*k,t.y-Z-18-j*20+Math.sin(b)*9+(i/14)*(j?-7:7)])}tent(P,11,a)}}
CUSTOM['octolock']={
da:DA,mv:{cu:'octolock',r:320},
 fallback:()=>({n:'Octopresa',key:'octolock',p:0,cd:12.6,c:1,r:320,u:0,t:'fighting',cat:'sta',ef:EFX['octolock'],acc:100,cu:'octolock'}),
 visual(m,tg){m.sc={id:'octolock',t:0};nuevaFx('octolock',m,tg,{life:DUR,x0:m.x,y0:m.y,x:tg.x,y:tg.y,s:tg.x<m.x?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t,sg=Math.cos(m.a)<0?-1:1;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.sqz=t<SALE?.12*Math.abs(Math.sin(t*26)):t<DA?.1:0;m.tilt=t>DA-.14&&t<DA?sg*.2:0;const f=t>=DA+.1||m.dead;if(f)m.sqz=m.tilt=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(t.dead&&!e.ok)||(o.dead&&e.t<SALE)){if(t&&e.ti){t.tilt=0;t.z=0}e.life=0;return}if(!o.dead){e.x0=o.x;e.y0=o.y}if(!t.dead){e.x=t.x;e.y=t.y}for(let i=0;i<2;i++)if(e.t>.04+i*.1&&(e.n||0)<=i){e.n=i+1;txt.push({x:e.x0+(i?28:-28),y:e.y0-84,s:'crac',c:'#fce7f3',l:.22,sm:1})}if(e.t>=SALE&&!e.a1){e.a1=1;shk=Math.max(shk,7);escombros(e.x,e.y+6,'#78350f',10,230);txt.push({x:e.x,y:e.y-118,s:'blop, blop',c:'#f9a8d4',l:.45,sm:1})}if(e.t>.6&&!e.ok&&!t.sc&&!t.dead)t.freeze=Math.max(t.freeze||0,.04);if(e.t>=DA&&!e.ok){e.ok=1;shk=Math.max(shk,14);hs=Math.max(hs,.05);destello(e.x,e.y-36,'#fdf2f8',62);onda(e.x,e.y-34,'#db2777',160);txt.push({x:e.x,y:e.y-116,s:'¡¡ÑIIIC!!',c:'#fce7f3',l:.9})}if(e.ok&&!e.q&&e.t>=DA+.05){e.q=1;if(t.vol&&t.vol.octo&&!ents.some(q=>q.cu==='_octo'&&q.o===t))nuevaFx('_octo',t,null,{deco:true,life:9})}const dd=e.t-DA;if(dd>0&&dd<.6&&!t.sc&&!t.lunge&&!t.dead){e.ti=1;t.tilt=.08*Math.sin(dd*44)*clamp01((.6-dd)/.2)}else if(e.ti){e.ti=0;t.tilt=0}},
 uno(e,i){const b=i/8*PI*2+.2,s=suave((e.t-SALE-i*.025)/.2),c=suave((e.t-.6-i*.03)/.2),X=e.x+Math.cos(b)*62,Y=e.y+10+Math.sin(b)*27,P=[],n=13;for(let j=0;j<=n;j++){const u=j/n,wx=X+Math.sin(u*5+e.t*9+i)*9*u*(1-c),wy=Y-u*104*s,g=b+PI+(u-.25)*4.4*(i%2?1:-1),cxx=u<.25?lerp(X,e.x+Math.cos(b)*32,u*4):e.x-Math.cos(g)*30,cyy=u<.25?lerp(Y,e.y-8-(i%4)*13,u*4):e.y-8-(i%4)*13-Math.sin(g)*10;P.push([lerp(wx,cxx,c),lerp(wy,cyy,c)])}return[P,s,b]},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x0,e.y0+6,56*k,25*k,'#831843',.7);aura(e.x,e.y+7,84*k,37*k,'#500724',.8*suave((e.t-.15)/.2));const a=clamp01((DUR-e.t)/.4);for(let i=0;i<8;i++){const [P,s,b]=this.uno(e,i);if(s<=0)continue;cx.save();cx.globalAlpha=.8*a;cx.fillStyle='#1c0a05';cx.beginPath();cx.ellipse(e.x+Math.cos(b)*62,e.y+11+Math.sin(b)*27,13,6,0,0,7);cx.fill();cx.restore();if(Math.sin(b)<0)tent(P,15,a)}},
 edraw(e){const a=clamp01((DUR-e.t)/.4);for(let i=0;i<8;i++){const [P,s,b]=this.uno(e,i);if(s>0&&Math.sin(b)>=0)tent(P,15,a)}if(e.ok){const d=e.t-DA;if(d<.3)estrella4(e.x,e.y-36,92*(1-d),'#fff',1-d/.3,.3)}}
};
// Dos tentáculos que siguen enroscados mientras dure la llave (decoración). Mira o.vol.octo.
CUSTOM['_octo']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if((!(o.vol&&o.vol.octo)||o.dead)&&e.fin==null)e.fin=e.t;e.life=o.dead?0:e.fin==null?9:Math.max(0,.3-(e.t-e.fin))},
 esuelo(){},
 edraw(e){const o=e.o;if(o.hide||o.dead||e.t<.6)return;aros(o,1+.04*Math.sin(T*4),Math.min(1,e.life/.3)*clamp01((e.t-.6)/.3))}
};
})();
