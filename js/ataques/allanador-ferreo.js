// Allanador Férreo (steel-roller) — como en los juegos: al Pokémon se le forma delante un rodillo de acero que gira,
// arranca rodando por el suelo sacando chispas, aplasta al rival con un golpe metálico y deja el suelo aplanado a su paso
// (la marca del rodillo se borra poco a poco). Choca como embestida.
(()=>{
const CARGA=.34,VIAJE=.2,DUR=1.4;
// Rodillo visto desde arriba: cilindro de acero perpendicular a la marcha, con estrías que corren al girar
function rodillo(x,y,an,k,fase,a){if(a<=0||k<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const w=15*k,h=38*k;
 const G=cx.createLinearGradient(-w,0,w,0);G.addColorStop(0,'#475569');G.addColorStop(.35,'#e2e8f0');G.addColorStop(.55,'#f8fafc');G.addColorStop(1,'#334155');
 cx.fillStyle=G;cx.beginPath();cx.roundRect(-w,-h,w*2,h*2,5);cx.fill();cx.strokeStyle='#1e293b';cx.lineWidth=2;cx.stroke();
 cx.strokeStyle='rgba(30,41,59,.6)';cx.lineWidth=2;for(let i=0;i<5;i++){const px=((i*(w*2/5)+fase)%(w*2))-w;cx.beginPath();cx.moveTo(px,-h+2);cx.lineTo(px,h-2);cx.stroke()}
 for(const sg of[-1,1]){cx.fillStyle='#94a3b8';cx.beginPath();cx.ellipse(0,sg*h,w*.9,4*k,0,0,7);cx.fill();cx.strokeStyle='#1e293b';cx.lineWidth=1.5;cx.stroke()}
 cx.restore()}
CUSTOM['steel-roller']={
 mv:{cu:'steel-roller',r:320,tk:1,est:'contacto'},
 fallback:()=>({n:'Allanador Férreo',key:'steel-roller',p:130,cd:5.5,c:1,r:320,u:0,tk:1,t:'steel',cat:'phy',acc:100,sty:'hit',cu:'steel-roller',est:'contacto'}),
 start(m,tg,p){m.sc={id:'steel-roller',t:0,p};nuevaFx('steel-roller',m,tg,{life:DUR,p,x0:m.x,y0:m.y})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.5,sep:40,sqz:.25,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,14);imp(C.x,C.y,'steel',1.6);destello(C.x,C.y,'#f8fafc',60);
   for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y+20,vx:Math.cos(a)*R(150,340),vy:Math.sin(a)*R(100,240)-60,gy:700,l:R(.4,.7),c:i%2?'#cbd5e1':'#fde047',s:R(2,4),sh:'v',g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  e.fase=(e.fase||0)+dt*(o.embiste?260:e.t<CARGA?40+e.t*200:30);
  if(o.embiste){const a=o.a+PI;for(let i=0;i<2;i++)pt({x:o.x+R(-6,6),y:o.y+R(-2,4),vx:Math.cos(a+R(-.5,.5))*R(120,260),vy:Math.sin(a+R(-.5,.5))*R(60,120)-R(30,90),gy:600,l:R(.2,.4),c:i?'#fde047':'#fff',s:R(1.5,3),sh:'v',g:1})}
  if(o.sc&&o.sc.x0!=null&&!e.tramo){e.tramo=1;e.xa=o.sc.x0;e.ya=o.sc.y0;e.xb=o.sc.x1;e.yb=o.sc.y1}
  if(e.tramo&&!e.deja&&e.go){e.deja=1;nuevaFx('_aplanado',o,null,{deco:true,life:4,xa:e.xa,ya:e.ya+4,xb:e.xb,yb:e.yb+4})}},
 esuelo(e){const o=e.o;if(e.t<CARGA+VIAJE+.05)sombra(o.x+Math.cos(o.a)*20,o.y+6,30,.3)},
 edraw(e){const o=e.o;if(e.t<CARGA+VIAJE+.1){const k=suave(e.t/CARGA),a=e.t<CARGA+VIAJE?1:1-(e.t-CARGA-VIAJE)/.1;rodillo(o.x+Math.cos(o.a)*22,o.y-14+Math.sin(o.a)*6,o.a,k,e.fase||0,a)}
  const g=e.go;if(g){const u=(T-g.T0)/.4;if(u<1){estrella4(g.x,g.y,78*(1-u*.4),'#f1f5f9',1-u,u);elipse(g.x,g.y,20+u*70,'#cbd5e1',1-u,5*(1-u)+1,1)}}}
};
// Suelo aplanado por el rodillo (decoración): franja de hierba aplastada con las rayas del rodillo
CUSTOM['_aplanado']={mv:{},fallback:()=>null,start(){},run(){return true},eup(e,dt){e.t+=dt;e.life=4-e.t},
 esuelo(e){const a=Math.min(1,e.t/.1)*clamp01(e.life/1.5);if(a<=0)return;const an=Math.atan2(e.yb-e.ya,e.xb-e.xa),L=Math.hypot(e.xb-e.xa,e.yb-e.ya);
  cx.save();cx.translate(e.xa,e.ya);cx.rotate(an);cx.globalAlpha=a*.5;cx.fillStyle='rgba(161,161,170,.55)';cx.fillRect(0,-17,L,34);
  cx.globalAlpha=a*.6;cx.strokeStyle='rgba(82,82,91,.6)';cx.lineWidth=1.5;for(let x=6;x<L;x+=12){cx.beginPath();cx.moveTo(x,-15);cx.lineTo(x,15);cx.stroke()}cx.restore()},edraw(){}};
})();
