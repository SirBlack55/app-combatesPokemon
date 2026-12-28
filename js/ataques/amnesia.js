// Amnesia (amnesia) — como en los juegos y el anime (Slowpoke, Psyduck, Snorlax): al Pokémon se le va el santo al cielo; en un globo de pensamiento el garabato de sus preocupaciones se va borrando mientras le saltan
// interrogaciones de la cabeza… hasta que queda en blanco, «…», y ya nada le afecta (sube mucho la Defensa Especial).
(()=>{
const FIN=1.02,DUR=1.75;
function interro(x,y,s,an,c,a){if(a<=0||s<.05)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineCap=cx.lineJoin='round';for(const [w,q] of [[9,'#3b0764'],[4.6,c]]){cx.strokeStyle=cx.fillStyle=q;cx.lineWidth=w;cx.beginPath();cx.moveTo(-7,-9);cx.bezierCurveTo(-6,-19,9,-18,8,-8);cx.bezierCurveTo(7,-2,0,-2,0,5);cx.stroke();cx.beginPath();cx.arc(0,13,w*.62,0,7);cx.fill()}cx.restore()}
CUSTOM['amnesia']={
da:FIN,mv:{cu:'amnesia'},
 fallback:()=>({n:'Amnesia',key:'amnesia',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{s:{spd:2},d:'+2 Defensa Especial'},acc:0,cu:'amnesia'}),
 visual(m){m.sc={id:'amnesia',t:0};nuevaFx('amnesia',m,null,{life:DUR,x:m.x,y:m.y,s:m.x>AW*.6?-1:1,Q:[]})},
 start(){},
 run(m,dt,s){const t=s.t;m.tilt=t<FIN?.13*Math.sin(t*5.2):0;m.sqz=t<FIN?.05*Math.sin(t*10):0;const f=t>=FIN+.15||m.dead;if(f)m.tilt=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;for(let i=0;i<4;i++)if(e.t>=.12+i*.2&&e.Q.length<=i){e.Q.push({t:e.t,s:i%2?1:-1,c:['#c084fc','#f9a8d4','#67e8f9','#fde047'][i]});destello(e.x+(i%2?16:-16),e.y-74,'#fff',18)}
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);flechasStat(o,['spd','spd']);destello(C.x,C.y,'#fdf4ff',64);onda(C.x,C.y,'#e879f9',122);luz(o.x,o.y,'#e879f9',165,.5);txt.push({x:e.x,y:e.y-96,s:'¿…?',c:'#f5d0fe',l:.8});for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(50,170),vy:Math.sin(a)*R(40,140),l:R(.4,.7),c:i%2?'#f5d0fe':'#fff',s:R(3,5.5),sh:'o'})}}},
 esuelo(e){const k=clamp01(e.t/.25)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,64*k,28*k,'#581c87',.6);for(let i=0;i<2;i++){const u=(e.t*.9+i/2)%1;elipse(e.x,e.y+6,16+u*58,'#e9d5ff',(1-u)*k,3.4,.42)}if(e.ok){const u=(e.t-FIN)/.5;if(u<1)elipse(e.x,e.y+6,20+suave(u)*90,'#f5d0fe',1-u,8*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(o.dead)return;const k=suave((e.t-.05)/.18),v=e.ok?(e.t-FIN)/.22:0,a=1-v,X=e.x+e.s*58,Y=e.y-102;copiaSprite(o,o.x,o.y,.32*clamp01(e.t/.4)*clamp01((DUR-e.t)/.4),'brightness(1.4) sepia(1) saturate(3) hue-rotate(250deg)');
  if(k>0&&a>0){const z=k*(1+v*.5);cx.save();cx.globalAlpha=a;for(const [w,c] of [[3,'#3b0764'],[0,'#fff']]){cx.fillStyle=c;for(const [dx,dy,r] of [[-e.s*36,40,4.4],[-e.s*27,29,7],[-20,2,18],[20,3,17],[-8,-11,18],[10,-10,17],[0,9,20]]){cx.beginPath();cx.arc(X+dx*z,Y+dy*z,(r+w)*z,0,7);cx.fill()}}const u=clamp01((e.t-.3)/(FIN-.42));cx.lineCap='round';cx.strokeStyle='#7e22ce';cx.lineWidth=3.4;cx.globalAlpha=a*k;cx.beginPath();for(let i=Math.floor(u*60);i<=60;i++){const q=i/60*PI*7;cx.lineTo(X+Math.cos(q)*(5+i*.23)+Math.sin(q*2.7)*4,Y+Math.sin(q*1.13)*(4+i*.14))}if(u<1)cx.stroke();if(u>=.8){cx.fillStyle='#a78bfa';for(let i=0;i<3;i++){cx.globalAlpha=a*clamp01((u-.8)*9-i*.4);cx.beginPath();cx.arc(X-12+i*12,Y,3.8,0,7);cx.fill()}}cx.restore()}
  for(const q of e.Q){const d=e.t-q.t,u=d/.8;if(u<1)interro(e.x+q.s*(14+34*suave(u)),e.y-72-46*suave(u),1.05*suave(d/.1),q.s*.25+Math.sin(d*12)*.18,q.c,(1-u)*2)}if(e.ok){const u=(e.t-FIN)/.35,C=cen(o);if(u<1)estrella4(C.x,C.y,72*(1-u*.4),'#fdf4ff',1-u,.3)}}
};
})();
