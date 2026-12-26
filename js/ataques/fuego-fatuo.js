// Fuego Fatuo (will-o-wisp) — como en los juegos y el anime: se enciende una ronda de fuegos fatuos azules y violetas con
// carita de espectro alrededor del Pokémon; se marchan flotando hacia el rival, cada uno por su lado, le hacen corro cada
// vez más deprisa y se le echan encima todos a la vez: queda envuelto en un fuego fantasmal (la quemadura la pone el motor).
(()=>{
const ENC=.5,VUELO=.62,CORRO=.5,GOLPE=ENC+VUELO+CORRO,DUR=GOLPE+.85,N=6;
function fatuo(x,y,s,f,a,vx){if(a<=0||s<1)return;cx.save();cx.globalAlpha=clamp01(a);aura(x,y,s*2.1,s*2.1,'#6d28d9',.55*a);cx.translate(x,y);cx.rotate(clamp01(Math.abs(vx||0))*-.5*Math.sign(vx||0));for(const [k,c] of [[1,'#4338ca'],[.76,'#818cf8'],[.5,'#e0e7ff']]){const w=s*k,h=s*2.1*k,q=Math.sin(T*13+f)*w*.4;cx.fillStyle=c;cx.beginPath();cx.moveTo(-w,s*.25);cx.bezierCurveTo(-w*1.05,-h*.35,q-w*.2,-h*.5,q,-h);cx.bezierCurveTo(q+w*.35,-h*.55,w*1.05,-h*.3,w,s*.25);cx.bezierCurveTo(w,s*.25+w*.95,-w,s*.25+w*.95,-w,s*.25);cx.fill()}
 cx.fillStyle='#1e1b4b';for(const q of [-1,1]){cx.beginPath();cx.ellipse(q*s*.33,s*.12,s*.13,s*.2,0,0,7);cx.fill()}cx.beginPath();cx.ellipse(0,s*.52,s*.14,s*.1,0,0,7);cx.fill();cx.restore()}
CUSTOM['will-o-wisp']={
 mv:{cu:'will-o-wisp',r:320},
 fallback:()=>({n:'Fuego Fatuo',key:'will-o-wisp',p:0,cd:12.6,c:1,r:320,u:0,t:'fire',cat:'sta',ef:{a:{k:'brn',yo:0},d:'Quema'},acc:85,cu:'will-o-wisp'}),
 visual(m,tg){m.sc={id:'will-o-wisp',t:0};nuevaFx('will-o-wisp',m,tg,{life:DUR,ax:m.x,ay:m.y-34,x:tg.x,y:tg.y,W:Array.from({length:N},(_,i)=>({b:i/N*PI*2,f:R(0,7),w:(i%2?1:-1)*R(34,72),d:i*.045,s:R(9,11.5)}))})},
 start(){},
 run(m,dt,s){if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*8);m.z=6*Math.sin(clamp01(s.t/(ENC+.3))*PI);m.sqz=s.t>ENC&&s.t<ENC+.15?-.18:0;return s.t>=ENC+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<ENC)){e.life=0;return}if(!o.dead&&e.t<ENC){const A=cen(o);e.ax=A.x;e.ay=A.y}e.x=t.x;e.y=t.y-(t.z||0);
  for(const w of e.W){const P=this.pos(e,w);if(P&&Math.random()<.35)pt({x:P.x+R(-4,4),y:P.y-6,vx:R(-12,12),vy:-R(20,60),l:.45,c:Math.random()<.5?'#a5b4fc':'#7c3aed',s:R(2,4)})}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;const C=cen(t);t.flash=.1;shk=Math.max(shk,9);destello(C.x,C.y,'#e0e7ff',50);luz(t.x,t.y,'#6366f1',180,.8);for(let i=0;i<22;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(70,240),vy:Math.sin(a)*R(70,240)-60,l:R(.4,.8),c:['#e0e7ff','#818cf8','#6d28d9'][i%3],s:R(3,6)})}}},
 pos(e,w){const t=e.t,A={x:e.ax+Math.cos(w.b+t*3)*46,y:e.ay+8+Math.sin(w.b+t*3)*20};if(t<ENC){const k=suave((t-w.d)/.2);return k>0?{x:A.x,y:A.y,k,v:0}:null}const u=clamp01((t-ENC-w.d*.6)/(VUELO-.1)),g=t-ENC-VUELO,bw=w.b+t*3+(g>0?g*g*22:0),c=g>0?clamp01((g-CORRO+.15)/.15):0,r=lerp(50,0,c*c),X=e.x+Math.cos(bw)*r,Y=e.y-30+Math.sin(bw)*r*.42;if(t>=GOLPE)return null;const v=suave(u),bo=Math.sin(u*PI);return{x:lerp(A.x,X,v)+Math.sin(t*6+w.f)*8*bo,y:lerp(A.y,Y,v)+bo*w.w+Math.cos(t*5+w.f)*6*bo,k:1,v:bo*Math.sign(e.x-e.ax),del:Math.sin(bw)>=0||u<1}},
 esuelo(e){const n=suave(e.t/.3)*clamp01((DUR-e.t)/.4);cx.save();cx.globalAlpha=.42*n;cx.fillStyle='#0b0724';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();for(const w of e.W){const P=this.pos(e,w);if(!P)continue;aura(P.x,P.y+36,26*P.k,11*P.k,'#4f46e5',.4);if(P.del===false)fatuo(P.x,P.y,w.s*P.k,w.f,.9,P.v)}if(e.t>ENC+VUELO&&e.t<GOLPE){cx.save();cx.strokeStyle='#a5b4fc';cx.lineWidth=2.4;cx.lineCap='round';for(let i=0;i<3;i++){const an=T*9+i*2.1;cx.globalAlpha=.8;cx.beginPath();cx.ellipse(e.x,e.y+6,52,22,0,an,an+1.3);cx.stroke()}cx.restore()}},
 edraw(e){for(const w of e.W){const P=this.pos(e,w);if(P&&P.del!==false)fatuo(P.x,P.y,w.s*P.k,w.f,1,P.v)}
  if(e.ok){const d=e.t-GOLPE,a=clamp01((DUR-e.t)/.35),k=suave(d/.12);aura(e.x,e.y-34,54*k,62*k,'#6d28d9',.45*a);for(let i=0;i<8;i++){const b=i/8*PI*2,x=e.x+Math.cos(b)*25,y=e.y+6+Math.sin(b)*9,h=(44+(i%3)*22)*k*(1+.15*Math.sin(T*16+i*2)),w=11,q=Math.sin(T*12+i)*6;for(const [m,c] of [[1,'#4338ca'],[.7,'#818cf8'],[.4,'#e0e7ff']]){cx.save();cx.globalAlpha=.85*a;cx.fillStyle=c;cx.beginPath();cx.moveTo(x-w*m,y);cx.quadraticCurveTo(x-w*m,y-h*m*.6,x+q*m,y-h*m);cx.quadraticCurveTo(x+w*m,y-h*m*.6,x+w*m,y);cx.quadraticCurveTo(x,y+6*m,x-w*m,y);cx.fill();cx.restore()}}}}
};
})();
