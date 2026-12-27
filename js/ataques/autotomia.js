// Autotomía (shed-tail) — como en los juegos (Cyclizar, Orthworm): el Pokémon tira fuerte, se le suelta la cola, que se queda dando saltos en
// el campo, y él sale corriendo entre una nube de polvo (gastar PS, irse y dejar el sustituto lo pone el motor cuando se va).
(()=>{
const TIRA=.45,HUYE=.42,DA=TIRA+HUYE,DUR=DA+.75;
function cola(x,y,s,rot,on,a){if(a<=0||s<.05)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineCap=cx.lineJoin='round';const P=[];for(let i=0;i<=12;i++){const u=i/12;P.push([u*44-14,Math.sin(u*4.6+on)*9*(.35+u)])}for(const [k,c] of [[1,'#14432a'],[.76,'#4ade80'],[.3,'#bbf7d0']]){cx.strokeStyle=c;for(let i=0;i<12;i++){cx.lineWidth=(21-i*1.45)*k;cx.beginPath();cx.moveTo(P[i][0],P[i][1]-(k<.5?3:0));cx.lineTo(P[i+1][0],P[i+1][1]-(k<.5?3:0));cx.stroke()}}cx.fillStyle='#fecaca';cx.strokeStyle='#14432a';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(-15,P[0][1],4.5,9,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#f87171';cx.beginPath();cx.ellipse(-15,P[0][1],2,4.6,0,0,7);cx.fill();cx.restore()}
CUSTOM['shed-tail']={
 da:DA,mv:{cu:'shed-tail'},
 fallback:()=>({n:'Autotomía',key:'shed-tail',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{ex:'autotomia',d:'Gasta la mitad de sus PS: se retira y deja un sustituto al que entra'},acc:0,cu:'shed-tail'}),
 visual(m){const sg=m.side?1:-1;m.sc={id:'shed-tail',t:0,sg,x0:m.x};nuevaFx('shed-tail',m,null,{life:DUR,sg,x:m.x,y:m.y,x0:m.x,y0:m.y})},
 start(){},
 run(m,dt,s){const t=s.t;m.kx=m.ky=0;if(t<TIRA){m.x=s.x0+s.sg*8*suave(t/TIRA)+Math.sin(t*70)*1.6;m.tilt=s.sg*.16*t/TIRA;m.sqz=.25*t/TIRA}else{const u=clamp01((t-TIRA)/HUYE);m.a=s.sg>0?0:PI;m.sqz=0;m.x=Math.max(LIM.x0,Math.min(LIM.x1,s.x0+s.sg*(8+70*u*u)));m.z=9*Math.abs(Math.sin(u*PI*2.5));m.tilt=s.sg*.2*Math.sin(u*PI)}const f=t>=DA+.02||m.dead;if(f)m.z=m.tilt=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<DA){e.life=0;return}if(e.t<TIRA){e.y=o.y;if(Math.random()<.4)pt({x:e.x0+R(-22,22),y:e.y+4,vx:-e.sg*R(20,90),vy:-R(10,50),l:.35,c:'#d6d3d1',s:R(3,5)});return}
  if(!e.sa){e.sa=1;const x=e.x0-e.sg*16,y=e.y-16;e.cx=x;shk=Math.max(shk,7);destello(x,y,'#fff',48);onda(x,y,'#86efac',70);for(let i=0;i<12;i++){const a=R(0,7);pt({x,y,vx:Math.cos(a)*R(70,200),vy:Math.sin(a)*R(60,170),l:R(.25,.5),c:i%2?'#fff':'#86efac',s:R(3,5),sh:'v',r:a,g:1})}txt.push({x,y:y-34,s:'¡Plop!',c:'#bbf7d0',l:.6,sm:1})}
  if(e.t<DA&&!o.dead){e.x=o.x;e.y1=o.y;humo(o.x-e.sg*10,o.y+5,'#d6d3d1',1,14)}if(e.t>=DA&&!e.ok){e.ok=1;humo(e.x,(e.y1||e.y)+4,'#e7e5e4',10,20);onda(e.x,e.y-20,'#e7e5e4',80)}
  // la cola se convierte en el muñeco del que entra
  if(e.ok&&!e.mu){const n=mons.find(q=>q!==o&&q.side===o.side&&!q.dead&&q.vol&&q.vol.sub&&!ents.some(z=>z.cu==='_muneco'&&z.o===q&&z.life>0));if(n){e.mu=e.t;const b=n.vol.sub;humo(e.cx,e.y,'#f1f5f9',7,16);destello(e.cx,e.y-24,'#bbf7d0',40);nuevaFx('_muneco',n,null,{deco:true,life:9,x:e.cx,y:e.y,sb:b,hp:b.hp,mx:b.hp,gt:-9})}}},
 esuelo(e){const a=clamp01((DUR-e.t)/.3);if(e.t<TIRA&&!e.o.dead)aura(e.x0,e.y+6,50,22,'#14532d',.6*e.t/TIRA);if(e.sa){const b=this.bo(e);sombra(e.cx,e.y+5,20-b*.12,.32*a);const u=(e.t-TIRA)/.4;if(u<1)elipse(e.cx,e.y+6,14+suave(u)*60,'#86efac',1-u,6*(1-u)+1,.42)}},
 bo(e){const d=e.t-TIRA;return 44*Math.abs(Math.sin(Math.pow(d,.8)*8.4))*Math.exp(-d*1.7)},
 edraw(e){if(!e.sa){if(e.o.dead)return;const k=suave(e.t/TIRA),x=e.x0-e.sg*16;cx.save();cx.lineCap='round';for(let i=0;i<5;i++){const b=(i-2)*.5+(e.sg>0?PI:0);cx.globalAlpha=k*(.5+.5*Math.sin(T*40+i));cx.strokeStyle='#bbf7d0';cx.lineWidth=3;cx.beginPath();cx.moveTo(x+Math.cos(b)*22,e.y-18+Math.sin(b)*22);cx.lineTo(x+Math.cos(b)*(30+8*k),e.y-18+Math.sin(b)*(30+8*k));cx.stroke()}cx.restore();cola(x,e.y-14,.55+.45*k,(e.sg>0?PI:0)+Math.sin(T*30)*.12*k,T*16,k);return}
  const d=e.t-TIRA,a=e.mu?clamp01(1-(e.t-e.mu)/.12):clamp01((DUR-e.t)/.28),b=this.bo(e);cola(e.cx,e.y-10-b,1,(e.sg>0?PI:0)+Math.sin(d*17)*.75*Math.exp(-d*1.1),T*26,a);if(b<3&&d>.1&&Math.random()<.5)pt({x:e.cx+R(-12,12),y:e.y+4,vx:R(-40,40),vy:-R(10,40),l:.3,c:'#d6d3d1',s:3})}
};
})();
