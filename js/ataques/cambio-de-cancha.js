// Cambio de Cancha (court-change) — como en los juegos y el anime (Cinderace): el Pokémon pisa la línea central, el campo se pinta con los colores de
// los dos equipos y las dos mitades dan la vuelta como un tablero: lo que había en un lado pasa al otro (el cambio lo pone el motor, y las
// púas, rocas y redes del suelo se mueven con él).
(()=>{
const PISA=.3,GIRA=.7,DA=PISA+GIRA*.6,DUR=1.75,COL=['#2563eb','#dc2626'],CLA=['#93c5fd','#fca5a5'];
const X0=()=>LIM.x0-20,X1=()=>LIM.x1+20,Y0=()=>LIM.y0-20,Y1=()=>LIM.y1+26;
CUSTOM['court-change']={
 da:DA,mv:{cu:'court-change'},
 fallback:()=>({n:'Cambio de Cancha',key:'court-change',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{cc:1,d:'Intercambia las trampas de los dos lados'},acc:0,cu:'court-change'}),
 visual(m){m.sc={id:'court-change',t:0};nuevaFx('court-change',m,null,{life:DUR,x:m.x,y:m.y})},
 // justo cuando el motor cambia las trampas de lado (js/combate/impacto-estados.js): las del suelo se cambian también
 alDar(){for(const q of ents)if(['_puas','_ptox','_rocas','_red'].includes(q.cu)&&q.lado!=null&&!q.adios){q.lado=1-q.lado;q.v=new Set(mons)}},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<PISA?30*Math.sin(t/PISA*PI):0;m.sqz=t>=PISA?Math.max(0,.4-(t-PISA)*1.8):0;const f=t>=PISA+.4||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<PISA){e.life=0;return}if(e.t<PISA){e.x=o.x;e.y=o.y;return}if(!e.pi){e.pi=1;shk=Math.max(shk,11);destello(e.x,e.y,'#fff',56);onda(e.x,e.y,'#fde68a',130);humo(e.x,e.y+5,'#d6d3d1',7,16)}const X=(X0()+X1())/2;
  if(e.t<PISA+GIRA){shk=Math.max(shk,3);for(let i=0;i<2;i++)pt({x:X+R(-6,6),y:R(Y0(),Y1()),vx:(i?1:-1)*R(60,260),vy:R(-20,20),l:.4,c:i?CLA[0]:CLA[1],s:R(3,5),sh:'k',r:0,g:1})}
  if(e.t>=DA+.25&&!e.ok){e.ok=1;shk=Math.max(shk,8);for(const s of [0,1])for(let i=0;i<9;i++)pt({x:lerp(X0(),X1(),s?R(.55,.95):R(.05,.45)),y:R(Y0(),Y1()),vx:0,vy:-R(30,110),l:R(.5,.9),c:s?CLA[0]:CLA[1],s:R(3,5),sh:'s',g:1})}},
 esuelo(e){if(e.t<PISA){aura(e.x,e.y+6,54,24,'#92400e',.6*e.t/PISA);return}const d=e.t-PISA,a=clamp01(d/.12)*clamp01((DUR-e.t)/.45),x0=X0(),x1=X1(),y0=Y0(),y1=Y1(),X=(x0+x1)/2,W=(x1-x0)/2,u=clamp01((d-.12)/(GIRA-.12)),q=suave(u),k=Math.cos(q*PI);cx.save();
  // las dos mitades giran sobre la línea central como una hoja
  for(const s of (k>=0?[0,1]:[1,0])){const dir=s?1:-1,w=W*dir*k,lz=Math.sin(q*PI)*46*(s?1:-1);cx.globalAlpha=a*.5;cx.fillStyle=COL[s];cx.beginPath();cx.moveTo(X,y0);cx.lineTo(X+w,y0-lz);cx.lineTo(X+w,y1-lz);cx.lineTo(X,y1);cx.closePath();cx.fill();cx.globalAlpha=a;cx.strokeStyle=CLA[s];cx.lineWidth=5;cx.lineJoin='round';cx.stroke();cx.globalAlpha=a*.85;cx.fillStyle='#fff';const n=3;for(let i=0;i<n;i++){const v=.5,yy=lerp(y0,y1,(i+.5)/n)-lz*v,xx=X+w*v,r=17*Math.abs(k)+.5,di=-dir*(u<.5?1:-1)*Math.sign(k||1);cx.beginPath();cx.moveTo(xx+di*r,yy);cx.lineTo(xx-di*r*.5,yy-15);cx.lineTo(xx-di*r*.1,yy);cx.lineTo(xx-di*r*.5,yy+15);cx.closePath();cx.fill()}}
  for(const [w,c] of [[11,'#fde68a'],[4,'#fff']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(X,y0);cx.lineTo(X,lerp(y0,y1,clamp01(d/.12)));cx.stroke()}cx.restore();const v=d/.5;if(v<1)elipse(e.x,e.y+6,20+suave(v)*120,'#fff',1-v,9*(1-v)+1,.42)},
 edraw(e){const d=e.t-PISA;if(d<=.05)return;const u=clamp01((d-.05)/GIRA),a=clamp01(d/.15)*clamp01((GIRA+.35-d)/.25);if(a<=0)return;const X=(X0()+X1())/2,Y=(Y0()+Y1())/2-10,b=suave(u)*PI*2;cx.save();cx.lineCap=cx.lineJoin='round';for(const s of [0,1]){const q=b+s*PI;for(const [w,c] of [[21,'#1c1917'],[14,CLA[s]],[5,'#fff']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(X,Y,58,34,0,q,q+2.2);cx.stroke();const h=q+2.2,x=X+Math.cos(h)*58,y=Y+Math.sin(h)*34,t=Math.atan2(Math.cos(h)*34,-Math.sin(h)*58);cx.beginPath();cx.moveTo(x+Math.cos(t+2.4)*17,y+Math.sin(t+2.4)*17);cx.lineTo(x+Math.cos(t)*8,y+Math.sin(t)*8);cx.lineTo(x+Math.cos(t-2.4)*17,y+Math.sin(t-2.4)*17);cx.stroke()}}cx.restore()}
};
})();
