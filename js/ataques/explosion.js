// Explosión (explosion) y Autodestrucción (self-destruct) — como en los juegos: el Pokémon brilla en blanco, se hincha y
// tiembla, y estalla en una explosión enorme: destello que lo deja todo en blanco, bola de fuego naranja, onda de choque
// por el suelo, humo y escombros. Golpea a todos los que alcanza y el usuario se debilita (lo pone el motor).
(()=>{
function crear(key,n,p,R0){
 const CARGA=.55,DUR=2.2;
 CUSTOM[key]={
  mv:{cu:key,est:'area'},
  fallback:()=>({n,key,p,cd:8,c:1,r:200,u:0,t:'normal',cat:'phy',acc:100,sty:'storm',cu:key}),
  start(m,tg,pp){m.sc={id:key,t:0};const C=cen(m);nuevaFx(key,m,tg,{life:DUR,p:pp,x:C.x,y:C.y,gx:m.x,gy:m.y})},
  run(m,dt,s){const t=s.t;if(m.dead)return true;m.escFx=1+.3*clamp01(t/CARGA);m.x+=Math.sin(t*110)*clamp01(t/CARGA)*1.5;m.flash=t>CARGA*.4&&(Math.floor(t*20)%2)?.06:0;return t>=CARGA+.05},
  eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;
   if(e.t<CARGA){if(o.dead){e.life=0;return}const C=cen(o);e.x=C.x;e.y=C.y;e.gx=o.x;e.gy=o.y;return}
   if(!e.boom){e.boom=1;shk=Math.max(shk,R0>200?22:18);destello(e.x,e.y,'#fff',R0*.8);luz(e.gx,e.gy,'#f97316',R0*1.4,.9);onda(e.x,e.y,'#fed7aa',R0*1.3);if(typeof hs!=='undefined')hs=Math.max(hs,.08);
    humo(e.gx,e.gy,'#57534e',12,30);escombros(e.gx,e.gy,'#78716c',20,420);
    for(let i=0;i<40;i++){const a=R(0,7),v=R(200,540);pt({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,l:R(.5,1),c:['#fff','#fde047','#f97316','#dc2626'][i%4],s:R(3,7),g:1})}
    if(t&&!t.dead){golpe(t,o,e.p);t.flash=.15;const C=cen(t);imp(C.x,C.y,'normal',1.8)}}},
  esuelo(e){if(e.t<CARGA)return;const u=clamp01((e.t-CARGA)/1.2);elipse(e.gx,e.gy+2,30+u*R0*1.3,'#78716c',(1-u)*.8,12*(1-u)+1);cx.save();cx.globalAlpha=.6*(1-u*.7);cx.fillStyle='rgba(41,37,36,.7)';cx.beginPath();cx.ellipse(e.gx,e.gy+4,60,24,0,0,7);cx.fill();cx.restore()},
  edraw(e){if(e.t<CARGA){const k=e.t/CARGA;glow(e.x,e.y,20+k*40,'#fff',.7*k);return}
   const u=(e.t-CARGA)/(DUR-CARGA),b=clamp01((e.t-CARGA)/.4);
   if(b<1){cx.save();cx.globalAlpha=(1-b)*.8;cx.fillStyle='#fff';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore()}
   const r=R0*suave(clamp01((e.t-CARGA)/.3));aura(e.x,e.y,r*1.2,r,'#ea580c',.7*(1-u));aura(e.x,e.y,r*.8,r*.7,'#fde047',.7*(1-u)*(1-u));glow(e.x,e.y,r*.5,'#fff',(1-b));
   for(let i=0;i<6;i++){const an=i/6*PI*2+.4,d=r*.6*(.5+u);aura(e.x+Math.cos(an)*d,e.y-u*40+Math.sin(an)*d*.6,40+u*30,34+u*24,'#57534e',.5*(1-u))}}
 };
}
crear('explosion','Explosión',250,220);
crear('self-destruct','Autodestrucción',200,170);
})();
