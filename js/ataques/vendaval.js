// Vendaval (hurricane) — como en los juegos y el anime: el cielo se encapota, el Pokémon bate el aire y a los pies del rival
// nace un tornado que en un instante llega hasta las nubes: lo levanta y lo hace girar entre hojas, piedras y ráfagas, y
// lo deja caer mareado cuando se deshace (puede confundir y no falla con lluvia: lo pone el motor).
(()=>{
const CARGA=.42,NACE=.34,GOLPE=CARGA+NACE,FIN=1.85,DUR=2.35,H=192,N=17;
// radio del embudo a la altura s (0 suelo, 1 nubes) y eje ondulante
const rad=(s,k)=>(15+72*Math.pow(s,1.35))*k,eje=(e,s)=>Math.sin(T*3.1+s*3.4)*15*s;
CUSTOM['hurricane']={
 mv:{cu:'hurricane',r:300,c:1},
 fallback:()=>({n:'Vendaval',key:'hurricane',p:110,cd:8.4,c:1,r:300,u:0,t:'flying',cat:'spe',acc:70,sty:'storm',cu:'hurricane'}),
 start(m,tg,p){m.sc={id:'hurricane',t:0};nuevaFx('hurricane',m,tg,{life:DUR,p,x:tg.x,y:tg.y,D:Array.from({length:22},(_,i)=>({s:R(.05,.95),f:R(0,7),v:R(7,11),k:R(.95,1.35),t:i%3,z:R(3.5,7),i:Math.floor(R(0,6))}))})},
 run(m,dt,s){const tg=m.tg,t=s.t;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=t<CARGA?.22*Math.sin(t/CARGA*PI*4):-.1;m.z=t<CARGA+.4?Math.sin(clamp01(t/(CARGA+.4))*PI)*22:0;return t>=GOLPE+.35||m.dead},
 suelta(e){const t=e.tg;if(e.lev&&t){t.z=0;t.tilt=0;e.lev=0}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if((o.dead&&!e.ok)||(t&&t.dead)){this.suelta(e);if(!e.ok){e.life=0;return}if(e.t<FIN)e.t=FIN}
  if(e.t<CARGA){if(!o.dead){const C=cen(o);for(let i=0;i<2;i++)pt({x:C.x+R(-20,20),y:C.y+R(-24,24),vx:Math.cos(o.a)*R(260,420),vy:Math.sin(o.a)*R(200,320)+R(-30,30),l:.35,c:i?'#e0f2fe':'#fff',s:R(4,7),sh:'k',r:o.a})}if(t&&!t.dead){e.x=t.x;e.y=t.y}return}
  if(e.t<FIN){shk=Math.max(shk,e.t<GOLPE?3:5);for(let i=0;i<2;i++){const a=R(0,7),r=R(50,100);pt({x:e.x+Math.cos(a)*r,y:e.y+4+Math.sin(a)*r*.42,vx:-Math.sin(a)*230-Math.cos(a)*90,vy:Math.cos(a)*95-20,l:.35,c:['#d6d3d1','#e7e5e4','#a8a29e'][Math.floor(R(0,3))],s:R(3,6)})}}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;shk=Math.max(shk,14);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.1;destello(e.x,e.y-34,'#e0f2fe',44)}}
  if(e.ok&&t&&!t.dead&&!t.dmx){if(e.t<FIN){const u=clamp01((e.t-GOLPE)/.3),v=clamp01((FIN-e.t)/.22);e.lev=1;t.kx=t.ky=0;t.freeze=Math.max(t.freeze||0,.08);t.z=(26+Math.sin(T*6)*3)*suave(u)*suave(v);t.a+=dt*24;t.tilt=Math.sin(T*11)*.35*u*v;t.x=lerp(t.x,e.x+eje(e,.2),.15);t.y=lerp(t.y,e.y,.15)}else if(e.lev){this.suelta(e);humo(t.x,t.y+8,'#d6d3d1',3,11);shk=Math.max(shk,6)}}},
 k(e){return suave((e.t-CARGA)/NACE)*(1-.0*e.t)*clamp01((DUR-e.t)/.5)},
 capas(e,tras){const k=this.k(e);if(k<=.02)return;const an=1+(e.t>FIN?(e.t-FIN)*1.2:0),al=clamp01((DUR-e.t)/.45),top=suave((e.t-CARGA)/(NACE*.9));cx.save();cx.lineCap='round';
  for(let i=0;i<N;i++){const s=i/(N-1);if(s>top)break;const x=e.x+eje(e,s),y=e.y+4-s*H,r=rad(s,k*an)*(1+.07*Math.sin(T*13+i*1.9)),ry=r*.27,a0=tras?PI:0;
   cx.globalAlpha=(tras?.5:.3)*al;cx.fillStyle=tras?'#64748b':(i%2?'#cbd5e1':'#94a3b8');cx.beginPath();cx.ellipse(x,y,Math.max(.1,r),Math.max(.1,ry+H/N*.55),0,a0,a0+PI);cx.fill();
   for(let j=0;j<2;j++){const b=(T*(12-s*4)+i*.9+j*PI)%(PI*2),b0=Math.max(a0,Math.min(a0+PI,b)),b1=Math.max(a0,Math.min(a0+PI,b+1.9));if(b1-b0>.08){cx.globalAlpha=(tras?.45:.95)*al;cx.strokeStyle=j?'#e0f2fe':'#fff';cx.lineWidth=2+s*3;cx.beginPath();cx.ellipse(x,y,Math.max(.1,r),Math.max(.1,ry),0,b0,b1);cx.stroke()}}}cx.restore();
  for(const d of e.D){const b=T*d.v+d.f,sn=Math.sin(b);if((sn<0)!==tras||d.s>top)continue;const r=rad(d.s,k*an)*d.k,x=e.x+eje(e,d.s)+Math.cos(b)*r,y=e.y+4-d.s*H+sn*r*.27;if(d.t===0)roca(x,y,d.z*1.3,b*2,d.i,al*k);else{cx.save();cx.translate(x,y);cx.rotate(b*2.3);cx.globalAlpha=al*k;cx.fillStyle=d.t===1?'#65a30d':'#fff';cx.beginPath();cx.ellipse(0,0,d.z*1.3,d.z*.5,0,0,7);cx.fill();cx.restore()}}},
 esuelo(e){const n=suave(e.t/.35)*clamp01((DUR-e.t)/.5);cx.save();cx.globalAlpha=.36*n;cx.fillStyle='#1e293b';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();const k=this.k(e);if(k>0){aura(e.x,e.y+6,86*k,36*k,'#57534e',.6);cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const an=T*(11-i)+i*1.6;cx.globalAlpha=.75*k;cx.strokeStyle=i%2?'#e7e5e4':'#fff';cx.lineWidth=4-i*.6;cx.beginPath();cx.ellipse(e.x,e.y+6,Math.max(.1,(34+i*17)*k),Math.max(.1,(14+i*7)*k),0,an,an+1.8);cx.stroke()}cx.restore()}this.capas(e,true)},
 edraw(e){this.capas(e,false);
  // nubes negras arremolinadas arriba del embudo
  const n=suave(e.t/.4)*clamp01((DUR-e.t)/.45);if(n>0){const Y=e.y-H-6,X=e.x+eje(e,1);for(let i=0;i<14;i++){const b=T*1.7+i/14*PI*2,r=62+(i%3)*34;aura(X+Math.cos(b)*r,Y+Math.sin(b)*r*.2,46,24,i%2?'#475569':'#94a3b8',.72*n)}if(e.t>GOLPE&&e.t<FIN&&Math.sin(T*23)>.93)relampago(X+R(-60,60),Y,X+R(-80,80),Y+R(50,100),{n:5,amp:14,w:2,c:'#bae6fd'})}
  if(e.t<CARGA+.25&&!e.o.dead){const C=cen(e.o);for(let i=0;i<3;i++){const q=(e.t*2.2+i/3)%1;mediaLuna(C.x+Math.cos(e.o.a)*(20+q*110),C.y+Math.sin(e.o.a)*(20+q*110),e.o.a,22+q*26,9,'#f0f9ff',(1-q)*.8*clamp01((CARGA+.25-e.t)/.2))}}
  if(e.ok&&e.t<GOLPE+.3){const u=(e.t-GOLPE)/.3;elipse(e.x,e.y-30,30+u*90,'#fff',1-u,8*(1-u)+1,.5)}}
};
})();
