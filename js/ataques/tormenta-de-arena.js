// Tormenta de Arena (sandstorm) — como en los juegos y el anime (Tyranitar, Hippowdon): el Pokémon da un pisotón, el suelo se levanta a su alrededor en un remolino, y de lado a lado del campo entra un muro de arena rugiendo, con
// piedras y rachas, que lo tapa todo (el clima lo pone el motor cuando pasa el muro).
(()=>{
const PISA=.34,MURO=.62,DA=1.05,DUR=2.1;
CUSTOM['sandstorm']={
da:DA,mv:{cu:'sandstorm'},
 fallback:()=>({n:'Tormenta de Arena',key:'sandstorm',p:0,cd:12.6,c:1,r:999,u:0,t:'rock',cat:'sta',ef:EFX['sandstorm'],acc:0,cu:'sandstorm'}),
 visual(m){m.sc={id:'sandstorm',t:0};nuevaFx('sandstorm',m,null,{life:DUR,x:m.x,y:m.y,s:m.x>AW/2?-1:1,N:Array.from({length:34},(_,i)=>({y:R(-40,AH+30),r:R(40,86),d:R(0,1),c:i%3,f:R(0,7)})),L:Array.from({length:30},()=>({y:R(20,AH-10),d:R(0,1),l:R(50,150),v:R(1.4,2.4),w:R(2.6,6)}))})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<PISA?34*Math.sin(t/PISA*PI):0;m.sqz=t>=PISA&&t<PISA+.16?.34*(1-(t-PISA)/.16):0;const f=t>=.8||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<PISA){e.life=0;return}if(!o.dead){e.x=o.x;e.y=o.y}if(e.t>=PISA&&!e.pi){e.pi=1;shk=Math.max(shk,16);onda(e.x,e.y+2,'#d6a550',150);escombros(e.x,e.y+4,'#8a6a3c',16,330);humo(e.x,e.y+4,'#d6b98a',9,26);txt.push({x:e.x,y:e.y-96,s:'¡FUUUSH!',c:'#fde68a',l:.7})}if(e.pi&&e.t<1.2){shk=Math.max(shk,5);const b=R(0,7);pt({x:e.x+Math.cos(b)*50,y:e.y-R(0,70),vx:-Math.sin(b)*200,vy:-R(40,150),l:.5,c:['#d6a550','#fde68a','#8a6a3c'][Math.floor(R(0,3))],s:R(3,6)})}},
 esuelo(e){const k=clamp01(e.t/.2),q=clamp01((e.t-MURO)/.4)*clamp01((DUR-e.t)/.7);if(q>0){cx.save();cx.globalAlpha=.42*q;cx.fillStyle='#a16207';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}aura(e.x,e.y+6,62*k*clamp01((DUR-e.t)/.4),28*k,'#713f12',.7);if(e.pi)for(let i=0;i<3;i++){const u=(e.t-PISA)/.7-i*.14;if(u>0&&u<1)elipse(e.x,e.y+6,26+suave(u)*170,['#fff7ed','#fde68a','#d6a550'][i],1-u,12*(1-u)+1,.42)}},
 edraw(e){const o=e.o,d=e.t-PISA;if(d>0&&d<.95&&!o.dead){const a=clamp01((.95-d)/.3);cx.save();cx.lineCap='round';for(let i=0;i<9;i++){const u=i/9,h=u*104*suave(d/.2),r=26+u*34,b=T*13+i*1.1;for(const [w,c] of [[11,'#a16207'],[5,'#fde68a']]){cx.globalAlpha=.75*a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(e.x,e.y+6-h,r,r*.3,0,b,b+2.3);cx.stroke()}}cx.restore()}
  const u=(e.t-MURO)/.85;if(u<=0)return;const a=clamp01((DUR-e.t)/.6),W=AW+420,fx=v=>e.s>0?-210+v*W:AW+210-v*W;cx.save();for(const n of e.N){const v=u*1.25-n.d*.42;if(v<0||v>1)continue;const X=fx(v),Y=n.y+Math.sin(v*9+n.f)*14;aura(X,Y,n.r*2.3,n.r*1.35,['#a16207','#92400e','#b45309'][n.c],.95*a);aura(X-n.r*.3,Y-n.r*.45,n.r*1.35,n.r*.7,['#d6a550','#ca8a04','#fde68a'][n.c],.8*a)}cx.lineCap='round';for(const l of e.L){const v=((e.t-MURO)*l.v+l.d)%1,q=clamp01(u*3)*a,X=fx(v);cx.globalAlpha=.75*q;cx.strokeStyle=l.w>4?'#fde68a':'#fff7ed';cx.lineWidth=l.w;cx.beginPath();cx.moveTo(X,l.y);cx.quadraticCurveTo(X-e.s*l.l*.5,l.y-7,X-e.s*l.l,l.y+Math.sin(l.d*20)*9);cx.stroke()}cx.restore();for(let i=0;i<7;i++){const v=((e.t-MURO)*1.5+i/7)%1;roca(fx(v),50+((i*97)%(AH-90))+Math.sin(v*14+i)*18,5+i%3*3,T*8+i,i,clamp01(u*3)*a)}}
};
})();
