// Carga (charge) — como en los juegos: el Pokémon se concentra y se carga de electricidad: unas chispas y rayos
// pequeños vuelan hacia él desde fuera, su cuerpo parpadea en amarillo y queda rodeado de un aura eléctrica
// chisporroteante. Sube su Defensa Especial (y potencia su próximo ataque eléctrico).
(()=>{
const DUR=1.5,FIN=.9;
CUSTOM['charge']={
 mv:{cu:'charge'},
 fallback:()=>({n:'Carga',key:'charge',p:0,cd:9,c:1,r:999,u:0,t:'elec',cat:'sta',ef:{s:{spd:1},d:'+1 Def. Esp.'},acc:0,cu:'charge'}),
 visual(m){m.sc={id:'charge',t:0};nuevaFx('charge',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.12:0;m.flash=s.t<FIN&&Math.floor(s.t*16)%3==0?.05:0;m.x+=s.t<FIN?Math.sin(s.t*90)*.6:0;return s.t>=FIN+.1||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<FIN&&Math.random()<.9){const a=R(0,7),r=R(60,90);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*3.2,vy:-Math.sin(a)*r*2.2,l:.3,c:Math.random()<.5?'#fde047':'#fff',s:R(2,3),sh:'v',g:1})}
  if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['spd']);destello(C.x,C.y,'#fef08a',60);luz(o.x,o.y,'#facc15',120,.4);shk=Math.max(shk,4)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/FIN),a=e.t<FIN?1:clamp01(1-(e.t-FIN)/(DUR-FIN));if(a<=0)return;
  aura(C.x,C.y,40+10*k,44+10*k,'#facc15',.35*a*(.6+.4*Math.sin(T*30)));
  if(e.t<FIN&&Math.floor(T*25)%2){const an=R(0,7),r=R(60,80);relampago(C.x+Math.cos(an)*r,C.y+Math.sin(an)*r*.7,C.x+Math.cos(an)*24,C.y+Math.sin(an)*24*.7,{n:4,amp:8,w:1.8})}
  if(Math.floor(T*20)%2)for(let i=0;i<2;i++){const an=R(0,7);relampago(C.x+Math.cos(an)*20,C.y+Math.sin(an)*20,C.x+Math.cos(an)*(34+10*k),C.y+Math.sin(an)*(34+10*k),{n:3,amp:5,w:1.4,a})}}
};
})();
