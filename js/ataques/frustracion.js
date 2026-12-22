// Frustración (frustration) — como en los juegos: el Pokémon, harto, refunfuña (nube de humo gris sobre la cabeza y
// marcas de enfado), se lanza contra el rival y le da una tanda de golpes rabiosos con estallidos (en el juego pega más
// cuanto menos aprecio le tiene a su Entrenador; aquí tiene potencia fija). Choca como embestida.
(()=>{
const CARGA=.32,VIAJE=.12,DUR=1.6,RAF=[0,.08,.16,.24];
CUSTOM['frustration']={
 mv:{cu:'frustration',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Frustración',key:'frustration',p:90,cd:4.2,c:1,r:300,u:0,tk:1,t:'normal',cat:'phy',acc:100,sty:'hit',cu:'frustration',est:'contacto'}),
 start(m,tg,p){m.sc={id:'frustration',t:0,p};nuevaFx('frustration',m,tg,{life:DUR,p,ra:RAF.map(()=>({dx:R(-16,16),dy:R(-16,16)}))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.45,rebote:.7,sep:28,sqz:.3,alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T,tg}}});
  if(s.go&&!m.dead){const d=T-s.go.T0;if(d<.3)m.x+=Math.sin(d*100)*1.5}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;const g=e.go;if(!g)return;const d=T-g.T0;
  RAF.forEach((q,i)=>{if(d>=q&&!e['r'+i]){e['r'+i]=1;const r=e.ra[i];imp(g.x+r.dx,g.y+r.dy,'normal',.9);shk=Math.max(shk,6+i*2);if(g.tg&&!g.tg.dead)g.tg.flash=.05}})},
 edraw(e){const o=e.o,C=cen(o);
  if(!e.go||T-e.go.T0<.3){const a=e.go?clamp01(1-(T-e.go.T0)/.3):clamp01(e.t/.15);for(let i=0;i<3;i++){const q=(T*1.2+i/3)%1;cx.save();cx.globalAlpha=a*(1-q)*.7;cx.fillStyle='#57534e';cx.beginPath();cx.arc(C.x+(i-1)*10,C.y-42-q*24,7+q*8,0,7);cx.fill();cx.restore()}
   cx.save();cx.globalAlpha=a;cx.strokeStyle='#ef4444';cx.lineWidth=3;cx.lineCap='round';for(let i=0;i<4;i++){cx.save();cx.translate(C.x+24,C.y-28);cx.rotate(i*PI/2+PI/4);cx.beginPath();cx.moveTo(4,-3);cx.quadraticCurveTo(8,0,4,3);cx.stroke();cx.restore()}cx.restore()}
  const g=e.go;if(!g)return;const d=T-g.T0;RAF.forEach((q,i)=>{const u=(d-q)/.25;if(u<0||u>=1)return;const r=e.ra[i];estrella5(g.x+r.dx,g.y+r.dy,32*(1-u*.4),i%2?'#fde68a':'#fff',1-u,u+i)});
  const u=(d-.28)/.4;if(u>0&&u<1){estrella4(g.x,g.y,64*(1-u*.4),'#fff',1-u,u);elipse(g.x,g.y,16+u*64,'#e7e5e4',1-u,5*(1-u)+1,.8)}}
};
})();
