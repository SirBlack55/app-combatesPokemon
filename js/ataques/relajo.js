// Relajo (slack-off) — como en los juegos y el anime (Slakoth, Slowpoke): el Pokémon pasa de todo: aparecen una sombrilla y un
// cojinazo, se deja caer, se balancea medio dormido mientras suben notas y vapor y suelta un «Aaah…» que lo deja como nuevo
// (los PS los da el motor).
(()=>{
const SACA=.3,TUMBA=.95,FIN=SACA+TUMBA,DUR=FIN+.6;
function sombrilla(x,y,k,a){if(k<=.02||a<=0)return;cx.save();cx.translate(x,y);cx.rotate(-.16);cx.globalAlpha=clamp01(a);cx.lineCap='round';cx.strokeStyle='#4a2c12';cx.lineWidth=6;cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,-104*k);cx.stroke();cx.strokeStyle='#e0b27a';cx.lineWidth=3;cx.stroke();cx.translate(0,-104*k);cx.scale(k,k);const n=6,w=58;for(let i=0;i<n;i++){const a0=-w+i*2*w/n,a1=a0+2*w/n;cx.fillStyle=i%2?'#fff7ed':'#fb7185';cx.beginPath();cx.moveTo(0,-32);cx.quadraticCurveTo(a0*.9,-26,a0,6);cx.quadraticCurveTo((a0+a1)/2,14,a1,6);cx.quadraticCurveTo(a1*.9,-26,0,-32);cx.fill()}cx.strokeStyle='#7f1d3a';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(-w,6);cx.quadraticCurveTo(-w*.9,-30,0,-32);cx.quadraticCurveTo(w*.9,-30,w,6);cx.stroke();cx.fillStyle='#fde047';cx.beginPath();cx.arc(0,-34,4,0,7);cx.fill();cx.stroke();cx.restore()}
function nota(x,y,s,a,c){if(a<=0)return;cx.save();cx.translate(x,y);cx.scale(s,s);cx.globalAlpha=clamp01(a);for(const [w,q] of [[5,'#14532d'],[2.4,c]]){cx.strokeStyle=cx.fillStyle=q;cx.lineWidth=w;cx.lineJoin='round';cx.beginPath();cx.ellipse(-4,6,4.4,3.2,-.4,0,7);cx.fill();if(w>3)cx.stroke();cx.beginPath();cx.moveTo(0,5);cx.lineTo(0,-9);cx.quadraticCurveTo(7,-7,7,0);cx.stroke()}cx.restore()}
CUSTOM['slack-off']={
 mv:{cu:'slack-off'},
 fallback:()=>({n:'Relajo',key:'slack-off',p:0,cd:25.2,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'slack-off'}),
 visual(m){m.sc={id:'slack-off',t:0};nuevaFx('slack-off',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t,q=suave((t-SACA*.6)/.25)*(1-suave((t-FIN)/.15));m.tilt=q*(.42+.07*Math.sin(t*5));m.sqz=q*(.34+.08*Math.sin(t*5));m.z=q*7;const f=t>=FIN+.2||m.dead;if(f){m.tilt=0;m.sqz=0;m.z=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t>SACA*.7&&!e.po){e.po=1;humo(o.x,o.y+6,'#fde68a',6,14);shk=Math.max(shk,3)}
  if(e.t>FIN-.35&&!e.aa){e.aa=1;txt.push({x:o.x+34,y:o.y-64,s:'Aaah…',c:'#bbf7d0',l:.9})}if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#f0fdf4',50);onda(C.x,C.y,'#4ade80',100);luz(o.x,o.y,'#86efac',160,.6);for(let i=0;i<18;i++){const a=i/18*PI*2;pt({x:C.x,y:C.y,vx:Math.cos(a)*R(90,190),vy:Math.sin(a)*R(80,160)-40,gy:80,l:R(.5,.9),c:['#86efac','#fda4af','#fef9c3'][i%3],s:R(3,5),sh:'s',r:a})}}},
 esuelo(e){const k=suave(e.t/SACA),a=clamp01((DUR-e.t)/.3),x=e.x,y=e.y+6;aura(x,y,70*k,30*k,'#15803d',.5*a);cx.save();cx.globalAlpha=a;cx.translate(x,y);cx.scale(k,k);for(const [r,c] of [[1,'#0f5132'],[.93,'#34d399'],[.62,'#6ee7b7']]){cx.fillStyle=c;cx.beginPath();cx.ellipse(0,0,52*r,21*r,0,0,7);cx.fill()}cx.strokeStyle='#ecfdf5';cx.lineWidth=2;cx.setLineDash([5,5]);cx.beginPath();cx.ellipse(0,0,43,16.5,0,0,7);cx.stroke();cx.restore();sombrilla(x-34,y-8,k*(1+.12*Math.sin(clamp01(e.t/SACA)*PI)),a)},
 edraw(e){const o=e.o,a=clamp01((DUR-e.t)/.3);if(o.dead)return;const g=suave((e.t-SACA)/TUMBA)*(1-suave((e.t-FIN)/.3));if(g>0)copiaSprite(o,o.x,o.y,.35*g*(.7+.3*Math.sin(T*6)),'sepia(1) saturate(5) hue-rotate(75deg)');for(let i=0;i<5;i++){const u=((e.t-SACA)*.75+i*.2)%1;if(e.t<SACA+i*.1||e.t>FIN+.1)continue;nota(o.x+[-38,34,-14,48,8][i]+Math.sin(u*8+i)*8,o.y-46-u*56,.8+u*.5,Math.sin(u*PI)*a,['#86efac','#fda4af','#fde047'][i%3])}for(let i=0;i<3;i++){const u=((e.t-SACA)*.9+i/3)%1;if(e.t>SACA&&e.t<FIN)aura(o.x+(i-1)*20+Math.sin(u*6)*6,o.y-30-u*50,13+u*12,11+u*10,'#f0fdf4',.35*Math.sin(u*PI))}}
};
})();
