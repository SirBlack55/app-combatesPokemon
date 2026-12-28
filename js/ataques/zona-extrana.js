// Zona Extraña (wonder-room) — como en los juegos y el anime (Bronzong, Porygon2, Claydol): el Pokémon da una palmada y el suelo entero se vuelve un tablero de losas que se van dando la vuelta en oleada desde él, «flap, flap, flap»: por una
// cara escudos naranjas, por la otra estrellas azules. Mientras dura, por el borde del campo siguen girando losas sueltas (Defensa y Def. Esp. se cambian: lo pone el motor al terminar la oleada).
(()=>{
const CXX=()=>(LIM.x0+LIM.x1)/2,CYY=()=>(LIM.y0+LIM.y1)/2+8,WW=()=>(LIM.x1-LIM.x0)/2+46,HH=()=>(LIM.y1-LIM.y0)/2+26;
const FIN=1.0,DUR=1.75,NX=9,NY=5;
// losa: f = giro (cos), c = cara
function losa(x,y,w,h,g,a){if(a<=0)return;const f=Math.cos(g),b=Math.abs(f)<.06?.06:Math.abs(f),C=f>0?['#7c2d12','#fb923c','#ffedd5']:['#1e3a8a','#38bdf8','#e0f2fe'];cx.save();cx.translate(x,y-(1-b)*16);cx.scale(b,1);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle=C[1];cx.strokeStyle=C[0];cx.lineWidth=2.6;cx.beginPath();cx.roundRect(-w*.46,-h*.45,w*.92,h*.9,5);cx.fill();cx.stroke();const r=Math.min(w,h)*.3;if(f>0){cx.fillStyle=C[2];cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r*.9,-r*.65);cx.quadraticCurveTo(r*.9,r*.6,0,r*1.05);cx.quadraticCurveTo(-r*.9,r*.6,-r*.9,-r*.65);cx.closePath();cx.fill();cx.stroke()}cx.restore();if(f<=0)estrella4(x,y-(1-b)*16,r*1.5,C[2],a*b,0)}
CUSTOM['wonder-room']={
da:FIN,mv:{cu:'wonder-room'},
 fallback:()=>({n:'Zona Extraña',key:'wonder-room',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:EFX['wonder-room'],acc:0,cu:'wonder-room'}),
 visual(m){m.sc={id:'wonder-room',t:0};nuevaFx('wonder-room',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=12*suave(t/.25)*clamp01((FIN+.12-t)/.15);m.sqz=t>.12&&t<.24?.18:0;const f=t>=FIN+.14||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<FIN){e.life=Math.min(e.life,.15);return}if(!o.dead&&!e.pa){e.x=o.x;e.y=o.y}if(e.t>=.18&&!e.pa){e.pa=1;shk=Math.max(shk,8);destello(e.x,e.y-34,'#fff',56);onda(e.x,e.y,'#fb923c',200);onda(e.x,e.y,'#38bdf8',330);txt.push({x:e.x,y:e.y-108,s:'¡PLAS!',c:'#ffedd5',l:.5})}for(let i=0;i<3;i++)if(e.t>.3+i*.2&&(e.n||0)<=i){e.n=i+1;shk=Math.max(shk,4);txt.push({x:CXX()+[-120,20,140][i],y:CYY()+[-40,50,-10][i],s:'¡flap!',c:'#e0f2fe',l:.4,sm:1})}if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,9);for(const m of mons)if(!m.dead){onda(m.x,m.y-34,'#38bdf8',110);onda(m.x,m.y-34,'#fb923c',74)}}if(e.t>=FIN+.05&&!e.q){e.q=1;if(campo.sa&&campo.sa.k==='wonder'&&!ents.some(q=>q.cu==='_extrana'&&!q.adios))nuevaFx('_extrana',o,null,{deco:true,life:9})}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.45);cx.save();cx.globalAlpha=.4*k;cx.fillStyle='#0a1024';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();if(!e.pa){aura(e.x,e.y+6,66*k,29*k,'#7c2d12',.8);return}const w=WW()*2/NX,h=HH()*2/NY;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=CXX()-WW()+(i+.5)*w,y=CYY()-HH()+(j+.5)*h,d=Math.hypot(x-e.x,(y-e.y)*1.5)/620,v=(e.t-.2-d*.55);if(v<=0)continue;losa(x,y,w,h,PI*2*suave(v/.42)+PI*suave((v-.42)/.2),.72*k*clamp01(v/.08))}},
 edraw(e){const o=e.o;if(o.dead)return;const a=clamp01((DUR-e.t)/.4),d=e.t-FIN;if(e.t<.22){const k=suave(e.t/.18);for(const q of [-1,1]){const x=e.x+q*lerp(46,6,k*k),y=e.y-44-(o.z||0);aura(x,y,26,26,q>0?'#38bdf8':'#fb923c',.9);cx.save();cx.globalAlpha=1;cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,9,0,7);cx.fill();cx.restore()}}if(d>0)for(const m of mons)if(!m.dead){const v=suave(d/.35),b=v*PI;for(const [q,C] of [[1,'#fb923c'],[-1,'#38bdf8']]){const x=m.x+q*Math.cos(b)*30,y=m.y-86-Math.sin(b)*q*16;aura(x,y,20,20,C,.8*a);if(q>0){cx.save();cx.translate(x,y);cx.globalAlpha=a;cx.fillStyle='#ffedd5';cx.strokeStyle='#7c2d12';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(0,-11);cx.lineTo(10,-7);cx.quadraticCurveTo(10,7,0,12);cx.quadraticCurveTo(-10,7,-10,-7);cx.closePath();cx.fill();cx.stroke();cx.restore()}else estrella4(x,y,17,'#e0f2fe',a,0)}}}
};
// Las losas sueltas que siguen girando por el borde (decoración). Mira campo.sa.
CUSTOM['_extrana']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;if(!(campo.sa&&campo.sa.k==='wonder')&&!e.adios)e.adios=.5;if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9},
 esuelo(e){const a=(e.adios?clamp01(e.adios/.5):1)*clamp01(e.t/.4)*.5,w=WW()*2/NX,h=HH()*2/NY;for(let i=0;i<NX;i++)for(const j of [0,NY-1]){if((i+j)%2)continue;const p=(T*.5+i*.37+j*.2)%2;losa(CXX()-WW()+(i+.5)*w,CYY()-HH()+(j+.5)*h,w,h,PI*(Math.floor(T*.5+i*.37+j*.2)+suave((p%1-.7)/.3)),a)}},
 edraw(){}
};
})();
