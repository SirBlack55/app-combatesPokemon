// Somnífero (sleep-powder) — como en los juegos y el anime (Butterfree, Vileplume): el Pokémon sacude una nube de polvillo
// verde azulado y brillante que flota despacio hasta el rival y le nieva encima; al rival se le caen los párpados, cabecea y
// se queda frito con su pompita (el sueño lo pone el motor).
(()=>{
const SOPLA=.35,VUELO=.6,NIEVA=SOPLA+VUELO,DUR=NIEVA+1.35,N=92;
CUSTOM['sleep-powder']={
 mv:{cu:'sleep-powder',r:320},
 fallback:()=>({n:'Somnífero',key:'sleep-powder',p:0,cd:12.6,c:1,r:320,u:0,t:'leaf',cat:'sta',ef:{a:{k:'slp',yo:0},d:'Duerme'},acc:75,cu:'sleep-powder'}),
 visual(m,tg){m.sc={id:'sleep-powder',t:0};nuevaFx('sleep-powder',m,tg,{life:DUR,x0:m.x,y0:m.y-44,x:tg.x,y:tg.y,G:Array.from({length:N},(_,i)=>({d:R(0,.34),x:R(-56,56),y:-R(66,108),a:R(0,7),r:R(4,34),s:R(1.6,3.6),f:R(0,7),v:R(.55,.95),c:['#5eead4','#a7f3d0','#93c5fd','#c4b5fd'][i%4]})),B:Array.from({length:7},()=>({x:R(-42,42),y:-R(76,102),r:R(24,38),f:R(0,7)}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t<SOPLA+.3?Math.sin(t*40)*.13:0;m.sqz=t<SOPLA?.14*Math.sin(t*28):0;const f=t>=SOPLA+.4||m.dead;if(f){m.tilt=0;m.sqz=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<SOPLA)){if(t&&e.ti)t.tilt=0;e.life=0;return}e.x=t.x;e.y=t.y-(t.z||0);if(e.t<SOPLA&&!o.dead){const C=cen(o);e.x0=C.x;e.y0=C.y-14;pt({x:C.x+R(-24,24),y:C.y-R(6,34),vx:R(-60,60),vy:-R(30,90),gy:60,l:.6,c:['#5eead4','#c4b5fd','#fff'][Math.floor(R(0,3))],s:R(2,4),sh:'s',r:R(0,3)})}
  const d=e.t-NIEVA;if(d>.15&&d<1.05){e.ti=1;if(!t.sc&&!t.lw&&!t.lunge)t.tilt=.2*Math.sin((d-.15)*7)*suave((d-.15)/.3)*clamp01((1.05-d)/.2)}else if(e.ti){e.ti=0;t.tilt=0}
  if(d>=1&&!e.po){e.po=1;const C=cen(t);pt({x:C.x+20,y:C.y-6,vx:20,vy:-20,l:.3,c:'#e0f2fe',s:7,sh:'o'});for(let i=0;i<6;i++){const a=i;pt({x:C.x+24,y:C.y-8,vx:Math.cos(a)*70,vy:Math.sin(a)*70,l:.25,c:'#e0f2fe',s:2.6})}}},
 sitio(e,g){const u=(e.t-SOPLA*.45-g.d)/VUELO;if(u<=0)return null;const X=e.x+g.x,Y=e.y+g.y;if(u<1){const v=suave(u),bo=Math.sin(u*PI);return{x:lerp(e.x0+Math.cos(g.a)*g.r*.6,X,v)+Math.sin(T*4+g.f)*9*bo,y:lerp(e.y0+Math.sin(g.a)*g.r*.5,Y,v)-bo*34+Math.cos(T*3+g.f)*7*bo,a:clamp01(u*6)}}const w=(u-1)*VUELO*g.v,h=w*108;if(h>-g.y+8)return{x:X*.0+e.x+g.x*.92,y:e.y+8+(g.f-3.5)*3,a:clamp01((DUR-e.t)/.4)*.7,s:1};return{x:X+Math.sin(w*5+g.f)*10,y:Y+h,a:1}},
 esuelo(e){const o=e.o;if(e.t<SOPLA+.2&&!o.dead){const k=Math.sin(clamp01(e.t/(SOPLA+.2))*PI);aura(o.x,o.y+5,56*k,24*k,'#0f766e',.6)}const d=e.t-NIEVA+.2;if(d>0){const k=suave(d/.35),a=clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,68*k,30*k,'#0f766e',.6*a);cx.save();cx.lineCap='round';for(let i=0;i<3;i++){const an=-T*1.6+i*2.1;cx.globalAlpha=.75*a*k;cx.strokeStyle=['#5eead4','#c4b5fd','#e0f2fe'][i];cx.lineWidth=2.4;cx.beginPath();cx.ellipse(e.x,e.y+6,46+i*7,19+i*3,0,an,an+1.4);cx.stroke()}cx.restore()}},
 edraw(e){const t=e.tg,u=clamp01((e.t-SOPLA*.6)/VUELO),q=clamp01((e.t-.1)/.25)*clamp01((NIEVA+.95-e.t)/.4);
  if(q>0)for(const b of e.B){const v=suave(u),bo=Math.sin(u*PI);aura(lerp(e.x0+b.x*.35-34*Math.sin(u*PI)*(e.x>e.x0?1:-1)*(.5+b.f/7),e.x+b.x,v)+Math.sin(T*1.6+b.f)*6,lerp(e.y0+(b.y+90)*.6,e.y+b.y,v)-bo*34,b.r*(.7+.5*v),b.r*(.5+.35*v),b.f>3.5?'#2dd4bf':'#a78bfa',.36*q)}
  cx.save();for(const g of e.G){const P=this.sitio(e,g);if(!P)continue;const br=.55+.45*Math.sin(T*9+g.f);cx.globalAlpha=clamp01(P.a*(.55+.45*br));cx.fillStyle=g.c;const s=g.s*(.8+.5*br);cx.beginPath();cx.moveTo(P.x,P.y-s*1.5);cx.lineTo(P.x+s*.75,P.y);cx.lineTo(P.x,P.y+s*1.5);cx.lineTo(P.x-s*.75,P.y);cx.closePath();cx.fill()}cx.restore();
  if(!t||t.dead)return;const d=e.t-NIEVA,C=cen(t);if(d>.35&&!e.po){const k=suave((d-.35)/.5),r=(5+9*k)*(1+.16*Math.sin(d*11)),x=C.x+18+r*.7,y=C.y-8;cx.save();cx.globalAlpha=.9;cx.fillStyle='rgba(186,230,253,.55)';cx.strokeStyle='#0c4a6e';cx.lineWidth=1.8;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(x-r*.35,y-r*.4,r*.28,r*.17,-.6,0,7);cx.fill();cx.restore()}
}
};
})();
