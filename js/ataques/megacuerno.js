// Megacuerno (megahorn) — como en los juegos: al Pokémon se le enciende un cuerno de energía verde enorme y afilado;
// carga a toda velocidad con el cuerno por delante y embiste al rival, perforándolo con un estallido verde y astillas.
// Choca como embestida.
(()=>{
const CARGA=.38,VIAJE=.16,DUR=1.6;
function cuerno(x,y,an,k,a){if(a<=0||k<=0)return;const L=46*k,w=12*k;cx.save();cx.translate(x,y);cx.rotate(an);aura(L*.5,0,L*.7,w*1.6,'#84cc16',.45*a);cx.globalAlpha=clamp01(a);
 const g=cx.createLinearGradient(0,0,L,0);g.addColorStop(0,'#3f6212');g.addColorStop(.6,'#a3e635');g.addColorStop(1,'#f7fee7');cx.fillStyle=g;cx.strokeStyle='#ecfccb';cx.lineWidth=1.5;
 cx.beginPath();cx.moveTo(0,-w);cx.quadraticCurveTo(L*.6,-w*.6,L,0);cx.quadraticCurveTo(L*.6,w*.6,0,w);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='rgba(63,98,18,.6)';for(let i=1;i<4;i++){cx.beginPath();cx.moveTo(L*i/5,-w*(1-i/5));cx.lineTo(L*i/5+4,w*(1-i/5));cx.stroke()}cx.restore()}
CUSTOM['megahorn']={
 mv:{cu:'megahorn',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Megacuerno',key:'megahorn',p:120,cd:5,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:85,sty:'hit',cu:'megahorn',est:'contacto'}),
 start(m,tg,p){m.sc={id:'megahorn',t:0,p};nuevaFx('megahorn',m,tg,{life:DUR,p})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.4,rebote:.7,sep:30,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,an:Math.atan2(tg.y-m.y,tg.x-m.x),T0:T};tg.flash=.14;shk=Math.max(shk,14);imp(C.x,C.y,'bug',1.8);destello(C.x,C.y,'#ecfccb',70);
   for(let i=0;i<20;i++){const a=s.go.an+R(-1,1);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,360),vy:Math.sin(a)*R(150,360),l:R(.3,.6),c:i%2?'#a3e635':'#ecfccb',s:R(2,4),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o);dibujaRastro(e,o,'sepia(1) saturate(4) hue-rotate(50deg)');if(!e.go||T-e.go.T0<.15){const k=clamp01(e.t/CARGA),a=e.go?1-(T-e.go.T0)/.15:1;cuerno(C.x+Math.cos(o.a)*14,C.y-12,o.a,k,a)}
  const g=e.go;if(g){const u=(T-g.T0)/.5;if(u<1){aura(g.x,g.y,60+u*40,54+u*36,'#65a30d',.55*(1-u));estrella4(g.x,g.y,70*(1-u*.4),'#f7fee7',1-u,u);for(let i=0;i<2;i++){const q=clamp01(u*1.4-i*.2);elipse(g.x,g.y,14+q*70,'#a3e635',1-q,5*(1-q)+1,.8)}}}}
};
})();
