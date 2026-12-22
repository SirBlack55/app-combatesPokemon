// Psicohojas (psyblade) — como en Escarlata y Púrpura (Ferroverdor): el Pokémon materializa una hoja de luz
// psíquica larguísima, casi un holograma, la carga hasta que zumba y corta al rival de un solo tajo: el tajo se queda
// abierto en el aire como una grieta violeta y, un instante después, se cierra de golpe. En Campo Eléctrico la hoja
// chisporrotea (y pega más: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.5,VIAJE=.12,TAJO=.16,CIERRA=.42,DUR=CARGA+VIAJE+1.15;
function hoja(x,y,an,L,a,w){if(a<=0||L<4)return;w=w||1;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);const cont=k=>{cx.beginPath();cx.moveTo(8,-7*w*k);cx.lineTo(L*.8,-9*w*k);cx.lineTo(L,2*w);cx.lineTo(L*.72,8*w*k);cx.lineTo(8,7*w*k);cx.closePath()};
 cont(1.7);cx.fillStyle='rgba(192,38,211,.3)';cx.fill();const g=cx.createLinearGradient(8,0,L,0);g.addColorStop(0,'#7e22ce');g.addColorStop(.5,'#e879f9');g.addColorStop(1,'#fdf4ff');cont(1);cx.fillStyle=g;cx.fill();cx.strokeStyle='#581c87';cx.lineWidth=1.8;cx.lineJoin='round';cx.stroke();
 cx.save();cont(1);cx.clip();cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1.3;for(let i=-1;i<L/13;i++){const q=i*13+(T*90)%13;cx.beginPath();cx.moveTo(q,-14);cx.lineTo(q+9,14);cx.stroke()}cx.restore();
 cx.strokeStyle='#fff';cx.lineWidth=2.4;cx.lineCap='round';cx.beginPath();cx.moveTo(12,-6*w);cx.lineTo(L*.8,-8*w);cx.lineTo(L-2,1);cx.stroke();
 cx.fillStyle='#4c1d95';cx.strokeStyle='#e9d5ff';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(10,-13*w);cx.lineTo(15,0);cx.lineTo(10,13*w);cx.lineTo(0,5);cx.lineTo(0,-5);cx.closePath();cx.fill();cx.stroke();cx.restore()}
