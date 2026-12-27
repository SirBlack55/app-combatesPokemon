// Danza Pétalo (petal-dance) — como en los juegos y el anime (Vileplume, Lilligant): el Pokémon baila dando vueltas entre pétalos, los recoge en un remolino
// y lo manda contra el rival, que queda dentro de un torbellino de flores (se repite 2 o 3 veces y acaba confuso: lo pone el motor). Choca
// como onda.
(()=>{
const BAILA=.45,VUELA=.3,GOLPE=BAILA+VUELA,DUR=1.6,CO=['#f9a8d4','#f472b6','#fbcfe8','#fde68a'];
function pet(x,y,s,r,c,a){if(a<=0||s<1)return;cx.save();cx.translate(x,y);cx.rotate(r);cx.globalAlpha=clamp01(a);cx.fillStyle=c;cx.strokeStyle='#9d174d';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(0,s);cx.bezierCurveTo(-s*1.1,s*.2,-s*.7,-s*1.1,0,-s*.65);cx.bezierCurveTo(s*.7,-s*1.1,s*1.1,s*.2,0,s);cx.fill();cx.stroke();cx.restore()}
CUSTOM['petal-dance']={
 mv:{cu:'petal-dance',c:1,est:'distancia'},
 fallback:()=>({n:'Danza Pétalo',key:'petal-dance',p:120,cd:8.4,c:1,r:300,u:1,t:'leaf',cat:'spe',acc:100,sty:'storm',cu:'petal-dance',est:'distancia'}),
 start(m,tg,p){m.sc={id:'petal-dance',t:0};nuevaFx('petal-dance',m,tg,{life:DUR,p,x:m.x,y:m.y,x1:tg.x,y1:tg.y,K:Array.from({length:42},(_,i)=>({b:i*2.4,h:(i+.5)/42,s:R(5,8.5),v:R(.8,1.25),c:CO[i%4],f:R(0,7)}))})},
 run(m,dt,s){const t=s.t;if(t<BAILA){m.a+=dt*15;m.z=11*Math.abs(Math.sin(t/BAILA*PI*2));m.tilt=Math.sin(t*14)*.12}else{m.z=0;m.tilt=0;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*18)}const f=t>=GOLPE||m.dead;if(f)m.z=m.tilt=0;return f},
 pos(e){const u=clamp01((e.t-BAILA)/VUELA),v=u*u*(3-2*u);return{x:lerp(e.x,e.x1,v),y:lerp(e.y,e.y1,v),u}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||(o.dead&&e.t<BAILA)){e.life=0;return}if(e.t<BAILA){e.x=o.x;e.y=o.y}if(!t.dead){e.x1=t.x;e.y1=t.y}const P=this.pos(e);if(e.t<1.3&&Math.random()<.6){const a=R(0,7);pt({x:P.x+Math.cos(a)*50,y:P.y-R(0,70),vx:-Math.sin(a)*R(60,160),vy:R(-50,30),gy:50,sw:80,l:R(.5,.9),c:CO[Math.floor(R(0,4))],s:R(3.5,5.5),sh:'l',r:a,vr:5})}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;golpe(t,o,e.p);if(!t.dead)t.flash=.12;hs=Math.max(hs,.04);shk=Math.max(shk,15);destello(e.x1,e.y1-34,'#fdf2f8',82);onda(e.x1,e.y1-30,'#f472b6',145);luz(e.x1,e.y1,'#f472b6',190,.6);for(let i=0;i<28;i++){const a=R(0,7);pt({x:e.x1,y:e.y1-30,vx:Math.cos(a)*R(80,300),vy:Math.sin(a)*R(70,240)-40,gy:90,sw:90,l:R(.6,1.1),c:CO[i%4],s:R(4,6.5),sh:'l',r:a,vr:R(-7,7)})}}},
 esuelo(e){const P=this.pos(e),k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(P.x,P.y+6,(60+18*P.u)*k,(27+8*P.u)*k,'#9d174d',.6);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const b=T*9+i*2.1;cx.globalAlpha=.85*k;cx.strokeStyle=['#f9a8d4','#86efac','#fdf2f8'][i];cx.lineWidth=4;cx.beginPath();cx.ellipse(P.x,P.y+6,34+i*11,14+i*5,0,b,b+1.8);cx.stroke()}cx.restore();this.pinta(e,P,k,false);if(e.ok){const u=(e.t-GOLPE)/.5;if(u<1)elipse(e.x1,e.y1+6,22+suave(u)*110,'#fbcfe8',1-u,8*(1-u)+1,.42)}},
 pinta(e,P,k,del){const ab=e.ok?1+suave((e.t-GOLPE)/.7)*.8:1;for(const q of e.K){const b=q.b+T*9*q.v,z=Math.sin(b);if((z>=0)!==del)continue;const kk=clamp01((e.t-q.h*.25)/.15)*k,r=(24+q.h*38)*ab;pet(P.x+Math.cos(b)*r,P.y+4-q.h*102+z*r*.34,q.s*(.85+.25*z),T*6+q.f,q.c,kk)}},
 edraw(e){const P=this.pos(e),k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const h=i/5,b=T*11+i*1.3,r=(26+h*36);cx.globalAlpha=.6*k;cx.strokeStyle=i%2?'#fdf2f8':'#f9a8d4';cx.lineWidth=5;cx.beginPath();cx.ellipse(P.x,P.y-h*96,r,r*.34,0,b,b+1.5);cx.stroke()}cx.restore();this.pinta(e,P,k,true);if(e.ok){const u=(e.t-GOLPE)/.35;if(u<1)estrella4(e.x1,e.y1-32,90*(1-u*.4),'#fdf2f8',1-u,.3)}}
};
})();
