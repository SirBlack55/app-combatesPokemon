// Onda Trueno (thunder-wave) — como en los juegos y el anime: el Pokémon chisporrotea y suelta una onda de anillos
// eléctricos que avanza creciendo hasta el rival; los anillos se cierran sobre él en una jaula de electricidad que gira en
// tres ejes y lo deja agarrotado (la parálisis la pone el motor).
(()=>{
const CARGA=.3,VIAJE=.34,CAD=.09,N=4,LLEGA=CARGA+VIAJE,JAULA=.75,DUR=LLEGA+JAULA+.4;
// Elipse eléctrica: contorno quebrado que cambia cada fotograma
function aro(x,y,rx,ry,rot,w,c,a,am){if(a<=0||rx<1||ry<.5)return;const n=26,P=[];for(let i=0;i<n;i++){const b=i/n*PI*2,q=1+(Math.random()-.5)*(am==null?.16:am),X=Math.cos(b)*rx*q,Y=Math.sin(b)*ry*q;P.push([x+X*Math.cos(rot)-Y*Math.sin(rot),y+X*Math.sin(rot)+Y*Math.cos(rot)])}cx.save();cx.lineJoin='round';for(const [k,col,al] of [[3.2,'#a16207',.45],[1.7,c,1],[.6,'#fffbeb',1]]){cx.globalAlpha=clamp01(al*a);cx.strokeStyle=col;cx.lineWidth=w*k;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.stroke()}cx.restore()}
CUSTOM['thunder-wave']={
 mv:{cu:'thunder-wave',r:320},
 fallback:()=>({n:'Onda Trueno',key:'thunder-wave',p:0,cd:12.6,c:1,r:320,u:0,t:'elec',cat:'sta',ef:{a:{k:'par',yo:0},d:'Paraliza'},acc:90,cu:'thunder-wave'}),
 visual(m,tg){m.sc={id:'thunder-wave',t:0};nuevaFx('thunder-wave',m,tg,{life:DUR,ax:m.x,ay:m.y-34})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);if(t<CARGA)m.x+=Math.sin(t*110)*.8;m.sqz=t<CARGA?.22*t/CARGA:t<CARGA+.14?-.2:0;return t>=CARGA+N*CAD+.1||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<CARGA)){e.life=0;return}if(e.t<CARGA+N*CAD&&!o.dead){const A=cen(o);e.ax=A.x+Math.cos(o.a)*18;e.ay=A.y+Math.sin(o.a)*10}
  if(e.t<CARGA){const a=R(0,7);pt({x:e.ax+Math.cos(a)*48,y:e.ay+Math.sin(a)*42,vx:-Math.cos(a)*200,vy:-Math.sin(a)*180,l:.22,c:'#fde047',s:3,sh:'v',g:1})}
  if(e.t>=LLEGA&&!e.ok){e.ok=1;const C=cen(t);shk=Math.max(shk,8);t.flash=.1;destello(C.x,C.y,'#fef9c3',48);luz(t.x,t.y,'#facc15',160,.6);chispas(C.x,C.y,'#fde047',14,320)}
  if(e.ok&&e.t<LLEGA+JAULA){t.x+=Math.sin(T*120)*.8;if(Math.random()<.5){const C=cen(t),a=R(0,7);pt({x:C.x+Math.cos(a)*38,y:C.y+Math.sin(a)*38,vx:Math.cos(a)*90,vy:Math.sin(a)*90,l:.25,c:'#fde047',s:2.6,sh:'v',g:1})}}},
 esuelo(e){const t=e.tg,o=e.o;if(e.t<CARGA&&!o.dead)aura(o.x,o.y+5,54*e.t/CARGA,23*e.t/CARGA,'#ca8a04',.55);if(e.ok&&t){const k=clamp01((DUR-e.t)/.35);aura(t.x,t.y+6,56*k,24*k,'#ca8a04',.55*k);for(let i=0;i<2;i++){const a=R(0,7);relampago(t.x,t.y+6,t.x+Math.cos(a)*58,t.y+6+Math.sin(a)*24,{n:5,amp:8,w:1.5,c:'#facc15',a:k})}}},
 edraw(e){const o=e.o,t=e.tg;if(!t)return;const C=cen(t),an=Math.atan2(C.y-e.ay,C.x-e.ax);
  if(e.t<CARGA&&!o.dead){const k=e.t/CARGA;aura(e.ax,e.ay,26*k,26*k,'#eab308',.7);aro(e.ax,e.ay,17*k,17*k,0,1.6,'#facc15',1,.4);for(let i=0;i<2;i++){const a=R(0,7);relampago(e.ax,e.ay,e.ax+Math.cos(a)*34*k,e.ay+Math.sin(a)*34*k,{n:4,amp:7,w:1.6,c:'#facc15'})}}
  let px=null,py;for(let i=N-1;i>=0;i--){const u=(e.t-CARGA-i*CAD)/VIAJE;if(u<=0||u>=1)continue;const x=lerp(e.ax,C.x,u),y=lerp(e.ay,C.y,u),r=lerp(13,44,u);aro(x,y,r*.34,r,an,2.5,'#facc15',clamp01(u*6));aura(x,y,r*.7,r*.9,'#ca8a04',.28);if(px!=null)for(const q of [-1,1])relampago(px-Math.sin(an)*q*r*.6,py+Math.cos(an)*q*r*.6,x-Math.sin(an)*q*r*.8,y+Math.cos(an)*q*r*.8,{n:4,amp:7,w:1.4,c:'#fde047',a:.8});px=x;py=y}
  if(e.ok){const d=e.t-LLEGA,k=suave(d/.16),f=clamp01((JAULA+.25-d)/.25),r=lerp(62,41,k)*(1+(1-f)*.5);if(f>0){aura(C.x,C.y,r*1.15,r*1.15,'#eab308',.28*f);for(let i=0;i<3;i++)aro(C.x,C.y,r,Math.max(3,r*Math.abs(Math.sin(T*3.4+i*1.05))),i*1.05+T*.8,2,i===1?'#fb923c':'#facc15',f);aro(C.x,C.y,r,r,0,1.5,'#fde047',f*.9,.1);if(Math.random()<.7){const a=R(0,7);relampago(C.x+Math.cos(a)*r,C.y+Math.sin(a)*r,C.x-Math.cos(a+.5)*r,C.y-Math.sin(a+.5)*r,{n:8,amp:14,w:2,c:'#facc15',a:f})}}}}
};
})();
