// Tambor (belly-drum) — como en los juegos: el Pokémon se aporrea la barriga al ritmo de un tambor; con cada golpe se
// encoge, retumba una onda de choque naranja (en el suelo y alrededor del cuerpo) con rayas de impacto, y el resplandor
// rojo crece golpe a golpe. Al final estalla en un aura roja enorme: Ataque al máximo (la mitad de los PS la quita el motor).
(()=>{
const DUR=1.6,GOLPES=[.14,.32,.5,.68],FIN=.92;
CUSTOM['belly-drum']={
 mv:{cu:'belly-drum'},
 fallback:()=>({n:'Tambor',key:'belly-drum',p:0,cd:18,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:6},d:'Ataque al máximo (gasta la mitad de los PS)'},acc:0,cu:'belly-drum'}),
 visual(m){m.sc={id:'belly-drum',t:0};nuevaFx('belly-drum',m,null,{life:DUR,n:0})},
 start(){},
 run(m,dt,s){let q=0;for(const p of GOLPES){const d=s.t-p;if(d>-.06&&d<.1)q=Math.max(q,d<0?(.06+d)/.06:1-d/.1)}m.sqz=q*.5;
  m.z=s.t>FIN-.12&&s.t<FIN?Math.sin((s.t-FIN+.12)/.12*PI)*14:0;return s.t>=FIN+.2||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o),bx=C.x,by=C.y+8;
  if(e.n<GOLPES.length&&e.t>=GOLPES[e.n]){e.n++;shk=Math.max(shk,3+e.n*1.5);
   for(let i=0;i<8;i++){const a=R(0,7);pt({x:bx+Math.cos(a)*20,y:by+Math.sin(a)*14,vx:Math.cos(a)*R(150,280),vy:Math.sin(a)*R(100,200),l:.18,c:'#fff',s:R(4,7),sh:'k',r:a})}
   for(let i=0;i<6;i++){const a=R(0,7);pt({x:o.x+Math.cos(a)*24,y:o.y+4+Math.sin(a)*10,vx:Math.cos(a)*R(60,140),vy:-R(60,160),gy:600,l:.45,c:'#a8a29e',s:R(2,3.5)})}}
  if(e.t>=FIN&&!e.fl){e.fl=1;shk=Math.max(shk,10);destello(C.x,C.y,'#fecaca',70);luz(o.x,o.y,'#ef4444',150,.7);onda(C.x,C.y,'#f87171',150);
   for(let i=0;i<24;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360)-60,l:R(.4,.8),c:i%2?'#ef4444':'#fdba74',s:R(3,5),g:i%2?0:1})}
   flechasStat(o,['atk','atk','atk','atk'])}
  if(e.t>=FIN&&e.t<FIN+.5){const C2=cen(o);for(let i=0;i<2;i++)pt({x:C2.x+R(-28,28),y:C2.y+R(0,34),vx:R(-12,12),vy:-R(90,170),l:R(.35,.6),c:i?'#ef4444':'#fb923c',s:R(3,6)})}},
 esuelo(e){const o=e.o,C=cen(o),f=e.t<FIN+.3?1:clamp01(1-(e.t-FIN-.3)/.3),k=e.n/GOLPES.length;
  aura(o.x,o.y+2,50+k*20,24+k*8,'#b91c1c',(.25+.35*k)*f);
  // resplandor rojo detrás del cuerpo, cada vez mayor
  for(let i=0;i<6;i++){const p=Math.sin(T*18+i)*4;aura(C.x+Math.sin(i*1.05-2.6)*(20+k*10),C.y-4-(i%3)*12+p,14+k*8,28+k*12,i%2?'#dc2626':'#f97316',(.3+.5*k)*f)}
  // onda de cada golpe en el suelo
  GOLPES.forEach((p,i)=>{const u=(e.t-p)/.45;if(u>0&&u<1){elipse(o.x,o.y+4,24+u*120,'#ea580c',(1-u)*.9,10*(1-u)+1.5);elipse(o.x,o.y+4,18+u*90,'#fef3c7',(1-u)*.7,2.5)}})},
 edraw(e){const o=e.o,C=cen(o),bx=C.x,by=C.y+8;
  // onda que retumba alrededor de la barriga con cada golpe
  // rayas de impacto de cada golpe (como en un cómic)
  GOLPES.forEach((p,i)=>{const u=(e.t-p)/.16;if(u>0&&u<1){cx.save();cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=3.5;cx.lineCap='round';for(let j=0;j<8;j++){const an=j/8*PI*2+i*.4,r0=26+u*12,r1=r0+14+u*10;cx.beginPath();cx.moveTo(bx+Math.cos(an)*r0,by+Math.sin(an)*r0*.8);cx.lineTo(bx+Math.cos(an)*r1,by+Math.sin(an)*r1*.8);cx.stroke()}cx.restore()}});
  GOLPES.forEach((p,i)=>{const u=(e.t-p)/.3;if(u>0&&u<1){cx.save();cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#fdba74':'#f97316';cx.lineWidth=6*(1-u)+1.5;cx.beginPath();cx.ellipse(bx,by,22+u*50,(22+u*50)*.8,0,0,7);cx.stroke();cx.restore();glow(bx,by,26*(1-u)+6,'#fff7ed',(1-u)*.8)}});
  // estallido final
  if(e.t>=FIN){const u=(e.t-FIN)/.55;if(u<1){aura(C.x,C.y,50+u*50,60+u*50,'#dc2626',(1-u)*.55);estrella4(C.x,C.y,70*(1-u*.4),'#fecaca',1-u,u)}}}
};
})();
