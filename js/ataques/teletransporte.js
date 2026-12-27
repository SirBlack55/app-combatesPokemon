// Teletransporte (teleport) — como en los juegos y el anime (Abra): se concentra, unos anillos de luz lo recorren de arriba abajo, su imagen
// se corta en franjas, se estira hasta ser una línea y desaparece con un «plin» (el cambio de Pokémon lo pone el motor al desaparecer).
(()=>{
const CONC=.45,CORTE=.32,DA=CONC+CORTE,DUR=DA+.6;
CUSTOM['teleport']={
 da:DA,mv:{cu:'teleport'},
 fallback:()=>({n:'Teletransporte',key:'teleport',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{sw:'yo',d:'Cambia de Pokémon (si queda alguien en el equipo)'},acc:0,cu:'teleport'}),
 visual(m){m.sc={id:'teleport',t:0};nuevaFx('teleport',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<CONC?-.1*suave(t/CONC):0;m.invA=t<CONC?null:t<DA+.02?.001:null;const f=t>=DA+.04||m.dead;if(f){m.sqz=0;m.invA=null}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<DA){o.invA=null;e.life=0;return}if(e.t<DA){e.x=o.x;e.y=o.y;const a=R(0,7);if(e.t<CONC)pt({x:o.x+Math.cos(a)*56,y:o.y-36+Math.sin(a)*48,vx:-Math.cos(a)*130,vy:-Math.sin(a)*115,l:.36,c:['#f0abfc','#fff','#67e8f9'][Math.floor(R(0,3))],s:R(2.5,4),g:1})}
  if(e.t>=CONC&&!e.co){e.co=1;destello(e.x,e.y-34,'#fdf4ff',60);shk=Math.max(shk,4)}if(e.t>=DA&&!e.ok){e.ok=1;o.invA=null;destello(e.x,e.y-36,'#fff',52);onda(e.x,e.y-34,'#e879f9',120);luz(e.x,e.y,'#d946ef',170,.6);for(let i=0;i<24;i++){const a=R(0,7);pt({x:e.x+R(-8,8),y:e.y-R(4,70),vx:Math.cos(a)*R(30,190),vy:Math.sin(a)*R(20,120),l:R(.35,.75),c:['#f0abfc','#fff','#67e8f9'][i%3],s:R(2.5,4.5),sh:i%2?'d':'c',r:a,vr:5,g:1})}}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,60*k,27*k,'#701a75',.7);for(let i=0;i<3;i++){const u=(e.t*1.7+i/3)%1;if(e.t<DA)elipse(e.x,e.y+6,62-u*48,i%2?'#67e8f9':'#f0abfc',u*k,3.4,.42)}if(e.ok){const u=(e.t-DA)/.5;if(u<1)elipse(e.x,e.y+6,16+suave(u)*92,'#f5d0fe',1-u,7*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(e.t<CONC){if(o.dead)return;const u=e.t/CONC;copiaSprite(o,o.x,o.y,.6*suave(u),'brightness(1.9) hue-rotate(260deg)');cx.save();for(let i=0;i<3;i++){const v=(u*1.6+i/3)%1,y=e.y+4-v*82;for(const [w,c] of [[7,'#c026d3'],[3,'#fdf4ff']]){cx.globalAlpha=Math.sin(v*PI)*(w>4?.6:1);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(e.x,y,34*Math.sin(.6+v*2),12*Math.sin(.6+v*2),0,0,7);cx.stroke()}}cx.restore();return}
  if(e.t<DA&&!o.dead){const u=(e.t-CONC)/CORTE,n=9,H=92/n;for(let i=0;i<n;i++){const y0=e.y+12-(i+1)*H,d=(i%2?1:-1)*(8+30*u)*Math.sin(clamp01(u*1.3)*PI*.5),q=suave((u-.35)/.65);cx.save();cx.beginPath();cx.rect(e.x-90,y0,180,H+.6);cx.clip();cx.translate(e.x+d*(1-q),0);cx.scale(Math.max(.03,1-q),1);cx.translate(-e.x,0);copiaSprite(o,e.x,e.y,1,`brightness(${1+u*1.6}) hue-rotate(${u*200}deg)`);cx.restore()}cx.save();for(const [w,c] of [[15*u,'#d946ef'],[6*u,'#fff']]){cx.globalAlpha=w>7?.5*u:u;cx.fillStyle=c;cx.fillRect(e.x-w/2,e.y-34-(50+90*u),w,(50+90*u)*2-20)}cx.restore();return}
  if(e.ok){const u=(e.t-DA)/.35;if(u<1){cx.save();cx.globalAlpha=1-u;cx.fillStyle='#fff';const w=6*(1-u),h=140*(1-suave(u*1.4));cx.fillRect(e.x-w/2,e.y-34-h,w,h*2);cx.restore();estrella4(e.x,e.y-36,74*Math.sin(clamp01(u*1.2)*PI*.9+.3),'#fdf4ff',1-u,0)}if(mons.includes(o)&&!o.dead&&e.t<DA+.45)copiaSprite(o,o.x,o.y,.7*(1-(e.t-DA)/.45),'brightness(2.2) hue-rotate(260deg)')}}
};
})();
