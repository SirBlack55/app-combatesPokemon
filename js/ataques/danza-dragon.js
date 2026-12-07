// Danza Dragón (dragon-dance): el Pokémon gira en una danza mística; dos espirales de energía dracónica (azul y morada)
// suben enroscándose a su alrededor con escamas brillantes y, al final, una silueta de dragón ruge sobre él.
// Suben el Ataque y la Velocidad.
(()=>{
const DUR=1.55,RUGE=.85;
CUSTOM['dragon-dance']={
 mv:{cu:'dragon-dance'},
 fallback:()=>({n:'Danza Dragón',key:'dragon-dance',p:0,cd:12.6,c:1,r:999,u:0,t:'dragon',cat:'sta',ef:{s:{atk:1,spe:1},d:'+1 Ataque, +1 Velocidad'},acc:0,cu:'dragon-dance'}),
 visual(m){m.sc={id:'dragon-dance',t:0};nuevaFx('dragon-dance',m,null,{life:DUR})},
 start(){},run(m,dt,s){m.tilt=s.t<RUGE?Math.sin(s.t*14)*.15:0;m.z=s.t<RUGE?Math.abs(Math.sin(s.t*7))*8:0;return s.t>=RUGE+.25||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}const C=cen(o);
  if(e.t<RUGE&&Math.random()<.8){const a=R(0,7);pt({x:o.x+Math.cos(a)*36,y:o.y+Math.sin(a)*14-R(0,20),vx:-Math.sin(a)*60,vy:-R(60,140),l:R(.5,.8),c:Math.random()<.5?'#818cf8':'#c084fc',s:R(2,4),sh:'d',r:a,g:1})}
  if(e.t>=RUGE&&!e.fl){e.fl=1;shk=Math.max(shk,7);onda(C.x,C.y-40,'#a5b4fc',140);destello(C.x,C.y-50,'#e0e7ff',50);flechasStat(o,['atk','spe'])}},
 espiral(e,delante){const o=e.o,C=cen(o),k=clamp01(e.t/.3),f=e.t<RUGE?1:clamp01(1-(e.t-RUGE)/.3);if(f<=0)return;
  for(const [ph,col,col2] of [[0,'#6366f1','#c7d2fe'],[PI,'#9333ea','#f0abfc']]){const P=[];for(let i=0;i<=40;i++){const q=i/40,an=q*PI*4-e.t*9+ph,r=40-q*14,h=q*110*k;P.push({x:o.x+Math.cos(an)*r,y:o.y+2+Math.sin(an)*r*.42-h,fr:Math.sin(an)>0,q})}
   cx.save();cx.lineCap='round';for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if(b.fr!==delante)continue;const al=f*(1-b.q*.5);
    cx.globalAlpha=al*.55;cx.strokeStyle=col;cx.lineWidth=14;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
    cx.globalAlpha=al;cx.strokeStyle=col2;cx.lineWidth=4;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}cx.restore()}},
 esuelo(e){const o=e.o,a=Math.sin(clamp01(e.t/1.4)*PI);aura(o.x,o.y+2,64,30,'#4f46e5',.45*a);elipse(o.x,o.y+4,46,'#c7d2fe',.6*a,3);this.espiral(e,false)},
 edraw(e){const o=e.o,C=cen(o);this.espiral(e,true);
  // silueta de dragón que ruge sobre él
  if(e.t>=RUGE-.1){const u=(e.t-RUGE+.1)/.6;if(u<1){const s=60*(.8+u*.3),x=C.x,y=C.y-60-u*10;cx.save();cx.translate(x,y);cx.globalAlpha=Math.sin(u*PI);
   aura(0,0,s*1.4,s,'#4338ca',.6);cx.fillStyle='rgba(165,180,252,.85)';cx.strokeStyle='#e0e7ff';cx.lineWidth=2;cx.lineJoin='round';
   cx.beginPath();cx.moveTo(-s*.9,s*.1);cx.lineTo(-s*.3,-s*.35);cx.lineTo(-s*.1,-s*.75);cx.lineTo(0,-s*.4);cx.lineTo(s*.25,-s*.8);cx.lineTo(s*.3,-s*.35);cx.lineTo(s*.95,-s*.15);cx.lineTo(s*.5,0);cx.lineTo(s*.95,s*.25);cx.lineTo(s*.2,s*.2);cx.lineTo(-s*.2,s*.45);cx.closePath();cx.fill();cx.stroke();
   glow(s*.05,-s*.25,s*.15,'#f0abfc',1);cx.restore()}}}
};
})();
