// Terratemblor (bulldoze) — como en los juegos: el Pokémon da dos pisotones y cada uno levanta una onda de tierra en
// anillo que se abre alrededor de él: una ola de polvo con terrones y piedras que saltan a su paso. Golpea a todos los que
// alcanza (en 2v2, también al aliado: dobles-area.js) y les baja la Velocidad (las flechas salen solas: _fx.js).
// Más pequeño y local que Terremoto: no hay grieta que cruce el campo.
(()=>{
const DUR=1.7,PISA=[.22,.58],VEL=430,RMAX=400,NT=16;
CUSTOM['bulldoze']={
 mv:{cu:'bulldoze',est:'area'},
 fallback:()=>({n:'Terratemblor',key:'bulldoze',p:60,cd:3.2,c:1,r:260,u:0,t:'ground',cat:'phy',acc:100,sty:'quake',cu:'bulldoze'}),
 start(m,tg,p){m.sc={id:'bulldoze',t:0};nuevaFx('bulldoze',m,tg,{life:DUR,p,x0:m.x,y0:m.y+4,D:Math.hypot(tg.x-m.x,tg.y-m.y),n:0,te:Array.from({length:NT},(_,i)=>({a:i/NT*PI*2+R(-.12,.12),i:Math.floor(R(0,6)),s:R(5,9),ph:R(0,6)}))})},
 run(m,dt,s){let z=0,q=0;for(const p of PISA){const d=s.t-(p-.16);if(d>0&&d<.16)z=Math.sin(d/.16*PI*.5)*18*(d<.13?1:(1-(d-.13)/.03));const d2=s.t-p;if(d2>=0&&d2<.12)q=.45*(1-d2/.12)}
  m.z=z;m.sqz=q;return s.t>=PISA[1]+.25||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}
  if(e.n<PISA.length&&e.t>=PISA[e.n]){e.n++;shk=Math.max(shk,8+e.n*2);destello(e.x0,e.y0,'#fde68a',30);humo(e.x0,e.y0+4,'#a8a29e',3,12);escombros(e.x0,e.y0,'#78716c',10,260)}
  // polvo y terrones a lo largo de cada anillo
  for(let k=0;k<PISA.length;k++){const r=(e.t-PISA[k])*VEL;if(r<20||r>RMAX)continue;for(let j=0;j<5;j++){const a=R(0,7);pt({x:e.x0+Math.cos(a)*r,y:e.y0+Math.sin(a)*r*.5,vx:Math.cos(a)*R(40,100),vy:-R(60,160),gy:520,l:R(.4,.7),c:['#a8a29e','#d6a550','#78716c','#92400e','#d6a550'][j],s:R(2.5,5.5)})}}
  if(!e.ok&&t&&!t.dead&&(e.t-PISA[0])*VEL>=e.D-10){e.ok=1;golpe(t,o,e.p);const C=cen(t);shk=Math.max(shk,10);imp(C.x,C.y+10,'ground',1.2);t.flash=.08;
   for(let i=0;i<12;i++)pt({x:t.x+R(-20,20),y:t.y+R(-4,8),vx:R(-80,80),vy:-R(180,360),gy:900,l:R(.5,.8),c:'#78716c',s:R(3,6),sh:'r',r:R(0,6),vr:R(-8,8)})}},
 esuelo(e){
  for(let k=0;k<PISA.length;k++){const r=(e.t-PISA[k])*VEL;if(r<=0||r>RMAX+40)continue;const a=clamp01(1-r/RMAX)*(r>RMAX?0:1);
   // ola de tierra: banda oscura detrás, cresta clara delante y suelo removido
   elipse(e.x0,e.y0,Math.max(1,r-18),'rgba(68,48,26,.95)',a*.45,18);elipse(e.x0,e.y0,Math.max(1,r-6),'#78350f',a*.7,10);elipse(e.x0,e.y0,r,'#a16207',a*.9,7);elipse(e.x0,e.y0-3,r+4,'#fde68a',a*.65,2.5)}},
 edraw(e){
  // terrones y piedras que saltan montados en la cresta de cada ola
  for(let k=0;k<PISA.length;k++){const r=(e.t-PISA[k])*VEL;if(r<=10||r>RMAX)continue;const a=clamp01(1-r/RMAX);
   for(const q of e.te){const x=e.x0+Math.cos(q.a)*r,y=e.y0+Math.sin(q.a)*r*.5,z=Math.abs(Math.sin(r*.035+q.ph))*16+4;roca(x,y-z-q.s*.4,q.s,r*.05+q.ph,q.i,a)}}}
};
})();
