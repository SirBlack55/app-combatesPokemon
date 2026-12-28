// Barrera (barrier) — como en los juegos y el anime (Mr. Mime, Mewtwo): el Pokémon extiende la mente y delante de él se levanta un muro curvo de cristal rosa, losa a losa, «tin, tin, tin»; al cerrarse, un reflejo lo
// recorre entero, unas chispas rebotan en él y se funde con el Pokémon (sube mucho la Defensa).
(()=>{
const FIN=.98,DUR=1.65,F=4,K=6;
CUSTOM['barrier']={
 da:FIN,mv:{cu:'barrier'},
 fallback:()=>({n:'Barrera',key:'barrier',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{s:{def:2},d:'+2 Defensa'},acc:0,cu:'barrier'}),
 visual(m,tg){m.sc={id:'barrier',t:0};nuevaFx('barrier',m,null,{life:DUR,x:m.x,y:m.y,s:(m.tg?m.tg.x<m.x:Math.cos(m.a)<0)?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.z=7*suave(t/.2)*clamp01((FIN+.12-t)/.15);const f=t>=FIN+.12||m.dead;if(f)m.z=0;return f},
 // losa (columna i, fila j) → esquina del muro curvo
 Q(e,i,j,ex){const u=i/K,b=lerp(-.65,2.15,u),r=60*(ex||1);return[e.x+e.s*Math.cos(b)*r,e.y+3+Math.sin(b)*r*.42-j*24*(ex||1)]},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;const n=Math.min(F*K,Math.floor((e.t-.12)/.027));if(n>(e.n||0)){e.n=n;const i=(n-1)%K,j=Math.floor((n-1)/K),q=this.Q(e,i+.5,j+.5);destello(q[0],q[1],'#fdf4ff',15);if(n%6===0){shk=Math.max(shk,3);txt.push({x:q[0]+e.s*22,y:q[1]-8,s:'¡tin!',c:'#fbcfe8',l:.4,sm:1})}}
  if(e.t>=.8&&!e.br){e.br=1;const q=this.Q(e,K/2,2);destello(q[0],q[1],'#fff',52);onda(q[0],q[1],'#f472b6',96);shk=Math.max(shk,6);for(let i=0;i<14;i++)pt({x:q[0],y:q[1]+R(-40,40),vx:e.s*R(60,240),vy:R(-120,60),gy:220,l:R(.3,.55),c:i%2?'#f9a8d4':'#fff',s:R(3,5),sh:'v'})}if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);flechasStat(o,['def','def']);destello(C.x,C.y,'#fdf2f8',62);luz(o.x,o.y,'#f472b6',170,.55)}},
 esuelo(e){const o=e.o,k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,72*k,32*k,'#831843',.65);if(e.ok){const u=(e.t-FIN)/.5;if(u<1)elipse(e.x,e.y+6,20+suave(u)*86,'#fbcfe8',1-u,8*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(o.dead)return;const v=suave((e.t-FIN)/.35),ex=1-v*.55,a=1-v;if(a>0){cx.save();cx.lineJoin='round';for(let j=0;j<F;j++)for(let i=0;i<K;i++){const n=j*K+i,k=clamp01((e.t-.12-n*.027)/.1);if(k<=0)continue;const A=this.Q(e,i,j,ex),B=this.Q(e,i+1,j,ex),C=this.Q(e,i+1,j+1,ex),D=this.Q(e,i,j+1,ex),X=(A[0]+C[0])/2,Y=(A[1]+C[1])/2,z=k+.35*Math.sin(k*PI);cx.beginPath();for(const q of [A,B,C,D])cx.lineTo(X+(q[0]-X)*z,Y+(q[1]-Y)*z-(1-k)*16);cx.closePath();cx.globalAlpha=(.4+.16*((i+j)%2))*a;cx.fillStyle=k<1?'#fff':'#f472b6';cx.fill();for(const [w,c,q] of [[4,'#831843',.75],[1.8,'#fce7f3',1]]){cx.globalAlpha=q*a;cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}}
   const u=(e.t-.76)/.3;if(u>0&&u<1){cx.beginPath();for(let i=0;i<=K;i++)cx.lineTo(...this.Q(e,i,0,ex));for(let i=K;i>=0;i--)cx.lineTo(...this.Q(e,i,F,ex));cx.closePath();cx.clip();cx.globalAlpha=.85;cx.strokeStyle='#fff';cx.lineWidth=17;const y=lerp(e.y+50,e.y-140,u);cx.beginPath();cx.moveTo(e.x-80,y+34);cx.lineTo(e.x+80,y-34);cx.stroke()}cx.restore()}
  if(e.ok){const q=clamp01((DUR-e.t)/.4);copiaSprite(o,o.x,o.y,.55*q,'brightness(1.5) sepia(1) saturate(4) hue-rotate(270deg)');const u=(e.t-FIN)/.35,C=cen(o);if(u<1)estrella4(C.x,C.y,78*(1-u*.4),'#fdf2f8',1-u,.3)}}
};
})();
