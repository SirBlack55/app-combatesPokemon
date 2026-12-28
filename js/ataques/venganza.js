// Venganza (bide) — como en los juegos y el anime (el Metapod y el Squirtle de Ash, Onix): el Pokémon hinca los pies, aprieta los dientes y aguanta: tiembla cada vez más rojo, con piedrecitas flotando alrededor. Si le
// pegan, toda esa rabia sale de golpe en un chorro rojo hacia el que le dio (devuelve el doble: el daño lo pone el motor).
(()=>{
const DUR=1;
CUSTOM['bide']={
 mv:{cu:'bide'},
 fallback:()=>({n:'Venganza',key:'bide',p:0,cd:14,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{c:ESP['bide'],d:ESP['bide'].d},acc:0,cu:'bide'}),
 visual(m){m.sc={id:'bide',t:0};nuevaFx('bide',m,null,{life:DUR,x:m.x,y:m.y});for(const q of ents)if((q.cu==='_aguante'||q.cu==='_guardia')&&q.o===m)q.life=0;nuevaFx('_aguante',m,null,{deco:true,life:9,x:m.x,y:m.y,cn:m.cnt,ul:2.5,L:Array.from({length:7},(_,i)=>({b:i*.9,r:R(38,56),h:R(16,64),s:R(7,12),i}))})},
 start(){},
 run(m,dt,s){m.sqz=.24*Math.sin(clamp01(s.t/.3)*PI);const f=s.t>=.42||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t>=.15&&!e.pi){e.pi=1;shk=Math.max(shk,9);escombros(e.x,e.y+4,'#78716c',10,230);humo(e.x,e.y+6,'#d6d3d1',6,17);onda(e.x,e.y+2,'#ef4444',90)}},
 esuelo(e){if(!e.pi)return;const u=(e.t-.15)/.45,a=clamp01((DUR-e.t)/.3);if(u<1)elipse(e.x,e.y+6,20+suave(u)*74,'#fca5a5',1-u,8*(1-u)+1,.42);cx.save();cx.lineCap='round';cx.globalAlpha=.8*a;cx.strokeStyle='#1c1917';cx.lineWidth=3.2;for(let i=0;i<6;i++){const b=i*1.05+.4;cx.beginPath();cx.moveTo(e.x+Math.cos(b)*14,e.y+8+Math.sin(b)*6);cx.lineTo(e.x+Math.cos(b+.14)*28,e.y+8+Math.sin(b+.14)*12);cx.lineTo(e.x+Math.cos(b)*44,e.y+8+Math.sin(b)*19);cx.stroke()}cx.restore()},
 edraw(){}
};
// La rabia que se va acumulando, y el chorro con el que la suelta (decoración: el daño ya lo ha hecho el motor)
CUSTOM['_aguante']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(e.fin!=null){e.fin-=dt;e.life=Math.max(0,e.fin);if(e.dev&&e.fin>.35){shk=Math.max(shk,12);for(let i=0;i<3;i++){const a=R(0,7);pt({x:e.B.x,y:e.B.y,vx:Math.cos(a)*R(90,320),vy:Math.sin(a)*R(80,270),l:R(.25,.5),c:['#ef4444','#fff','#fca5a5'][i],s:R(3,6),sh:'v',r:a})}}return}
  e.life=9;const c=o.cnt;if(c&&c===e.cn&&!o.dead){e.x=o.x;e.y=o.y-(o.z||0);e.ul=c.l;if(Math.random()<.35)pt({x:e.x+R(-26,26),y:e.y-R(10,66),vx:R(-12,12),vy:-R(40,110),l:.4,c:'#fca5a5',s:R(4,7)});return}
  if(e.ul>.05&&!o.dead&&e.cn&&e.t>.05){e.fin=.85;e.dev=1;const t=o.tg;e.A={x:e.x,y:e.y-34};e.B=t?cen(t):{x:e.x+200*(Math.cos(o.a)<0?-1:1),y:e.y-34};shk=Math.max(shk,20);hs=Math.max(hs,.08);destello(e.A.x,e.A.y,'#fff',84);destello(e.B.x,e.B.y,'#fff',92);onda(e.A.x,e.A.y,'#ef4444',140);onda(e.B.x,e.B.y,'#ef4444',180);luz(e.B.x,e.B.y+34,'#ef4444',220,.7);txt.push({x:e.A.x,y:e.A.y-62,s:'¡VENGANZA!',c:'#fecaca',l:.9})}else e.fin=.2},
 k(e){return suave(e.t/.35)*(e.fin!=null?clamp01(e.fin/.2):1)},
 esuelo(e){if(e.dev)return;const k=this.k(e),q=clamp01(e.t/2.4);aura(e.x,e.y+7,(54+26*q)*k,(24+12*q)*k,'#7f1d1d',.85);for(let i=0;i<2;i++){const u=1-((e.t*(1.2+q)+i/2)%1);elipse(e.x,e.y+7,14+u*62,'#f87171',(1-u)*k,4,.42)}},
 edraw(e){const o=e.o,q=clamp01(e.t/2.4);if(!e.dev){const k=this.k(e);if(o.dead||k<=0)return;copiaSprite(o,o.x+Math.sin(T*80)*(.6+2.4*q),o.y,(.3+.4*q)*k*(.8+.2*Math.sin(T*(12+20*q))),'brightness(1.1) sepia(1) saturate(8) hue-rotate(-45deg)');aura(e.x,e.y-34,(44+10*q)*k,(48+10*q)*k,'#dc2626',.4+.25*q);for(const l of e.L){const b=l.b+T*.8;roca(e.x+Math.cos(b)*l.r,e.y-l.h*k*(.4+.6*q)+Math.sin(b)*l.r*.32+Math.sin(T*3+l.i)*3,l.s*k,b,l.i,k)}cx.save();cx.lineCap='round';cx.lineWidth=4;for(const s of [-1,1]){const X=e.x+22,Y=e.y-78;cx.globalAlpha=k*(.6+.4*Math.sin(T*14));cx.strokeStyle='#ef4444';cx.beginPath();cx.moveTo(X+s*3,Y-9);cx.lineTo(X+s*3,Y-3);cx.lineTo(X+s*9,Y-3);cx.moveTo(X+s*3,Y+9);cx.lineTo(X+s*3,Y+3);cx.lineTo(X+s*9,Y+3);cx.stroke()}cx.restore();return}
  const d=.85-e.fin,v=clamp01(d/.08),f=clamp01(e.fin/.35),x=lerp(e.A.x,e.B.x,v),y=lerp(e.A.y,e.B.y,v);rayoCapas(e.A.x,e.A.y,x,y,[[62*f,'#7f1d1d',.75],[44*f,'#ef4444',.95],[25*f,'#fca5a5',1],[11*f,'#fff',1]],1,.08);const an=Math.atan2(e.B.y-e.A.y,e.B.x-e.A.x),L=Math.hypot(e.B.x-e.A.x,e.B.y-e.A.y);cx.save();cx.translate(e.A.x,e.A.y);cx.rotate(an);cx.globalAlpha=f;for(let j=0;j<2;j++){cx.strokeStyle=j?'#fff':'#fecaca';cx.lineWidth=3.4;cx.beginPath();for(let i=0;i<=26;i++){const u=i/26*v;cx.lineTo(u*L,Math.sin(u*15-T*34+j*PI)*30*f*Math.sin(u*PI*.9+.2))}cx.stroke()}cx.restore();estrella4(e.A.x,e.A.y,70*f,'#fecaca',f,T*3);if(v>=1){estrella4(e.B.x,e.B.y,112*f,'#fff',f,-T*4)}}};
})();
