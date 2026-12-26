// Red Viscosa (sticky-web) — como en los juegos: el Pokémon escupe unos ovillos de seda que se abren en el aire y caen como
// telarañas enormes sobre la zona de entrada del rival. Se quedan brillando en el suelo mientras dure la trampa y, cuando
// entra uno pisándolas, los hilos se le pegan a las patas (la bajada de Velocidad la pone el motor).
(()=>{
const LANZA=.28,VUELO=.6,CAD=.1,DUR=LANZA+CAD*2+VUELO+.45;
const PX=lado=>lado?AW-130*CAMPO_ESC:130*CAMPO_ESC,PY=()=>230*CAMPO_ESC;
const RED=[{x:0,y:-54,r:62,a:.2},{x:-26,y:34,r:74,a:.7},{x:38,y:58,r:52,a:1.3}];
function tela(x,y,r,rot,k,a){if(k<=.02||a<=0)return;const n=9;r*=k;cx.save();cx.translate(x,y);cx.scale(1,.5);cx.rotate(rot);cx.lineCap='round';cx.lineJoin='round';const L=i=>r*(.86+.16*Math.sin(i*2.7+rot*9));for(const [w,c,q] of [[4.6,'rgba(63,98,18,.55)',1],[2.2,'#f7fee7',.95]]){cx.globalAlpha=clamp01(a*q);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<n;i++){const b=i/n*PI*2;cx.moveTo(0,0);cx.lineTo(Math.cos(b)*L(i)*1.1,Math.sin(b)*L(i)*1.1)}for(let j=1;j<=4;j++){const q2=j/4;for(let i=0;i<=n;i++){const b=i/n*PI*2,R0=L(i%n)*q2;if(!i)cx.moveTo(Math.cos(b)*R0,Math.sin(b)*R0);else{const b0=(i-.5)/n*PI*2,m=(L(i-1)+L(i%n))/2*q2*.84;cx.quadraticCurveTo(Math.cos(b0)*m,Math.sin(b0)*m,Math.cos(b)*R0,Math.sin(b)*R0)}}}cx.stroke()}cx.restore()}
CUSTOM['sticky-web']={
 mv:{cu:'sticky-web'},
 fallback:()=>({n:'Red Viscosa',key:'sticky-web',p:0,cd:12.6,c:1,r:999,u:0,t:'bug',cat:'sta',ef:{ha:'web',d:'Red viscosa en el lado rival'},acc:0,cu:'sticky-web'}),
 visual(m){m.sc={id:'sticky-web',t:0};const lado=1-m.side;nuevaFx('sticky-web',m,null,{life:DUR,lado,x0:m.x,y0:m.y-44,ya:ents.some(q=>q.cu==='_red'&&q.lado===lado&&!q.adios)})},
 start(){},
 run(m,dt,s){const t=s.t;m.a=turn(m.a,m.side?PI:0,dt*10);m.sqz=t<LANZA?.3*t/LANZA:t<LANZA+CAD*3?-.18*Math.abs(Math.cos((t-LANZA)/CAD*PI)):0;const f=t>=LANZA+CAD*3+.15||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<LANZA){if(o.dead){e.life=0;return}const C=cen(o);e.x0=C.x;e.y0=C.y-10}
  RED.forEach((q,i)=>{const u=(e.t-LANZA-i*CAD)/VUELO;if(u>0&&!e['s'+i]){e['s'+i]=1;destello(e.x0,e.y0,'#f7fee7',22);shk=Math.max(shk,3)}if(u>=1&&!e['c'+i]){e['c'+i]=1;shk=Math.max(shk,4);const X=PX(e.lado)+q.x,Y=PY()+q.y;for(let j=0;j<10;j++){const a=R(0,7);pt({x:X+Math.cos(a)*q.r*.7,y:Y+Math.sin(a)*q.r*.35,vx:Math.cos(a)*60,vy:-R(20,70),gy:160,l:.45,c:'#f7fee7',s:R(2.4,4)})}}});
  if(!e.pu&&e.t>=LANZA+CAD*2+VUELO+.05){e.pu=1;const h=campo.haz[e.lado];if(h&&h.web&&!e.ya)nuevaFx('_red',o,null,{deco:true,life:9,lado:e.lado,v:new Set(mons),G:null})}},
 pos(e,i,u){const q=RED[i];return{x:lerp(e.x0,PX(e.lado)+q.x,u),y:lerp(e.y0,PY()+q.y,u)-Math.sin(u*PI)*110}},
 esuelo(e){RED.forEach((q,i)=>{const u=(e.t-LANZA-i*CAD)/VUELO;if(u>0&&u<1)sombra(lerp(e.x0,PX(e.lado)+q.x,u),lerp(e.y0+44,PY()+q.y,u)+3,10+q.r*.5*suave((u-.5)*2),.2);else if(u>=1&&!e.ya&&!e.pu)tela(PX(e.lado)+q.x,PY()+q.y,q.r,q.a,1+.12*Math.sin(clamp01((u-1)*4)*PI),1)})},
 edraw(e){RED.forEach((q,i)=>{const u=(e.t-LANZA-i*CAD)/VUELO;if(u<=0||u>=1)return;const P=this.pos(e,i,u),A=this.pos(e,i,Math.max(0,u-.2)),ab=suave((u-.42)/.5);cx.save();cx.lineCap='round';cx.globalAlpha=.8;cx.strokeStyle='#f7fee7';cx.lineWidth=2;cx.beginPath();cx.moveTo(A.x,A.y);cx.quadraticCurveTo((A.x+P.x)/2,(A.y+P.y)/2-6,P.x,P.y);cx.stroke();if(ab<.9){cx.globalAlpha=1-ab;cx.fillStyle='#f7fee7';cx.strokeStyle='#4d7c0f';cx.lineWidth=2;cx.beginPath();cx.arc(P.x,P.y,10,0,7);cx.fill();cx.stroke();cx.lineWidth=1.3;for(let j=0;j<3;j++){cx.beginPath();cx.ellipse(P.x,P.y,9,3.6,T*9+j*1.05,0,7);cx.stroke()}}cx.restore();if(ab>0)tela(P.x,P.y,q.r,q.a+(1-ab)*2.4,ab,ab)})}
};
// Las telarañas que se quedan (decoración). Miran campo.haz para saber si siguen puestas.
CUSTOM['_red']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){e.t+=dt;const h=campo.haz[e.lado];if(!(h&&h.web)&&!e.adios){e.adios=.45;for(const q of RED)for(let i=0;i<8;i++){const a=R(0,7);pt({x:PX(e.lado)+q.x+Math.cos(a)*q.r*.6,y:PY()+q.y+Math.sin(a)*q.r*.3,vx:R(-60,60),vy:-R(20,110),gy:90,sw:80,l:R(.5,.9),c:'#f7fee7',s:R(2.4,4.5),sh:'k',r:a,vr:5})}}if(e.adios){e.adios-=dt;e.life=Math.max(0,e.adios)}else e.life=9;
  for(const m of mons)if(!e.v.has(m)){e.v.add(m);if(m.side===e.lado&&!e.adios&&!(m.types||[]).includes('flying'))e.G={m,t:0}}if(e.G){e.G.t+=dt;if(e.G.t>.25&&!e.G.h){e.G.h=1;shk=Math.max(shk,5)}if(e.G.t>1.1||e.G.m.dead)e.G=null}},
 esuelo(e){const a=e.adios?clamp01(e.adios/.45):1;for(const q of RED){const X=PX(e.lado)+q.x,Y=PY()+q.y;tela(X,Y,q.r,q.a,1,.8*a);const u=(T*.35+q.a)%1,b=q.a*3;if(u<.5&&!e.adios)estrella4(X+Math.cos(b)*q.r*u*1.8,Y+Math.sin(b)*q.r*u*.9,8*Math.sin(u*PI*2),'#fff',Math.sin(u*PI*2),0)}},
 edraw(e){const g=e.G;if(!g||g.t<.2)return;const m=g.m,a=clamp01((1.1-g.t)/.3)*clamp01((g.t-.2)/.1),z=Math.sin(g.t*24)*4*(1.1-g.t);cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const b=i/9*PI*2,x1=m.x+Math.cos(b)*50,y1=m.y+8+Math.sin(b)*21,x0=m.x+Math.cos(b)*15,y0=m.y-10-(i%3)*12;for(const [w,c] of [[4.4,'rgba(63,98,18,.5)'],[2.2,'#f7fee7']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo((x0+x1)/2+z,(y0+y1)/2+9,x0,y0);cx.stroke()}}cx.restore()}};
})();
