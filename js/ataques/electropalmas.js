// Electropalmas (double-shock) — como en Escarlata y Púrpura (Pawmot): el Pokémon acumula toda su electricidad en las
// dos palmas hasta que arden como dos soles, se lanza y da una palmada sobre el rival: las dos descargas se juntan y
// estallan en una cruz de relámpagos. Se queda sin una chispa, echando humo. Choca como embestida.
(()=>{
const CARGA=.6,VIAJE=.13,PALMA=.12,DUR=CARGA+VIAJE+PALMA+1;
function mano(x,y,r,a,rot){if(a<=0||r<1)return;aura(x,y,r*2.3,r*2.3,'#ca8a04',.55*a);aura(x,y,r*1.5,r*1.5,'#facc15',.85*a);cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=clamp01(a);cx.fillStyle='#fef9c3';cx.strokeStyle='#a16207';cx.lineWidth=1.8;
 for(let i=0;i<4;i++){const an=-.75+i*.5;cx.save();cx.rotate(an);cx.beginPath();cx.ellipse(r*1.02,0,r*.42,r*.24,0,0,7);cx.fill();cx.stroke();cx.restore()}cx.beginPath();cx.arc(0,0,r*.8,0,7);cx.fill();cx.stroke();cx.fillStyle='#fb923c';cx.beginPath();cx.arc(0,0,r*.36,0,7);cx.fill();cx.restore();
 for(let i=0;i<2;i++){const an=R(0,7);relampago(x,y,x+Math.cos(an)*r*2.4,y+Math.sin(an)*r*2.4,{n:4,amp:7,w:1.8,c:'#facc15',a})}}
CUSTOM['double-shock']={
 mv:{cu:'double-shock',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Electropalmas',key:'double-shock',p:120,cd:5,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'double-shock',est:'contacto'}),
 start(m,tg,p){m.sc={id:'double-shock',t:0,p};nuevaFx('double-shock',m,tg,{life:DUR,p,sc:m.sc})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:PALMA+.45,rebote:0,sep:36,sqz:.3,alGolpe(tg){s.go={T0:T,tg,an:Math.atan2(tg.y-m.y,tg.x-m.x)}}});if(s.t<CARGA)m.x+=Math.sin(s.t*95)*.8*s.t/CARGA;return r},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;const g=e.go=e.sc.go;if(o.dead||(!g&&o.sc!==e.sc)){e.life=0;return}rastro(e,o,6);
  if(e.t<CARGA){const C=cen(o),a=R(0,7),r=R(50,90);pt({x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r,vx:-Math.cos(a)*r*3,vy:-Math.sin(a)*r*3,l:.28,c:'#fef08a',s:3,sh:'v',g:1});return}
  if(!g)return;const d=T-g.T0,t=g.tg;if(d>=PALMA&&!e.ok){e.ok=1;const C=t?cen(t):cen(o);e.g={x:C.x,y:C.y,gx:t?t.x:o.x,gy:t?t.y:o.y,T0:T};if(t&&!t.dead){golpe(t,o,e.p);t.flash=.18;imp(C.x,C.y,'elec',1.3)}shk=Math.max(shk,19);destello(C.x,C.y,'#fff',60);luz(e.g.gx,e.g.gy,'#facc15',250,.7);chispas(C.x,C.y,'#fde047',26,460);o.kx=(o.kx||0)-Math.cos(g.an)*230;o.ky=(o.ky||0)-Math.sin(g.an)*100}
  if(e.g){const q=T-e.g.T0;if(t&&!t.dead&&q<.45){t.x+=Math.sin(T*110)*1.5;if(Math.floor(T*20)%2)t.flash=.03}if(q>.12&&q<.9&&Math.random()<.3){const C=cen(o);pt({x:C.x+R(-16,16),y:C.y+R(-20,8),vx:R(-8,8),vy:-R(30,60),l:.8,c:Math.random()<.7?'#78716c':'#a8a29e',s:R(4,7)})}}},
 esuelo(e){const g=e.g;if(e.t<CARGA){const k=e.t/CARGA;aura(e.o.x,e.o.y+5,66*k,26*k,'#eab308',.6*k)}if(g){const d=T-g.T0,a=clamp01(1-d/.8);if(a>0){aura(g.gx,g.gy+5,74,30,'#1c1917',.55*a);for(let i=0;i<4;i++){const an=i/4*PI*2+.5+Math.floor(T*20);relampago(g.gx,g.gy+5,g.gx+Math.cos(an)*90,g.gy+5+Math.sin(an)*38,{n:6,amp:10,w:1.7,c:'#facc15',a})}for(let i=0;i<2;i++){const q=suave(d/.5-i*.2);elipse(g.gx,g.gy+5,20+q*120,i?'#facc15':'#fffbeb',1-q,9*(1-q)+1,.42)}}}},
 edraw(e){const o=e.o,G=e.go;if(o.dead)return;dibujaRastro(e,o,'sepia(1) saturate(7) brightness(1.6)');const C=cen(o),k=suave(e.t/CARGA);
  if(!e.g){let an=o.a,sep=lerp(16,33,k),av=lerp(6,14,k);if(G){const u=clamp01((T-G.T0)/PALMA);an=G.an;sep=lerp(40,3,u*u);av=lerp(20,38,u)}const nx=-Math.sin(an),ny=Math.cos(an);
   if(!G&&e.t<CARGA&&k>.4)relampago(C.x+nx*sep,C.y+ny*sep*.9,C.x-nx*sep,C.y-ny*sep*.9,{n:7,amp:16,w:2.2,c:'#fde047',a:k});for(const s of [-1,1])mano(C.x+Math.cos(an)*av+nx*sep*s,C.y+4+Math.sin(an)*av+ny*sep*s*.95,6+8*k,Math.min(1,k*2),an-s*.35)}
  const g=e.g;if(g){const d=T-g.T0,u=d/.5;if(u<1){aura(g.x,g.y,(50+u*70)*1.1,50+u*70,'#ca8a04',.6*(1-u));aura(g.x,g.y,40+u*36,38+u*32,'#fde047',.8*(1-u));for(let i=0;i<8;i++){const an=i*PI/4,L=i%2?70:135;relampago(g.x,g.y,g.x+Math.cos(an)*L*(.5+u*.6),g.y+Math.sin(an)*L*.8*(.5+u*.6),{n:7,amp:15,w:i%2?2.4:4.6,c:i%2?'#fb923c':'#facc15',a:1-u,ramas:i%2?0:1})}estrella4(g.x,g.y,92*(1-u*.45),'#fff',1-u,0);estrella4(g.x,g.y,56*(1-u*.4),'#fef08a',1-u,PI/4)}}}
};
})();
