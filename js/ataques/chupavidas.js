// Chupavidas (leech-life) — como en los juegos: el Pokémon se lanza y clava los colmillos al rival (dos colmillos que se
// cierran sobre él), y de la herida salen orbes de energía roja que vuelan en curva hasta el Pokémon, que brilla al
// absorberlos (la vida la recupera el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.13,DRENA=.6,DUR=1.8;
function colmillo(x,y,s,dir,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.globalAlpha=clamp01(a);cx.fillStyle='#f8fafc';cx.strokeStyle='#334155';cx.lineWidth=1.6;
 cx.beginPath();cx.moveTo(-s*.45,0);cx.quadraticCurveTo(-s*.1,dir*s*.9,s*.05,dir*s*1.5);cx.quadraticCurveTo(s*.15,dir*s*.6,s*.45,0);cx.closePath();cx.fill();cx.stroke();cx.restore()}
CUSTOM['leech-life']={
 mv:{cu:'leech-life',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Chupavidas',key:'leech-life',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'bug',cat:'phy',acc:100,sty:'bite',cu:'leech-life',est:'contacto'}),
 start(m,tg,p){m.sc={id:'leech-life',t:0,p};nuevaFx('leech-life',m,tg,{life:DUR,p,orb:[]})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:DRENA+.1,rebote:.8,sep:28,alGolpe(tg){s.mord={T0:T};golpe(tg,m,s.p);tg.flash=.1;shk=Math.max(shk,8)}})},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead||!t){e.life=0;return}if(o.sc&&o.sc.mord&&!e.T0)e.T0=o.sc.mord.T0;
  if(e.T0){const d=T-e.T0;
   if(d>.1&&d<DRENA&&!t.dead&&Math.random()<.5)e.orb.push({u:0,v:R(1.6,2.2),s:R(4,7),w:R(-1,1)});
   if(d>=DRENA+.4&&!e.cura){e.cura=1;const B=cen(o);luz(o.x,o.y,'#f43f5e',100,.5);destello(B.x,B.y,'#ffe4e6',40);for(let i=0;i<12;i++)pt({x:o.x+R(-26,26),y:o.y-R(0,40),vy:-R(60,140),vx:R(-15,15),l:R(.5,.9),c:i%2?'#fecdd3':'#fb7185',s:R(3,5),sh:'s',g:1})}}
  for(const b of e.orb)b.u+=b.v*dt;e.orb=e.orb.filter(b=>b.u<1)},
 edraw(e){const o=e.o,t=e.tg;if(!e.T0||!t)return;const d=T-e.T0,A=cen(t),B=cen(o);
  // los colmillos se cierran sobre el rival
  if(d<.4){const u=clamp01(d/.08),a=d<.25?1:1-(d-.25)/.15,ab=lerp(26,4,u*u);colmillo(A.x-8,A.y-ab,18,1,a);colmillo(A.x+8,A.y-ab,18,1,a);colmillo(A.x-8,A.y+ab+6,15,-1,a);colmillo(A.x+8,A.y+ab+6,15,-1,a);
   if(u>=1){estrella4(A.x,A.y,40*(1-d/.4),'#fecdd3',1-d/.4,d*3)}}
  if(d<DRENA+.2&&!t.dead)aura(A.x,A.y,40,46,'#e11d48',.3*Math.sin(clamp01(d/(DRENA+.2))*PI));
  // orbes rojos que vuelan en curva hasta el usuario
  for(const b of e.orb){const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,w=Math.sin(b.u*PI)*b.w*40,x=A.x+dx*b.u-dy/L*w,y=A.y+dy*b.u+dx/L*w-Math.sin(b.u*PI)*24;
   aura(x,y,b.s*2.4,b.s*2.4,'#be123c',.5);glow(x,y,b.s*1.5,'#fb7185',.8);cx.save();cx.fillStyle='#fff1f2';cx.beginPath();cx.arc(x,y,b.s*.45,0,7);cx.fill();cx.restore()}
  if(d>.15&&d<DRENA+.5)aura(B.x,B.y,38,46,'#f43f5e',.3)}
};
})();
