// Sombra Vil (shadow-sneak) — como en los juegos: la sombra del Pokémon se estira por el suelo a toda velocidad, se cuela por
// debajo del rival y se levanta a su espalda con los ojos encendidos para darle el zarpazo antes de volver a su dueño.
(()=>{
const EST=.2,VUELTA=.62,DUR=1.25;
CUSTOM['shadow-sneak']={
 mv:{cu:'shadow-sneak',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Sombra Vil',key:'shadow-sneak',p:40,cd:2.6,c:1,r:300,u:0,tk:1,pr:1,t:'ghost',cat:'phy',acc:100,sty:'hit',cu:'shadow-sneak',est:'contacto'}),
 start(m,tg,p){m.sc={id:'shadow-sneak',t:0};nuevaFx('shadow-sneak',m,tg,{life:DUR,p,x0:m.x,y0:m.y,x:tg.x,y:tg.y,sg:tg.x>=m.x?1:-1})},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*14);m.sqz=t<EST?.4*suave(t/EST):.4*clamp01(1-(t-VUELTA)/.15);const f=t>=VUELTA+.15||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!e.ok&&(o.dead||!t||t.dead)){e.life=0;return}if(t){e.x=t.x;e.y=t.y}if(!o.dead){e.x0=o.x;e.y0=o.y}
  if(e.t<EST+.12){const u=clamp01((e.t-.06)/EST);pt({x:lerp(e.x0,e.x,u)+R(-12,12),y:lerp(e.y0,e.y,u)+R(-2,8),vx:0,vy:-R(20,70),l:.4,c:Math.random()<.5?'#6d28d9':'#1e1033',s:R(3,6)})}
  if(e.t>=EST+.14&&!e.ok){e.ok=1;golpe(t,o,e.p);t.flash=.1;const C=cen(t);shk=Math.max(shk,10);luz(e.x,e.y,'#7c3aed',150,.6);for(let i=0;i<20;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(80,280),vy:Math.sin(a)*R(80,240),l:R(.3,.6),c:['#a78bfa','#4c1d95','#1e1033'][i%3],s:R(3,6),sh:i%2?'c':'d',r:a})}}},
 esuelo(e){const o=e.o,ida=suave((e.t-.04)/EST),vu=suave((e.t-VUELTA)/.22),A={x:lerp(e.x0,e.x,vu*0),y:e.y0+6},u0=0,u1=ida*(1-vu);if(u1>0.01){const dx=e.x-e.x0,dy=e.y-e.y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;cx.save();for(const [w,c,a] of [[17,'#4c1d95',.6],[12,'#0b0616',.92]]){cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();for(const s of [1,-1])for(let j=0;j<=16;j++){const i=s>0?j:16-j,u=i/16,q=w*(1-.45*Math.sin(u*PI))*(1+.2*Math.sin(u*14-T*30+s));cx.lineTo(A.x+dx*u*u1+nx*q*s,A.y+dy*u*u1+ny*q*s*.6)}cx.closePath();cx.fill();cx.beginPath();cx.ellipse(A.x+dx*u1,A.y+dy*u1,w*2.1,w*.95,0,0,7);cx.fill()}
   cx.fillStyle='#f0abfc';if(e.t<EST+.1)for(const q of [-1,1]){cx.beginPath();cx.ellipse(A.x+dx*u1+q*7,A.y+dy*u1-1,3.6,2,q*.4,0,7);cx.fill()}cx.restore()}
  if(!o.dead)aura(o.x,o.y+6,46,20,'#1e1033',.8*clamp01((DUR-e.t)/.3));if(e.ok)for(let i=0;i<2;i++){const u=clamp01((e.t-EST-.14-i*.08)/.4);if(u>0&&u<1)elipse(e.x,e.y+5,18+suave(u)*74,i?'#4c1d95':'#a78bfa',1-u,6*(1-u)+1,.42)}
  // se levanta detrás del rival
  const d=e.t-EST,al=suave(d/.1)*(1-suave((e.t-VUELTA+.06)/.16));if(al>0&&!o.dead){const X=e.x+e.sg*20,Y=e.y-6;aura(X,Y-36,62*al,76*al,'#3b0764',.75);cx.save();cx.translate(X,Y+10);cx.scale(1.45,1.45*al);copiaSprite(o,0,-6,.95*al,'brightness(0)');cx.restore();for(const q of [-1,1]){cx.save();cx.translate(X+q*10,Y-62*al);cx.rotate(q*.45);cx.globalAlpha=al;cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(0,0,7,3.4,0,0,7);cx.fill();cx.fillStyle='#fef08a';cx.beginPath();cx.arc(0,0,1.8,0,7);cx.fill();cx.restore()}}},
 edraw(e){if(!e.ok)return;const u=(e.t-EST-.14)/.3,C={x:e.x,y:e.y-34};if(u<1)for(let i=0;i<3;i++){const q=clamp01(u*2.6-i*.22);if(q<=0)continue;cx.save();cx.translate(C.x+(i-1)*17,C.y);cx.rotate(-e.sg*.55);for(const [w,c] of [[11,'#1e1033'],[6.5,'#8b5cf6'],[2.6,'#fae8ff']]){cx.globalAlpha=1-u*u;cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-46);cx.quadraticCurveTo(w*(1-u*.6),-46+46*q,0,-46+92*q);cx.quadraticCurveTo(-w*.4,-46+46*q,0,-46);cx.fill()}cx.restore()}}
};
})();
