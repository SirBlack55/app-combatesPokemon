// Absorbefuerza (strength-sap) — como en los juegos: unas raíces fantasmales salen del suelo, atrapan al rival y le chupan la
// fuerza: la energía roja le va saliendo a pulsos y viaja por las raíces, volviéndose verde, hasta el que ataca, que se
// hincha mientras el otro se queda mustio (la cura y la bajada de Ataque las pone el motor).
(()=>{
const SALE=.4,CHUPA=.95,FIN=SALE+CHUPA,DUR=FIN+.5;
CUSTOM['strength-sap']={
 da:SALE+CHUPA*.75,mv:{cu:'strength-sap',r:320},
 fallback:()=>({n:'Absorbefuerza',key:'strength-sap',p:0,cd:12.6,c:1,r:320,u:0,t:'leaf',cat:'sta',ef:{o:{atk:-1},h:.3,of:1,d:'Rival −1 Ataque y se cura'},acc:100,cu:'strength-sap'}),
 visual(m,tg){m.sc={id:'strength-sap',t:0};nuevaFx('strength-sap',m,tg,{life:DUR,x0:m.x,y0:m.y,x:tg.x,y:tg.y,V:Array.from({length:4},(_,i)=>({k:(i-1.5)*22,f:R(0,7)}))})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.escFx=1+.16*suave((t-SALE)/CHUPA)*(1-suave((t-FIN)/.2))+(t>SALE&&t<FIN?.025*Math.sin(t*22):0);const f=t>=FIN+.2||m.dead;if(f)m.escFx=1;return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t||t.dead){if(t&&e.sq)t.sqz=0;e.life=0;return}e.x0=o.x;e.y0=o.y;e.x=t.x;e.y=t.y;const d=e.t-SALE;if(d>0&&d<CHUPA){e.sq=1;if(!t.sc&&!t.lw&&!t.lunge)t.sqz=.3*suave(d/CHUPA);t.x+=Math.sin(T*70)*.7;if(Math.random()<.6)pt({x:e.x+R(-22,22),y:e.y-R(8,62),vx:R(-10,10),vy:R(20,60),l:.4,c:Math.random()<.5?'#f87171':'#fb923c',s:R(3,5)})}else if(e.sq){e.sq=0;t.sqz=0}
  if(d>=0&&!e.ag){e.ag=1;shk=Math.max(shk,7);t.flash=.06;for(let i=0;i<14;i++){const a=R(-PI,0);pt({x:e.x+R(-20,20),y:e.y+4,vx:Math.cos(a)*R(40,130),vy:Math.sin(a)*R(60,180),gy:380,l:.5,c:i%2?'#7c4a21':'#4ade80',s:R(3,5),sh:'l',vr:7})}}
  if(e.t>=FIN&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#dcfce7',52);onda(C.x,C.y,'#4ade80',95);luz(o.x,o.y,'#4ade80',150,.6)}},
 raiz(e,v){const P=[],n=26,k=suave(e.t/SALE)*(1-suave((e.t-FIN)/.25));for(let i=0;i<=n*k;i++){const u=i/n;P.push([lerp(e.x0,e.x,u),lerp(e.y0+7,e.y+7,u)+Math.sin(u*PI)*v.k+Math.sin(u*11+v.f+T*3)*4*Math.sin(u*PI)])}return P},
 esuelo(e){const a=clamp01((DUR-e.t)/.35);aura(e.x0,e.y0+6,58,25,'#14532d',.65*a);if(e.ag)aura(e.x,e.y+6,60,26,'#7f1d1d',.6*a);cx.save();cx.lineCap='round';cx.lineJoin='round';for(const v of e.V){const P=this.raiz(e,v);if(P.length<2)continue;for(const [w,c] of [[9,'#2f1c0c'],[5.5,'#7c4a21'],[2,'#a3e635']]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.stroke()}
   if(e.t>SALE&&e.t<FIN+.1)for(let j=0;j<4;j++){const u=1-((e.t*1.5+j/4+v.f)%1),i=Math.min(P.length-1,Math.floor(u*26)),p=P[i],q=1-u;aura(p[0],p[1]-3,15,13,q<.45?'#dc2626':'#22c55e',.8);cx.globalAlpha=1;cx.fillStyle=q<.45?'#fecaca':'#dcfce7';cx.beginPath();cx.arc(p[0],p[1]-3,4.4,0,7);cx.fill()}}cx.restore();this.lia(e,false)},
 lia(e,del){const d=suave((e.t-SALE*.8)/.22)*(1-suave((e.t-FIN)/.2));if(d<=0)return;cx.save();cx.lineCap='round';for(let v=0;v<3;v++){let pr=null;for(let i=0;i<=22*d;i++){const u=i/22,b=u*PI*2.3+v*2.1,r=30-7*u,p=[e.x+Math.cos(b)*r,e.y+6-u*54+Math.sin(b)*r*.3];if(pr&&(Math.sin(b)>=0)===del)for(const [w,c] of [[7*(1-u*.6),'#2f1c0c'],[4*(1-u*.6),'#8a5a2b']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(pr[0],pr[1]);cx.lineTo(p[0],p[1]);cx.stroke()}pr=p}}cx.restore()},
 edraw(e){const o=e.o,t=e.tg;if(o.dead||!t||t.dead)return;const d=clamp01((e.t-SALE)/CHUPA),f=1-suave((e.t-FIN)/.3);if(d>0&&f>0){copiaSprite(t,t.x,t.y,.6*d*f,'grayscale(1) brightness(.75)');copiaSprite(o,o.x,o.y,.4*d*f*(.7+.3*Math.sin(T*14)),'sepia(1) saturate(7) hue-rotate(62deg)');const C=cen(t),l=Math.max(0,Math.sin(T*13));cx.save();cx.globalAlpha=(1-d)*f*.95;cx.translate(C.x,C.y-50);cx.scale(1+.15*l,1+.15*l);for(const [w,c] of [[9,'#450a0a'],[5.4,'#ef4444'],[2,'#fecaca']]){cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(-11,9);cx.lineTo(9,-11);cx.moveTo(-11,0);cx.lineTo(-2,9);cx.stroke()}cx.restore()}this.lia(e,true)}
};
})();
