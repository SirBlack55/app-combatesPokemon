// Despejar (defog) — como en los juegos: una niebla espesa cubre todo el campo; el Pokémon coge aire, suelta un vendaval y
// el frente de viento cruza de lado a lado llevándose la niebla en jirones hasta que todo queda limpio y reluciente (las
// trampas de los dos lados las quita el motor).
(()=>{
const NIEBLA=.42,SOPLA=.5,CRUZA=.75,DUR=SOPLA+CRUZA+.7;
CUSTOM['defog']={
 mv:{cu:'defog'},
 fallback:()=>({n:'Despejar',key:'defog',p:0,cd:12.6,c:1,r:999,u:0,t:'flying',cat:'sta',ef:{ha:'limpia',d:'Quita las trampas de los dos lados'},acc:0,cu:'defog'}),
 visual(m){m.sc={id:'defog',t:0};const N=[];for(let i=0;i<78;i++)N.push({x:((i*.618)%1)*(AW+80)-40+R(-18,18),y:(i+.5)/78*(AH+60)-30+R(-22,22),r:R(74,150),f:R(0,7),v:0,vy:R(-40,40),l:1,c:i%3?'#dbe4ee':'#c4d0dd'});
  const L=Array.from({length:22},(_,i)=>({y:(i+.5)/22*AH+R(-8,8),l:R(130,280),d:R(0,.3),w:R(2,5),b:R(8,22),q:R(0,7),v:R(.9,1.25)}));nuevaFx('defog',m,null,{life:DUR,N,L,sg:m.side?-1:1,fr:null})},
 start(){},
 run(m,dt,s){const t=s.t;m.a=turn(m.a,m.side?PI:0,dt*10);m.sqz=t<SOPLA?.3*suave(t/SOPLA):t<SOPLA+.3?-.26:0;m.escFx=t<SOPLA?1+.1*suave(t/SOPLA):1;m.z=t>SOPLA&&t<SOPLA+.5?Math.sin((t-SOPLA)/.5*PI)*12:0;const f=t>=SOPLA+.5||m.dead;if(f){m.sqz=0;m.z=0;m.escFx=1}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(e.t<SOPLA){if(o.dead){e.life=0;return}const C=cen(o),a=R(-.8,.8)+(e.sg>0?0:PI);pt({x:C.x+Math.cos(a)*90,y:C.y+Math.sin(a)*70,vx:-Math.cos(a)*280,vy:-Math.sin(a)*220,l:.28,c:'#fff',s:3,sh:'k',r:a});return}
  if(!e.so){e.so=1;const C=cen(o);e.x0=o.x-e.sg*70;shk=Math.max(shk,10);destello(C.x+e.sg*24,C.y,'#f0f9ff',56);onda(C.x,C.y,'#bae6fd',130)}
  const u=(e.t-SOPLA)/CRUZA;e.fr=lerp(e.sg>0?-80:AW+80,e.sg>0?AW+160:-160,u);if(u<1){shk=Math.max(shk,3);for(let i=0;i<3;i++)pt({x:e.fr-e.sg*R(0,90),y:R(0,AH),vx:e.sg*R(420,760),vy:R(-40,40),l:R(.3,.5),c:['#fff','#bae6fd','#84cc16'][i],s:i===2?4:3,sh:i===2?'l':'k',r:0,vr:i===2?R(-9,9):0})}
  for(const n of e.N)if((e.fr-n.x)*e.sg>0||n.v){n.v=Math.min(900,n.v+2600*dt);n.x+=e.sg*n.v*dt;n.y+=n.vy*dt;n.l=Math.max(0,n.l-dt*2.3)}
  if(u>=1&&!e.li){e.li=1;for(let i=0;i<16;i++)pt({x:R(30,AW-30),y:R(30,AH-30),vx:0,vy:-R(6,20),l:R(.4,.7),c:i%2?'#fff':'#bae6fd',s:R(4,7),sh:'s',r:R(0,3)})}},
 esuelo(e){const k=suave(e.t/NIEBLA);if(e.so&&e.t<SOPLA+CRUZA){const o=e.o;for(let i=0;i<3;i++){const u=clamp01((e.t-SOPLA-i*.09)/.5);if(u>0&&u<1)elipse(o.x,o.y+5,20+suave(u)*110,'#f0f9ff',1-u,6*(1-u)+1,.42)}}},
 edraw(e){const k=suave(e.t/NIEBLA),o=e.o;for(const n of e.N)if(n.l>0){const x=n.x+Math.sin(T*1.1+n.f)*9,s=1+(1-n.l)*.5;aura(x,n.y+Math.sin(T*.9+n.f)*5,n.r*s*(1+n.v/900),n.r*.78*s,n.c,.34*k*n.l)}
  // calima pareja por delante del frente de viento
  {const f=e.fr==null?(e.sg>0?-600:AW+600):e.fr,x0=e.sg>0?f:-600,x1=e.sg>0?AW+600:f;if(x1>x0){const g=cx.createLinearGradient(f,0,f+e.sg*130,0);g.addColorStop(0,'rgba(203,213,225,0)');g.addColorStop(1,`rgba(203,213,225,${.42*k})`);cx.save();cx.fillStyle=g;cx.fillRect(x0,-600,x1-x0,AH+1200);cx.restore()}}
  if(e.t<SOPLA&&!o.dead){const C=cen(o);cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const q=(e.t*2.6+i/4)%1,b=(e.sg>0?0:PI)+(i-1.5)*.45,r=lerp(98,24,q);cx.globalAlpha=Math.sin(q*PI)*.9;cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(C.x,C.y,r,b-.3,b+.3);cx.stroke()}cx.restore()}
  if(e.fr==null)return;const u=(e.t-SOPLA)/CRUZA;
  // frente de viento: corrientes largas que acaban en rizo
  cx.save();cx.lineCap='round';for(const L of e.L){const q=(e.t-SOPLA-L.d)/CRUZA*L.v;if(q<=0||q>=1.25)continue;const x=lerp(e.sg>0?-120:AW+120,e.sg>0?AW+300:-300,q/1.1),a=Math.sin(clamp01(q/1.25)*PI);for(const [w,c,z] of [[2.4,'#7dd3fc',.4],[1,'#fff',.95]]){cx.globalAlpha=z*a;cx.strokeStyle=c;cx.lineWidth=L.w*w;cx.beginPath();for(let i=0;i<=16;i++){const v=i/16,X=x-e.sg*L.l*(1-v),Y=L.y+Math.sin(v*4+T*7+L.q)*6;cx.lineTo(X,Y)}const Y=L.y+Math.sin(4+T*7+L.q)*6;for(let i=1;i<=10;i++){const b=i/10*4.6,r=L.b*(1-i/14);cx.lineTo(x+e.sg*Math.sin(b)*r,Y-L.b+Math.cos(b)*r)}cx.stroke()}}cx.restore();
  if(u<1.05){const x=e.fr;cx.save();const g=cx.createLinearGradient(x-e.sg*150,0,x+e.sg*20,0);g.addColorStop(0,'rgba(240,249,255,0)');g.addColorStop(.85,'rgba(240,249,255,.42)');g.addColorStop(1,'rgba(240,249,255,0)');cx.fillStyle=g;cx.fillRect(Math.min(x-e.sg*150,x+e.sg*20),-200,170,AH+400);cx.restore()}}
};
})();
