// Neblina (mist) — como en los juegos y el anime (Articuno, Dewgong): el Pokémon exhala una bruma blanca y fresca que se va cerrando a su alrededor en capas, llena de cristalitos que brillan. Mientras dure, la bruma
// sigue a sus pies (no le pueden bajar las características: lo pone el motor al terminar de envolverlo).
(()=>{
const FIN=.85,DUR=FIN+.85;
CUSTOM['mist']={
 da:FIN,mv:{cu:'mist'},
 fallback:()=>({n:'Neblina',key:'mist',p:0,cd:12.6,c:1,r:999,u:0,t:'ice',cat:'sta',ef:EFX['mist']||{v:'mist',yo:1,d:'No le bajan las características'},acc:0,cu:'mist'}),
 visual(m){m.sc={id:'mist',t:0};nuevaFx('mist',m,null,{life:DUR,x:m.x,y:m.y,N:Array.from({length:34},(_,i)=>({b:i*2.4,h:(i%17+.5)/17,r:R(18,32),v:R(.8,1.25),d:R(0,.25)}))});if(!ents.some(q=>q.cu==='_neblina'&&q.o===m&&q.life>0))nuevaFx('_neblina',m,null,{deco:true,life:9})},
 start(){},
 run(m,dt,s){const t=s.t;m.escFx=t<.25?1+.1*suave(t/.25):Math.max(1,1.1-(t-.25)*.3);m.sqz=t<.25?-.05:0;const f=t>=FIN+.05||m.dead;if(f){m.escFx=1;m.sqz=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.15);return}e.x=o.x;e.y=o.y;if(Math.random()<.6){const a=R(0,7),r=R(20,72);pt({x:e.x+Math.cos(a)*r,y:e.y-R(0,84),vx:-Math.sin(a)*26,vy:-R(6,30),l:R(.4,.8),c:Math.random()<.5?'#fff':'#a5f3fc',s:R(3,4.6),sh:'s'})}if(e.t>=FIN&&!e.ok){e.ok=1;shk=Math.max(shk,3);destello(e.x,e.y-34,'#f0f9ff',62);onda(e.x,e.y-34,'#bae6fd',124);luz(e.x,e.y,'#bae6fd',170,.5)}},
 capa(e,del){const k=clamp01((DUR-e.t)/.6);for(const q of e.N){const u=suave((e.t-q.d)/.45);if(u<=0)continue;const b=q.b+T*1.5*q.v,z=Math.sin(b);if((z>=0)!==del)continue;const r=lerp(104,46+q.h*10,suave((e.t-q.d)/FIN))*(e.ok?1+suave((e.t-FIN)/.8)*.5:1),X=e.x+Math.cos(b)*r,Y=e.y+4-q.h*86*u+z*r*.32;aura(X,Y,q.r*1.55*u,q.r*u,'#7dd3fc',.3*k);aura(X,Y-3,q.r*1.4*u,q.r*.86*u,'#f8fafc',(del?.5:.8)*k)}},
 esuelo(e){const k=clamp01(e.t/.3)*clamp01((DUR-e.t)/.5);aura(e.x,e.y+7,100*k,44*k,'#e0f2fe',.75);for(let i=0;i<2;i++){const u=(e.t*1.1+i/2)%1;elipse(e.x,e.y+6,104-u*70,'#fff',Math.sin(u*PI)*k*.9,3.6,.42)}this.capa(e,false)},
 edraw(e){this.capa(e,true);const o=e.o;if(e.ok&&!o.dead){const u=(e.t-FIN)/.6;if(u<1){copiaSprite(o,o.x,o.y,.6*(1-u),'brightness(1.7) saturate(.5)');for(let i=0;i<6;i++){const b=i*1.05+.4,r=34+26*u;estrella4(e.x+Math.cos(b)*r,e.y-36+Math.sin(b)*r,17*(1-u),'#e0f2fe',1-u,i)}}}}
};
// La bruma que sigue a sus pies mientras dure el efecto (decoración)
CUSTOM['_neblina']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(o.dead||(e.t>FIN+.4&&!(o.vol&&o.vol.mist)))e.life=0;else e.life=9},
 esuelo(e){const o=e.o,a=clamp01((e.t-FIN)/.5)*(o.vol&&o.vol.mist?clamp01(o.vol.mist.l/.8):0);if(a<=0||o.hide)return;for(let i=0;i<7;i++){const b=T*.9+i*.9,z=Math.sin(b);aura(o.x+Math.cos(b)*34,o.y+5+z*13,25,12,i%2?'#bae6fd':'#fff',.6*a)}},
 edraw(e){const o=e.o,a=clamp01((e.t-FIN)/.5)*(o.vol&&o.vol.mist?clamp01(o.vol.mist.l/.8):0);if(a<=0||o.hide)return;for(let i=0;i<3;i++){const u=(T*.4+i/3)%1;aura(o.x+Math.sin(T*1.3+i*2.1)*26,o.y+9-(o.z||0)*.2,24,8.5,'#fff',.5*a*Math.sin(u*PI))}}};
})();