const elec=()=>!!(campo&&campo.te&&campo.te.k==='elec');
CUSTOM['psyblade']={
 mv:{cu:'psyblade',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Psicohojas',key:'psyblade',p:80,cd:3.9,c:1,r:300,u:0,tk:1,t:'psychic',cat:'phy',acc:100,sty:'slash',cu:'psyblade',est:'contacto'}),
 start(m,tg,p){m.sc={id:'psyblade',t:0,p};nuevaFx('psyblade',m,tg,{life:DUR,p,sc:m.sc,sg:tg.x>=m.x?1:-1,es:Array.from({length:14},()=>({q:R(-1,1),d:R(5,30),s:R(1,2.4)}))})},
 run(m,dt,s){return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:TAJO+.36,rebote:0,sep:46,alGolpe(tg){s.go={T0:T,tg,x:tg.x,y:tg.y-34,gx:tg.x,gy:tg.y}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){e.life=0;return}rastro(e,o,5);
  if(e.t<CARGA){const C=cen(o),a=R(0,7),r=R(40,80);pt({x:C.x+Math.cos(a)*r,y:C.y-20+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.28,c:Math.random()<.5?'#f0abfc':'#a855f7',s:R(2,4),sh:'d',r:a,g:1});return}if(!g)return;
  const d=T-g.T0,t=g.tg;if(d>=TAJO*.5&&!e.ok){e.ok=1;if(t&&!t.dead){const C=cen(t);g.x=C.x;g.y=C.y;g.gx=t.x;g.gy=t.y;golpe(t,o,e.p);t.flash=.1}shk=Math.max(shk,11)}
  if(e.ok&&d<CIERRA&&t&&!t.dead){t.kx=t.ky=0;t.freeze=Math.max(t.freeze||0,.05);if(Math.random()<.5){const q=R(-1,1);pt({x:g.x+q*70*.9,y:g.y+q*38*-e.sg,vx:R(-10,10),vy:-R(20,70),l:.5,c:'#e879f9',s:R(2,4),sh:'d',g:1})}}
  if(d>=CIERRA&&!e.ci){e.ci=1;shk=Math.max(shk,15);destello(g.x,g.y,'#fae8ff',60);onda(g.x,g.y,'#c026d3',110);if(t&&!t.dead)t.flash=.12;for(let i=0;i<22;i++){const a=(i<11?0:PI)-.5*e.sg+R(-.35,.35);pt({x:g.x,y:g.y,vx:Math.cos(a)*R(140,420),vy:Math.sin(a)*R(140,420),l:R(.35,.7),c:['#fff','#e879f9','#7e22ce'][i%3],s:R(3,5),sh:'d',r:a})}}},
 esuelo(e){if(e.t<CARGA&&!e.o.dead){const k=e.t/CARGA;aura(e.o.x,e.o.y+5,58*k,24*k,'#a21caf',.5*k)}},
 edraw(e){const o=e.o,g=e.go,sg=e.sg;if(o.dead)return;const C=cen(o);dibujaRastro(e,o,'grayscale(1) sepia(1) saturate(6) hue-rotate(240deg)');
  const a0=-PI/2-sg*.75,a1=sg>0?.75:-PI-.75,hx=C.x+sg*10,hy=C.y+4;
  if(!g){const k=suave(e.t/(CARGA*.75)),an=lerp(sg>0?-.2:-PI+.2,a0,suave((e.t-.12)/.3));hoja(hx,hy,an,122*k,k,1+.08*Math.sin(T*50));if(k>=1){const q=(e.t*3)%1;estrella4(hx+Math.cos(an)*122*q,hy+Math.sin(an)*122*q,16*Math.sin(q*PI),'#fff',1,T*4)}
   if(elec()||(k>.8&&Math.random()<.3)){const l=R(20,110);relampago(hx+Math.cos(an)*l,hy+Math.sin(an)*l,hx+Math.cos(an)*l+R(-24,24),hy+Math.sin(an)*l+R(-24,24),{n:4,amp:7,w:1.7,c:elec()?'#facc15':'#e879f9'})}return}
  const d=T-g.T0,u=clamp01(d/TAJO);
  if(d<TAJO+.18){const f=clamp01((TAJO+.18-d)/.18);cx.save();cx.globalAlpha=f;for(const [r0,r1,c,al] of [[46,134,'#86198f',.7],[74,132,'#d946ef',.6],[106,130,'#fdf4ff',.9]]){const b=lerp(a0,a1,suave(u)),s0=lerp(a0,b,clamp01((d-.1)/.24));cx.globalAlpha=al*f;cx.fillStyle=c;cx.beginPath();cx.arc(hx,hy,r1,s0,b,sg<0);cx.arc(hx,hy,r0,b,s0,sg>0);cx.closePath();cx.fill()}cx.restore();hoja(hx,hy,lerp(a0,a1,suave(u)),126,f)}
  // la grieta en el aire
  if(e.ok){const w=d<CIERRA?suave((d-TAJO*.5)/.12)*(1+.12*Math.sin(T*40)):clamp01(1-(d-CIERRA)/.09),L=96,an=-.5*sg;if(w>0){cx.save();cx.translate(g.x,g.y);cx.rotate(an);const f=k=>{cx.beginPath();cx.moveTo(-L*k,0);cx.quadraticCurveTo(0,-17*w*k,L*k,0);cx.quadraticCurveTo(0,17*w*k,-L*k,0);cx.closePath()};f(1.16);cx.fillStyle='rgba(217,70,239,.55)';cx.fill();f(1);cx.fillStyle='#1e0a3c';cx.fill();cx.strokeStyle='#fdf4ff';cx.lineWidth=2.4;cx.stroke();cx.save();f(1);cx.clip();cx.fillStyle='#f5d0fe';for(const q of e.es){const x=((q.q+T*.8+1)%2-1)*L;cx.beginPath();cx.arc(x,Math.sin(q.d)*7*w,q.s,0,7);cx.fill()}cx.restore();cx.restore()}
   if(d>=CIERRA){const v=(d-CIERRA)/.45;if(v<1){cx.save();cx.translate(g.x,g.y);cx.rotate(an);cx.globalAlpha=1-v;cx.fillStyle='#fff';const LL=L*(1.2+v*.8),h=9*(1-v);cx.beginPath();cx.moveTo(-LL,0);cx.quadraticCurveTo(0,-h,LL,0);cx.quadraticCurveTo(0,h,-LL,0);cx.fill();cx.restore();aura(g.x,g.y,50+v*50,46+v*44,'#c026d3',.55*(1-v));estrella4(g.x,g.y,64*(1-v*.4),'#fae8ff',1-v,an)}}}}
};
})();
