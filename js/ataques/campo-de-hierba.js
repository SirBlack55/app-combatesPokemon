// Campo de Hierba (grassy-terrain) — como en los juegos y el anime (Rillaboom, Tapu Bulu, Thwackey): el Pokémon da una palmada en el suelo, «¡PAM!», y desde ahí corre en círculo una ola de hierba que lo cubre todo; crecen las matas, se abren flores y sube polen dorado.
// Mientras dure, por los bordes del campo se mece la hierba alta (potencia lo de Planta y cura: lo pone el motor cuando la ola llega al borde). La hierba que se queda sale también con Herbogénesis.
(()=>{
const CXX=()=>(LIM.x0+LIM.x1)/2,CYY=()=>(LIM.y0+LIM.y1)/2+8,WW=()=>(LIM.x1-LIM.x0)/2+46,HH=()=>(LIM.y1-LIM.y0)/2+26;
function flor(x,y,r,g,C,a){if(r<1||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(g);cx.globalAlpha=clamp01(a);cx.strokeStyle=C[0];cx.lineWidth=1.8;for(let i=0;i<6;i++){cx.save();cx.rotate(i*PI/3);cx.fillStyle=C[1];cx.beginPath();cx.ellipse(0,-r*.62,r*.34,r*.46,0,0,7);cx.fill();cx.stroke();cx.fillStyle=C[2];cx.beginPath();cx.ellipse(0,-r*.7,r*.14,r*.24,0,0,7);cx.fill();cx.restore()}cx.fillStyle='#fde047';cx.beginPath();cx.arc(0,0,r*.27,0,7);cx.fill();cx.stroke();cx.restore()}
const FIN=1.0,DUR=1.8,CF=[['#831843','#f9a8d4','#fdf2f8'],['#713f12','#fde047','#fefce8'],['#1e3a8a','#93c5fd','#eff6ff']];
function mata(x,y,h,i,a){if(h<2||a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);const w=Math.sin(T*2.6+x*.03)*h*.16;for(let j=-2;j<=2;j++){const H=h*(1-Math.abs(j)*.14+((i*7+j*3)%5)*.05);cx.fillStyle=['#166534','#22c55e','#4ade80','#16a34a','#15803d'][(i+j+7)%5];cx.beginPath();cx.moveTo(j*4-2.6,0);cx.quadraticCurveTo(j*5,-H*.6,j*6.4+w,-H);cx.quadraticCurveTo(j*5+3.4,-H*.5,j*4+2.6,0);cx.fill()}cx.restore()}
CUSTOM['grassy-terrain']={
da:FIN,mv:{cu:'grassy-terrain'},
 fallback:()=>({n:'Campo de Hierba',key:'grassy-terrain',p:0,cd:12.6,c:1,r:999,u:0,t:'leaf',cat:'sta',ef:EFX['grassy-terrain'],acc:0,cu:'grassy-terrain'}),
 visual(m){m.sc={id:'grassy-terrain',t:0};nuevaFx('grassy-terrain',m,null,{life:DUR,x:m.x,y:m.y,G:Array.from({length:92},(_,i)=>{const x=R(LIM.x0-70,LIM.x1+70),y=R(LIM.y0-14,LIM.y1+50);return{x,y,h:R(16,30),i,f:i%6===0}}).sort((p,q)=>p.y-q.y)})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<.24?22*Math.sin(t/.24*PI):0;m.sqz=t>=.24&&t<.5?.28*clamp01((.5-t)/.2):0;const f=t>=FIN||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<FIN){e.life=Math.min(e.life,.15);return}if(!o.dead&&!e.a1){e.x=o.x;e.y=o.y}if(e.t>=.24&&!e.a1){e.a1=1;shk=Math.max(shk,10);destello(e.x,e.y,'#ecfccb',56);onda(e.x,e.y+4,'#4ade80',420);onda(e.x,e.y+4,'#fde047',260);txt.push({x:e.x,y:e.y-104,s:'¡PAM!',c:'#d9f99d',l:.5})}if(e.a1&&Math.random()<.9)pt({x:R(LIM.x0,LIM.x1),y:R(LIM.y0,LIM.y1),vx:R(-14,14),vy:-R(20,70),l:R(.6,1),c:Math.random()<.5?'#fef08a':'#bbf7d0',s:R(3,5),sh:'s'});if(e.t>=FIN&&!e.ok){e.ok=1;for(const m of mons)if(!m.dead)onda(m.x,m.y-20,'#4ade80',90)}},
 esuelo(e){const k=clamp01((DUR-e.t)/.6),v=clamp01((e.t-.24)/.62),r=700*suave(v);if(v<=0)return;cx.save();cx.beginPath();cx.ellipse(e.x,e.y+6,r,r*.62,0,0,7);cx.clip();cx.globalAlpha=.5*k;cx.fillStyle='#16a34a';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();if(v<1)for(const [w,c] of [[13,'#bbf7d0'],[5,'#fff']])elipse(e.x,e.y+6,r,c,.9*(1-v),w,.62);for(const g of e.G){const d=Math.hypot(g.x-e.x,(g.y-e.y)/.62),q=clamp01((r-d)/90);if(q<=0)continue;const z=q*(1+.35*Math.sin(q*PI));mata(g.x,g.y,g.h*z,g.i,k);if(g.f)flor(g.x+6,g.y-g.h*z,8*q,g.i,CF[g.i%3],k)}},
 edraw(){}
};
// La hierba alta que se queda por los bordes (decoración). Mira campo.te. La crea efectos-ataques.js, venga de donde venga el campo.
CUSTOM['_te_leaf']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;if(!e.G)e.G=Array.from({length:40},(_,i)=>{const b=i/40*PI*2;return{x:CXX()+Math.cos(b)*(WW()+R(-16,16)),y:CYY()+Math.sin(b)*(HH()+R(-6,14)),h:R(17,27),i,f:i%5===0}}).sort((p,q)=>p.y-q.y);if(!(campo.te&&campo.te.k==='leaf')&&!e.adios)e.adios=.6;if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9;if(Math.random()<.05)pt({x:R(LIM.x0,LIM.x1),y:R(LIM.y0,LIM.y1),vx:R(-8,8),vy:-R(14,34),l:1.1,c:'#fef08a',s:3.4,sh:'s'})},
 esuelo(e){if(!e.G)return;const a=(e.adios?clamp01(e.adios/.6):1)*clamp01(e.t/.5);cx.save();cx.globalAlpha=.13*a;cx.fillStyle='#16a34a';cx.beginPath();cx.ellipse(CXX(),CYY(),WW()+20,HH()+20,0,0,7);cx.fill();cx.restore();for(const g of e.G){mata(g.x,g.y,g.h*a,g.i,a*.95);if(g.f)flor(g.x+5,g.y-g.h*a,7*a,g.i,CF[g.i%3],a)}},
 edraw(){}
};
})();
