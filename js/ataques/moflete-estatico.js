// Moflete Estático (nuzzle) — como en los juegos y el anime (Pikachu, Dedenne, Pachirisu): el Pokémon llega correteando, se pega al
// rival y restriega los mofletes contra él muy cariñoso… y cargado de electricidad: corazones, chispas y calambrazo final
// (siempre paraliza: lo pone el motor). Choca como embestida.
(()=>{
const CARGA=.22,VIAJE=.22,FROTA=.62,DUR=1.75;
function corazon(x,y,s,a,rot){if(a<=0||s<=.5)return;cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.fillStyle='#fb7185';cx.strokeStyle='#881337';cx.lineWidth=.22;cx.beginPath();cx.moveTo(0,.9);cx.bezierCurveTo(-1.5,-.1,-.9,-1.1,0,-.35);cx.bezierCurveTo(.9,-1.1,1.5,-.1,0,.9);cx.fill();cx.stroke();cx.fillStyle='#ffe4e6';cx.beginPath();cx.ellipse(-.45,-.35,.2,.13,-.6,0,7);cx.fill();cx.restore()}
CUSTOM['nuzzle']={
 mv:{cu:'nuzzle',r:300,tk:1,est:'contacto'},
 fallback:()=>({n:'Moflete Estático',key:'nuzzle',p:20,cd:2.6,c:1,r:300,u:0,tk:1,t:'elec',cat:'phy',acc:100,sty:'hit',cu:'nuzzle',est:'contacto',sec:{a:'par',pa:100}}),
 start(m,tg,p){m.sc={id:'nuzzle',t:0,p};nuevaFx('nuzzle',m,tg,{life:DUR,p,sc:m.sc,C:[]})},
 run(m,dt,s){const r=embestidaRun(m,dt,s,{carga:CARGA,viaje:VIAJE,tras:FROTA+.25,rebote:0,sqz:.25,sep:27,alGolpe(tg){s.go={T0:T,tg,x:tg.x,y:tg.y,x0:m.x,y0:m.y,an:Math.atan2(tg.y-s.y0,tg.x-s.x0)}}});if(m.dead)return r;const sg=Math.cos(s.go?s.go.an:m.a)<0?-1:1;if(m.embiste)m.z=Math.abs(Math.sin(clamp01((s.t-CARGA)/VIAJE)*PI*2))*9;
  else if(s.go){const d=T-s.go.T0,tg=s.go.tg;if(d<FROTA&&tg&&!tg.dead&&!s.pa){const w=Math.sin(d*26);m.z=3;m.tilt=sg*(.26+.12*w);m.x=s.go.x0+(tg.x-s.go.x)+w*2.4;m.y=s.go.y0+(tg.y-s.go.y)+Math.cos(d*26)*3;m.sqz=.06+.06*w}else{m.z=0;m.tilt=0;m.sqz=0}if(d>=FROTA&&!s.pa){s.pa=1;if(tg&&!tg.dead){golpe(tg,m,s.p);tg.flash=.12}shk=Math.max(shk,11);m.kx=(m.kx||0)-Math.cos(s.go.an)*200;m.ky=(m.ky||0)-Math.sin(s.go.an)*90}}else m.z=0;if(r){m.z=0;m.tilt=0;m.sqz=0}return r},
 eup(e,dt){const o=e.o,g=e.go=e.sc.go;e.t+=dt;e.life=DUR-e.t;if((!g||!e.sc.pa)&&(o.dead||o.sc!==e.sc)){e.life=0;return}for(const c of e.C){c.t+=dt}e.C=e.C.filter(c=>c.t<.8);if(!g)return;const t=g.tg,d=T-g.T0;if(t&&!t.dead){const C=cen(t);g.tx=C.x;g.ty=C.y;g.gx=t.x;g.gy=t.y}else if(g.tx==null){e.life=0;return}
  if(!e.sc.pa){const x=lerp(o.x,g.gx,.5),y=(o.y+g.gy)/2-38;g.mx=x;g.my=y;if(t&&!t.dead)t.x+=Math.sin(d*26)*.7;if(Math.random()<.13)e.C.push({x:x+R(-18,18),y:y-22,t:0,f:R(0,7),s:R(6,9)});for(let i=0;i<2;i++){const a=R(0,7);pt({x:x+R(-7,7),y:y+R(-8,8),vx:Math.cos(a)*R(60,180),vy:Math.sin(a)*R(60,170),l:.2,c:i?'#fef08a':'#fde047',s:2.8,sh:'v',g:1})}}
  else if(!e.ok){e.ok=1;e.T1=T;destello(g.tx,g.ty,'#fef9c3',60);onda(g.tx,g.ty,'#facc15',115);luz(g.gx,g.gy,'#facc15',170,.6);txt.push({x:g.tx,y:g.ty-66,s:'¡Bzzzt!',c:'#fef08a',l:.8});for(let i=0;i<18;i++){const a=R(0,7);pt({x:g.tx,y:g.ty,vx:Math.cos(a)*R(100,320),vy:Math.sin(a)*R(90,280),l:R(.2,.45),c:i%2?'#fde047':'#fff',s:R(2.6,4.4),sh:'v',g:1})}for(let i=0;i<4;i++)e.C.push({x:g.tx+R(-30,30),y:g.ty-R(20,40),t:0,f:R(0,7),s:R(8,12)})}},
 esuelo(e){const o=e.o,g=e.go;if(!o.dead&&!e.ok)aura(o.x,o.y+6,50,22,'#a16207',.6*suave(e.t/CARGA));if(e.ok){const u=(T-e.T1)/.42;if(u<1)elipse(g.gx,g.gy+5,18+suave(u)*84,'#fde047',1-u,7*(1-u)+1,.42)}},
 edraw(e){const o=e.o,g=e.go;if(!e.ok&&!o.dead){const C=cen(o),fx=Math.cos(o.a)<0?-1:1,k=suave(e.t/CARGA);for(const q of [-1,1]){const x=C.x+fx*3+q*12,y=C.y-8;aura(x,y,14*k,14*k,'#dc2626',.6);aura(x,y,20*k,20*k,'#facc15',.35+.2*Math.sin(T*30));if(Math.sin(T*38+q)>0)relampago(x,y,x+q*R(12,24),y+R(-18,14),{n:4,amp:5,w:1.8,c:'#facc15',a:k})}
   if(g&&g.mx!=null){aura(g.mx,g.my,32,32,'#eab308',.7);for(let i=0;i<4;i++){const b=i*1.57+Math.floor(T*18)*1.1;relampago(g.mx,g.my,g.mx+Math.cos(b)*34,g.my+Math.sin(b)*32,{n:5,amp:8,w:2.2,c:'#facc15',a:.95})}}}
  if(e.ok){const d=T-e.T1,t=g.tg;if(d<.5){const a=1-d/.5;for(let i=0;i<7;i++){const b=i/7*PI*2+Math.floor(T*16)*.7,r=30+d*70;relampago(g.tx+Math.cos(b)*8,g.ty+Math.sin(b)*8,g.tx+Math.cos(b)*(r+22),g.ty+Math.sin(b)*(r+18),{n:6,amp:11,w:3.2,c:'#eab308',a})}if(t&&!t.dead)copiaSprite(t,t.x,t.y,.6*a*(Math.floor(T*24)%2),'brightness(0) invert(.85) sepia(1) saturate(8)')}}
  for(const c of e.C){const u=c.t/.8;corazon(c.x+Math.sin(u*6+c.f)*7,c.y-u*42,c.s*(suave(u*5)*(1+.12*Math.sin(T*14+c.f))),clamp01((1-u)*2.4),.18*Math.sin(u*6+c.f))}}
};
})();
