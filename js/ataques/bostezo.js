// Bostezo (yawn) — como en los juegos y el anime (Slakoth, Snorlax): el Pokémon abre la boca en un bostezo larguísimo y le sale
// una pompa enorme que flota perezosa hasta el rival, se le posa en la cabeza y revienta; al rival se le pega el sueño y
// empieza a cabecear (se duerme al cabo de un rato: lo pone el motor).
(()=>{
const ABRE=.5,VUELO=.8,LLEGA=ABRE+VUELO,DUR=LLEGA+1.1;
function pompa(x,y,r,a,f){if(a<=0||r<1)return;const w=1+.07*Math.sin(T*7+f),h=2-w;cx.save();cx.translate(x,y);cx.scale(w,h);cx.globalAlpha=clamp01(a);const g=cx.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'rgba(251,207,232,.25)');g.addColorStop(.7,'rgba(244,114,182,.38)');g.addColorStop(1,'rgba(192,38,211,.75)');cx.fillStyle=g;cx.strokeStyle='#86198f';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.stroke();cx.strokeStyle='#fdf2f8';cx.lineCap='round';cx.lineWidth=Math.max(1.5,r*.13);cx.beginPath();cx.arc(0,0,r*.72,PI*1.05,PI*1.45);cx.stroke();cx.fillStyle='#fdf2f8';cx.beginPath();cx.arc(r*.45,r*.45,r*.09,0,7);cx.fill();cx.restore()}
function zeta(x,y,s,a,rot){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(const [w,c] of [[8,'#4a044e'],[4,'#f5d0fe']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-7,-8);cx.lineTo(7,-8);cx.lineTo(-7,8);cx.lineTo(7,8);cx.stroke()}cx.restore()}
CUSTOM['yawn']={
 da:LLEGA,mv:{cu:'yawn',r:320},
 fallback:()=>({n:'Bostezo',key:'yawn',p:0,cd:12.6,c:1,r:320,u:0,t:'normal',cat:'sta',ef:{a:{k:'yawn',yo:0},d:'Da sueño'},acc:100,cu:'yawn'}),
 visual(m,tg){m.sc={id:'yawn',t:0};nuevaFx('yawn',m,tg,{life:DUR,sg:tg.x>=m.x?1:-1,x0:m.x,y0:m.y-40,x:tg.x,y:tg.y})},
 start(){},
 run(m,dt,s){const t=s.t,q=suave(t/.3)*clamp01((ABRE+.25-t)/.2);if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*8);m.sqz=-.24*q;m.tilt=-.16*q*(m.tg&&m.tg.x<m.x?-1:1);const f=t>=ABRE+.3||m.dead;if(f){m.sqz=0;m.tilt=0}return f},
 pos(e){const u=clamp01((e.t-ABRE)/VUELO),v=suave(u);return{u,x:lerp(e.x0+e.sg*34,e.x,v),y:lerp(e.y0,e.y-82,v)-Math.sin(u*PI)*30+Math.sin(e.t*6)*6}},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<ABRE)){if(t&&e.ti)t.tilt=0;e.life=0;return}if(!o.dead&&e.t<ABRE){const C=cen(o);e.x0=C.x;e.y0=C.y-10}e.x=t.x;e.y=t.y-(t.z||0);
  if(e.t>.12&&!e.a1){e.a1=1;txt.push({x:e.x0,y:e.y0-52,s:'Aaaaah…',c:'#fbcfe8',l:1})}
  if(e.t<ABRE&&Math.random()<.5)pt({x:e.x0+e.sg*R(50,80),y:e.y0+R(-24,24),vx:-e.sg*R(90,150),vy:R(-10,10),l:.35,c:'#f5d0fe',s:R(2.5,4)});
  if(e.t>=LLEGA&&!e.ok){e.ok=1;shk=Math.max(shk,3);onda(e.x,e.y-70,'#e879f9',70);for(let i=0;i<20;i++){const a=i/20*PI*2;pt({x:e.x+Math.cos(a)*24,y:e.y-78+Math.sin(a)*24,vx:Math.cos(a)*R(60,150),vy:Math.sin(a)*R(50,130),gy:110,l:R(.35,.7),c:['#f5d0fe','#e879f9','#fbcfe8'][i%3],s:R(2.5,5),sh:i%2?'o':'c'})}}
  const d=e.t-LLEGA;if(d>.1&&d<1&&!t.sc&&!t.lw&&!t.lunge){e.ti=1;t.tilt=.2*Math.sin(d*6.3)*clamp01((1-d)/.2)}else if(e.ti){e.ti=0;t.tilt=0}},
 esuelo(e){const o=e.o,k=suave(e.t/.3)*clamp01((ABRE+.4-e.t)/.3);if(!o.dead)aura(o.x,o.y+6,56*k,24*k,'#701a75',.5);if(!e.ok&&e.t>ABRE){const P=this.pos(e);sombra(P.x,lerp(o.y,e.y,P.u)+8,17,.2)}if(e.ok){const a=clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,60,26,'#86198f',.55*a);for(let i=0;i<2;i++)elipse(e.x,e.y+6,34+i*16+4*Math.sin(T*4+i),'#e879f9',.7*a,2.4,.42)}},
 edraw(e){const o=e.o;if(!e.ok){if(e.t<ABRE){const k=suave((e.t-.1)/(ABRE-.1));if(k>0){const x=e.x0+e.sg*(12+22*k),y=e.y0;cx.save();cx.fillStyle='#4a044e';cx.beginPath();cx.ellipse(e.x0+e.sg*13,e.y0,5+5*k,4+9*k,0,0,7);cx.fill();cx.fillStyle='#fb7185';cx.beginPath();cx.ellipse(e.x0+e.sg*13,e.y0+5*k,4+3*k,3+3*k,0,0,7);cx.fill();cx.restore();pompa(x,y,26*k,.95,0)}}else{const P=this.pos(e);for(let i=1;i<4;i++){const u=Math.max(0,P.u-.1*i),v=suave(u);if(u>0)pompa(lerp(e.x0+e.sg*34,e.x,v),lerp(e.y0,e.y-82,v)-Math.sin(u*PI)*30+16+Math.sin(e.t*5+i*2)*7,8-i*1.6,.8,i*2)}pompa(P.x,P.y,26+5*P.u,1,0)}return}
  const d=e.t-LLEGA,a=clamp01((DUR-e.t)/.3),t=e.tg;copiaSprite(t,t.x,t.y,.3*a*(.6+.4*Math.sin(d*6)),'sepia(1) saturate(4) hue-rotate(250deg)');for(let i=0;i<3;i++){const u=(d-.15-i*.22)/.75;if(u>0&&u<1)zeta(e.x+16+u*28+Math.sin(u*7)*6,e.y-66-u*42,.7+u*.7,Math.sin(u*PI)*1.3,.2*Math.sin(u*6))}}
};
})();
