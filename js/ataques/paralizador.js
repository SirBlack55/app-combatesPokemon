// Paralizador (stun-spore) — como en los juegos y el anime (Vileplume, Breloom): el Pokémon se sacude y suelta un polvo amarillo
// cargado de electricidad estática que rueda por el suelo como una ola baja, sube enroscándose por el rival y lo deja
// agarrotado entre chispazos (la parálisis la pone el motor).
(()=>{
const SUELTA=.3,RUEDA=.5,LLEGA=SUELTA+RUEDA,DUR=LLEGA+1.15,N=86;
CUSTOM['stun-spore']={
 da:LLEGA+.12,mv:{cu:'stun-spore',r:320},
 fallback:()=>({n:'Paralizador',key:'stun-spore',p:0,cd:12.6,c:1,r:320,u:0,t:'leaf',cat:'sta',ef:{a:{k:'par',yo:0},d:'Paraliza'},acc:75,cu:'stun-spore'}),
 visual(m,tg){m.sc={id:'stun-spore',t:0};nuevaFx('stun-spore',m,tg,{life:DUR,x0:m.x,y0:m.y,x:tg.x,y:tg.y,G:Array.from({length:N},(_,i)=>({d:R(0,.2),q:R(-1,1),h:Math.pow(R(0,1),1.6),f:R(0,7),s:R(1.8,4),b:R(0,7),c:['#fde047','#facc15','#f59e0b','#fef9c3'][i%4]}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t<SUELTA+.15?Math.sin(t*46)*.18:0;const f=t>=SUELTA+.3||m.dead;if(f)m.tilt=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<SUELTA)){e.life=0;return}if(!o.dead&&e.t<SUELTA){e.x0=o.x;e.y0=o.y;pt({x:o.x+R(-26,26),y:o.y-R(10,64),vx:R(-80,80),vy:R(10,80),l:.45,c:Math.random()<.5?'#fde047':'#f59e0b',s:R(2.5,4.5)})}e.x=t.x;e.y=t.y-(t.z||0);
  const d=e.t-LLEGA-.12;if(d>=0&&!e.ok){e.ok=1;t.flash=.08;shk=Math.max(shk,6);luz(e.x,e.y,'#facc15',150,.6);onda(e.x,e.y-34,'#facc15',85)}if(d>0&&d<.75){t.x+=Math.sin(T*110)*.9;if(Math.random()<.5)pt({x:e.x+R(-24,24),y:e.y-R(0,64),vx:R(-90,90),vy:R(-90,60),l:.22,c:'#fef08a',s:3,sh:'v',g:1})}},
 sitio(e,g){const u=(e.t-SUELTA*.5-g.d)/RUEDA;if(u<=0)return null;const v=clamp01(u);if(u<1){const dx=e.x-e.x0,dy=e.y-e.y0,L=Math.hypot(dx,dy)||1,fr=Math.sin(v*PI);return{x:lerp(e.x0,e.x,v)-dy/L*g.q*(10+26*fr),y:lerp(e.y0,e.y,v)+6+dx/L*g.q*(6+12*fr)-g.h*(16+20*Math.abs(Math.sin(v*9+g.q*2)))-(1-v)*(1-v)*24*g.h,a:clamp01(u*6)}}
  const w=(u-1)*RUEDA,b=g.b+w*(6-g.h*2),h=clamp01(w/.35)*g.h*84,r=(34-12*g.h)*(1+.1*Math.sin(w*9+g.f));return{x:e.x+Math.cos(b)*r,y:e.y+7-h+Math.sin(b)*r*.34,a:clamp01((DUR-e.t)/.4),z:Math.sin(b)}},
 pinta(e,de){cx.save();for(const g of e.G){const P=this.sitio(e,g);if(!P||(P.z!=null&&(P.z>0)!==de)||(P.z==null&&!de))continue;const br=Math.sin(T*16+g.f);cx.globalAlpha=clamp01(P.a*(.7+.3*br));cx.fillStyle=g.c;cx.beginPath();cx.arc(P.x,P.y,g.s*(.9+.25*br),0,7);cx.fill()}cx.restore()},
 esuelo(e){const o=e.o;if(e.t<SUELTA+.2&&!o.dead)aura(o.x,o.y+6,58,25,'#713f12',.7*suave(e.t/.2));const u=clamp01((e.t-SUELTA*.6)/(RUEDA+.1));if(u>0)for(let i=0;i<7;i++){const q=clamp01(u-i*.055),a=(1-i*.11)*clamp01((LLEGA+.5-e.t)/.4)*clamp01(u*5);aura(lerp(e.x0,e.x,q),lerp(e.y0,e.y,q)-4,38,24,i%2?'#eab308':'#ca8a04',.55*a)}if(e.t>LLEGA-.1){const a=clamp01((DUR-e.t)/.35)*suave((e.t-LLEGA+.1)/.2);aura(e.x,e.y+7,68,29,'#a16207',.75*a);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=T*5+i*2.1;cx.globalAlpha=.85*a;cx.strokeStyle=['#fde047','#f59e0b','#fef9c3'][i];cx.lineWidth=2.6;cx.beginPath();cx.ellipse(e.x,e.y+7,38+i*9,16+i*4,0,an,an+1.5);cx.stroke()}cx.restore()}this.pinta(e,false)},
 edraw(e){this.pinta(e,true);const t=e.tg;if(!e.ok||!t||t.dead){if(e.t>SUELTA&&e.t<LLEGA&&Math.sin(T*50)>.2){const u=clamp01((e.t-SUELTA*.6)/RUEDA),x=lerp(e.x0,e.x,u),y=lerp(e.y0,e.y,u)-10;relampago(x-20,y+R(-10,8),x+22,y+R(-14,8),{n:5,amp:8,w:2,c:'#facc15',a:.9})}return}
  const a=clamp01((DUR-e.t)/.3),C=cen(t);copiaSprite(t,t.x,t.y,.42*a*(.6+.4*Math.sin(T*30)),'sepia(1) saturate(6) hue-rotate(5deg)');for(let i=0;i<4;i++){const y=C.y+32-i*21,z=(Math.floor(T*16)+i)%2?1:-1;relampago(C.x-30*z,y,C.x+30*z,y-15,{n:6,amp:8,w:2.4,c:'#eab308',a})}}
};
})();
