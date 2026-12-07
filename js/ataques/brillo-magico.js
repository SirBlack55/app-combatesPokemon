// Brillo Mágico (dazzling-gleam): el Pokémon brilla, una gran estrella de cuatro puntas rosa estalla sobre él y anillos
// de luz rosa y destellos se expanden por media arena hasta barrer al rival (en 2v2, a los dos rivales: dobles-area.js).
(()=>{
const DUR=1.5,ESTALLA=.4,VEL=620;
CUSTOM['dazzling-gleam']={
 mv:{cu:'dazzling-gleam',est:'area'},
 fallback:()=>({n:'Brillo Mágico',key:'dazzling-gleam',p:80,cd:3.9,c:1,r:260,u:0,t:'fairy',cat:'spe',acc:100,sty:'wave',cu:'dazzling-gleam'}),
 start(m,tg,p){m.sc={id:'dazzling-gleam',t:0};nuevaFx('dazzling-gleam',m,tg,{life:DUR,p,D:Math.hypot(tg.x-m.x,tg.y-m.y)})},
 run(m,dt,s){m.sqz=s.t<ESTALLA?.2*s.t/ESTALLA:Math.max(0,.2-(s.t-ESTALLA));m.z=s.t<ESTALLA?Math.sin(s.t/ESTALLA*PI*.5)*14:Math.max(0,14-(s.t-ESTALLA)*60);return s.t>=ESTALLA+.45||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<ESTALLA){const a=R(0,7),r=R(40,70);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r,vx:-Math.cos(a)*r*2.5,vy:-Math.sin(a)*r*2.5,l:.3,c:Math.random()<.5?'#fbcfe8':'#fff',s:R(3,5),sh:'s',g:1});return}
  if(!e.est){e.est=1;destello(C.x,C.y-20,'#fff',70);shk=Math.max(shk,5);dim=Math.max(dim,.25);
   for(let i=0;i<30;i++){const a=R(0,7),v=R(200,520);pt({x:C.x,y:C.y-10,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,l:R(.5,.9),c:['#fbcfe8','#f9a8d4','#fff','#fde68a'][i%4],s:R(3,6),sh:i%2?'s':'c',g:1})}}
  if(t&&!e.ok&&(e.t-ESTALLA)*VEL>=e.D-20){e.ok=1;golpe(t,o,e.p);const T2=cen(t);imp(T2.x,T2.y,'fairy',1.3);for(let i=0;i<10;i++)pt({x:T2.x+R(-20,20),y:T2.y+R(-24,24),l:.4,c:'#fff',s:R(4,7),sh:'s',g:1})}},
 esuelo(e){const o=e.o;if(e.t<ESTALLA)return;const r=(e.t-ESTALLA)*VEL;for(let k=0;k<3;k++){const rr=r-k*60;if(rr<=0)continue;const a=clamp01(1-rr/700);elipse(o.x,o.y+4,rr,k%2?'#f9a8d4':'#fce7f3',a*.8,5-k)}},
 edraw(e){const o=e.o,C=cen(o);
  if(e.t<ESTALLA){const k=e.t/ESTALLA;aura(C.x,C.y,40*k+10,46*k+10,'#f472b6',.5*k);estrella4(C.x,C.y-30,20*k,'#fbcfe8',k,T*2);return}
  const u=(e.t-ESTALLA)/(DUR-ESTALLA),r=(e.t-ESTALLA)*VEL;
  // gran estrella de cuatro puntas sobre el usuario
  estrella4(C.x,C.y-30,170*(1-u*.4)*Math.min(1,(e.t-ESTALLA)*8),'#f9a8d4',(1-u)*1.1,u*.8);
  estrella4(C.x,C.y-30,90*(1-u*.4),'#fff',(1-u),-u*.6+PI/4);
  // anillos de luz que se expanden (inclinados como el suelo, a la altura del cuerpo)
  cx.save();cx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const rr=r-k*70;if(rr<=0)continue;const a=clamp01(1-rr/760);cx.globalAlpha=a*.9;cx.strokeStyle=k%2?'#f472b6':'#fbcfe8';cx.lineWidth=7-k*2;cx.beginPath();cx.ellipse(C.x,C.y,rr,rr*.55,0,0,7);cx.stroke()}cx.restore();
  // destellos sobre los anillos
  for(let i=0;i<10;i++){const a=i/10*PI*2+e.t,rr=r-30;if(rr<=0)break;estrella4(C.x+Math.cos(a)*rr,C.y+Math.sin(a)*rr*.55,9,'#fff',clamp01(1-rr/700),a)}}
};
})();
