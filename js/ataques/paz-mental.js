// Paz Mental (calm-mind): el Pokémon se concentra; ondas mentales suaves salen de su cabeza, un ojo brillante con un
// círculo de runas aparece encima y al final se ilumina y suben el At. Esp. y la Def. Esp.
(()=>{
const DUR=1.5;
CUSTOM['calm-mind']={
 mv:{cu:'calm-mind',est:'utilidad'},
 fallback:()=>({n:'Paz Mental',key:'calm-mind',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{s:{spa:1,spd:1},d:'+1 At. Esp., +1 Def. Esp.'},acc:0,cu:'calm-mind'}),
 visual(m){m.sc={id:'calm-mind',t:0};nuevaFx('calm-mind',m,null,{life:DUR})},
 start(){},run(m,dt,s){m.sqz=.08*Math.sin(s.t*6);return s.t>=.9||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<1&&Math.random()<.5)pt({x:o.x+R(-36,36),y:o.y+R(-6,6),vy:-R(25,55),vx:R(-8,8),l:R(.8,1.2),c:Math.random()<.5?'#c4b5fd':'#f9a8d4',s:R(1.5,3),g:1,sw:30});
  if(e.t>=.95&&!e.fl){e.fl=1;destello(o.x,C.y-58,'#fff',46);onda(o.x,C.y-58,'#e9d5ff',90);chispas(o.x,C.y-58,'#f5d0fe',16,220);luz(o.x,o.y,'#c4b5fd',110,.6);flechasStat(o,['spa','spd'])}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.2)*PI);aura(o.x,o.y-20,56,64,'#8b5cf6',a*.4);elipse(o.x,o.y+4,40+Math.sin(e.t*5)*4,'#e9d5ff',a*.5,2)},
 edraw(e){const o=e.o,C=cen(o),t=e.t,cy=C.y-58,ap=suave(t/.3)*(t>1?1-(t-1)/.3:1);
  // aura alrededor del cuerpo
  
  // ondas mentales que salen de la cabeza
  cx.save();cx.globalCompositeOperation='lighter';for(let k=0;k<4;k++){const u=((t*1.1+k/4)%1);if(t+.1<k*.25)continue;cx.globalAlpha=(1-u)*.6*(t>1.1?clamp01(1-(t-1.1)/.3):1);cx.strokeStyle=k%2?'#f0abfc':'#a5b4fc';cx.lineWidth=2.5;cx.beginPath();cx.arc(o.x,C.y-16,14+u*70,0,7);cx.stroke()}cx.restore();
  if(ap<=0)return;
  // ojo y círculo de runas sobre la cabeza
  cx.save();cx.translate(o.x,cy);cx.scale(1.3,1.3);cx.globalAlpha=ap;aura(0,0,40,40,'#a21caf',ap*.45);glow(0,0,30,'#f0abfc',ap*.5);
  cx.rotate(t*.9);cx.strokeStyle='#f5d0fe';cx.lineWidth=1.6;cx.beginPath();cx.arc(0,0,30,0,7);cx.stroke();cx.beginPath();cx.arc(0,0,24,0,7);cx.stroke();
  for(let i=0;i<8;i++){const a=i/8*PI*2;cx.save();cx.rotate(a);cx.fillStyle='#fae8ff';cx.beginPath();cx.moveTo(0,-30);cx.lineTo(3,-27);cx.lineTo(0,-24);cx.lineTo(-3,-27);cx.closePath();cx.fill();cx.restore()}
  cx.rotate(-t*.9);const ab=Math.min(1,clamp01((t-.15)/.35)),h=9*ab;
  cx.fillStyle='rgba(76,29,149,.85)';cx.strokeStyle='#f5d0fe';cx.lineWidth=2;cx.beginPath();cx.moveTo(-18,0);cx.quadraticCurveTo(0,-h*2,18,0);cx.quadraticCurveTo(0,h*2,-18,0);cx.closePath();cx.fill();cx.stroke();
  if(ab>.3){glow(0,0,14,'#f0abfc',ab);cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,4*ab,0,7);cx.fill()}
  cx.restore()}
};
})();
