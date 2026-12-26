// Espacio Raro (trick-room) — como en los juegos y el anime (Dusknoir, Hatterene): el Pokémon levanta las manos y a su alrededor crece una
// caja de cristal psíquico que se traga la arena entera: suelo de baldosas que se tuercen y relojes que corren al revés. La
// rejilla se queda temblando en el suelo mientras dure la sala (invertir la velocidad lo pone el motor).
(()=>{
const CARGA=.4,CRECE=.7,FIN=CARGA+CRECE,DUR=FIN+.55;
const CXX=()=>AW/2,CYY=()=>(LIM.y0+LIM.y1)/2+8;
function rejilla(x,y,w,h,k,a,on){if(a<=0||k<=.02)return;const nx=10,ny=6,P=(i,j)=>{const u=i/nx*2-1,v=j/ny*2-1,z=on*Math.sin(u*4+T*2.2+v*3);return[x+u*w*k+z*5,y+v*h*k+z*6+Math.sin(v*5-T*1.8+u*2)*on*4]};cx.save();cx.lineJoin='round';for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if((i+j)%2){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);cx.globalAlpha=.26*a;cx.fillStyle='#c026d3';cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.lineTo(C[0],C[1]);cx.lineTo(D[0],D[1]);cx.closePath();cx.fill()}cx.globalAlpha=.75*a;cx.strokeStyle='#f0abfc';cx.lineWidth=1.5;for(let i=0;i<=nx;i++){cx.beginPath();for(let j=0;j<=ny;j++){const p=P(i,j);cx.lineTo(p[0],p[1])}cx.stroke()}for(let j=0;j<=ny;j++){cx.beginPath();for(let i=0;i<=nx;i++){const p=P(i,j);cx.lineTo(p[0],p[1])}cx.stroke()}cx.restore()}
function reloj(x,y,r,a,f){if(a<=0||r<2)return;cx.save();cx.translate(x,y);cx.rotate(Math.sin(T*1.6+f)*.25);cx.globalAlpha=clamp01(a);cx.fillStyle='#fdf4ff';cx.strokeStyle='#701a75';cx.lineWidth=r*.18;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.stroke();cx.lineCap='round';cx.lineWidth=r*.09;for(let i=0;i<12;i++){const b=i/12*PI*2;cx.beginPath();cx.moveTo(Math.cos(b)*r*.8,Math.sin(b)*r*.8);cx.lineTo(Math.cos(b)*r*.68,Math.sin(b)*r*.68);cx.stroke()}for(const [l,v,w] of [[.62,-9,.11],[.42,-1.6,.16]]){cx.lineWidth=r*w;cx.strokeStyle=v<-5?'#c026d3':'#4a044e';cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(T*v+f)*r*l,Math.sin(T*v+f)*r*l);cx.stroke()}cx.restore()}
CUSTOM['trick-room']={
 mv:{cu:'trick-room'},
 fallback:()=>({n:'Espacio Raro',key:'trick-room',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{sa:'trick',d:'Sala Trampa 15 s: los lentos pasan a ser rápidos'},acc:0,cu:'trick-room'}),
 visual(m){m.sc={id:'trick-room',t:0};nuevaFx('trick-room',m,null,{life:DUR,x0:m.x,y0:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=13*suave(t/.3)*clamp01((FIN+.15-t)/.2);m.sqz=t<CARGA?.2*t/CARGA:t<FIN?-.12+.05*Math.sin(t*30):0;const f=t>=FIN+.15||m.dead;if(f){m.z=0;m.sqz=0}return f},
 k(e){return suave((e.t-CARGA)/CRECE)},
 caja(e){const k=this.k(e);return{x:lerp(e.x0,CXX(),k),y:lerp(e.y0,CYY(),k),w:lerp(30,(LIM.x1-LIM.x0)/2+46,k),h:lerp(13,(LIM.y1-LIM.y0)/2+26,k),k}},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<CARGA){e.life=0;return}if(!o.dead&&e.t<CARGA){e.x0=o.x;e.y0=o.y;const a=R(0,7);pt({x:o.x+Math.cos(a)*58,y:o.y-34+Math.sin(a)*50,vx:-Math.cos(a)*170,vy:-Math.sin(a)*150,l:.32,c:Math.random()<.5?'#f0abfc':'#c026d3',s:R(3,5),sh:'k',r:a})}if(e.t>=CARGA&&!e.sa){e.sa=1;shk=Math.max(shk,9);destello(e.x0,e.y0-34,'#fdf4ff',60);onda(e.x0,e.y0-30,'#e879f9',130)}
  if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,8);if(campo.sa&&campo.sa.k==='trick'&&!ents.some(q=>q.cu==='_sala'&&!q.adios))nuevaFx('_sala',o,null,{deco:true,life:9})}},
 esuelo(e){const o=e.o,a=clamp01((DUR-e.t)/.4),n=suave(e.t/.35)*a;cx.save();cx.globalAlpha=.42*n;cx.fillStyle='#2a0a3d';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();if(!o.dead&&e.t<FIN)aura(o.x,o.y+6,62,27,'#4a044e',.8*suave(e.t/.2));if(e.sa){const c=this.caja(e);rejilla(c.x,c.y,c.w,c.h,1,(campo.sa&&campo.sa.k==='trick'?Math.max(a,.35):a),1-c.k*.3)}},
 edraw(e){const o=e.o;if(!e.sa){if(o.dead)return;const k=suave(e.t/CARGA),C=cen(o),s=26*k;cx.save();cx.translate(C.x,C.y);cx.lineJoin='round';const P=[];for(const z of [-1,1])for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const b=e.t*5,X=x*Math.cos(b)-z*Math.sin(b),Z=x*Math.sin(b)+z*Math.cos(b);P.push([X*s*1.35,y*s*1.35+Z*s*.4])}for(const [w,c] of [[6,'#701a75'],[2.6,'#f0abfc']]){cx.strokeStyle=c;cx.lineWidth=w;for(const [i,j] of [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]){cx.beginPath();cx.moveTo(P[i][0],P[i][1]);cx.lineTo(P[j][0],P[j][1]);cx.stroke()}}cx.restore();return}
  // aristas y paredes de la caja
  const c=this.caja(e),a=clamp01((DUR-e.t)/.4),H=lerp(56,140,c.k);cx.save();cx.lineJoin='round';const b=[[c.x-c.w,c.y-c.h],[c.x+c.w,c.y-c.h],[c.x+c.w,c.y+c.h],[c.x-c.w,c.y+c.h]];const g=cx.createLinearGradient(0,c.y-c.h-H,0,c.y-c.h);g.addColorStop(0,'rgba(232,121,249,.05)');g.addColorStop(1,'rgba(192,38,211,.42)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.moveTo(b[0][0],b[0][1]);cx.lineTo(b[1][0],b[1][1]);cx.lineTo(b[1][0],b[1][1]-H);cx.lineTo(b[0][0],b[0][1]-H);cx.closePath();cx.fill();for(const [w,q] of [[8,'#701a75'],[3.4,'#f0abfc'],[1.2,'#fff']]){cx.strokeStyle=q;cx.lineWidth=w;cx.beginPath();b.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.stroke();cx.beginPath();cx.moveTo(b[0][0],b[0][1]-H);cx.lineTo(b[1][0],b[1][1]-H);cx.stroke();for(const p of [b[0],b[1]]){cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(p[0],p[1]-H);cx.stroke()}}cx.restore();
  for(let i=0;i<6;i++){const q=suave((e.t-CARGA-.12-i*.06)/.25)*a,z=i*2.4+1;reloj(c.x+Math.cos(z+T*.3)*c.w*.72,c.y-34+Math.sin(z+T*.3)*c.h*.62,(15+(i%3)*4)*q,q,i)}}
};
// La sala que se queda (decoración). Mira campo.sa.
CUSTOM['_sala']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;if(!(campo.sa&&campo.sa.k==='trick')&&!e.adios)e.adios=.5;if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9},
 esuelo(e){const a=e.adios?clamp01(e.adios/.5):1,w=(LIM.x1-LIM.x0)/2+46,h=(LIM.y1-LIM.y0)/2+26;rejilla(CXX(),CYY(),w,h,1,.35*a,.7);for(const [i,x] of [[0,-1],[1,1]])reloj(CXX()+x*(w-26),CYY()-h+24,14,.55*a,i)},
 edraw(){}};
})();
