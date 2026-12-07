// Danza Espada (swords-dance): espadas de luz giran alrededor del Pokémon, suben, se cruzan sobre su cabeza con un destello
// y sube el Ataque. Las espadas de detrás se dibujan bajo el Pokémon y las de delante encima.
(()=>{
const N=6,DUR=1.45;
function espada(x,y,ang,len,a){if(a<=0)return;const w=len*.11;cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=clamp01(a);
 glow(0,-len*.5,len*.75,'#93c5fd',a*.55);
 const G=cx.createLinearGradient(-w,0,w,0);G.addColorStop(0,'#f8fafc');G.addColorStop(.5,'#e2e8f0');G.addColorStop(1,'#94a3b8');
 cx.fillStyle=G;cx.strokeStyle='#334155';cx.lineWidth=1.3;cx.lineJoin='round';
 cx.beginPath();cx.moveTo(0,-len);cx.lineTo(w,-len*.8);cx.lineTo(w,-4);cx.lineTo(-w,-4);cx.lineTo(-w,-len*.8);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,-len*.93);cx.lineTo(0,-6);cx.stroke();
 cx.fillStyle='#fbbf24';cx.strokeStyle='#78350f';cx.beginPath();cx.roundRect?cx.roundRect(-w*2.8,-4,w*5.6,4.5,2):cx.rect(-w*2.8,-4,w*5.6,4.5);cx.fill();cx.stroke();
 cx.fillStyle='#475569';cx.fillRect(-w*.7,.5,w*1.4,len*.24);cx.fillStyle='#fbbf24';cx.beginPath();cx.arc(0,len*.26+2,w*1.1,0,7);cx.fill();cx.stroke();
 cx.restore()}
// Posición de cada espada: giran en un anillo (vista inclinada) cada vez más rápido y suben; luego se juntan sobre la cabeza
function pos(e,i){const o=e.o,t=e.t,th=i/N*PI*2+t*(3+t*9);
 const sube=suave((t-.55)/.25);                 // 0.55-0.8 s: se van juntando arriba
 const r=56*(1-sube),h=16+t*34+sube*40,x=o.x+Math.cos(th)*r,y=o.y-14+Math.sin(th)*r*.42-h;
 const ang=lerp(Math.cos(th)*.25,(i/N*PI*2)+PI,sube);   // al juntarse quedan apuntando hacia el centro, en estrella
 return{x,y,ang,del:Math.sin(th)>0||sube>.5,esc:1+Math.sin(th)*.12*(1-sube)}}
CUSTOM['swords-dance']={
 mv:{cu:'swords-dance',est:'utilidad'},
 fallback:()=>({n:'Danza Espada',key:'swords-dance',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:2},d:'+2 Ataque'},acc:0,cu:'swords-dance'}),
 visual(m){m.sc={id:'swords-dance',t:0};nuevaFx('swords-dance',m,null,{life:DUR})},
 start(){},run(m,dt,s){m.sqz=s.t>.72&&s.t<.9?.25:0;return s.t>=.95||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}
  if(e.t<.8&&Math.random()<.6){const i=Math.floor(R(0,N)),p=pos(e,i);pt({x:p.x,y:p.y-10,vx:R(-20,20),vy:R(-40,-10),l:.35,c:'#bfdbfe',s:2,g:1})}
  if(e.t>=.8&&!e.fl){e.fl=1;const C=cen(o),y=C.y-70;destello(o.x,y,'#fff',60);onda(o.x,y,'#93c5fd',110);luz(o.x,o.y,'#fca5a5',120,.6);chispas(o.x,y,'#e0f2fe',22,340);shk=Math.max(shk,4);flechasStat(o,['atk','atk'],.05)}},
 dibuja(e,delante){if(e.t>=.84)return;const a=Math.min(1,e.t/.12)*(e.t>.76?1-(e.t-.76)/.08:1);
  const L=[];for(let i=0;i<N;i++){const p=pos(e,i);if(p.del===delante)L.push(p)}L.sort((a,b)=>a.y-b.y);
  for(const p of L)espada(p.x,p.y,p.ang,46*p.esc,a)},
 esuelo(e){const o=e.o;if(e.t<.8){const a=Math.min(1,e.t/.2)*.8;elipse(o.x,o.y+4,56,'#bfdbfe',a*.6,3);aura(o.x,o.y+2,64,32,'#3b82f6',a*.35)}CUSTOM['swords-dance'].dibuja(e,false)},
 edraw(e){const o=e.o,C=cen(o);CUSTOM['swords-dance'].dibuja(e,true);
  if(e.t>.78){const u=(e.t-.78)/.6;estrella4(o.x,C.y-70,90*(1-u*.4),'#e0f2fe',1-u,u*.6);aura(o.x,C.y,60,70,'#ef4444',(1-u)*.45)}}
};
})();
