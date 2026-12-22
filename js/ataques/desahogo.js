// Desahogo (lash-out) — como en Espada y Escudo: el Pokémon descarga su frustración: se envuelve en un aura oscura con
// destellos rojos, se lanza y golpea al rival con un estallido de energía oscura y rojiza. Si le han bajado alguna
// característica pega el doble (lo pone el motor) y entonces el aura arde mucho más. Choca como embestida.
(()=>{
const CARGA=.3,VIAJE=.13,DUR=1.5;
CUSTOM['lash-out']={
 mv:{cu:'lash-out',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Desahogo',key:'lash-out',p:75,cd:3.8,c:1,r:300,u:0,tk:1,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'lash-out',est:'contacto'}),
 start(m,tg,p){m.sc={id:'lash-out',t:0,p};nuevaFx('lash-out',m,tg,{life:DUR,p,rab:!!(m.stg&&Object.values(m.stg).some(x=>x<0))})},
 run(m,dt,s){if(s.t<CARGA&&!m.dead)m.x+=Math.sin(s.t*80)*.8;return embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:.35,rebote:.8,sep:28,sqz:.35,
  alGolpe(tg){golpe(tg,m,s.p);const C=cen(tg);s.go={x:C.x,y:C.y,T0:T};tg.flash=.12;shk=Math.max(shk,12);imp(C.x,C.y,'dark',1.6);
   for(let i=0;i<18;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(140,320),vy:Math.sin(a)*R(140,320),l:R(.3,.6),c:i%3?'#7f1d1d':'#ef4444',s:R(3,5),g:1})}}})},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}rastro(e,o,5);if(o.sc&&o.sc.go)e.go=o.sc.go},
 edraw(e){const o=e.o,C=cen(o),f=e.rab?1.5:1;dibujaRastro(e,o,'brightness(.5) sepia(1) saturate(4) hue-rotate(-40deg)');
  const k=e.go?clamp01(1-(T-e.go.T0)/.2):clamp01(e.t/CARGA);if(k>0){aura(C.x,C.y,44*f,50*f,'#1e1b4b',.55*k);aura(C.x,C.y,30*f,36*f,'#dc2626',.3*k*(.6+.4*Math.sin(T*30)));
   for(let i=0;i<(e.rab?7:4);i++){const q=(T*1.8+i/7)%1;cx.save();cx.globalAlpha=k*(1-q);cx.fillStyle=i%2?'#dc2626':'#1e1b4b';cx.beginPath();cx.ellipse(C.x+Math.sin(i*2.3)*24,C.y+18-q*60*f,4,10,0,0,7);cx.fill();cx.restore()}}
  const g=e.go;if(g){const u=(T-g.T0)/.45;if(u<1){aura(g.x,g.y,50+u*40,50+u*40,'#450a0a',.6*(1-u));for(let i=0;i<8;i++){const an=i/8*PI*2,L=30+u*50*f;cx.save();cx.globalAlpha=1-u;cx.strokeStyle=i%2?'#ef4444':'#a78bfa';cx.lineWidth=4*(1-u)+1;cx.lineCap='round';cx.beginPath();cx.moveTo(g.x+Math.cos(an)*14,g.y+Math.sin(an)*14);cx.lineTo(g.x+Math.cos(an)*L,g.y+Math.sin(an)*L);cx.stroke();cx.restore()}estrella4(g.x,g.y,50*(1-u*.4),'#fecaca',1-u,u)}}}
};
})();
