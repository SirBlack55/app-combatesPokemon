// Sol Matinal (morning-sun) — como en los juegos y el anime (Espeon, Arcanine): amanece detrás del Pokémon: el sol asoma por el
// horizonte tiñendo el campo de naranja, sus rayos se abren en abanico y un barrido de luz dorada lo recorre de los pies a la
// cabeza mientras el rocío se evapora (los PS los da el motor; cura más con sol).
(()=>{
const SALE=.6,BARRE=.6,FIN=SALE+BARRE,DUR=FIN+.6;
CUSTOM['morning-sun']={
 mv:{cu:'morning-sun'},
 fallback:()=>({n:'Sol Matinal',key:'morning-sun',p:0,cd:25.2,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{h:.5,d:'Cura 50% PS'},acc:0,cu:'morning-sun'}),
 visual(m){m.sc={id:'morning-sun',t:0};nuevaFx('morning-sun',m,null,{life:DUR,x:m.x,y:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<SALE?.16*suave(t/SALE):t<FIN+.12?-.12:0;m.z=t>SALE?9*Math.sin(clamp01((t-SALE)/(BARRE+.15))*PI):0;const f=t>=FIN+.15||m.dead;if(f){m.sqz=0;m.z=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t<FIN)for(let i=0;i<2;i++)pt({x:o.x+R(-80,80),y:o.y+R(-14,18),vx:R(-6,6),vy:-R(40,110),l:R(.5,.9),c:['#fef9c3','#fdba74','#fff'][Math.floor(R(0,3))],s:R(2.4,4.6),g:1});if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);shk=Math.max(shk,4);destello(C.x,C.y,'#fffbeb',66);onda(C.x,C.y,'#fbbf24',115);luz(o.x,o.y,'#fbbf24',190,.7);for(let i=0;i<22;i++){const a=i/22*PI*2;pt({x:C.x,y:C.y,vx:Math.cos(a)*R(100,220),vy:Math.sin(a)*R(90,190),l:R(.45,.85),c:['#fde047','#fb923c','#fff'][i%3],s:R(3,5.5),sh:i%2?'v':'s',r:a,g:1})}}},
 esuelo(e){const k=suave(e.t/SALE),a=clamp01((DUR-e.t)/.4),x=e.x,y=e.y-6;cx.save();cx.globalAlpha=.34*k*a;const g=cx.createLinearGradient(0,y-190,0,y+90);g.addColorStop(0,'#7c2d6b');g.addColorStop(.55,'#ea580c');g.addColorStop(1,'#fbbf24');cx.fillStyle=g;cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();
  // rayos en abanico y medio sol que asoma
  const r=76*(.75+.25*k),yy=y+lerp(66,6,k);cx.save();cx.beginPath();cx.rect(x-420,y-400,840,406);cx.clip();cx.translate(x,yy);for(let i=0;i<15;i++){const b=PI+(i+.5)/15*PI+Math.sin(T*.7)*.03,w=i%2?.05:.085,l=(i%2?170:235)*k;cx.globalAlpha=.75*a*k*(.8+.2*Math.sin(T*4+i));const g=cx.createRadialGradient(0,0,20,0,0,Math.max(21,l));g.addColorStop(0,i%2?'#fde047':'#fb923c');g.addColorStop(1,'rgba(253,186,116,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(b-w)*l,Math.sin(b-w)*l);cx.lineTo(Math.cos(b+w)*l,Math.sin(b+w)*l);cx.closePath();cx.fill()}for(const [q,c] of [[1.14,'#fb923c'],[1,'#fbbf24'],[.8,'#fde047'],[.55,'#fef9c3']]){cx.globalAlpha=a*(q>1?.6:.95);cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*q,0,7);cx.fill()}cx.restore();
  cx.save();cx.globalAlpha=.75*a*k;cx.fillStyle='#fde68a';cx.beginPath();cx.ellipse(x,e.y+6,96*k,27*k,0,0,7);cx.fill();cx.restore();cx.save();cx.globalAlpha=a*k;cx.strokeStyle='#fff7ed';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(x-128*k,y+1);cx.lineTo(x+128*k,y+1);cx.stroke();cx.restore()},
 edraw(e){const o=e.o;if(o.dead)return;const k=suave(e.t/SALE)*clamp01((FIN+.25-e.t)/.25);if(k>0)copiaSprite(o,o.x,o.y,.4*k,'brightness(1.45) saturate(1.5)');const u=(e.t-SALE)/BARRE;if(u>0&&u<1){const y=o.y-(o.z||0)+14-u*98,w=46*Math.sin(clamp01(u*.86+.12)*PI)+10;aura(o.x,y,w*1.4,20,'#f59e0b',.8);cx.save();cx.fillStyle='#fffbeb';cx.beginPath();cx.ellipse(o.x,y,w,3.4,0,0,7);cx.fill();cx.restore();estrella4(o.x-w,y,17,'#fef3c7',1,T*4);estrella4(o.x+w,y,17,'#fef3c7',1,-T*4);for(let i=0;i<3;i++){const q=u-i*.09;if(q>0)elipse(o.x,o.y-(o.z||0)+14-q*98,w+5,'#fbbf24',.6-i*.18,2.4,.22)}}}
};
})();
