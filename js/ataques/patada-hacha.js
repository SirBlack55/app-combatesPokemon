// Patada Hacha (axe-kick) — como en Escarlata y Púrpura: el Pokémon salta por encima del rival, levanta la pierna hasta
// lo más alto (un destello marca la pausa) y la deja caer como un hacha: el filo de energía baja en vertical, parte el
// suelo en una grieta recta y el rival se queda viendo estrellas (puede confundir y, si falla, se hace daño: lo pone el
// motor). Choca como embestida.
(()=>{
const CARGA=.24,SUBE=.44,CAE=.1,DUR=CARGA+SUBE+CAE+1.1,ALTO=78;
// Hoja de hacha de energía: centro de giro (x,y), ángulo, radio
function filo(x,y,an,r,sg,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.scale(1,sg);cx.globalAlpha=clamp01(a);const g=cx.createLinearGradient(0,-26,r,26);g.addColorStop(0,'#fff7ed');g.addColorStop(.45,'#fb923c');g.addColorStop(1,'#b91c1c');
 cx.fillStyle='rgba(251,146,60,.55)';cx.beginPath();cx.moveTo(6,-5);cx.lineTo(r*.62,-6);cx.lineTo(r*.62,6);cx.lineTo(6,5);cx.closePath();cx.fill();
 cx.fillStyle=g;cx.strokeStyle='#7f1d1d';cx.lineWidth=2;cx.lineJoin='round';cx.beginPath();cx.moveTo(r*.52,-7);cx.quadraticCurveTo(r*.66,6,r*.46,30);cx.quadraticCurveTo(r*.86,38,r*1.14,24);cx.quadraticCurveTo(r*1.12,-2,r*.96,-13);cx.quadraticCurveTo(r*.72,-10,r*.52,-7);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle='#fff';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(r*.5,31);cx.quadraticCurveTo(r*.86,37,r*1.12,24);cx.stroke();cx.restore()}
CUSTOM['axe-kick']={
 mv:{cu:'axe-kick',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Patada Hacha',key:'axe-kick',p:120,cd:5,c:1,r:300,u:0,tk:1,t:'fighting',cat:'phy',acc:90,sty:'kick',cu:'axe-kick',est:'contacto'}),
 start(m,tg,p){m.sc={id:'axe-kick',t:0,p};nuevaFx('axe-kick',m,tg,{life:DUR,p,sc:m.sc,sg:tg.x>=m.x?1:-1,gr:Array.from({length:13},()=>R(-6,6))})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:SUBE+CAE,tras:.42,rebote:0,sep:42,sqz:.55,
   alGolpe(tg){m.z=0;golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,gx:tg.x,gy:tg.y,T0:T,tg,an:Math.atan2(tg.y-m.y,tg.x-m.x)};tg.flash=.15;shk=Math.max(shk,18);imp(C.x,C.y,'fighting',1.8);escombros(tg.x,tg.y,'#78716c',14,340);humo(tg.x,tg.y,'#d6d3d1',6,18);m.sqz=.6}});
  if(m.embiste&&s.x0!=null){const q=s.t-CARGA,u=clamp01(q/SUBE);m.x=lerp(s.x0,s.x1,suave(u));m.y=lerp(s.y0,s.y1,suave(u));m.z=q<SUBE?ALTO*Math.sin(Math.min(1,u*1.5)*PI/2):ALTO*(1-Math.pow((q-SUBE)/CAE,2));m.tilt=(Math.cos(m.a)<0?-1:1)*(q<SUBE?-.2*u:.4);m.sqz=q<SUBE?-.18:.2}
  else if(s.h){m.tilt=0;m.sqz=Math.max(0,.6-(s.t-s.th)*2.4)}return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){if(g&&g.tg&&!e.fin)g.tg.sqz=0;e.life=0;return}
  if(!g&&e.t>CARGA+SUBE*.68&&!e.de){e.de=1;const C=cen(o);destello(C.x,C.y-50,'#fff',50)}
  if(g&&g.tg){const d=T-g.T0;if(!g.tg.dead&&d<.4)g.tg.sqz=1.3*(1-d/.4);else if(!e.fin){e.fin=1;g.tg.sqz=0}}},
 esuelo(e){const g=e.go;if(!g){const s=e.sc;if(e.o.embiste&&s.x1!=null)sombra(e.o.x,e.o.y+4,24,.3);return}const d=T-g.T0,k=suave(d/.16),a=clamp01((DUR-e.t)/.5),L=120*k,N=12;cx.save();cx.lineJoin='round';cx.lineCap='round';const ux=Math.cos(g.an),uy=Math.sin(g.an);
  // grieta recta que se abre hacia delante
  for(const [w,c,al] of [[13,'#1c1917',.85],[6,'#ea580c',.9*clamp01(1-d/.7)],[2,'#fff7ed',clamp01(1-d/.4)]]){if(al<=0)continue;cx.globalAlpha=al*a;cx.fillStyle=c;cx.beginPath();const P=[];for(let i=0;i<=N;i++){const s=i/N,x=g.gx-ux*34+ux*(L+34)*s-uy*e.gr[i]*1.1,y=g.gy+5-uy*20+(uy*L*.8+uy*20)*s+ux*e.gr[i]*.6,h=w*Math.sin(Math.min(1,s*1.25+.1)*PI)*.5+.4;P.push([x-uy*h,y+Math.max(.35,Math.abs(ux))*h*.8,x+uy*h,y-Math.max(.35,Math.abs(ux))*h*.8])}P.forEach(p=>cx.lineTo(p[0],p[1]));for(let i=N;i>=0;i--)cx.lineTo(P[i][2],P[i][3]);cx.closePath();cx.fill()}cx.restore();
  const u=d/.55;if(u<1)elipse(g.gx,g.gy+5,24+suave(u)*108,'#fed7aa',1-u,10*(1-u)+1,.42)},
 edraw(e){const o=e.o,g=e.go,sg=e.sg;if(o.dead)return;const C=cen(o),AR=-PI/2-.3*sg,AB=sg>0?.62:PI-.62;
  if(!g){const q=e.t-CARGA;if(q<0)return;const k=suave(q/(SUBE*.6)),x=C.x+sg*4,y=C.y+6;if(q<SUBE){const an=lerp(sg>0?.9:PI-.9-PI*2+PI*2,AR+(sg>0?0:PI*2),k);filo(x,y,an,64*k,sg,k);if(k>.95)estrella4(x+Math.cos(AR)*64,y+Math.sin(AR)*64,20+16*Math.sin(clamp01((q-SUBE*.6)/(SUBE*.4))*PI),'#fff',1,T*6)}
   else{const u=clamp01((q-SUBE)/CAE),a0=sg>0?AR:AR+PI*2,an=lerp(a0,AB,u);for(let i=4;i>0;i--)filo(x,y,lerp(a0,AB,Math.max(0,u-i*.12)),70,sg,.2*(5-i)/4);filo(x,y,an,72,sg,1)}return}
  const d=T-g.T0,u=d/.42;if(u<1){ // estela vertical del hachazo
   cx.save();cx.globalAlpha=1-u;cx.translate(g.x,g.gy);for(const [w,c] of [[26,'#b91c1c'],[16,'#fb923c'],[7,'#fff']]){cx.fillStyle=c;const h=138,ww=w*(1-u);cx.beginPath();cx.moveTo(-sg*26,-h);cx.quadraticCurveTo(sg*(18+ww),-h*.5,0,6);cx.quadraticCurveTo(sg*(18-ww*.6),-h*.5,-sg*26,-h);cx.fill()}cx.restore();estrella4(g.x,g.gy-8,70*(1-u*.4),'#fff7ed',1-u,u*.6)}
  if(d>.2&&d<1&&g.tg&&!g.tg.dead)for(let i=0;i<3;i++){const an=T*6+i*2.1;estrella5(g.tg.x+Math.cos(an)*24,g.tg.y-66+Math.sin(an)*7,6,'#fde047',clamp01((1-d)/.2),an)}}
};
})();
