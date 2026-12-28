// Conversión 2 (conversion-2) — como en los juegos y el anime (Porygon2): el Pokémon analiza el último golpe que le han dado; a su alrededor se arma pieza a pieza una esfera de triángulos del color de aquel ataque, las caras van
// dándose la vuelta una a una hasta el color del tipo que lo resiste, y la esfera encaja en él, «¡bip, bip!» (lo pone el motor).
(()=>{
const ARMA=.42,GIRA=.95,FIN=1.12,DUR=1.8;
// 20 caras de un icosaedro
const F=(1+Math.sqrt(5))/2,V=[[-1,F,0],[1,F,0],[-1,-F,0],[1,-F,0],[0,-1,F],[0,1,F],[0,-1,-F],[0,1,-F],[F,0,-1],[F,0,1],[-F,0,-1],[-F,0,1]].map(v=>v.map(q=>q/Math.hypot(1,F))),CA=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
CUSTOM['conversion-2']={
da:FIN,mv:{cu:'conversion-2'},
 fallback:()=>({n:'Conversión 2',key:'conversion-2',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:EFX['conversion-2'],acc:0,cu:'conversion-2'}),
 visual(m,tg){tg=tg&&tg!==m?tg:m.tg;m.sc={id:'conversion-2',t:0};nuevaFx('conversion-2',m,tg,{life:DUR,x:m.x,y:m.y,c0:TCOL[tg&&tg.last&&tg.last.t]||'#ef4444',c1:'#60a5fa'})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=6*suave(t/.2)*clamp01((FIN-t)/.1);const f=t>=FIN+.15||m.dead;if(f)m.z=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t>=FIN&&!e.ok){e.ok=1}if(e.ok&&!e.fi){const c=TCOL[o.types&&o.types[0]];if(e.t>=FIN+.03){e.fi=1;if(c)e.c1=c;const C=cen(o);shk=Math.max(shk,8);destello(C.x,C.y,'#fff',74);onda(C.x,C.y,e.c1,138);luz(o.x,o.y,e.c1,185,.65);txt.push({x:e.x,y:e.y-104,s:'¡Bip, bip!',c:'#e0f2fe',l:.6,sm:1});for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(80,230),vy:Math.sin(a)*R(70,200),l:R(.35,.6),c:i%3?e.c1:'#fff',s:R(4,7),sh:'d',r:a})}}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,66*k,29*k,'#0f172a',.65);cx.save();cx.translate(e.x,e.y+7);cx.scale(1,.42);cx.rotate(-e.t*1.5);cx.globalAlpha=.85*k;cx.strokeStyle=e.ok?e.c1:e.c0;cx.lineWidth=4;for(const r of [36,56]){cx.beginPath();for(let i=0;i<3;i++)cx.lineTo(Math.cos(i*PI*2/3+(r>40?PI:0))*r,Math.sin(i*PI*2/3+(r>40?PI:0))*r);cx.closePath();cx.stroke()}cx.restore()},
 edraw(e){const o=e.o;if(o.dead)return;const C=cen(o),v=e.ok?suave((e.t-FIN)/.22):0,a=1-v;if(a>0){const g=e.t*2.4,h=.5,cg=Math.cos(g),sg=Math.sin(g),ch=Math.cos(h),sh=Math.sin(h),r0=54*(1-v*.5),W=V.map(p=>{const x=p[0]*cg+p[2]*sg,z=-p[0]*sg+p[2]*cg,y=p[1]*ch-z*sh;return[x,y,p[1]*sh+z*ch]}),L=CA.map((c,i)=>{const n=[0,1,2].map(k=>(W[c[0]][k]+W[c[1]][k]+W[c[2]][k])/3);return{c,i,n}}).sort((p,q)=>p.n[2]-q.n[2]);cx.save();cx.lineJoin='round';for(const {c,i,n} of L){const k=suave((e.t-i*.016)/.16);if(k<=0)continue;const fl=clamp01((e.t-ARMA-i*.022)/.12),es=Math.abs(Math.cos(fl*PI)),r=r0*(1+(1-k)*1.6),nue=fl>.5;cx.globalAlpha=a*k*(n[2]>0?.62:.34);cx.fillStyle=nue?e.c1:e.c0;cx.beginPath();for(const j of c){const p=W[j];cx.lineTo(C.x+(n[0]+(p[0]-n[0])*es*.94)*r,C.y+(n[1]+(p[1]-n[1])*es*.94)*r)}cx.closePath();cx.fill();cx.globalAlpha=a*k*(n[2]>0?1:.4);cx.strokeStyle=n[2]>0?'#fff':'#0f172a';cx.lineWidth=n[2]>0?2:1.4;cx.stroke()}cx.restore()}if(e.fi){const d=e.t-FIN,u=d/.35,q=clamp01((DUR-e.t)/.45);aura(C.x,C.y,52,58,e.c1,.55*q);copiaSprite(o,o.x,o.y,.5*q,'brightness(1.7) saturate(.4)');if(u<1)estrella4(C.x,C.y,86*(1-u*.4),'#fff',1-u,.3)}}
};
})();
