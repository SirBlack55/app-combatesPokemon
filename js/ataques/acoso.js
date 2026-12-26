// Acoso (infestation) — como en los juegos: el Pokémon suelta un enjambre de bichitos que vuela en una nube zumbona, se
// echa encima del rival, le da vueltas por todo el cuerpo y le va picando sin parar (lo deja atrapado: lo pone el motor).
(()=>{
const SALE=.25,VUELO=.42,GOLPE=SALE+VUELO,FIN=1.75,DUR=2.05,N=38;
function bicho(x,y,an,s,f,a){cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(s,s);cx.globalAlpha=clamp01(a);const w=Math.sin(T*70+f)*.7;cx.fillStyle='rgba(236,252,203,.85)';cx.strokeStyle='rgba(63,98,18,.7)';cx.lineWidth=.6;for(const q of [-1,1]){cx.save();cx.scale(1,q);cx.rotate(-.9-w*.5);cx.beginPath();cx.ellipse(4.4,0,4.6,1.9,0,0,7);cx.fill();cx.stroke();cx.restore()}cx.fillStyle='#1a2e05';cx.beginPath();cx.ellipse(-1,0,4.4,2.7,0,0,7);cx.fill();cx.fillStyle='#84cc16';cx.beginPath();cx.ellipse(-1.6,0,2.5,1.5,0,0,7);cx.fill();cx.fillStyle='#1a2e05';cx.beginPath();cx.arc(3.8,0,2.2,0,7);cx.fill();cx.fillStyle='#ef4444';cx.beginPath();cx.arc(4.6,-1.1,.8,0,7);cx.arc(4.6,1.1,.8,0,7);cx.fill();cx.restore()}
CUSTOM['infestation']={
 mv:{cu:'infestation',r:260},
 fallback:()=>({n:'Acoso',key:'infestation',p:20,cd:2,c:1,r:260,u:0,t:'bug',cat:'spe',acc:100,sty:'orb',cu:'infestation'}),
 start(m,tg,p){m.sc={id:'infestation',t:0};nuevaFx('infestation',m,tg,{life:DUR,p,x:tg.x,y:tg.y,B:Array.from({length:N},(_,i)=>({d:i/N*.22,f:R(0,7),v:R(4.5,8.5)*(i%2?1:-1),h:R(-30,34),r:R(24,40),s:R(.8,1.25),w:R(-46,46),q:R(3,6),px:null}))})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*10);m.sqz=s.t<SALE?.3*s.t/SALE:s.t<SALE+.3?-.14:0;m.tilt=s.t>SALE&&s.t<SALE+.25?Math.sin(s.t*60)*.1:0;return s.t>=SALE+.35||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&e.t<SALE){e.life=0;return}if(t&&!t.dead){e.x=t.x;e.y=t.y-(t.z||0)}if(!o.dead&&e.t<SALE+.25){const A=cen(o);e.ax=A.x+Math.cos(o.a)*16;e.ay=A.y}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;if(t&&!t.dead){golpe(t,o,e.p);t.flash=.08}shk=Math.max(shk,6)}
  if(e.ok&&e.t<FIN&&t&&!t.dead){t.x+=Math.sin(T*75)*.6;if((e.pi=(e.pi||0)-dt)<=0){e.pi=.13;const x=e.x+R(-22,22),y=e.y-34+R(-28,28);destello(x,y,'#ecfccb',15);for(let i=0;i<3;i++){const a=R(0,7);pt({x,y,vx:Math.cos(a)*110,vy:Math.sin(a)*110,l:.25,c:'#bef264',s:2.5,sh:'v'})}}}},
 pos(e,b){const u=(e.t-SALE-b.d*.7)/VUELO;if(u<=0)return null;const w=T*b.v+b.f,X=e.x+Math.cos(w)*b.r,Y=e.y-34+b.h+Math.sin(w)*b.r*.3,del=Math.sin(w)>=0;if(u<1){const v=suave(u),dx=Math.sin(u*PI),z=Math.sin(T*22+b.f)*b.q;return{x:lerp(e.ax,X,v)+z,y:lerp(e.ay,Y,v)+dx*b.w-dx*18+z*.6,del:true}}if(e.t>FIN){const q=(e.t-FIN)/(DUR-FIN);return{x:X+Math.cos(w)*q*90,y:Y-q*(60+b.r)+Math.sin(w)*q*30,del,a:1-q}}return{x:X+Math.sin(T*19+b.f)*3,y:Y+Math.cos(T*17+b.f)*3,del}},
 pinta(e,del){if(e.ax==null)return;for(const b of e.B){const p=this.pos(e,b);if(!p||p.del!==del)continue;const an=b.px==null?0:Math.atan2(p.y-b.py,p.x-b.px);b.px=p.x;b.py=p.y;bicho(p.x,p.y,an,b.s,b.f,p.a==null?1:p.a)}},
 esuelo(e){if(e.ok){aura(e.x,e.y+5,54,23,'#3f6212',.5*clamp01((DUR-e.t)/.35))}this.pinta(e,false)},
 edraw(e){const o=e.o;if(e.t<SALE&&!o.dead){const C=cen(o),k=e.t/SALE;aura(C.x,C.y,40*k,36*k,'#4d7c0f',.5*k)}else if(e.t<GOLPE&&e.ax!=null){const u=suave((e.t-SALE-.08)/VUELO);aura(lerp(e.ax,e.x,u),lerp(e.ay,e.y-34,u)-16*Math.sin(u*PI),40,34,'#4d7c0f',.28)}this.pinta(e,true);
  if(e.ok&&e.t<FIN){cx.save();cx.textAlign='center';cx.font='900 13px system-ui';cx.lineWidth=3;cx.strokeStyle='#1a2e05';cx.fillStyle='#d9f99d';for(let i=0;i<2;i++){const q=(e.t*1.5+i*.5)%1;cx.globalAlpha=Math.sin(q*PI);const x=e.x+(i?38:-38)+Math.sin(T*9)*2,y=e.y-52-q*20;cx.strokeText('bzz',x,y);cx.fillText('bzz',x,y)}cx.restore()}}
};
})();
